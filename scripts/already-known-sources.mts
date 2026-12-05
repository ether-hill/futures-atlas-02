#!/usr/bin/env node
/**
 * Already Known: does each source still say what we quote it as saying?
 *
 *   node scripts/already-known-sources.mts [id ...]
 *   node scripts/already-known-sources.mts --try=<file.json>   # [{id,url,quote}], for a source not yet in the data
 *
 * Fetches every source (or the ids given), turns the page into plain text
 * (Python's pypdf for PDFs), and looks for the stored `quote`, normalised for case,
 * whitespace, accents and curly quotes. Prints FOUND / MISSING / BLOCKED.
 * Then does the same for every case's sightings, which are printed verbatim.
 *
 * It never edits the data. `verified: true` is set by hand, and only on a
 * FOUND: a quote the page does not contain is not a checked source. Re-run it
 * before a publish; pages move.
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { SOURCES } from "../src/data/already-known/sources.ts";
import { CASES } from "../src/data/already-known/cases.ts";

const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36";

export function norm(s: string): string {
  return s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[‘’‚′`]/g, "'")
    .replace(/[“”„«»]/g, '"')
    .replace(/[–—]/g, "-")
    .replace(/ /g, " ")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/\s+([,.;:!?)])/g, "$1") // tag stripping leaves "Madalena , a"
    .trim();
}

function htmlToText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;|&rsquo;|&lsquo;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&ndash;|&mdash;/g, "-")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}

const PDF_TO_TEXT = "import sys, pypdf; print('\\n'.join((p.extract_text() or '') for p in pypdf.PdfReader(sys.argv[1]).pages))";

/**
 * Where the checkable text of a page lives.
 * - archive.org /details/<id> is a viewer page with no book text in it; the
 *   OCR is the item's *_djvu.txt file, found through the metadata API. The
 *   source keeps the readable details link; only the check reads the text.
 * - whc.unesco.org refuses automated fetches (403); the Wayback copy is read
 *   instead, which is what a reader can open too.
 */
async function fetchFor(url: string): Promise<Response> {
  const get = (u: string) => fetch(u, { headers: { "user-agent": UA, accept: "text/html,application/pdf,*/*" }, signal: AbortSignal.timeout(30000) });
  const ia = url.match(/^https:\/\/archive\.org\/details\/([^/?#]+)/);
  if (ia) {
    const meta = (await (await get(`https://archive.org/metadata/${ia[1]}`)).json()) as { files?: { name: string }[] };
    const txt = meta.files?.find((f) => f.name.endsWith("_djvu.txt"));
    if (txt) return get(`https://archive.org/download/${ia[1]}/${encodeURIComponent(txt.name)}`);
  }
  const res = await get(url);
  if (res.status === 403 && /^https:\/\/whc\.unesco\.org\//.test(url)) return get(`https://web.archive.org/web/2026/${url}`);
  // Wikipedia 429s article fetches for long stretches (a whole afternoon on
  // 2026-12-05). The API's plain-text extract of the same live article is
  // not limited the same way; it is the same text without the markup.
  const wp = url.match(/^https:\/\/(\w+)\.wikipedia\.org\/wiki\/([^#?]+)/);
  if (res.status === 429 && wp) {
    // Wikimedia's API policy wants a plain client name, and throttles a browser one.
    const api = await fetch(`https://${wp[1]}.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&redirects=1&format=json&titles=${wp[2]}`, {
      headers: { "user-agent": "source-checker/1.0" },
      signal: AbortSignal.timeout(30000),
    });
    if (!api.ok) return api;
    const pages = ((await api.json()) as { query: { pages: Record<string, { extract?: string }> } }).query.pages;
    return new Response(Object.values(pages)[0]?.extract ?? "", { headers: { "content-type": "text/plain" } });
  }
  return res;
}

const dir = mkdtempSync(join(tmpdir(), "ak-src-"));
const tryFile = process.argv.find((a) => a.startsWith("--try="))?.slice(6);
const only = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const list = tryFile
  ? (JSON.parse(readFileSync(tryFile, "utf8")) as { id: string; url: string; quote: string }[]).map((s) => ({ ...s, verified: false }))
  : [
  ...SOURCES.filter((s) => s.quote).map((s) => ({ id: s.id, url: s.url, quote: s.quote!, verified: s.verified })),
  ...CASES.flatMap((c) =>
    c.sightings.map((g, i) => {
      const src = SOURCES.find((s) => s.id === g.sourceId)!;
      return { id: `sighting ${c.slug}#${i + 1}`, url: src.url, quote: g.wording, verified: true };
    }),
  ),
  ].filter((s) => only.length === 0 || only.includes(s.id));
const pages = new Map<string, string>(); // one fetch per URL

// The python runs with cwd set to the temp folder, which holds only the PDFs
// downloaded here, so nothing on the import path comes from the repo.
let lastHost = "";
for (const s of list) {
  const host = new URL(s.url).host;
  if (host === lastHost && !pages.has(s.url)) await new Promise((r) => setTimeout(r, 1500)); // be polite; Wikipedia 429s a burst
  lastHost = host;
  let status = "MISSING";
  try {
    const cached = pages.get(s.url);
    if (cached !== undefined) {
      console.log(`${(cached.includes(norm(s.quote)) ? "FOUND" : "MISSING").padEnd(14)} ${s.verified ? "v" : " "} ${s.id}`);
      continue;
    }
    const res = await fetchFor(s.url);
    if (!res.ok) {
      status = `BLOCKED ${res.status}`;
    } else {
      const type = res.headers.get("content-type") ?? "";
      let text: string;
      if (type.includes("pdf") || s.url.endsWith(".pdf")) {
        const f = join(dir, `${s.id}.pdf`);
        writeFileSync(f, Buffer.from(await res.arrayBuffer()));
        text = execFileSync("python3", ["-c", PDF_TO_TEXT, f], { cwd: dir, maxBuffer: 64 << 20 }).toString();
      } else if (type.includes("text/plain")) {
        // Plain text (archive.org OCR, Gutenberg) is NOT run through the tag
        // stripper: a stray "<" in OCR noise would eat everything up to the
        // next ">", and the Burckhardt quotes vanished that way.
        text = await res.text();
      } else {
        text = htmlToText(await res.text());
      }
      // Line-break hyphenation in PDFs: "dé-\ncouvert" → "découvert".
      const page = norm(text.replace(/-\s*\n\s*/g, ""));
      pages.set(s.url, page);
      if (page.includes(norm(s.quote))) status = "FOUND";
    }
  } catch (e) {
    status = `BLOCKED ${(e as Error).message.slice(0, 40)}`;
  }
  console.log(`${status.padEnd(14)} ${s.verified ? "v" : " "} ${s.id}`);
}

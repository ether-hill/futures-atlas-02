#!/usr/bin/env node
/**
 * Open Graph for the static project bundles.
 *
 * Next pages get their share card from metadata (projectShare() in
 * src/lib/og.ts). A project served as a static bundle (a rewrite in
 * next.config.ts onto public/<slug>/index.html) never passes through that, so
 * this writes the same card into the bundle's <head>: title, the tagline as
 * the description, and the 1200×630 image from public/og/projects/<id>.jpg.
 *
 * Run by the build after the sub-apps are built (package.json "build"), so a
 * rebuilt or re-synced bundle gets its tags back on every deploy; safe to run
 * by hand. Idempotent: the tags sit between <!-- fa:og --> markers and are
 * replaced wholesale. A bundle's own og:title / og:description are kept (they
 * are usually better than the tagline); its image tags are replaced, because
 * link previews want 1200×630 and most bundles pointed at the card image or at
 * a host that no longer serves it.
 *
 * Usage: node scripts/inject-og.mjs [--check]   (--check: report, write nothing)
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CHECK = process.argv.includes("--check");

// Same rule as siteOrigin() in src/lib/site.ts: a preview build names itself.
const SITE_URL = "https://futures-atlas.com";
const ORIGIN =
  process.env.VERCEL_ENV === "preview" && process.env.VERCEL_BRANCH_URL ? `https://${process.env.VERCEL_BRANCH_URL}` : SITE_URL;

// Same table as PROJECT_OG_OVERRIDE in src/lib/og.ts.
const OVERRIDE = {
  "doom-score": "/og/doom-score-play.jpg",
  "odds-of-surviving-ai": "/og/the-odds.png",
  "max-tegmark-ai-futures": "/og/max-tegmark.png",
};
/**
 * Files not to touch. public/story-maps/person.html is ONE file serving every
 * story map (Cymatics Search and each person), so a single card in it would be
 * wrong for all but one; Story Maps' index.html is likewise the engine's.
 */
const SKIP_FILES = new Set(["public/story-maps/person.html", "public/story-maps/index.html"]);

// ---- projects.ts, read as text (it is TypeScript) ----
const src = readFileSync(join(ROOT, "src/data/projects.ts"), "utf8");
const str = (blk, key) => {
  const m = blk.match(new RegExp(`\\b${key}:\\s*\\n?\\s*"((?:[^"\\\\]|\\\\.)*)"`));
  return m ? m[1].replace(/\\"/g, '"').replace(/\\\\/g, "\\") : null;
};
const projects = src
  .split(/\n  \{\n/)
  .slice(1)
  .map((blk) => ({ id: str(blk, "id"), title: str(blk, "title"), tagline: str(blk, "tagline"), path: str(blk, "path") }))
  .filter((p) => p.id && p.path && p.title);

// ---- each project's static file, from the rewrites ----
const nc = readFileSync(join(ROOT, "next.config.ts"), "utf8");
const fileFor = (path) => {
  const esc = path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const m = nc.match(new RegExp(`source:\\s*"${esc}"[^}]*?destination:\\s*"([^"]+\\.html)"`));
  return m ? `public${m[1]}` : null;
};

const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const has = (head, prop) => new RegExp(`<meta[^>]+(?:property|name)=["']${prop}["']`, "i").test(head);

/**
 * A project whose page is a SHARED file gets its own copy to carry its card:
 * the copy is refreshed from the original on every run (so engine changes
 * reach it), then tagged like any bundle, and the project's rewrite points at
 * the copy. Cymatics Search is Story Maps' person.html (which reads the map's
 * slug from the address, not from the file name, and has <base href>).
 */
const COPIES = { "cymatics-search": ["public/story-maps/person.html", "public/story-maps/cymatics-search.html"] };

let wrote = 0;
const report = [];
for (const [id, [from, to]] of Object.entries(COPIES)) {
  const f = join(ROOT, from), t = join(ROOT, to);
  if (!existsSync(f)) continue;
  const fresh = readFileSync(f, "utf8").replace(/[ \t]*<!-- fa:og[\s\S]*?<!-- \/fa:og -->\n?/, "");
  const old = existsSync(t) ? readFileSync(t, "utf8").replace(/[ \t]*<!-- fa:og[\s\S]*?<!-- \/fa:og -->\n?/, "") : null;
  if (old !== fresh && !CHECK) writeFileSync(t, fresh);
  if (old !== fresh) report.push(`copy  ${id}: ${from} → ${to}`);
}
for (const p of projects) {
  const rel = fileFor(p.path);
  if (!rel) continue; // a Next page: projectShare() covers it
  if (SKIP_FILES.has(rel)) { report.push(`skip  ${p.id} (${rel}: shared engine file)`); continue; }
  const file = join(ROOT, rel);
  if (!existsSync(file)) { report.push(`miss  ${p.id} (${rel} not built here)`); continue; }

  let html = readFileSync(file, "utf8");
  const before = html;
  html = html.replace(/[ \t]*<!-- fa:og[\s\S]*?<!-- \/fa:og -->\n?/, "");
  const headEnd = html.search(/<\/head>/i);
  if (headEnd < 0) { report.push(`skip  ${p.id} (no </head>)`); continue; }
  // the bundle's own image tags go; ours replace them
  let head = html.slice(0, headEnd).replace(/[ \t]*<meta[^>]+(?:property|name)=["'](?:og:image(?::[a-z]+)?|twitter:image(?::[a-z]+)?)["'][^>]*>\n?/gi, "");
  const image = `${ORIGIN}${OVERRIDE[p.id] ?? `/og/projects/${p.id}.jpg`}`;
  const desc = p.tagline ?? "";
  const tags = [
    !has(head, "og:type") && `<meta property="og:type" content="website">`,
    !has(head, "og:site_name") && `<meta property="og:site_name" content="Futures Atlas">`,
    !has(head, "og:title") && `<meta property="og:title" content="${attr(p.title)}">`,
    !has(head, "og:description") && desc && `<meta property="og:description" content="${attr(desc)}">`,
    !has(head, "og:url") && `<meta property="og:url" content="${attr(SITE_URL + p.path)}">`,
    `<meta property="og:image" content="${attr(image)}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${attr(p.title)}">`,
    !has(head, "twitter:card") && `<meta name="twitter:card" content="summary_large_image">`,
    !has(head, "twitter:title") && `<meta name="twitter:title" content="${attr(p.title)}">`,
    !has(head, "twitter:description") && desc && `<meta name="twitter:description" content="${attr(desc)}">`,
    `<meta name="twitter:image" content="${attr(image)}">`,
  ].filter(Boolean);
  const block = `  <!-- fa:og (scripts/inject-og.mjs: edit projects.ts, not this) -->\n  ${tags.join("\n  ")}\n  <!-- /fa:og -->\n`;
  html = head + block + html.slice(headEnd);
  if (html !== before) {
    if (!CHECK) writeFileSync(file, html);
    wrote++;
    report.push(`${CHECK ? "would" : "wrote"} ${p.id} → ${rel}`);
  } else report.push(`same  ${p.id}`);
}
console.log(report.join("\n"));
console.log(`✓ open graph: ${wrote} bundle${wrote === 1 ? "" : "s"} ${CHECK ? "need" : "updated"} (origin ${ORIGIN})`);

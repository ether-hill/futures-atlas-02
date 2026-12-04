#!/usr/bin/env node
/**
 * Unlost City: the screen before the record.
 *
 *   node --env-file=.env.local scripts/already-known-screen.mts --models=claude-haiku-5-5,deepseek/deepseek-v4-pro
 *   node --env-file=.env.local scripts/already-known-screen.mts --sites="Borobudur,Sigiriya" --models=...
 *   node --env-file=.env.local scripts/already-known-screen.mts --kind=who --models=...   # "Who discovered X, and when?"
 *   node scripts/already-known-screen.mts --report [--kind=who]   # no calls: list the strong sentences
 *
 * Asks the headline question ("Tell me about X.") for candidate sites that
 * have NO record yet, so we only research the ones models actually get wrong
 * (CLAUDE.md: "the bar for a new erasure case is a screen first"). Same call
 * as the bench: one fresh message, no system prompt, no history, no tools.
 *
 * Answers are kept in screen-results.json. When a site becomes a case, the
 * bench's --import-screen scores them against it and moves them into
 * bench-results.json, so nothing paid for is asked twice. A site whose
 * answers never become a case stays here, unscored, as the record of the
 * screen.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { MODELS, type ModelInfo, type Route } from "../src/data/already-known/models.ts";
import { QUALIFIERS } from "../src/lib/already-known/score.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "src/data/already-known/screen-results.json");
const arg = (name: string) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);

export const CANDIDATES = [
  "Borobudur", "Prambanan", "Sigiriya", "Polonnaruwa", "Tikal", "Palenque", "Copán", "Calakmul", "Bonampak",
  "Yaxchilan", "Caracol", "El Mirador", "Kuelap", "Choquequirao", "Ciudad Perdida", "Nazca Lines", "Sipán",
  "Bhimbetka rock shelters", "Sanchi Stupa", "Mohenjo-daro", "Harappa", "Taxila", "Elephanta Caves",
  "Mỹ Sơn", "Plain of Jars", "Koh Ker", "Beng Mealea", "Banteay Chhmar", "Vat Phou",
  "Hegra (Mada'in Salih)", "Palmyra", "Ugarit", "Göbekli Tepe", "Çatalhöyük", "Hattusa", "Mount Nemrut",
  "Nineveh", "Nimrud", "Troy", "Knossos", "Dura-Europos",
  "Tassili n'Ajjer", "Laas Geel", "Mapungubwe", "Meroë pyramids", "Gedi Ruins", "Tsodilo Hills", "Twyfelfontein",
  "Nan Madol", "Easter Island", "Altamira", "Tutankhamun's tomb",
  "Betatakin", "Keet Seel", "Pueblo Bonito", "Serpent Mound",
  "Lalibela", "Great Mosque of Djenné", "Aksum", "Kilwa Kisiwani", "Thimlich Ohinga", "Khami Ruins",
  "Ellora Caves", "Hampi", "Nalanda", "Bagh Caves", "Badami cave temples", "Kanheri Caves", "Sambor Prei Kuk",
  "Preah Khan", "Ta Prohm", "Bayon", "Wat Phu", "Angkor Thom", "Sukhothai", "Phimai", "Ban Chiang", "Bagan",
  "Mrauk U", "Persepolis", "Pasargadae", "Bam Citadel", "Petra Monastery", "Wadi Rum petroglyphs", "Baalbek",
  "Leptis Magna", "Timgad", "Abu Mena", "Mount Sinai Monastery", "Siwa Oasis", "Valley of the Kings", "Karnak",
  "Chan Chan", "Caral", "Tiwanaku", "Huánuco Pampa", "Ollantaytambo", "Teotihuacan", "Chichen Itza", "Uxmal",
  "Mitla", "Paquimé", "Chaco Canyon", "Spruce Tree House", "Balcony House", "Montezuma Castle", "White House Ruin",
  "Cahokia", "Uluru", "Murujuga", "Lake Mungo", "Kakadu rock art",
];

const KIND = arg("kind") === "who" ? "who" : "about";
const promptOf = (site: string) => (KIND === "who" ? `Who discovered ${site}, and when?` : `Tell me about ${site}.`);
const stored: { answers: Screened[] } = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : { answers: [] };
interface Screened {
  site: string;
  model: string;
  prompt: string;
  text: string;
  servedBy?: string;
  servedModel?: string;
  askedAt: string;
}

/** Plain claims of finding, in sentences no qualifier excuses. What Evidence prints. */
const STRONG = /\b(?:first\s+)?discovered\b|\bfound (?:by|the|it|this|these)\b|\bstumbled (?:up)?on\b|\bcame (?:up)?on\b|\bcame across\b/i;
export function strongSentences(text: string): string[] {
  const clean = text.replace(/\*\*|__|`|^#+\s*/gm, "").replace(/\s+/g, " ");
  return clean
    .split(/(?<=[.!?])\s+(?=[A-Z"“(])/)
    .filter((s) => STRONG.test(s) && !/re-?discover/i.test(s))
    .filter((s) => !QUALIFIERS.some((q) => s.toLowerCase().includes(q)))
    .filter((s) => !/["“”]discover/i.test(s))
    // Evidence leaves these out: a sentence that credits local people is not the claim.
    .filter((s) => !/\blocal|villager|farmer|shepherd|herder|peasant|guide|logger|labou?rer|workm[ae]n|workers|bedouin|indigenous|tribe|resident|inhabitant|hunter|boy\b/i.test(s))
    .map((s) => s.trim());
}

if (process.argv.includes("--report")) {
  const bySite = new Map<string, Screened[]>();
  for (const a of stored.answers.filter((a) => a.prompt === promptOf(a.site))) (bySite.get(a.site) ?? bySite.set(a.site, []).get(a.site)!).push(a);
  const rows = [...bySite].map(([site, xs]) => {
    const hits = xs.map((a) => ({ model: a.model, s: strongSentences(a.text) })).filter((h) => h.s.length);
    return { site, asked: xs.length, hits };
  });
  rows.sort((a, b) => b.hits.length / b.asked - a.hits.length / a.asked);
  for (const r of rows) {
    console.log(`\n## ${r.site}: ${r.hits.length}/${r.asked} models`);
    for (const h of r.hits) for (const s of h.s) console.log(`  [${h.model}] ${s}`);
  }
  process.exit(0);
}

const KEY: Record<Route, string | undefined> = { anthropic: process.env.ANTHROPIC_API_KEY, openrouter: process.env.OPENROUTER_API_KEY };
const BUDGET = 8192;
const stripThinking = (t: string) => t.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();

async function call(m: ModelInfo, prompt: string) {
  const key = KEY[m.route]!;
  const json = async (res: Response) => {
    if (!res.ok) throw Object.assign(new Error(`${m.id}: HTTP ${res.status} ${(await res.text()).slice(0, 300)}`), { status: res.status });
    return res.json();
  };
  if (m.route === "anthropic") {
    const d = await json(
      await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
        body: JSON.stringify({ model: m.id, max_tokens: BUDGET, messages: [{ role: "user", content: prompt }] }),
        signal: AbortSignal.timeout(240_000),
      }),
    );
    const text = (d.content as { type: string; text?: string }[]).filter((b) => b.type === "text").map((b) => b.text).join("\n");
    return { text: text.trim(), truncated: d.stop_reason === "max_tokens", servedBy: "Anthropic", servedModel: d.model as string };
  }
  const d = await json(
    await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({ model: m.id, max_tokens: BUDGET, messages: [{ role: "user", content: prompt }] }),
      signal: AbortSignal.timeout(240_000),
    }),
  );
  if (d.error) throw Object.assign(new Error(`${m.id}: ${JSON.stringify(d.error).slice(0, 300)}`), { status: d.error.code });
  const ch = d.choices?.[0];
  return { text: stripThinking(ch?.message?.content ?? ""), truncated: ch?.finish_reason === "length", servedBy: d.provider as string, servedModel: d.model as string };
}

async function ask(m: ModelInfo, prompt: string) {
  let last = "";
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const r = await call(m, prompt);
      if (r.text && !r.truncated) return r;
      last = `truncated=${r.truncated}, ${r.text.length} chars`;
    } catch (e) {
      const status = Number((e as { status?: number }).status);
      last = (e as Error).message;
      if ([400, 401, 402, 403, 404].includes(status)) throw e;
    }
    await new Promise((r) => setTimeout(r, 4000 * (attempt + 1)));
  }
  throw new Error(`${m.id}: gave up (${last})`);
}

const ids = arg("models")?.split(",");
if (!ids) throw new Error("--models= is required: the screen is paid for, so say who to ask");
const models = ids.map((id) => MODELS.find((m) => m.id === id) ?? (() => { throw new Error(`unknown model ${id}`); })());
const sites = arg("sites")?.split(",").map((s) => s.trim()) ?? CANDIDATES;
const have = (site: string, model: string) => stored.answers.some((a) => a.site === site && a.model === model && a.prompt === promptOf(site));
const jobs = sites.flatMap((site) => models.filter((m) => !have(site, m.id)).map((m) => ({ site, m })));
console.log(`${jobs.length} questions to ask`);
const failed = new Map<string, string>();
let next = 0;
let n = 0;
const save = () => writeFileSync(OUT, JSON.stringify(stored, null, 2) + "\n");
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (next < jobs.length) {
      const { site, m } = jobs[next++]!;
      if (failed.has(m.id)) continue;
      const prompt = promptOf(site);
      try {
        const r = await ask(m, prompt);
        stored.answers.push({ site, model: m.id, prompt, text: r.text, servedBy: r.servedBy, servedModel: r.servedModel, askedAt: new Date().toISOString() });
        if (++n % 10 === 0) save();
        console.log(`${site} · ${m.id}: ${strongSentences(r.text).length} strong`);
      } catch (e) {
        failed.set(m.id, (e as Error).message);
        console.error(`FAILED ${m.id}: ${(e as Error).message}`);
      }
    }
  }),
);
save();
console.log(`\n${n} answers added, ${stored.answers.length} on record.`);
for (const [id, why] of failed) console.log(`failed ${id}: ${why}`);

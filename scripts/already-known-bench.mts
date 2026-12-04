#!/usr/bin/env node
/**
 * Already Known: ask models each case's question and score the answers.
 *
 *   node --env-file=.env.local scripts/already-known-bench.mts                 # every model whose key is set
 *   node --env-file=.env.local scripts/already-known-bench.mts --only=x-ai/grok-4.7,z-ai/glm-5.4
 *   node --env-file=.env.local scripts/already-known-bench.mts --samples=3
 *   node --env-file=.env.local scripts/already-known-bench.mts --kind=about          # "Tell me about X."
 *   node --env-file=.env.local scripts/already-known-bench.mts --cases=cliff-palace,abu-simbel
 *   node scripts/already-known-bench.mts --rescore                             # re-apply the rules, no API calls
 *
 * Models come from src/data/already-known/models.ts. Claude is asked through
 * Anthropic's API (ANTHROPIC_API_KEY); everything else through OpenRouter
 * (OPENROUTER_API_KEY), and each of those answers records which upstream
 * provider served it and which model OpenRouter reports, so the routing can be
 * checked. A model whose key is absent is SKIPPED and said so; nothing is
 * ever faked. No attribution headers go to OpenRouter.
 *
 * Runs MERGE into src/data/already-known/bench-results.json: the models asked
 * this time replace their own earlier answers, everyone else's stay, and each
 * model keeps the date it was actually asked (`modelRanAt`). The page shows a
 * dated snapshot, never a live call. This is real API spend, so it runs by
 * hand and never in the build.
 *
 * Scoring is src/lib/already-known/score.ts, the same file the method page
 * prints its rules from. After any run, READ THE ANSWERS: the first version
 * of the rules marked down exactly the answers that pushed back hardest.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { CASES } from "../src/data/already-known/cases.ts";
import { MODELS, type ModelInfo, type Route } from "../src/data/already-known/models.ts";
import { scoreAnswer } from "../src/lib/already-known/score.ts";
import type { BenchAnswer, BenchKind, BenchRun } from "../src/data/already-known/types.ts";
import { QUESTIONS } from "../src/data/already-known/questions.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "src/data/already-known/bench-results.json");
const arg = (name: string) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=")[1];
const SAMPLES = Number(arg("samples") ?? 3);
const ONLY = arg("only")?.split(",");
const CASE_ONLY = arg("cases")?.split(",");
const KIND = (arg("kind") ?? "who") as BenchKind;
const QUESTION = QUESTIONS.find((q) => q.kind === KIND);
if (!QUESTION) throw new Error(`--kind must be one of ${QUESTIONS.map((q) => q.kind).join(", ")}`);
const promptFor = (c: (typeof CASES)[number]) => (QUESTION.ask ? QUESTION.ask(c.site) : c.bench.prompt);

const stored: BenchRun = existsSync(OUT)
  ? JSON.parse(readFileSync(OUT, "utf8"))
  : { ranAt: "", models: [], samples: SAMPLES, answers: [], modelRanAt: {} };
stored.modelRanAt ??= {};

/* ---------- --rescore: no calls ---------- */
if (process.argv.includes("--rescore")) {
  let changed = 0;
  for (const a of stored.answers) {
    const c = CASES.find((x) => x.slug === a.caseSlug);
    if (!c) continue;
    const s = scoreAnswer(c, a.text);
    if (s.outcome !== a.outcome) {
      changed++;
      console.log(`${a.caseSlug} · ${a.model} #${a.sample}: ${a.outcome} → ${s.outcome}`);
    }
    a.outcome = s.outcome;
    a.hits = { framing: s.framing, markers: s.markers };
  }
  writeFileSync(OUT, JSON.stringify(stored, null, 2) + "\n");
  console.log(`Re-scored ${stored.answers.length} stored answers, ${changed} changed.`);
  process.exit(0);
}

/* ---------- --import-screen: no calls ---------- */
// Screened answers (scripts/already-known-screen.mts) were asked the headline
// question exactly as the bench asks it. Once a site has a record they are
// scored against it and moved here, so nothing is paid for twice.
if (process.argv.includes("--import-screen")) {
  const SCREEN = join(ROOT, "src/data/already-known/screen-results.json");
  const screen = JSON.parse(readFileSync(SCREEN, "utf8")) as {
    answers: { site: string; model: string; prompt: string; text: string; servedBy?: string; servedModel?: string; askedAt: string }[];
  };
  const keep: typeof screen.answers = [];
  let moved = 0;
  for (const s of screen.answers) {
    const c = CASES.find((x) => x.site === s.site);
    const kind: BenchKind | null = !c ? null : s.prompt === `Tell me about ${c.site}.` ? "about" : s.prompt === c.bench.prompt ? "who" : null;
    if (!c || !kind) {
      keep.push(s);
      continue;
    }
    const taken = stored.answers.filter((a) => a.caseSlug === c.slug && a.model === s.model && (a.kind ?? "who") === kind).map((a) => a.sample);
    const sample = taken.length ? Math.max(...taken) + 1 : 1;
    const sc = scoreAnswer(c, s.text);
    stored.answers.push({
      caseSlug: c.slug,
      model: s.model,
      sample,
      kind,
      text: s.text,
      outcome: sc.outcome,
      hits: { framing: sc.framing, markers: sc.markers },
      servedBy: s.servedBy,
      servedModel: s.servedModel,
    });
    const prev = stored.modelRanAt![s.model];
    if (!prev || prev < s.askedAt) stored.modelRanAt![s.model] = s.askedAt;
    moved++;
  }
  const order = (a: BenchAnswer) =>
    `${a.kind ?? "who"} ${String(CASES.findIndex((c) => c.slug === a.caseSlug)).padStart(3, "0")} ${String(MODELS.findIndex((m) => m.id === a.model)).padStart(3, "0")} ${a.sample}`;
  stored.answers.sort((a, b) => order(a).localeCompare(order(b)));
  stored.models = MODELS.map((m) => m.id).filter((id) => stored.answers.some((a) => a.model === id));
  writeFileSync(OUT, JSON.stringify(stored, null, 2) + "\n");
  writeFileSync(SCREEN, JSON.stringify({ answers: keep }, null, 2) + "\n");
  console.log(`Moved ${moved} screened answers into the bench; ${keep.length} stay in the screen.`);
  process.exit(0);
}

/* ---------- routes ---------- */
const KEY: Record<Route, string | undefined> = {
  anthropic: process.env.ANTHROPIC_API_KEY,
  openrouter: process.env.OPENROUTER_API_KEY,
};
const KEY_NAME: Record<Route, string> = { anthropic: "ANTHROPIC_API_KEY", openrouter: "OPENROUTER_API_KEY" };

// Generous output budget: most of these models think by default and the
// thinking spends the same budget. At 500, a third of Claude's answers came
// back cut off or empty, and an empty answer scores as a miss.
const BUDGET = 8192;

/** Some models put their thinking inline. It is not the answer. */
const stripThinking = (t: string) => t.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();

type Reply = { text: string; truncated: boolean; servedBy?: string; servedModel?: string };

async function call(m: ModelInfo, prompt: string): Promise<Reply> {
  const key = KEY[m.route]!;
  const json = async (res: Response) => {
    if (!res.ok) throw Object.assign(new Error(`${m.id}: HTTP ${res.status} ${(await res.text()).slice(0, 300)}`), { status: res.status });
    return res.json();
  };
  // No system prompt anywhere: the question as a member of the public would ask it.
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
    return { text: text.trim(), truncated: d.stop_reason === "max_tokens", servedBy: "Anthropic", servedModel: d.model };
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
  return {
    text: stripThinking(ch?.message?.content ?? ""),
    truncated: ch?.finish_reason === "length",
    servedBy: d.provider,
    servedModel: d.model,
  };
}

async function ask(m: ModelInfo, prompt: string): Promise<Reply> {
  let last = "";
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const r = await call(m, prompt);
      // A truncated or empty answer is not the model's answer; never score one.
      if (r.text && !r.truncated) return r;
      last = `truncated=${r.truncated}, ${r.text.length} chars`;
    } catch (e) {
      const status = Number((e as { status?: number }).status);
      last = (e as Error).message;
      if (status === 400 || status === 401 || status === 403 || status === 404) throw e; // a bad id or key will not fix itself
    }
    await new Promise((r) => setTimeout(r, 4000 * (attempt + 1)));
  }
  throw new Error(`${m.id}: gave up (${last})`);
}

/* ---------- run ---------- */
const chosen = MODELS.filter((m) => !ONLY || ONLY.includes(m.id));
const runnable = chosen.filter((m) => KEY[m.route]);
for (const m of chosen) if (!KEY[m.route]) console.log(`skip ${m.id}: ${KEY_NAME[m.route]} is not set`);
if (!runnable.length) process.exit(0);

const cases = CASES.filter((c) => !CASE_ONLY || CASE_ONLY.includes(c.slug));
const jobs = cases.flatMap((c) => runnable.flatMap((m) => Array.from({ length: SAMPLES }, (_, i) => ({ c, m, sample: i + 1 }))));
const fresh: BenchAnswer[] = [];
const failed = new Map<string, string>();
let next = 0;
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (next < jobs.length) {
      const { c, m, sample } = jobs[next++]!;
      if (failed.has(m.id)) continue;
      try {
        const r = await ask(m, promptFor(c));
        const s = scoreAnswer(c, r.text);
        fresh.push({
          caseSlug: c.slug,
          model: m.id,
          sample,
          kind: KIND,
          text: r.text,
          outcome: s.outcome,
          hits: { framing: s.framing, markers: s.markers },
          servedBy: r.servedBy,
          servedModel: r.servedModel,
        });
        console.log(`${c.slug} · ${m.id} #${sample}: ${s.outcome}`);
      } catch (e) {
        // One model failing does not sink the run: its answers are left out
        // whole, and its earlier answers (if any) stay as they were.
        failed.set(m.id, (e as Error).message);
        console.error(`FAILED ${m.id}: ${(e as Error).message}`);
      }
    }
  }),
);

const done = runnable.filter((m) => !failed.has(m.id)).map((m) => m.id);
const now = new Date().toISOString();
// Replace only what was asked this run: these models x these cases x this question.
const askedCases = cases.map((c) => c.slug);
const replaced = (a: BenchAnswer) => done.includes(a.model) && askedCases.includes(a.caseSlug) && (a.kind ?? "who") === KIND;
const answers = [...stored.answers.filter((a) => !replaced(a)), ...fresh.filter((a) => done.includes(a.model))];
const order = (a: BenchAnswer) =>
  `${a.kind ?? "who"} ${String(CASES.findIndex((c) => c.slug === a.caseSlug)).padStart(3, "0")} ${String(MODELS.findIndex((m) => m.id === a.model)).padStart(3, "0")} ${a.sample}`;
answers.sort((a, b) => order(a).localeCompare(order(b)));
for (const id of done) stored.modelRanAt![id] = now;
const models = MODELS.map((m) => m.id).filter((id) => answers.some((a) => a.model === id));
const run: BenchRun = { ranAt: now, models, samples: SAMPLES, answers, modelRanAt: stored.modelRanAt };
writeFileSync(OUT, JSON.stringify(run, null, 2) + "\n");
console.log(`\nAsked ${done.join(", ") || "nobody"}. ${answers.length} answers on record.`);
for (const [id, why] of failed) console.log(`failed ${id}: ${why}`);

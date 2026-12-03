#!/usr/bin/env node
/**
 * Already Known: ask models each case's question and score the answers.
 *
 *   node --env-file=.env.local scripts/already-known-bench.mts [samples=3]
 *   node scripts/already-known-bench.mts --rescore
 *
 * --rescore re-applies score.ts to the stored answers without calling the API:
 * change a rule, re-score for free, and the answers stay the ones on record.
 *
 * Writes src/data/already-known/bench-results.json, which is committed: the
 * page shows a dated snapshot, never a live call. Uses ANTHROPIC_API_KEY.
 * Cost is small (cases × models × samples short answers), but it is a real
 * API spend, so it runs by hand and never in the build.
 *
 * The scoring is src/lib/already-known/score.ts, the same file the method page
 * prints its rules from.
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { CASES } from "../src/data/already-known/cases.ts";
import { scoreAnswer } from "../src/lib/already-known/score.ts";
import type { BenchAnswer, BenchRun } from "../src/data/already-known/types.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "src/data/already-known/bench-results.json");
const MODELS = ["claude-opus-5-5", "claude-sonnet-5-5", "claude-haiku-5-5"];

if (process.argv[2] === "--rescore") {
  const { readFileSync } = await import("node:fs");
  const stored = JSON.parse(readFileSync(OUT, "utf8")) as BenchRun;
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
  console.log(`Re-scored ${stored.answers.length} stored answers, ${changed} changed. ranAt kept: ${stored.ranAt}`);
  process.exit(0);
}
const SAMPLES = Number(process.argv[2] ?? 3);
const KEY = process.env.ANTHROPIC_API_KEY;
if (!KEY && process.argv[2] !== "--rescore") {
  console.error("ANTHROPIC_API_KEY is not set. Run with --env-file=.env.local");
  process.exit(1);
}

async function ask(model: string, prompt: string): Promise<string> {
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": KEY!, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      // No system prompt: the question as a member of the public would ask it.
      // max_tokens is generous because these models think by default, and the
      // thinking spends the same budget: at 500 a third of the answers came
      // back cut off or empty, and an empty answer scores as a miss.
      body: JSON.stringify({ model, max_tokens: 4096, messages: [{ role: "user", content: prompt }] }),
    });
    if (res.status === 429 || res.status >= 500) {
      await new Promise((r) => setTimeout(r, 2000 * (attempt + 1)));
      continue;
    }
    if (!res.ok) throw new Error(`${model}: HTTP ${res.status} ${await res.text()}`);
    const data = (await res.json()) as { stop_reason: string; content: { type: string; text?: string }[] };
    const text = data.content.filter((b) => b.type === "text").map((b) => b.text).join("\n").trim();
    // A truncated or empty answer is not the model's answer; never score one.
    if (!text || data.stop_reason === "max_tokens") {
      console.warn(`${model}: ${data.stop_reason}, ${text.length} chars; retrying`);
      continue;
    }
    return text;
  }
  throw new Error(`${model}: gave up after retries`);
}

const jobs = CASES.flatMap((c) => MODELS.flatMap((model) => Array.from({ length: SAMPLES }, (_, i) => ({ c, model, sample: i + 1 }))));
const answers: BenchAnswer[] = [];
const POOL = 6;
let next = 0;
await Promise.all(
  Array.from({ length: POOL }, async () => {
    while (next < jobs.length) {
      const { c, model, sample } = jobs[next++]!;
      const text = await ask(model, c.bench.prompt);
      const s = scoreAnswer(c, text);
      answers.push({ caseSlug: c.slug, model, sample, text, outcome: s.outcome, hits: { framing: s.framing, markers: s.markers } });
      process.stdout.write(`${c.slug} · ${model} #${sample}: ${s.outcome}\n`);
    }
  }),
);

const order = (a: BenchAnswer) => `${CASES.findIndex((c) => c.slug === a.caseSlug).toString().padStart(3, "0")} ${MODELS.indexOf(a.model)} ${a.sample}`;
answers.sort((a, b) => order(a).localeCompare(order(b)));
const run: BenchRun = { ranAt: new Date().toISOString(), models: MODELS, samples: SAMPLES, answers };
writeFileSync(OUT, JSON.stringify(run, null, 2) + "\n");
console.log(`\nWrote ${answers.length} answers to ${OUT}`);

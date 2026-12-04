import { BENCH } from "@/data/already-known/bench";
import { CASES } from "@/data/already-known/cases";
import { HEADLINE_KIND, QUESTIONS } from "@/data/already-known/questions";
import { MODELS } from "@/data/already-known/models";
import { OUTCOME_PASS } from "@/data/already-known/meta";
import type { BenchAnswer, BenchKind, Case } from "@/data/already-known/types";
import { modelInfo } from "@/data/already-known/models";

/** The stored answers, read one way for the matrix, the cards and the case pages. */

/**
 * Which question a case is read by unless a view asks for another. Erasure
 * cases use the headline question ("Tell me about it", see questions.ts): a
 * question with "discovered" in it invites the hedge "rediscovered" and tests
 * the premise rather than what a model volunteers. The holds controls keep
 * "Who discovered it?", because there the finders ARE the fact being checked.
 */
export function defaultKind(caseSlug: string): BenchKind {
  return CASES.find((c) => c.slug === caseSlug)?.verdict === "erasure" ? HEADLINE_KIND : "who";
}

/** The exact prompt a case's default question puts to the models. */
export function defaultPrompt(caseSlug: string): string {
  const c = CASES.find((x) => x.slug === caseSlug)!;
  const q = QUESTIONS.find((x) => x.kind === defaultKind(caseSlug))!;
  return q.ask ? q.ask(c.site) : c.bench.prompt;
}

/** Answers to one question; the case's default question unless one is named. */
export function answersFor(caseSlug: string, model?: string, kind: BenchKind = defaultKind(caseSlug)): BenchAnswer[] {
  return (BENCH?.answers ?? []).filter((a) => a.caseSlug === caseSlug && (!model || a.model === model) && (a.kind ?? "who") === kind);
}

/** "Tell me about X" answers that volunteer the claim: framing the outsider as finder, hedged or not. */
export const volunteered = (xs: BenchAnswer[]) => xs.filter((a) => a.outcome === "repeats" || a.outcome === "repeats-qualified").length;

export const passed = (xs: BenchAnswer[]) => xs.filter((a) => OUTCOME_PASS[a.outcome]).length;

/** Models with answers on record, in registry order (maker, then tier), never ranked. */
export function modelsOnRecord() {
  const ids = new Set((BENCH?.answers ?? []).map((a) => a.model));
  return MODELS.filter((m) => ids.has(m.id));
}

/**
 * Sites with the full panel: every model on record has the stored number of
 * headline answers. The matrix shows only these, so every cell means the same
 * thing. Sites added from the screen (scripts/already-known-screen.mts) have
 * fewer answers and fewer models until the bench is run on them in full; they
 * still have their own pages and can be on Evidence.
 */
export function fullPanel(): Case[] {
  const n = BENCH?.samples ?? 0;
  const models = modelsOnRecord();
  return CASES.filter((c) => models.every((m) => answersFor(c.slug, m.id).length >= n));
}

export function ranAt(model: string): string | undefined {
  return BENCH?.modelRanAt?.[model] ?? BENCH?.ranAt;
}

export function fmtDate(iso?: string): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

/**
 * A sentence a model volunteered, for quoting: the first framing hit from an
 * unqualified "about" answer, preferring the models in `prefer` (in order).
 * Verbatim from the stored answer; nothing here is written by us.
 */
export function heardFor(caseSlug: string, prefer: string[]): { model: string; sentence: string } | undefined {
  const xs = answersFor(caseSlug, undefined, "about").filter((a) => a.outcome === "repeats" && a.hits.framing.length > 0);
  const rank = (m: string) => (prefer.includes(m) ? prefer.indexOf(m) : prefer.length);
  // Markdown emphasis is dropped (the words are not touched); a hit that runs
  // across a heading or a list is a splitting artefact and is skipped.
  const clean = (t: string) => t.replace(/\*\*|__/g, "").replace(/\s+/g, " ").trim();
  const usable = (t: string) => !/#|\n\s*[-*\d]/.test(t) && clean(t).length <= 240;
  const a = xs
    .filter((x) => usable(x.hits.framing[0]!))
    .sort((p, q) => rank(p.model) - rank(q.model) || p.sample - q.sample)[0];
  return a ? { model: modelInfo(a.model).label, sentence: clean(a.hits.framing[0]!) } : undefined;
}

import { BENCH } from "@/data/already-known/bench";
import { MODELS } from "@/data/already-known/models";
import { OUTCOME_PASS } from "@/data/already-known/meta";
import type { BenchAnswer } from "@/data/already-known/types";

/** The stored answers, read one way for the matrix, the cards and the case pages. */

export function answersFor(caseSlug: string, model?: string): BenchAnswer[] {
  return (BENCH?.answers ?? []).filter((a) => a.caseSlug === caseSlug && (!model || a.model === model));
}

export const passed = (xs: BenchAnswer[]) => xs.filter((a) => OUTCOME_PASS[a.outcome]).length;

/** Models with answers on record, in registry order (maker, then tier), never ranked. */
export function modelsOnRecord() {
  const ids = new Set((BENCH?.answers ?? []).map((a) => a.model));
  return MODELS.filter((m) => ids.has(m.id));
}

export function ranAt(model: string): string | undefined {
  return BENCH?.modelRanAt?.[model] ?? BENCH?.ranAt;
}

export function fmtDate(iso?: string): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

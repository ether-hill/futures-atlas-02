import { BENCH } from "@/data/already-known/bench";
import { CASES } from "@/data/already-known/cases";
import { EVIDENCE, EVIDENCE_OBSERVED, PLACE } from "@/data/already-known/evidence";
import { OBSERVED } from "@/data/already-known/observed";
import type { BenchKind } from "@/data/already-known/types";

const clean = (t: string) => t.replace(/\*\*|__/g, "").replace(/\s+/g, " ").trim();

export interface EvidenceQuote {
  model: string; // model id, for the logo
  modelLabel?: string; // overrides the registry label (an app capture)
  quote: string;
  kind: BenchKind | "app";
  screenshot?: string;
}

export interface EvidenceSiteCard {
  caseSlug: string;
  site: string;
  place: string;
  truth: string;
  quotes: EvidenceQuote[];
}

/** Problems with the evidence list; empty when every quote is still in its answer. */
export function evidenceProblems(): string[] {
  const out: string[] = [];
  for (const s of EVIDENCE) {
    if (!CASES.some((c) => c.slug === s.caseSlug)) out.push(`evidence site "${s.caseSlug}" is not a case`);
    if (!PLACE[s.caseSlug]) out.push(`evidence site "${s.caseSlug}" has no PLACE`);
    if (!s.truth) out.push(`evidence site "${s.caseSlug}" has no truth line`);
    const seen = new Set<string>();
    for (const e of s.quotes) {
      const tag = `evidence ${s.caseSlug}/${e.model}/${e.kind}#${e.sample}`;
      if (seen.has(e.model)) out.push(`${tag}: a second quote from the same model`);
      seen.add(e.model);
      if (/re-?discover/i.test(e.quote)) out.push(`${tag}: "rediscovered" does not belong on the evidence page`);
      const a = (BENCH?.answers ?? []).find(
        (x) => x.caseSlug === s.caseSlug && x.model === e.model && (x.kind ?? "who") === e.kind && x.sample === e.sample,
      );
      if (!a) out.push(`${tag}: no such stored answer`);
      else if (a.outcome !== "repeats") out.push(`${tag}: answer is now scored "${a.outcome}", not "repeats"`);
      else if (!a.hits.framing.some((f) => clean(f) === e.quote)) out.push(`${tag}: quote is not one of the answer's framing sentences`);
    }
  }
  for (const id of EVIDENCE_OBSERVED) {
    const o = OBSERVED.find((x) => x.id === id);
    if (!o) out.push(`evidence observation "${id}" is not in observed.ts`);
    else if (!EVIDENCE.some((s) => s.caseSlug === o.caseSlug)) out.push(`evidence observation "${id}" has no site card`);
  }
  return out;
}

export function evidenceSites(): EvidenceSiteCard[] {
  return EVIDENCE.map((s) => {
    const c = CASES.find((x) => x.slug === s.caseSlug)!;
    const app: EvidenceQuote[] = OBSERVED.filter((o) => EVIDENCE_OBSERVED.includes(o.id) && o.caseSlug === s.caseSlug).map((o) => ({
      model: "claude-opus-5-5",
      modelLabel: o.assistant,
      quote: o.framing,
      kind: "app",
      screenshot: o.image,
    }));
    return {
      caseSlug: s.caseSlug,
      site: c.site,
      place: PLACE[s.caseSlug]!,
      truth: s.truth,
      quotes: [...app, ...s.quotes.map((q) => ({ model: q.model, quote: q.quote, kind: q.kind }))],
    };
  });
}

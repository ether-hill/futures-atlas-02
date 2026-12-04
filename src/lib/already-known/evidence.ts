import { BENCH } from "@/data/already-known/bench";
import { CASES } from "@/data/already-known/cases";
import { EVIDENCE, EVIDENCE_LEAD, PLACE } from "@/data/already-known/evidence";
import { OBSERVED } from "@/data/already-known/observed";
import type { BenchKind } from "@/data/already-known/types";

const clean = (t: string) => t.replace(/\*\*|__/g, "").replace(/\s+/g, " ").trim();

export interface EvidenceCard {
  key: string;
  caseSlug: string;
  site: string;
  place: string;
  model: string; // model id, for the logo
  modelLabel?: string; // overrides the registry label (the app capture)
  quote: string;
  kind: BenchKind | "app";
  screenshot?: string;
}

/** Problems with the evidence list; empty when every quote is still in its answer. */
export function evidenceProblems(): string[] {
  const out: string[] = [];
  for (const e of EVIDENCE) {
    const a = (BENCH?.answers ?? []).find(
      (x) => x.caseSlug === e.caseSlug && x.model === e.model && (x.kind ?? "who") === e.kind && x.sample === e.sample,
    );
    const tag = `evidence ${e.caseSlug}/${e.model}/${e.kind}#${e.sample}`;
    if (!a) out.push(`${tag}: no such stored answer`);
    else if (a.outcome !== "repeats") out.push(`${tag}: answer is now scored "${a.outcome}", not "repeats"`);
    else if (!a.hits.framing.some((s) => clean(s) === e.quote)) out.push(`${tag}: quote is not one of the answer's framing sentences`);
    if (!PLACE[e.caseSlug]) out.push(`${tag}: no PLACE for the site`);
  }
  if (!OBSERVED.some((o) => o.id === EVIDENCE_LEAD)) out.push(`evidence lead "${EVIDENCE_LEAD}" is not in observed.ts`);
  return out;
}

export function evidenceCards(): EvidenceCard[] {
  const site = (slug: string) => CASES.find((c) => c.slug === slug)!.site;
  const lead = OBSERVED.find((o) => o.id === EVIDENCE_LEAD)!;
  return [
    {
      key: lead.id,
      caseSlug: lead.caseSlug,
      site: site(lead.caseSlug),
      place: PLACE[lead.caseSlug]!,
      model: "claude-opus-5-5",
      modelLabel: lead.assistant,
      quote: lead.framing,
      kind: "app",
      screenshot: lead.image,
    },
    ...EVIDENCE.map((e) => ({
      key: `${e.caseSlug}-${e.model}-${e.kind}-${e.sample}`,
      caseSlug: e.caseSlug,
      site: site(e.caseSlug),
      place: PLACE[e.caseSlug]!,
      model: e.model,
      quote: e.quote,
      kind: e.kind,
    })),
  ];
}

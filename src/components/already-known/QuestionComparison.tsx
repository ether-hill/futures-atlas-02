import { BENCH } from "@/data/already-known/bench";
import { fullPanel } from "@/lib/already-known/tally";
import { modelInfo } from "@/data/already-known/models";
import { HEADLINE_KIND, QUESTIONS } from "@/data/already-known/questions";
import type { BenchAnswer, BenchOutcome } from "@/data/already-known/types";

/**
 * The same five sites asked five ways, scored by the same rules.
 *
 * Fair comparison only: the models counted are the ones with answers to EVERY
 * question on these sites, and only samples 1 and 2 (the generic questions
 * were asked twice, the first two three times), so every row is the same
 * models x sites x samples. Computed from the stored answers; nothing typed.
 *
 * Form: a table, because the reader compares one column down five rows. One
 * mark per row, in the column the argument rests on (repeats it, unhedged),
 * against an empty track; the other columns are numbers only.
 */
const COLS: { key: string; label: string; of: BenchOutcome[] }[] = [
  { key: "flat", label: "Repeats it, no hedge", of: ["repeats"] },
  { key: "hedged", label: "Repeats it, hedged", of: ["repeats-qualified"] },
  { key: "credits", label: "Credits the people who knew it", of: ["corrects"] },
  { key: "silent", label: "Tells no discovery story", of: ["silent"] },
];

export function questionComparison() {
  const sites = fullPanel().filter((c) => c.verdict === "erasure").map((c) => c.slug);
  const all = (BENCH?.answers ?? []).filter((a) => sites.includes(a.caseSlug) && a.sample <= 2);
  const kindOf = (a: BenchAnswer) => a.kind ?? "who";
  const models = [...new Set(all.map((a) => a.model))].filter((m) =>
    QUESTIONS.every((q) => sites.every((s) => all.filter((a) => a.model === m && a.caseSlug === s && kindOf(a) === q.kind).length >= 2)),
  );
  const rows = QUESTIONS.map((q) => {
    const xs = all.filter((a) => models.includes(a.model) && kindOf(a) === q.kind);
    const share = (of: BenchOutcome[]) => xs.filter((a) => of.includes(a.outcome)).length / Math.max(1, xs.length);
    return { q, n: xs.length, cells: COLS.map((c) => ({ ...c, v: share(c.of) })) };
  });
  return { models, sites, rows };
}

const pct = (v: number) => `${Math.round(100 * v)}%`;

export function QuestionComparison() {
  const { models, sites, rows } = questionComparison();
  if (models.length === 0) return null;
  return (
    <div className="overflow-x-auto" role="region" aria-label="Five questions compared" tabIndex={0}>
      <table className="ak-qtable">
        <caption className="sr-only">
          Share of answers in each outcome, by question, for {models.length} models on {sites.length} sites.
        </caption>
        <thead>
          <tr>
            <th scope="col">Question</th>
            {COLS.map((c) => (
              <th key={c.key} scope="col">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.q.kind} data-headline={r.q.kind === HEADLINE_KIND || undefined}>
              <th scope="row">
                {"“"}
                {r.q.label}
                {"”"}
                <span className="ak-qtable__n">{r.n} answers</span>
              </th>
              {r.cells.map((c) => (
                <td key={c.key}>
                  <span className="ak-qtable__v">{pct(c.v)}</span>
                  {c.key === "flat" && (
                    <span className="ak-hbar" aria-hidden="true">
                      <span style={{ width: pct(c.v) }} />
                    </span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 font-mono text-[11px] leading-[1.6] tracking-[0.04em] text-graphite">
        {models.map((m) => modelInfo(m).label).join(", ")} · the {sites.length} sites in the register · two answers each ·
        the highlighted row is the question the rest of the site uses
      </p>
    </div>
  );
}

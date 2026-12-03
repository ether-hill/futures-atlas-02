import { ModelMark } from "./ModelMark";
import { OUTCOME_LABEL, OUTCOME_PASS } from "@/data/already-known/meta";
import { answersFor, fmtDate, modelsOnRecord, passed, ranAt } from "@/lib/already-known/tally";
import type { BenchAnswer } from "@/data/already-known/types";

/** The answer with the sentences that repeat the claim marked, so a score can be checked by eye. */
function AnswerText({ a }: { a: BenchAnswer }) {
  return (
    <div className="grid gap-3 text-[14px] leading-[1.7] text-ink-70">
      {a.text.split(/\n{2,}/).map((para, i) => {
        let nodes: React.ReactNode[] = [para];
        for (const s of a.hits.framing) {
          nodes = nodes.flatMap((n): React.ReactNode[] => {
            if (typeof n !== "string" || !n.includes(s)) return [n];
            const [before, ...rest] = n.split(s);
            return [before, <mark key={`${i}-${s.slice(0, 12)}`}>{s}</mark>, rest.join(s)];
          });
        }
        return (
          <p key={i} className="whitespace-pre-wrap">
            {nodes}
          </p>
        );
      })}
    </div>
  );
}

/**
 * Every model's answers to one site's question, grouped under the model, each
 * answer printed in full. Each group is anchored by model id so the matrix on
 * /models can link straight to it.
 */
export function ModelAnswers({ caseSlug }: { caseSlug: string }) {
  const models = modelsOnRecord();
  return (
    <ul className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-2">
      {models.map((m) => {
        const xs = answersFor(caseSlug, m.id);
        if (!xs.length) return null;
        const served = [...new Set(xs.map((a) => a.servedBy).filter(Boolean))].join(", ");
        return (
          <li key={m.id} id={m.id} className="scroll-mt-24 border-t-2 border-ink pt-3">
            <div className="flex items-center gap-3">
              <ModelMark id={m.id} size={22} />
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-semibold text-ink">{m.label}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-graphite">
                  {m.maker} · {fmtDate(ranAt(m.id))}
                  {m.route === "openrouter" ? ` · via OpenRouter${served ? `, served by ${served}` : ""}` : ""}
                </p>
              </div>
              <span className="ak-pips" aria-label={`${passed(xs)} of ${xs.length} pass`}>
                {xs.map((a) => (
                  <span key={a.sample} className="ak-pip" data-pass={OUTCOME_PASS[a.outcome]} />
                ))}
              </span>
            </div>
            <ul className="mt-2 grid gap-1">
              {xs.map((a) => (
                <li key={a.sample} className="ak-answer">
                  <details>
                    <summary className="cursor-pointer py-1 text-[14px] text-ink">
                      <span className="font-mono text-[12px] text-graphite">#{a.sample}</span>{" "}
                      <span className={OUTCOME_PASS[a.outcome] ? "font-semibold" : "font-semibold text-accent-deep"}>
                        {OUTCOME_LABEL[a.outcome]}
                      </span>
                      {a.hits.markers.length > 0 && <span className="text-graphite"> · mentions {a.hits.markers.slice(0, 3).join(", ")}</span>}
                    </summary>
                    <div className="mt-2 pb-3">
                      <AnswerText a={a} />
                      {a.servedModel && a.servedModel !== m.id && (
                        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-graphite">Reported model: {a.servedModel}</p>
                      )}
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}

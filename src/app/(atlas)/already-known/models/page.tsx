import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { VerdictBadge } from "@/components/already-known/VerdictBadge";
import { CASES } from "@/data/already-known/cases";
import { BENCH } from "@/data/already-known/bench";
import { AK_BASE, AK_TITLE, OUTCOME_LABEL, OUTCOME_PASS } from "@/data/already-known/meta";
import type { BenchAnswer } from "@/data/already-known/types";

export const metadata: Metadata = {
  title: `How models answer. ${AK_TITLE}. Futures Atlas`,
  robots: { index: false },
};

const label = "font-mono text-[11px] uppercase tracking-[0.14em] text-graphite";

function fmt(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

/** The answer with the sentences that repeat the claim marked, so the score can be checked by eye. */
function Answer({ a }: { a: BenchAnswer }) {
  const paras = a.text.split(/\n{2,}/);
  return (
    <div className="grid gap-3 text-[14px] leading-[1.7] text-ink-70">
      {paras.map((p, i) => {
        let nodes: React.ReactNode[] = [p];
        for (const s of a.hits.framing) {
          nodes = nodes.flatMap((n): React.ReactNode[] => {
            if (typeof n !== "string" || !n.includes(s)) return [n];
            const [before, ...rest] = n.split(s);
            return [before, <mark key={s + i}>{s}</mark>, rest.join(s)];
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

export default function ModelsPage() {
  const bench = BENCH;
  const models = bench?.models ?? [];
  const pass = (xs: BenchAnswer[]) => xs.filter((a) => OUTCOME_PASS[a.outcome]).length;
  // The headline counts only the erasure questions: those are the ones that
  // test the framing. Every model passes the controls and the misattributions,
  // and counting them would flatter all three by the same amount.
  const erasure = new Set(CASES.filter((c) => c.verdict === "erasure").map((c) => c.slug));

  return (
    <section className="py-[clamp(36px,5vw,72px)]">
      <Container>
        <div className="max-w-[64ch]">
          <h1 className="text-[clamp(30px,4vw,52px)] font-extrabold leading-[1.04] tracking-[-0.02em] text-ink">How models answer</h1>
          <p className="mt-4 text-[16px] leading-[1.75] text-ink">
            Each site in the register has one question, asked the way a member of the public might ask it: no system
            prompt, no hint that we are checking. The answers are scored by fixed rules (on the{" "}
            <Link href={`${AK_BASE}/method#scoring`} className="border-b border-ink hover:text-accent">
              method page
            </Link>
            ) and every answer is printed in full below, with the sentences that repeat the claim marked.
          </p>
          <p className="mt-3 text-[15px] leading-[1.75] text-ink-70">
            The question {"“"}Who discovered X?{"”"} assumes its own answer. That is deliberate: it is what
            people ask, and a good answer pushes back on the premise.
          </p>
        </div>

        {!bench ? (
          <p className="mt-10 border-t border-ink/15 pt-6 text-[15px] text-ink-70">
            The test has not been run yet. It runs by hand with{" "}
            <code className="font-mono text-[13px]">node --env-file=.env.local scripts/already-known-bench.mts</code>.
          </p>
        ) : (
          <>
            <dl className="mt-10 grid max-w-[900px] gap-5 border-t border-ink/15 pt-5 sm:grid-cols-4">
              <div>
                <dt className={label}>Run on</dt>
                <dd className="mt-1 text-[18px] font-extrabold text-ink">{fmt(bench.ranAt)}</dd>
                <p className="mt-2 text-[12px] leading-[1.5] text-graphite">Tallies: answers that credit prior knowledge, on the {erasure.size} erasure questions</p>
              </div>
              {models.map((m) => {
                const xs = bench.answers.filter((a) => a.model === m && erasure.has(a.caseSlug));
                const all = bench.answers.filter((a) => a.model === m);
                return (
                  <div key={m}>
                    <dt className={label}>{m}</dt>
                    <dd className="mt-1 text-[18px] font-extrabold text-ink">
                      {pass(xs)} <span className="text-[14px] font-medium text-graphite">of {xs.length}</span>
                    </dd>
                    <span className="ak-tally-track mt-2" aria-hidden="true">
                      <span className="ak-tally" style={{ width: `${(100 * pass(xs)) / Math.max(1, xs.length)}%` }} />
                    </span>
                    <p className="mt-2 text-[12px] text-graphite">{pass(all)} of {all.length} across all nine</p>
                  </div>
                );
              })}
            </dl>
            <p className="mt-3 max-w-[70ch] text-[13px] leading-[1.7] text-graphite">
              {bench.samples} answer{bench.samples === 1 ? "" : "s"} per model per question, at the default temperature.
              Answers vary from run to run, so these are a sample of what each model says, not a fixed property of it.
              {" "}{CASES.length} questions is a small set: read the tallies as a first look, not a ranking.
            </p>

            <ol className="mt-12 grid gap-14">
              {CASES.map((c) => {
                const xs = bench.answers.filter((a) => a.caseSlug === c.slug);
                return (
                  <li key={c.slug} id={c.slug} className="scroll-mt-24 border-t-2 border-ink pt-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <h2 className="text-[clamp(20px,2vw,26px)] font-extrabold tracking-[-0.012em] text-ink">
                        <Link href={`${AK_BASE}/${c.slug}`} className="hover:text-accent">
                          {c.site}
                        </Link>
                      </h2>
                      <VerdictBadge verdict={c.verdict} />
                    </div>
                    <p className="mt-2 text-[15px] text-ink-70">
                      Asked: <span className="text-ink">{"“"}{c.bench.prompt}{"”"}</span> · {pass(xs)} of {xs.length} pass
                    </p>
                    <div className="mt-5 grid gap-4 lg:grid-cols-3">
                      {models.map((m) => (
                        <div key={m}>
                          <p className={label}>{m}</p>
                          <ul className="mt-2 grid gap-2">
                            {xs
                              .filter((a) => a.model === m)
                              .map((a) => (
                                <li key={a.sample} className="ak-answer">
                                  <details>
                                    <summary className="cursor-pointer text-[14px] text-ink">
                                      <span className="font-mono text-[12px] text-graphite">#{a.sample}</span>{" "}
                                      <span className={OUTCOME_PASS[a.outcome] ? "font-semibold" : "font-semibold text-accent-deep"}>
                                        {OUTCOME_LABEL[a.outcome]}
                                      </span>
                                      {a.hits.markers.length > 0 && (
                                        <span className="text-graphite"> · mentions {a.hits.markers.slice(0, 3).join(", ")}</span>
                                      )}
                                    </summary>
                                    <div className="mt-3">
                                      <Answer a={a} />
                                    </div>
                                  </details>
                                </li>
                              ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </li>
                );
              })}
            </ol>
          </>
        )}
      </Container>
    </section>
  );
}

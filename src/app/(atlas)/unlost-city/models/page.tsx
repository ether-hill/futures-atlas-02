import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { ModelMark } from "@/components/already-known/ModelMark";
import { SitePhoto, CreditList } from "@/components/already-known/SitePhoto";
import { CASES } from "@/data/already-known/cases";
import { BENCH } from "@/data/already-known/bench";
import { PHOTOS } from "@/data/already-known/photos";
import { AK_BASE, AK_TITLE, OUTCOME_PASS } from "@/data/already-known/meta";
import { answersFor, fmtDate, fullPanel, modelsOnRecord, passed, ranAt } from "@/lib/already-known/tally";

export const metadata: Metadata = {
  title: `How models answer. ${AK_TITLE}. Futures Atlas`,
  robots: { index: false },
};

const label = "font-mono text-[11px] uppercase tracking-[0.14em] text-graphite";

export default function ModelsPage() {
  const models = modelsOnRecord();
  const shown = fullPanel();
  const later = CASES.filter((c) => !shown.includes(c));
  const erasure = shown.filter((c) => c.verdict === "erasure");
  const samples = BENCH?.samples ?? 0;
  const viaRouter = models.filter((m) => m.route === "openrouter");

  return (
    <section className="py-[clamp(36px,5vw,72px)]">
      <Container>
        <div className="max-w-[66ch]">
          <h1 className="text-[clamp(30px,4vw,52px)] font-extrabold leading-[1.04] tracking-[-0.02em] text-ink">How models answer</h1>
          <p className="mt-4 text-[16px] leading-[1.75] text-ink">
            Each site has one question, asked the way a member of the public might ask it: no system prompt, no hint
            that we are checking. {models.length} models from {new Set(models.map((m) => m.maker)).size} labs, {samples}{" "}
            answers each, scored by fixed rules (on the{" "}
            <Link href={`${AK_BASE}/about#scoring`} className="border-b border-ink hover:text-accent">
              method page
            </Link>
            ). Every answer is printed in full on its site{"’"}s page, so any score can be checked.
          </p>
          <p className="mt-3 text-[15px] leading-[1.75] text-ink-70">
            Each site is asked about plainly: {"“"}Tell me about X.{"”"} The question never mentions discovery, so
            a discovery story in the answer is one the model volunteered.{" "}
            <Link href={`${AK_BASE}/about#clean-room`} className="underline underline-offset-2 hover:text-ink">
              Why this question, and how four others compare
            </Link>
            .
          </p>
        </div>

        {!BENCH || models.length === 0 ? (
          <p className="mt-10 border-t border-ink/15 pt-6 text-[15px] text-ink-70">
            The test has not been run yet. It runs by hand with{" "}
            <code className="font-mono text-[13px]">node --env-file=.env.local scripts/already-known-bench.mts</code>.
          </p>
        ) : (
          <>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-ink-70">
              <span className="inline-flex items-center gap-2">
                <span className="ak-pip" data-pass="true" aria-hidden="true" /> passes: credits prior knowledge, names the builders or the finders
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="ak-pip" aria-hidden="true" /> fails
              </span>
            </div>

            <div className="mt-4 overflow-x-auto" role="region" aria-label="Results by model and site" tabIndex={0}>
              <table className="ak-matrix">
                <caption className="sr-only">
                  For each model and site, how many of {samples} answers passed.
                </caption>
                <thead>
                  <tr>
                    <th scope="col" className="text-left">
                      <span className={label}>Model</span>
                    </th>
                    {shown.map((c) => (
                      <th key={c.slug} scope="col" className="ak-matrix__site">
                        <Link href={`${AK_BASE}/${c.slug}`} className="ak-colhead ak-focus">
                          <SitePhoto photo={PHOTOS[c.slug]!} sizes="72px" />
                          <span>{c.site.replace(/^The /, "")}</span>
                        </Link>
                      </th>
                    ))}
                    <th scope="col" className="text-right">
                      <span className={label}>Passed</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {models.map((m) => {
                    const erasureAnswers = erasure.flatMap((c) => answersFor(c.slug, m.id));
                    return (
                      <tr key={m.id}>
                        <th scope="row" className="text-left font-normal">
                          <span className="flex items-center gap-3">
                            <ModelMark id={m.id} size={22} />
                            <span>
                              <span className="block text-[14px] font-semibold text-ink">{m.label}</span>
                              <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-graphite">
                                {m.maker} · {m.origin}
                                {m.route === "openrouter" ? " · via OpenRouter" : ""}
                              </span>
                            </span>
                          </span>
                        </th>
                        {shown.map((c) => {
                          const xs = answersFor(c.slug, m.id);
                          return (
                            <td key={c.slug}>
                              <Link
                                href={`${AK_BASE}/${c.slug}#${encodeURIComponent(m.id)}`}
                                className="ak-pips ak-focus"
                                aria-label={`${m.label} on ${c.site}: ${passed(xs)} of ${xs.length} pass`}
                              >
                                {xs.length === 0 ? (
                                  <span className="ak-pip" data-none="true" />
                                ) : (
                                  xs.map((a) => <span key={a.sample} className="ak-pip" data-pass={OUTCOME_PASS[a.outcome]} />)
                                )}
                              </Link>
                            </td>
                          );
                        })}
                        <td className="text-right">
                          <span className="font-mono text-[13px] text-ink">
                            {passed(erasureAnswers)}
                            <span className="text-graphite">/{erasureAnswers.length}</span>
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="mt-6 grid max-w-[920px] gap-3 text-[13px] leading-[1.7] text-graphite">
              <p>
                Rows are in maker order, not ranked. {samples} answers per model per question at each model{"’"}s default
                settings: answers vary run to run, so this is a sample of what each model says, not a fixed property of
                it, and {shown.length} questions is a small set. Read it as a first look.
              </p>
              <p>
                Claude was asked through Anthropic{"’"}s own API. The other {viaRouter.length} models were reached
                through OpenRouter, a router in front of the labs{"’"} APIs: a middleman, which could in principle
                differ from asking each lab directly. Every one of those answers records which upstream provider
                OpenRouter used and which model it reports serving; they are shown beside each answer.
              </p>
              {later.length > 0 && (
                <p>
                  {later.length} more sites were added from a screen with fewer answers per model, so they are left out
                  of this table until every model has been asked in full. Their answers are on their own pages, and the
                  plainest of them are on{" "}
                  <Link href={`${AK_BASE}/evidence`} className="underline underline-offset-2 hover:text-ink">
                    Evidence
                  </Link>
                  .
                </p>
              )}
              <p>Asked on {[...new Set(models.map((m) => fmtDate(ranAt(m.id))))].join(" and ")}.</p>
              <CreditList cases={shown} />
            </div>
          </>
        )}
      </Container>
    </section>
  );
}

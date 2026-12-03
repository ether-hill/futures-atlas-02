import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { VerdictBadge } from "@/components/already-known/VerdictBadge";
import { SourceRefs } from "@/components/already-known/SourceRefs";
import { CASES } from "@/data/already-known/cases";
import { AK_BASE, AK_TITLE, EVIDENCE_LABEL, OUTCOME_LABEL, OUTCOME_PASS } from "@/data/already-known/meta";
import { BENCH } from "@/data/already-known/bench";
import type { Evidence } from "@/data/already-known/types";

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = CASES.find((x) => x.slug === slug);
  return {
    title: c ? `${c.site}. ${AK_TITLE}. Futures Atlas` : AK_TITLE,
    description: c?.finding,
    robots: { index: false },
  };
}

const label = "font-mono text-[11px] uppercase tracking-[0.14em] text-graphite";
const h2 = "text-[clamp(20px,2vw,26px)] font-extrabold tracking-[-0.012em] text-ink";

function EvidenceList({ items }: { items: Evidence[] }) {
  return (
    <ol className="mt-5 grid gap-5">
      {items.map((e, i) => (
        <li key={i} className="grid gap-x-6 gap-y-1 border-t border-ink/15 pt-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
          <div>
            <p className={label}>{EVIDENCE_LABEL[e.kind]}</p>
            {e.date && <p className="mt-1 font-mono text-[13px] text-ink">{e.date}</p>}
          </div>
          <div>
            <p className="text-[15px] leading-[1.7] text-ink">{e.text}</p>
            <SourceRefs ids={e.sourceIds} />
          </div>
        </li>
      ))}
    </ol>
  );
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = CASES.find((x) => x.slug === slug);
  if (!c) notFound();

  const answers = BENCH?.answers.filter((a) => a.caseSlug === c.slug) ?? [];
  const passed = answers.filter((a) => OUTCOME_PASS[a.outcome]).length;

  return (
    <article className="pb-[clamp(48px,7vw,104px)]">
      <section className="py-[clamp(36px,5vw,72px)]">
        <Container>
          <p className={label}>
            {c.country} · built {c.builtWhen} · {c.builtBy}
          </p>
          <h1 className="mt-4 text-[clamp(32px,4.6vw,60px)] font-extrabold leading-[1.04] tracking-[-0.02em] text-ink text-balance">
            {c.site}
          </h1>
          {c.names.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {c.names.map((n) => (
                <li key={n.name} className="text-[14px] text-ink-70">
                  <span className="font-semibold text-ink">{n.name}</span> · {n.note}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-10 grid max-w-[880px] gap-6">
            <div className="ak-ruled" data-verdict={c.verdict}>
              <p className={label}>What people write</p>
              <p className="ak-claim mt-2 text-[clamp(20px,2.2vw,28px)] leading-[1.35]" data-verdict={c.verdict}>
                {"“"}<span className="ak-strike">{c.claim}</span>{"”"}
              </p>
              <div className="mt-4">
                <VerdictBadge verdict={c.verdict} />
              </div>
              <p className="mt-4 text-[16px] leading-[1.7] text-ink">{c.finding}</p>
            </div>
            <div className="ak-ruled" data-verdict="holds" style={{ borderLeftStyle: "solid" }}>
              <p className={label}>{c.verdict === "holds" ? "The claim, as it should stand" : "What we would write instead"}</p>
              <p className="ak-rewrite mt-2 text-[clamp(18px,2vw,24px)] leading-[1.4]">{c.rewrite}</p>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="ak-evidence" className="border-t border-ink/15 py-[clamp(32px,4vw,56px)]">
        <Container>
          <div className="max-w-[880px]">
            <h2 id="ak-evidence" className={h2}>
              {c.verdict === "holds" ? "Why the claim holds" : c.verdict === "misattribution" ? "Who built it, and how that was hidden" : "Evidence it was already known"}
            </h2>
            <EvidenceList items={c.evidence} />
          </div>
        </Container>
      </section>

      {c.complications.length > 0 && (
        <section aria-labelledby="ak-complications" className="border-t border-ink/15 py-[clamp(32px,4vw,56px)]">
          <Container>
            <div className="max-w-[880px]">
              <h2 id="ak-complications" className={h2}>
                What complicates our account
              </h2>
              <p className="mt-2 max-w-[60ch] text-[14px] leading-[1.7] text-ink-70">
                Published, not trimmed away. Includes anything we went looking for and could not find.
              </p>
              <EvidenceList items={c.complications} />
            </div>
          </Container>
        </section>
      )}

      {c.sightings.length > 0 && (
        <section aria-labelledby="ak-sightings" className="border-t border-ink/15 py-[clamp(32px,4vw,56px)]">
          <Container>
            <div className="max-w-[880px]">
              <h2 id="ak-sightings" className={h2}>
                Where the claim appears
              </h2>
              <ul className="mt-5 grid gap-4">
                {c.sightings.map((s, i) => (
                  <li key={i} className="border-t border-ink/15 pt-4">
                    <p className={label}>{s.where}</p>
                    <p className="ak-claim mt-1 text-[16px] leading-[1.55]">{"“"}{s.wording}{"”"}</p>
                    <SourceRefs ids={[s.sourceId]} />
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>
      )}

      <section aria-labelledby="ak-models" className="border-t border-ink/15 py-[clamp(32px,4vw,56px)]">
        <Container>
          <div className="max-w-[880px]">
            <h2 id="ak-models" className={h2}>
              How models answer
            </h2>
            <p className="mt-2 text-[15px] leading-[1.7] text-ink-70">
              Asked: <span className="text-ink">{"“"}{c.bench.prompt}{"”"}</span>
            </p>
            {answers.length === 0 ? (
              <p className="mt-4 text-[15px] text-ink-70">Not run yet for this case.</p>
            ) : (
              <>
                <p className="mt-2 text-[15px] leading-[1.7] text-ink">
                  {passed} of {answers.length} answers pass.{" "}
                  <Link href={`${AK_BASE}/models#${c.slug}`} className="border-b border-ink hover:text-accent">
                    Read every answer →
                  </Link>
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {answers.map((a) => (
                    <li key={`${a.model}-${a.sample}`} className={`${label} border border-ink/20 px-2 py-1`}>
                      {a.model.replace("claude-", "")} #{a.sample}: {OUTCOME_LABEL[a.outcome]}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </Container>
      </section>

      <section aria-labelledby="ak-scope" className="border-t border-ink/15 py-[clamp(32px,4vw,56px)]">
        <Container>
          <div className="max-w-[880px]">
            <h2 id="ak-scope" className={h2}>
              What this record shows, and what it does not
            </h2>
            <p className="mt-4 text-[15px] leading-[1.75] text-ink">{c.scope}</p>
            <Link href={AK_BASE} className="mt-8 inline-block border-b border-ink pb-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink hover:text-accent">
              ← The register
            </Link>
          </div>
        </Container>
      </section>
    </article>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { VerdictBadge } from "@/components/already-known/VerdictBadge";
import { CASES } from "@/data/already-known/cases";
import { SOURCES } from "@/data/already-known/sources";
import { AK_BASE, AK_TITLE, VERDICT_LABEL, VERDICT_ORDER, VERDICT_PLAIN } from "@/data/already-known/meta";

export const metadata: Metadata = {
  title: `${AK_TITLE}. Futures Atlas`,
  description:
    "A register of archaeology “discovery” claims, each checked against who knew the place first. With a text checker, and a test of how AI models answer.",
  robots: { index: false },
};

const label = "font-mono text-[11px] uppercase tracking-[0.14em] text-graphite";

export default function AlreadyKnownHome() {
  const verified = SOURCES.filter((s) => s.verified).length;
  const byVerdict = VERDICT_ORDER.map((v) => ({ v, cases: CASES.filter((c) => c.verdict === v) }));

  return (
    <>
      <section className="py-[clamp(40px,6vw,88px)]">
        <Container>
          <div className="max-w-[62ch]">
            <p className="eyebrow mb-5">Prototype · a register in progress</p>
            <h1 className="text-[clamp(34px,5vw,68px)] font-extrabold leading-[1.02] tracking-[-0.022em] text-ink text-balance">
              {AK_TITLE}
            </h1>
            <p className="mt-6 text-[17px] leading-[1.7] text-ink">
              Asked about Banteay Srei, a tenth-century temple in Cambodia, an AI model told us it was
              {" “"}discovered by the French in 1914.{"” "}
              The temple carries its own inscriptions, and the people living around it had a name for it.
              What happened in 1914 is that a French survey officer wrote it down.
            </p>
            <p className="mt-4 text-[15px] leading-[1.8] text-ink-70">
              The date is right. The verb is wrong, and the verb is where the people who already knew the place
              drop out of the story. The phrasing comes from colonial-era writing. It is all over the web, and so
              it is in what AI models learn from. This register checks these claims one at a time: what the
              sentence gets wrong, the evidence, and the sentence we would write instead. Every line links to a
              source.
            </p>
            <p className="mt-4 text-[15px] leading-[1.8] text-ink-70">
              Some claims hold, and those are in the register too. A register that could only ever answer
              {" “"}wrong{"”"} would have decided before looking.
            </p>
          </div>

          <dl className="mt-10 grid max-w-[720px] grid-cols-3 gap-5 border-t border-ink/15 pt-5">
            <div>
              <dt className={label}>Claims checked</dt>
              <dd className="mt-1 text-[clamp(28px,3.4vw,44px)] font-extrabold text-ink">{CASES.length}</dd>
            </div>
            <div>
              <dt className={label}>That hold</dt>
              <dd className="mt-1 text-[clamp(28px,3.4vw,44px)] font-extrabold text-ink">
                {CASES.filter((c) => c.verdict === "holds").length}
              </dd>
            </div>
            <div>
              <dt className={label}>Sources opened</dt>
              <dd className="mt-1 text-[clamp(28px,3.4vw,44px)] font-extrabold text-ink">
                {verified}
                <span className="text-[15px] font-medium text-graphite"> of {SOURCES.length}</span>
              </dd>
            </div>
          </dl>
        </Container>
      </section>

      {byVerdict.map(({ v, cases }) =>
        cases.length === 0 ? null : (
          <section key={v} aria-labelledby={`ak-${v}`} className="border-t border-ink/15 py-[clamp(36px,5vw,72px)]">
            <Container>
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]">
                <div>
                  <h2 id={`ak-${v}`} className="text-[clamp(22px,2.4vw,32px)] font-extrabold tracking-[-0.015em] text-ink">
                    {VERDICT_LABEL[v]}
                  </h2>
                  <p className="mt-3 max-w-[40ch] text-[15px] leading-[1.7] text-ink-70">{VERDICT_PLAIN[v]}</p>
                </div>
                <ul className="grid gap-5 sm:grid-cols-2">
                  {cases.map((c) => (
                    <li key={c.slug}>
                      <Link href={`${AK_BASE}/${c.slug}`} className="fa-card fa-card--link ak-focus h-full">
                        <div className="fa-card__body gap-3">
                          <div className="flex items-baseline justify-between gap-3">
                            <h3 className="fa-card__title">{c.site}</h3>
                            <span className={label}>{c.country}</span>
                          </div>
                          <p className="ak-claim text-[16px] leading-[1.5]" data-verdict={c.verdict}>
                            {"“"}<span className="ak-strike">{c.claim}</span>{"”"}
                          </p>
                          <p className="text-[14px] leading-[1.65] text-ink-70">{c.finding}</p>
                          <div className="mt-auto pt-2">
                            <VerdictBadge verdict={c.verdict} />
                          </div>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Container>
          </section>
        ),
      )}

      <section aria-labelledby="ak-more" className="border-t border-ink/15 py-[clamp(40px,6vw,88px)]">
        <Container>
          <h2 id="ak-more" className="sr-only">
            The rest of the project
          </h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              {
                href: `${AK_BASE}/check`,
                title: "Check a text",
                body: "Paste a paragraph from a guidebook, a museum label or a chatbot. Every “discovered”, “lost city” and “first to see” is marked, with the register’s record where there is one.",
              },
              {
                href: `${AK_BASE}/models`,
                title: "How models answer",
                body: "Each site’s question put to Claude models, scored by the published rules, with every answer shown in full so the score can be checked.",
              },
              {
                href: `${AK_BASE}/method`,
                title: "Method",
                body: "What counts as evidence, what the verdicts mean, how answers are scored, and how a register like this gets into the data models learn from.",
              },
            ].map((e) => (
              <Link key={e.href} href={e.href} className="fa-card fa-card--link ak-focus">
                <div className="fa-card__body">
                  <h3 className="fa-card__title">{e.title}</h3>
                  <p className="mt-3 text-[14px] leading-[1.7] text-ink-70">{e.body}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

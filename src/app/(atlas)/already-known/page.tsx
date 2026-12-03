import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { SiteCard } from "@/components/already-known/SiteCard";
import { SitePhoto, CreditList } from "@/components/already-known/SitePhoto";
import { ModelMark } from "@/components/already-known/ModelMark";
import { CASES } from "@/data/already-known/cases";
import { SOURCES } from "@/data/already-known/sources";
import { PHOTOS } from "@/data/already-known/photos";
import { AK_BASE, AK_TITLE, VERDICT_LABEL, VERDICT_ORDER, VERDICT_PLAIN } from "@/data/already-known/meta";
import { modelsOnRecord } from "@/lib/already-known/tally";

export const metadata: Metadata = {
  title: `${AK_TITLE}. Futures Atlas`,
  description:
    "A register of archaeology “discovery” claims, each checked against who knew the place first. With a text checker, and a test of how AI models answer.",
  robots: { index: false },
};

const label = "font-mono text-[11px] uppercase tracking-[0.14em] text-graphite";

export default function AlreadyKnownHome() {
  const verified = SOURCES.filter((s) => s.verified).length;
  const models = modelsOnRecord();
  const makers = [...new Map(models.map((m) => [m.maker, m])).values()];

  return (
    <>
      <section className="py-[clamp(40px,6vw,88px)]">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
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
                drop out of the story. The phrasing comes from colonial-era writing, it is all over the web, and so
                it is in what AI models learn from. This register checks these claims one at a time, with every line
                linked to a source, and asks the models the same question each time.
              </p>
              <p className="mt-4 text-[15px] leading-[1.8] text-ink-70">
                Some claims hold, and those are in the register too. A register that could only ever answer
                {" “"}wrong{"”"} would have decided before looking.
              </p>
            </div>

            <div>
              <nav aria-label="The sites in the register" className="ak-mosaic">
                {CASES.map((c, i) => (
                  <Link key={c.slug} href={`${AK_BASE}/${c.slug}`} className="ak-focus">
                    <SitePhoto photo={PHOTOS[c.slug]!} sizes="(min-width: 1024px) 15vw, 33vw" eager={i < 3} />
                    <span>{c.site}</span>
                  </Link>
                ))}
              </nav>
              {/* Every photo is credited wherever it appears, the mosaic included. */}
              <CreditList cases={CASES} className="mt-3" />
            </div>
          </div>

          <dl className="mt-12 grid gap-5 border-t border-ink/15 pt-5 sm:grid-cols-4">
            <div>
              <dt className={label}>Claims checked</dt>
              <dd className="mt-1 text-[clamp(28px,3.4vw,44px)] font-extrabold text-ink">{CASES.length}</dd>
            </div>
            <div>
              <dt className={label}>That hold</dt>
              <dd className="mt-1 text-[clamp(28px,3.4vw,44px)] font-extrabold text-ink">{CASES.filter((c) => c.verdict === "holds").length}</dd>
            </div>
            <div>
              <dt className={label}>Sources opened</dt>
              <dd className="mt-1 text-[clamp(28px,3.4vw,44px)] font-extrabold text-ink">
                {verified}
                <span className="text-[15px] font-medium text-graphite"> of {SOURCES.length}</span>
              </dd>
            </div>
            <div>
              <dt className={label}>Models asked</dt>
              <dd className="mt-1 text-[clamp(28px,3.4vw,44px)] font-extrabold text-ink">{models.length}</dd>
              <dd className="mt-2 flex flex-wrap items-center gap-2.5" aria-label={makers.map((m) => m.maker).join(", ")}>
                {makers.map((m) => (
                  <ModelMark key={m.maker} id={m.id} size={18} />
                ))}
              </dd>
            </div>
          </dl>
        </Container>
      </section>

      {VERDICT_ORDER.map((v) => {
        const cases = CASES.filter((c) => c.verdict === v);
        if (!cases.length) return null;
        return (
          <section key={v} aria-labelledby={`ak-${v}`} className="border-t border-ink/15 py-[clamp(36px,5vw,72px)]">
            <Container>
              <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3">
                <h2 id={`ak-${v}`} className="text-[clamp(22px,2.4vw,32px)] font-extrabold tracking-[-0.015em] text-ink">
                  {VERDICT_LABEL[v]} <span className="font-mono text-[14px] font-medium text-graphite">· {cases.length}</span>
                </h2>
                <p className="max-w-[62ch] text-[15px] leading-[1.7] text-ink-70">{VERDICT_PLAIN[v]}</p>
              </div>
              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" style={{ gap: "clamp(24px, 2.2vw, 40px)" }}>
                {cases.map((c) => (
                  <li key={c.slug}>
                    <SiteCard c={c} />
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        );
      })}

      <section aria-labelledby="ak-more" className="border-t border-ink/15 py-[clamp(40px,6vw,88px)]">
        <Container>
          <h2 id="ak-more" className="sr-only">
            The rest of the project
          </h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              {
                href: `${AK_BASE}/models`,
                title: "How models answer",
                body: `The same question about each site put to ${models.length} models from ${makers.length} labs, scored by published rules. Every answer is on its site's page.`,
              },
              {
                href: `${AK_BASE}/check`,
                title: "Check a text",
                body: "Paste a paragraph from a guidebook, a museum label or a chatbot. Every “discovered”, “lost city” and “first to see” is marked, with the register’s record where there is one.",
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

import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { SOURCES } from "@/data/already-known/sources";
import { AK_TITLE } from "@/data/already-known/meta";

export const metadata: Metadata = {
  title: `Sources. ${AK_TITLE}. Futures Atlas`,
  robots: { index: false },
};

const label = "font-mono text-[11px] uppercase tracking-[0.14em] text-graphite";

export default function SourcesPage() {
  const verified = SOURCES.filter((s) => s.verified).length;
  const tertiary = SOURCES.filter((s) => s.tertiary).length;
  return (
    <section className="py-[clamp(36px,5vw,72px)]">
      <Container>
        <div className="max-w-[64ch]">
          <h1 className="text-[clamp(30px,4vw,52px)] font-extrabold leading-[1.04] tracking-[-0.02em] text-ink">Sources</h1>
          <p className="mt-4 text-[16px] leading-[1.75] text-ink">
            {SOURCES.length} sources. {verified} were opened and found to say what we cite them for, and each of those
            carries the line from the page that does. The rest say what is left to check.
          </p>
          <p className="mt-3 text-[15px] leading-[1.75] text-ink-70">
            {tertiary} are encyclopedia articles, used where nothing better could be opened (UNESCO and Britannica refused
            automated requests while this was compiled). They are marked, and replacing them with the scholarship they
            cite is the first job for the next round.
          </p>
        </div>

        <ol className="mt-10 grid max-w-[920px] gap-5">
          {SOURCES.map((s, i) => (
            <li key={s.id} id={s.id} className="grid scroll-mt-24 gap-x-6 gap-y-1 border-t border-ink/15 pt-4 sm:grid-cols-[3rem_minmax(0,1fr)]">
              <span className="font-mono text-[13px] text-graphite">[{i + 1}]</span>
              <div>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="ak-focus text-[15px] leading-[1.6] text-ink hover:text-accent">
                  {s.citation}
                </a>
                {s.quote && <p className="ak-claim mt-2 text-[14px] leading-[1.6]">{"“"}{s.quote}{"”"}</p>}
                <p className={`${label} mt-2`}>
                  {s.verified ? "Opened and checked" : "Not yet checked"}
                  {s.tertiary ? " · encyclopedia" : ""}
                </p>
                {s.todo && <p className="mt-1 text-[13px] leading-[1.6] text-accent-deep">To do: {s.todo}</p>}
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

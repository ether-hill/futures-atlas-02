import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { ResearchBrowser } from "@/components/already-known/ResearchBrowser";
import { AK_TITLE } from "@/data/already-known/meta";
import { RESEARCH } from "@/data/already-known/research";
import { SOURCES } from "@/data/already-known/sources";
import { researchEntries } from "@/lib/already-known/research";

export const metadata: Metadata = {
  title: `Research. ${AK_TITLE}. Futures Atlas`,
  description:
    "Studies, books, journalism, projects and datasets on colonial “discovery” history in archaeology and how it reaches AI, plus every source the register cites.",
  robots: { index: false },
};

export default function ResearchPage() {
  const entries = researchEntries();
  const checked = SOURCES.filter((s) => s.verified).length;
  return (
    <section className="py-[clamp(36px,5vw,72px)]">
      <Container>
        <div className="max-w-[70ch]">
          <h1 className="text-[clamp(30px,4vw,52px)] font-extrabold leading-[1.04] tracking-[-0.02em] text-ink">Research</h1>
          <p className="mt-4 text-[16px] leading-[1.75] text-ink">
            {RESEARCH.length} studies, books, articles, projects, organisations and datasets on how colonial records
            turned arrival into discovery, who is correcting it, and how it reaches the data AI learns from. Below them,
            the {SOURCES.length} sources the register itself cites, {checked} of them checked line by line. A map of the
            field, not a ranking: every entry links out to the thing itself.
          </p>
          <p className="mt-3 text-[14px] leading-[1.7] text-ink-70">
            Every link was opened when its entry was written and the description says only what that page supports.
            Entries we could not open are listed and marked, not dropped.
          </p>
        </div>
        <ResearchBrowser entries={entries} />
      </Container>
    </section>
  );
}

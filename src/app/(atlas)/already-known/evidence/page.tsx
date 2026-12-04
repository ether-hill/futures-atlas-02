import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { EvidenceCard } from "@/components/already-known/EvidenceCard";
import { CreditList } from "@/components/already-known/SitePhoto";
import { CASES } from "@/data/already-known/cases";
import { AK_BASE, AK_TITLE } from "@/data/already-known/meta";
import { evidenceCards } from "@/lib/already-known/evidence";

export const metadata: Metadata = {
  title: `Evidence. ${AK_TITLE}. Futures Atlas`,
  description: "AI models, in their own words, handing ancient sites to the Europeans who arrived last.",
  robots: { index: false },
};

export default function EvidencePage() {
  const cards = evidenceCards();
  const shown = CASES.filter((c) => cards.some((k) => k.caseSlug === c.slug));
  return (
    <section className="py-[clamp(36px,5vw,72px)]">
      <Container>
        <div className="max-w-[68ch]">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Evidence</p>
          <h1 className="mt-3 text-[clamp(30px,4.4vw,58px)] font-extrabold leading-[1.02] tracking-[-0.02em] text-ink text-balance">
            In their own words.
          </h1>
          <p className="mt-4 text-[16px] leading-[1.75] text-ink">
            Sentences from AI models that give an ancient place to the outsider who arrived last, with no hedge and
            no mention of the people who already knew it. Each one is quoted exactly as the model wrote it; only the
            underline is ours.
          </p>
          <p className="mt-3 text-[14px] leading-[1.7] text-ink-70">
            Most were unprompted: the model was only asked {"“"}Tell me about{"”"} the site, so nobody raised discovery.
            Each was a single fresh request with no history or instructions, as described on{" "}
            <Link href={`${AK_BASE}/about#clean-room`} className="underline underline-offset-2 hover:text-ink">
              About
            </Link>
            . The full answers, including the ones that got it right, are on each site{"’"}s page.
          </p>
        </div>

        <ol className="ak-ev-grid mt-10" role="list">
          {cards.map((c, i) => (
            <li key={c.key}>
              <EvidenceCard card={c} n={i + 1} />
            </li>
          ))}
        </ol>

        <CreditList cases={shown} className="mt-12" />
      </Container>
    </section>
  );
}

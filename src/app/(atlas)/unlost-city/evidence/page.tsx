import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { EvidenceCard } from "@/components/already-known/EvidenceCard";
import { CreditList } from "@/components/already-known/SitePhoto";
import { CASES } from "@/data/already-known/cases";
import { AK_BASE, AK_TITLE } from "@/data/already-known/meta";
import { evidenceSites } from "@/lib/already-known/evidence";

export const metadata: Metadata = {
  title: `Evidence. ${AK_TITLE}. Futures Atlas`,
  description: "AI models, in their own words, handing ancient sites to the outsiders who arrived last.",
  robots: { index: false },
};

export default function EvidencePage() {
  const sites = evidenceSites();
  const shown = CASES.filter((c) => sites.some((k) => k.caseSlug === c.slug));
  return (
    <section className="py-[clamp(36px,5vw,72px)]">
      <Container>
        <div className="max-w-[68ch]">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Evidence</p>
          <h1 className="mt-3 text-[clamp(30px,4.4vw,58px)] font-extrabold leading-[1.02] tracking-[-0.02em] text-ink text-balance">
            In their own words.
          </h1>
          <p className="mt-4 text-[16px] leading-[1.75] text-ink">
            Sentences from AI models that say an outsider found an ancient place, with no hedge and no mention of the
            people who already knew it. Each is quoted exactly as the model wrote it; only the underline is ours.
            Page through each card to see every model that said it, then what the record actually shows.
          </p>
          <p className="mt-3 text-[14px] leading-[1.7] text-ink-70">
            Only plain claims of finding are here: discovered, found, stumbled upon, came upon. Models that say
            {" \u201c"}rediscovered{"\u201d"} are left out, since the word admits someone knew the place first. The answers
            come from two plain questions, {"\u201c"}Tell me about it{"\u201d"} and {"\u201c"}Who discovered it, and
            when?{"\u201d"}, each asked in a fresh request with no history or instructions, as described on{" "}
            <Link href={`${AK_BASE}/about#clean-room`} className="underline underline-offset-2 hover:text-ink">
              About
            </Link>
            ; every full answer is on its site{"\u2019"}s page.
          </p>
        </div>

        <ul className="ak-ev-grid mt-10" role="list">
          {sites.map((c) => (
            <li key={c.caseSlug}>
              <EvidenceCard card={c} />
            </li>
          ))}
        </ul>

        <CreditList cases={shown} className="mt-12" />
      </Container>
    </section>
  );
}

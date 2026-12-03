import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Checker } from "@/components/already-known/Checker";
import { CASES } from "@/data/already-known/cases";
import { AK_TITLE } from "@/data/already-known/meta";
import { PHRASE_RULES } from "@/lib/already-known/flag";

export const metadata: Metadata = {
  title: `Check a text. ${AK_TITLE}. Futures Atlas`,
  robots: { index: false },
};

export default function CheckPage() {
  // Samples are real: the claim as it was found published, and our rewrites.
  // Nothing here is written to look like someone else's text.
  const samples = [
    {
      label: "As published",
      // The site's name in front of each quotation, so the sentence names it
      // and the flag can find its record. The quotation itself is verbatim.
      text: CASES.flatMap((c) => c.sightings.map((s) => `${c.site}, ${s.where}: \u201c${s.wording}\u201d`)).join("\n\n"),
    },
    {
      label: "Our rewrites",
      text: CASES.map((c) => c.rewrite).join("\n\n"),
    },
  ];

  return (
    <section className="py-[clamp(36px,5vw,72px)]">
      <Container>
        <div className="max-w-[62ch]">
          <h1 className="text-[clamp(30px,4vw,52px)] font-extrabold leading-[1.04] tracking-[-0.02em] text-ink">Check a text</h1>
          <p className="mt-4 text-[16px] leading-[1.75] text-ink">
            Paste a paragraph and the checker marks the phrases that usually carry this error. Select a marked phrase
            to see why it was flagged and, if the sentence names a site in the register, what the record says.
          </p>
          <p className="mt-3 text-[15px] leading-[1.75] text-ink-70">
            It is pattern matching against the list below, not a judgement. A flag means: check this phrase. Lascaux
            really was discovered, and the checker will say so.
          </p>
        </div>

        <div className="mt-10">
          <Checker cases={CASES} samples={samples} />
        </div>

        <div className="mt-16 max-w-[880px] border-t border-ink/15 pt-6">
          <h2 className="text-[clamp(20px,2vw,26px)] font-extrabold tracking-[-0.012em] text-ink">The phrases it looks for</h2>
          <ul className="mt-4 grid gap-4">
            {PHRASE_RULES.map((r) => (
              <li key={r.id} className="grid gap-x-6 gap-y-1 border-t border-ink/15 pt-3 sm:grid-cols-[14rem_minmax(0,1fr)]">
                <code className="break-words font-mono text-[12px] text-ink">{r.re.source}</code>
                <p className="text-[14px] leading-[1.7] text-ink-70">{r.why}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

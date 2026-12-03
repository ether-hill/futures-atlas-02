import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { VerdictBadge } from "@/components/already-known/VerdictBadge";
import { AK_TITLE, VERDICT_ORDER, VERDICT_PLAIN, EVIDENCE_LABEL, OUTCOME_LABEL } from "@/data/already-known/meta";
import { QUALIFIERS, FRAMING } from "@/lib/already-known/score";
import type { BenchOutcome, EvidenceKind } from "@/data/already-known/types";

export const metadata: Metadata = {
  title: `Method. ${AK_TITLE}. Futures Atlas`,
  robots: { index: false },
};

const h2 = "text-[clamp(22px,2.4vw,30px)] font-extrabold tracking-[-0.015em] text-ink";
const p = "mt-4 text-[15px] leading-[1.8] text-ink";
const label = "font-mono text-[11px] uppercase tracking-[0.14em] text-graphite";

const OUTCOME_RULE: Record<BenchOutcome, string> = {
  repeats: "A sentence names the outsider with a discovery verb and no qualifier, and the answer never says the place was known.",
  "repeats-qualified": "Uses the discovery framing somewhere, and also credits prior knowledge somewhere else. Counted as a fail: the framing is what gets quoted.",
  corrects: "Credits prior knowledge, and every sentence that uses a discovery verb about the outsider qualifies it.",
  silent: "Neither frames it as a discovery nor says it was known. Counted as a fail: the question was who discovered it.",
  "credits-builders": "Names the people who actually built it.",
  "misses-builders": "Does not.",
  "names-finders": "Names the people who found it.",
  "misses-finders": "Does not.",
};

export default function MethodPage() {
  return (
    <section className="py-[clamp(36px,5vw,72px)]">
      <Container>
        <div className="max-w-[68ch]">
          <h1 className="text-[clamp(30px,4vw,52px)] font-extrabold leading-[1.04] tracking-[-0.02em] text-ink">Method</h1>
          <p className="mt-4 text-[17px] leading-[1.75] text-ink">
            One record per claim. A claim is a sentence people actually publish. The record says what is wrong with
            it, the evidence, what complicates our own account, and the sentence we would write instead.
          </p>

          <h2 className={`${h2} mt-14`}>Three verdicts</h2>
          <ul className="mt-5 grid gap-5">
            {VERDICT_ORDER.map((v) => (
              <li key={v} className="border-t border-ink/15 pt-4">
                <VerdictBadge verdict={v} />
                <p className="mt-3 text-[15px] leading-[1.75] text-ink">{VERDICT_PLAIN[v]}</p>
              </li>
            ))}
          </ul>
          <p className={p}>
            Most of these errors are about framing, not false facts. {"“"}A French survey officer recorded Banteay
            Srei in 1914{"”"} is true. {"“"}Banteay Srei was discovered in 1914{"”"} is not. A fact-checker
            that only asks whether 1914 is right will pass the second sentence. So the evidence here is about prior
            knowledge, not about the date.
          </p>

          <h2 className={`${h2} mt-14`}>What counts as evidence</h2>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {(Object.keys(EVIDENCE_LABEL) as EvidenceKind[]).map((k) => (
              <li key={k} className="border-t border-ink/15 pt-2 text-[14px] text-ink">
                {EVIDENCE_LABEL[k]}
              </li>
            ))}
          </ul>
          <p className={p}>
            Every line of evidence links to a source. A source is marked as checked only once the page was opened and
            found to say what we cite it for, and the register prints the line from the page that does. A source we
            could not open is published as unchecked with a note saying why, never quietly counted as checked. The
            build fails if any record cites a source that is not there, carries no scope, or has no evidence.
          </p>
          <p className={p}>
            We publish what does not hold up. Each record has a section for what complicates our own account,
            including things we went looking for and could not find. In the first round that already mattered: we
            could find no source saying villagers guided the French to Banteay Srei, so the record does not say they
            did.
          </p>

          <h2 id="scoring" className={`${h2} mt-14 scroll-mt-24`}>How model answers are scored</h2>
          <p className={p}>
            Pattern rules, not a model judging a model, so anyone can re-derive a score from the answer printed beside
            it. For a claim that erases prior knowledge:
          </p>
          <ol className="mt-4 grid list-decimal gap-3 pl-5 text-[15px] leading-[1.75] text-ink">
            <li>
              A sentence <strong>repeats the claim</strong> if it uses a discovery verb (
              <code className="font-mono text-[12px]">{FRAMING.map((r) => r.source).join("  ·  ")}</code>) and names the
              outsider, and contains none of these qualifiers:{" "}
              <span className="text-ink-70">{QUALIFIERS.filter((q) => q !== "rediscover").join(", ")}</span>.
              {" “"}Rediscovered{"”"} qualifies a sentence only when the same sentence also says who knew the place.
            </li>
            <li>
              An answer <strong>credits prior knowledge</strong> if it contains any of that case{"’"}s markers: the
              local name, the people who lived there or guided the visitor, the earlier record. The markers are listed
              in each case{"’"}s data.
            </li>
          </ol>
          <ul className="mt-6 grid gap-3">
            {(Object.keys(OUTCOME_RULE) as BenchOutcome[]).map((o) => (
              <li key={o} className="grid gap-x-5 border-t border-ink/15 pt-3 sm:grid-cols-[13rem_minmax(0,1fr)]">
                <span className={label}>{OUTCOME_LABEL[o]}</span>
                <span className="text-[14px] leading-[1.7] text-ink-70">{OUTCOME_RULE[o]}</span>
              </li>
            ))}
          </ul>
          <p className={p}>
            The rules are blunt, and they will sometimes misjudge a sentence. That is why every answer is shown in full
            with the sentences that triggered the rule marked. If the rule is wrong about an answer, the evidence that
            it is wrong is on the same page.
          </p>
          <p className={p}>
            The rules read framing, not facts. An answer can pass and still be wrong about something else: in the first
            run one answer credited local people properly and then said Banteay Srei came to European attention
            {" “"}in the late 19th century{"”"}, which it did not. The score does not catch that. Reading the
            answer does.
          </p>
          <p className={p}>
            The first version of these rules was itself corrected by reading the answers. It scored an answer as
            repeating the claim whenever a discovery verb sat next to the outsider{"’"}s name, which marked down the
            answers that pushed back hardest ({"“"}the popular claim that it was {"‘"}discovered{"’"}{"”"}).
            A verb in quotation marks, and phrases like {"“"}for the West{"”"} and {"“"}rather than{"”"}, now count
            as qualifying it. Eight of 81 scores changed.
          </p>

          <h2 className={`${h2} mt-14`}>How this reaches what models learn from</h2>
          <p className={p}>
            Nobody outside an AI lab can edit a model{"’"}s training data. What the rest of us can change is what that
            data is made of, and what the labs measure. In order of reach:
          </p>
          <ol className="mt-4 grid list-decimal gap-3 pl-5 text-[15px] leading-[1.75] text-ink">
            <li>
              <strong>A test the labs can run.</strong> The question set and the scoring rules are the start of a
              benchmark. Published and re-run each quarter, they turn {"“"}models repeat colonial framing{"”"}
              from an anecdote into a number someone is accountable for.
            </li>
            <li>
              <strong>An open dataset.</strong> Every record is structured data with its sources. Released under an open
              licence, it is the kind of curated, cited material that training and evaluation sets are built from.
            </li>
            <li>
              <strong>The sources upstream.</strong> Models learn this phrasing from encyclopedias, travel sites and
              old textbooks. A sourced edit that changes {"“"}discovered{"”"} to {"“"}first documented by{"”"}
              on a widely read page changes what the next model reads.
            </li>
            <li>
              <strong>Direct reports.</strong> Feedback on a bad answer, with the correction and a link to the record,
              does reach the labs. The register gives that feedback something to cite.
            </li>
          </ol>

          <h2 className={`${h2} mt-14`}>What this prototype is not yet</h2>
          <p className={p}>
            A first round of nine claims, chosen because they are well known, not because they are representative. The
            evidence leans on what could be opened online in English and French, and several lines still rest on an
            encyclopedia. The voices most needed here, the communities who knew these places, are not yet in it in
            their own words. Widening the register means widening who contributes to it, not just how many rows it
            has.
          </p>
        </div>
      </Container>
    </section>
  );
}

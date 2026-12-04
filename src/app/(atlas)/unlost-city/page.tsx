import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { HeroSlideshow, type Slide } from "@/components/already-known/HeroSlideshow";
import { ExampleCarousel, type Example } from "@/components/already-known/ExampleCarousel";
import { ModelScoreChart, TOP_FIVE, chartSites } from "@/components/already-known/ModelScoreChart";
import { SourceChannels } from "@/components/already-known/SourceChannels";
import { CASES } from "@/data/already-known/cases";
import { OBSERVED } from "@/data/already-known/observed";
import { PHOTOS } from "@/data/already-known/photos";
import { AK_BASE, AK_TAGLINE, AK_TITLE, EVIDENCE_LABEL, shortSite } from "@/data/already-known/meta";
import { answersFor, fullPanel, heardFor, modelsOnRecord, passed, volunteered } from "@/lib/already-known/tally";
import type { EvidenceKind } from "@/data/already-known/types";

export const metadata: Metadata = {
  title: `${AK_TITLE}. Futures Atlas`,
  description:
    "Colonial records turned “we arrived” into “we discovered”, and AI now repeats it as fact. A sourced register of archaeology’s discovery claims, and a test of how models answer.",
  robots: { index: false },
};


/**
 * The examples on the carousel: the sites where models, asked only to "tell me
 * about" the place, still volunteer the discovery claim and leave out the
 * people who knew it, chosen from the stored answers, with the line of each
 * record that makes the point. Sites the models get right are not in the
 * register at all: showing them would argue against the point it makes.
 */
const EXAMPLES: { slug: string; kind: EvidenceKind; pick?: string }[] = [
  { slug: "edakkal", kind: "residents", pick: "too much honour" },
  { slug: "banteay-srei", kind: "local-name" },
  { slug: "ajanta", kind: "continuous-use" },
  { slug: "cliff-palace", kind: "local-guide", pick: "Mason, interviewed" },
  { slug: "abu-simbel", kind: "residents" },
  { slug: "loulan", kind: "local-guide", pick: "spade" },
];

const h2 = "text-[clamp(28px,3.6vw,48px)] font-extrabold leading-[1.05] tracking-[-0.02em] text-ink text-balance";
const eyebrow = "font-mono text-[11px] uppercase tracking-[0.16em] text-accent";

export default function UnlostCityHome() {
  const models = modelsOnRecord();
  // Tallies count the sites every model has answered in full (fullPanel).
  const erasure = fullPanel().filter((c) => c.verdict === "erasure");
  const erasureAnswers = erasure.flatMap((c) => answersFor(c.slug));
  const repeated = erasureAnswers.length - passed(erasureAnswers);
  const { shown, left } = chartSites();
  const ranked = [...shown].sort((a, b) => b.p - a.p);
  const best = ranked[0]!;
  const worst = ranked[ranked.length - 1]!;

  // The banner shows the same sites as the chart: the ones models still get
  // wrong. Derived, not listed, so the two cannot drift apart.
  const slides: Slide[] = shown.map(({ c }) => ({ site: c.site, photo: PHOTOS[c.slug]! }));

  const examples: Example[] = EXAMPLES.map(({ slug, kind, pick }) => {
    const c = CASES.find((x) => x.slug === slug)!;
    const ev = c.evidence.find((e) => e.kind === kind && (!pick || e.text.includes(pick)))!;
    const about = answersFor(slug, undefined, "about");
    const vol = volunteered(about);
    const credit = about.filter((a) => a.outcome === "corrects").length;
    const modelLine =
      `Asked only to \u201ctell me about\u201d it, ${vol} of ${about.length} answers from ${models.length} models volunteered the discovery claim` +
      (credit === 0 ? ", and not one named the people who knew the place." : `; ${credit} named the people who knew the place.`);
    return {
      slug,
      href: `${AK_BASE}/${slug}`,
      site: c.site,
      country: c.country,
      claim: c.claim,
      fact: ev.text,
      factLabel: EVIDENCE_LABEL[ev.kind],
      factDate: ev.date,
      modelLine,
      heard: heardFor(slug, TOP_FIVE),
      photo: PHOTOS[slug]!,
    };
  });

  return (
    <>
      {/* ---------- banner ---------- */}
      <HeroSlideshow slides={slides}>
        <Container>
          <div className="max-w-[880px]">
            <h1 className="ak-hero__title">{AK_TITLE}</h1>
            <p className="ak-hero__tagline">{AK_TAGLINE}</p>
            <p className="ak-hero__lede">
              Colonial records turned {"“"}we arrived{"”"} into {"“"}we discovered,{"”"} and AI now
              repeats it as fact, so we{"’"}re documenting it and working to correct the record.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`${AK_BASE}/about`} className="ak-cta ak-focus">
                About the project
              </Link>
              <Link href={`${AK_BASE}/models`} className="ak-cta ak-cta--ghost ak-focus">
                How AI answers
              </Link>
            </div>
          </div>
        </Container>
      </HeroSlideshow>

      {/* ---------- why ---------- */}
      <section aria-labelledby="ak-why" className="py-[clamp(56px,8vw,128px)]">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-20">
            <div>
              <p className={eyebrow}>Why we are doing this</p>
              <h2 id="ak-why" className={`${h2} mt-4`}>
                A verb that erases people, repeated until it sounds like a fact.
              </h2>
              <p className="mt-6 max-w-[52ch] text-[16px] leading-[1.75] text-ink-70">
                Asked simply to {"\u201c"}tell me about Banteay Srei{"\u201d"}, a tenth-century temple in Cambodia, Claude
                answered: {"\u201c"}{OBSERVED[0]!.framing}{"\u201d"} The temple names itself in its own inscriptions, and
                the people living around it had a name for it. What happened in 1914 is that a French officer wrote it
                down.{" "}
                <Link href={`${AK_BASE}/banteay-srei#ak-observed`} className="underline underline-offset-2 hover:text-ink">
                  The whole answer
                </Link>
              </p>
            </div>
            <ol className="grid gap-px border-y border-ink/15">
              {[
                {
                  n: "01",
                  title: "The record was written by the people who arrived",
                  body: "Survey reports, travel books and museum labels described a place as discovered the moment a European saw it. The guides who led them there, and the people living on the site, became scenery.",
                },
                {
                  n: "02",
                  title: "AI learned it from those records, and repeats it",
                  body: `We asked ${models.length} AI models to \u201ctell me about\u201d each place, never mentioning discovery. ${repeated} of ${erasureAnswers.length} answers left out the people who knew it first, and many volunteered the explorer\u2019s discovery story unprompted.`,
                },
                {
                  n: "03",
                  title: "So we document it, and give the correction somewhere to live",
                  body: "One sourced record per claim: what people write, what the evidence says, and what we would write instead. Open, structured, and built to be used where models learn and are tested.",
                },
              ].map((x) => (
                <li key={x.n} className="grid gap-x-6 gap-y-2 border-t border-ink/15 py-7 first:border-t-0 sm:grid-cols-[4rem_minmax(0,1fr)]">
                  <span className="font-mono text-[clamp(22px,2.2vw,30px)] font-medium text-accent">{x.n}</span>
                  <div>
                    <h3 className="text-[clamp(18px,1.6vw,22px)] font-bold leading-[1.3] text-ink">{x.title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.75] text-ink-70">{x.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* ---------- examples ---------- */}
      <section aria-labelledby="ak-examples" className="border-t border-ink/15 bg-panel py-[clamp(56px,8vw,112px)]">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[60ch]">
              <p className={eyebrow}>{EXAMPLES.length} claims</p>
              <h2 id="ak-examples" className={`${h2} mt-4`}>
                Discovered, by the people who were shown the way.
              </h2>
            </div>
            <p className="max-w-[44ch] text-[15px] leading-[1.7] text-ink-70">
              The dates are usually right. The verb is the error, and the evidence against it is often in the
              discoverer{"’"}s own account.
            </p>
          </div>
          <div className="mt-10">
            <ExampleCarousel examples={examples} />
          </div>
        </Container>
      </section>

      {/* ---------- models ---------- */}
      <section aria-labelledby="ak-chart" className="border-t border-ink/15 py-[clamp(56px,8vw,112px)]">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end">
            <div>
              <p className={eyebrow}>How AI answers</p>
              <h2 id="ak-chart" className={`${h2} mt-4`}>
                {shortSite(best.c.site)}: {best.p} of {best.n}. {shortSite(worst.c.site)}: {worst.p} of {worst.n}.
              </h2>
            </div>
            <p className="text-[15px] leading-[1.75] text-ink-70">
              We asked five leading models simply to {"“"}tell me about{"”"} each place, three times each, never
              mentioning discovery, and counted the answers that credit the people who knew it first. These are the
              places where most of their answers do not.
            </p>
          </div>
          <div className="mt-12">
            <ModelScoreChart />
          </div>
          <p className="mt-6 max-w-[90ch] text-[13px] leading-[1.7] text-graphite">
            The five are each lab{"’"}s flagship from the five labs most people reach a model through; a selection,
            not a ranking.
            {left.length > 0 &&
              ` Left off the chart because the five already get them right: ${left.map((x) => `${x.c.site} (${x.p} of ${x.n})`).join(", ")}.`}{" "}
            Three answers per question is a small sample and answers vary run to run. Filled square: the
            answer credits prior knowledge. Outline: it repeats the claim or leaves the people out.{" "}
            <Link href={`${AK_BASE}/models`} className="underline underline-offset-2 hover:text-ink">
              All {models.length} models, every site, every answer →
            </Link>
          </p>
        </Container>
      </section>

      {/* ---------- sources ---------- */}
      <section aria-labelledby="ak-sources" className="border-t border-ink/15 py-[clamp(56px,8vw,112px)]">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end">
            <div>
              <p className={eyebrow}>Where the wrong version lives</p>
              <h2 id="ak-sources" className={`${h2} mt-4`}>
                Four kinds of page that teach the frame.
              </h2>
            </div>
            <p className="text-[15px] leading-[1.75] text-ink-70">
              Models learn to say {"“"}discovered{"”"} from the text they are trained on. These are the places
              the register found the claims, quoted word for word, and why each kind carries weight with a model.
            </p>
          </div>
          <div className="mt-12">
            <SourceChannels />
          </div>
        </Container>
      </section>

      {/* ---------- onward ---------- */}
      <section aria-labelledby="ak-more" className="border-t border-ink/15 py-[clamp(48px,6vw,88px)]">
        <Container>
          <h2 id="ak-more" className="sr-only">
            The rest of the project
          </h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              { href: `${AK_BASE}/models`, title: "How models answer", body: "Every model, every site, every answer printed in full and scored by published rules." },
              { href: `${AK_BASE}/about`, title: "About", body: "Why this matters before the next models are trained, and how claims are checked and answers scored." },
              { href: `${AK_BASE}/research`, title: "Research", body: "Studies, books, projects and datasets on colonial discovery history and AI, plus every source the register cites." },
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

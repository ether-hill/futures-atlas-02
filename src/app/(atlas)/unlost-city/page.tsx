import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { HeroSlideshow, type Slide } from "@/components/already-known/HeroSlideshow";
import { chartSites } from "@/components/already-known/ModelScoreChart";
import { EvidenceCard } from "@/components/already-known/EvidenceCard";
import { ResearchCard } from "@/components/already-known/ResearchCard";
import { SitesMap, type MapSite } from "@/components/already-known/SitesMap";
import { CardRail, RailItem } from "@/components/report/CardRail";
import { SourceChannels } from "@/components/already-known/SourceChannels";
import { CASES } from "@/data/already-known/cases";
import { COORDS } from "@/data/already-known/coords";
import { EVIDENCE, PLACE } from "@/data/already-known/evidence";
import { evidenceSites } from "@/lib/already-known/evidence";
import { researchEntries } from "@/lib/already-known/research";
import { OBSERVED } from "@/data/already-known/observed";
import { PHOTOS } from "@/data/already-known/photos";
import { AK_BASE, AK_TAGLINE, AK_TITLE } from "@/data/already-known/meta";
import { answersFor, fullPanel, modelsOnRecord, passed } from "@/lib/already-known/tally";

export const metadata: Metadata = {
  title: `${AK_TITLE}. Futures Atlas`,
  description:
    "Colonial records turned “we arrived” into “we discovered”, and AI now repeats it as fact. A sourced register of archaeology’s discovery claims, and a test of how models answer.",
  robots: { index: false },
};


const h2 = "text-[clamp(28px,3.6vw,48px)] font-extrabold leading-[1.05] tracking-[-0.02em] text-ink text-balance";
const eyebrow = "font-mono text-[11px] uppercase tracking-[0.16em] text-accent";

export default function UnlostCityHome() {
  const models = modelsOnRecord();
  // Tallies count the sites every model has answered in full (fullPanel).
  const erasure = fullPanel().filter((c) => c.verdict === "erasure");
  const erasureAnswers = erasure.flatMap((c) => answersFor(c.slug));
  const repeated = erasureAnswers.length - passed(erasureAnswers);
  const { shown } = chartSites();

  // The banner shows the same sites as the chart: the ones models still get
  // wrong. Derived, not listed, so the two cannot drift apart.
  const slides: Slide[] = shown.map(({ c }) => ({ site: c.site, photo: PHOTOS[c.slug]! }));

  // Claims: the twelve sites the most models are quoted on, as on Claims.
  const claims = evidenceSites();
  const topClaims = [...claims].sort((a, b) => b.quotes.length - a.quotes.length).slice(0, 12);

  // Every register site on the map, with a short record.
  const mapSites: MapSite[] = CASES.map((c) => {
    const card = claims.find((k) => k.caseSlug === c.slug);
    const p = PHOTOS[c.slug];
    return {
      slug: c.slug,
      site: c.site,
      place: PLACE[c.slug] ?? c.country,
      lat: COORDS[c.slug]!.lat,
      lon: COORDS[c.slug]!.lon,
      href: `${AK_BASE}/${c.slug}`,
      claim: c.claim,
      truth: EVIDENCE.find((e) => e.caseSlug === c.slug)?.truth ?? c.rewrite,
      models: card?.quotes.length ?? 0,
      photo: p ? { src: p.src, alt: p.alt, credit: p.credit, license: p.license } : undefined,
    };
  });

  // Research: works with a picture of their own, newest first.
  const research = researchEntries()
    .filter((e) => e.kind !== "source" && e.image && e.verified)
    .sort((a, b) => (b.year ?? 0) - (a.year ?? 0))
    .slice(0, 12);
  const researchTotal = researchEntries().length;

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
              <Link href={`${AK_BASE}/claims`} className="ak-cta ak-cta--ghost ak-focus">
                The claims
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

      {/* ---------- claims ---------- */}
      <section aria-labelledby="ak-claims" className="border-t border-ink/15 bg-panel py-[clamp(56px,8vw,112px)]">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[60ch]">
              <p className={eyebrow}>Claims</p>
              <h2 id="ak-claims" className={`${h2} mt-4`}>
                Discovered, by the people who were shown the way.
              </h2>
            </div>
            <p className="max-w-[44ch] text-[15px] leading-[1.7] text-ink-70">
              AI models, in their own words, handing ancient sites to the outsiders who arrived last. The dates are
              usually right; the verb is the error.
            </p>
          </div>
          <CardRail label="Claims, one card per site" count={topClaims.length} noun="most-quoted claims">
            {topClaims.map((k) => (
              <RailItem key={k.caseSlug} width="three">
                <EvidenceCard card={k} />
              </RailItem>
            ))}
          </CardRail>
          <Link href={`${AK_BASE}/claims`} className="ak-cta ak-focus mt-8 inline-flex">
            View all {claims.length} claims
          </Link>
        </Container>
      </section>

      {/* ---------- map ---------- */}
      <section aria-labelledby="ak-map" className="border-t border-ink/15 py-[clamp(56px,8vw,112px)]">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end">
            <div>
              <p className={eyebrow}>The register</p>
              <h2 id="ak-map" className={`${h2} mt-4`}>
                {CASES.length} places, each already known.
              </h2>
            </div>
            <p className="text-[15px] leading-[1.75] text-ink-70">
              Every site in the register, on cloud-free satellite imagery. Choose a pin, or a name below the map, for
              the claim and what the record shows.
            </p>
          </div>
          <div className="mt-10">
            <SitesMap sites={mapSites} />
          </div>
        </Container>
      </section>

      {/* ---------- research ---------- */}
      <section aria-labelledby="ak-research" className="border-t border-ink/15 bg-panel py-[clamp(56px,8vw,112px)]">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[60ch]">
              <p className={eyebrow}>Research</p>
              <h2 id="ak-research" className={`${h2} mt-4`}>
                Who else is working on this.
              </h2>
            </div>
            <p className="max-w-[44ch] text-[15px] leading-[1.7] text-ink-70">
              Studies, books, projects and datasets on colonial discovery history and how it reaches AI. The newest
              {" "}{research.length} with a picture of their own; the directory has all {researchTotal} entries.
            </p>
          </div>
          <CardRail label="Research" count={research.length} noun="newest works">
            {research.map((e) => (
              <RailItem key={e.slug} width="three">
                <ResearchCard entry={e} />
              </RailItem>
            ))}
          </CardRail>
          <Link href={`${AK_BASE}/research`} className="ak-cta ak-focus mt-8 inline-flex">
            View all research
          </Link>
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
              { href: `${AK_BASE}/claims`, title: "Claims", body: "Every site where AI models make the claim, in their own words, with what the record shows." },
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

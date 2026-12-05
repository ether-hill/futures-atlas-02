import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { VerdictBadge } from "@/components/already-known/VerdictBadge";
import { SourceRefs } from "@/components/already-known/SourceRefs";
import { CASES } from "@/data/already-known/cases";
import { AK_BASE, AK_TITLE, EVIDENCE_LABEL } from "@/data/already-known/meta";
import { COORDS } from "@/data/already-known/coords";
import { GALLERY } from "@/data/already-known/gallery";
import { PHOTOS } from "@/data/already-known/photos";
import { SiteMap } from "@/components/already-known/SiteMap";
import { QuoteDeck } from "@/components/already-known/QuoteDeck";
import { evidenceSites } from "@/lib/already-known/evidence";
import { PLACE } from "@/data/already-known/evidence";
import { BENCH } from "@/data/already-known/bench";
import { modelInfo } from "@/data/already-known/models";
import { SitePhoto, PhotoCredit } from "@/components/already-known/SitePhoto";
import { ModelAnswers } from "@/components/already-known/ModelAnswers";
import { answersFor, defaultPrompt, passed as countPassed } from "@/lib/already-known/tally";
import type { Evidence, Photo } from "@/data/already-known/types";
import { OBSERVED } from "@/data/already-known/observed";

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = CASES.find((x) => x.slug === slug);
  return {
    title: c ? `${c.site}. ${AK_TITLE}. Futures Atlas` : AK_TITLE,
    description: c?.finding,
    robots: { index: false },
  };
}

const label = "font-mono text-[11px] uppercase tracking-[0.14em] text-graphite";
const h2 = "text-[clamp(20px,2vw,26px)] font-extrabold tracking-[-0.012em] text-ink";

function EvidenceList({ items }: { items: Evidence[] }) {
  return (
    <ol className="mt-5 grid gap-5">
      {items.map((e, i) => (
        <li key={i} className="grid gap-x-6 gap-y-1 border-t border-ink/15 pt-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
          <div>
            <p className={label}>{EVIDENCE_LABEL[e.kind]}</p>
            {e.date && <p className="mt-1 font-mono text-[13px] text-ink">{e.date}</p>}
          </div>
          <div>
            <p className="text-[15px] leading-[1.7] text-ink">{e.text}</p>
            <SourceRefs ids={e.sourceIds} />
          </div>
        </li>
      ))}
    </ol>
  );
}

const fmtLat = (v: number) => `${Math.abs(v).toFixed(2)}° ${v >= 0 ? "N" : "S"}`;
const fmtLon = (v: number) => `${Math.abs(v).toFixed(2)}° ${v >= 0 ? "E" : "W"}`;

/** A column of photographs beside a section's lines, each credited. */
function Figures({ photos }: { photos: Photo[] }) {
  return (
    <div className="grid content-start gap-8 lg:pt-14">
      {photos.map((p) => (
        <figure key={p.src}>
          <div className="relative aspect-[4/3] overflow-hidden bg-haze">
            <SitePhoto photo={p} sizes="(min-width: 1024px) 30vw, 100vw" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <figcaption className="mt-2">
            <PhotoCredit photo={p} caption />
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = CASES.find((x) => x.slug === slug);
  if (!c) notFound();

  const answers = answersFor(c.slug);
  const passed = countPassed(answers);
  const photo = PHOTOS[c.slug]!;
  const figure = c.figure ? PHOTOS[c.figure] : undefined;
  const evidencePhotos = [...(figure ? [figure] : []), ...(GALLERY[c.slug]?.evidence ?? [])];
  const complicationPhotos = GALLERY[c.slug]?.complications ?? [];
  const observed = OBSERVED.filter((o) => o.caseSlug === c.slug);
  const at = COORDS[c.slug]!;
  const place = PLACE[c.slug] ?? c.country;
  const quotes = evidenceSites().find((k) => k.caseSlug === c.slug)?.quotes ?? [];
  // Every stored answer for the site, both questions: how many use the discovery framing.
  const all = (BENCH?.answers ?? []).filter((a) => a.caseSlug === c.slug);
  const framed = all.filter((a) => a.outcome === "repeats" || a.outcome === "repeats-qualified");
  const framedModels = new Set(framed.map((a) => modelInfo(a.model).family)).size;

  return (
    <article className="pb-[clamp(48px,7vw,104px)]">
      <div className="pt-[clamp(16px,2.4vw,32px)]">
        <Container>
          <header className="ak-rhero">
            <div className="ak-rhero__media">
              <SitePhoto photo={photo} sizes="(min-width: 1500px) 1440px, 100vw" eager className="ak-rhero__img" />
            </div>
            <div className="ak-rhero__scrim" aria-hidden />
            <div className="ak-rhero__title">
              <p className="ak-rhero__meta">{place}</p>
              <h1 className="ak-rhero__site">{c.site}</h1>
            </div>
            <div className="ak-rhero__deck">
              {quotes.length > 0 ? (
                <>
                  <p className="ak-rhero__label">What the models say</p>
                  <QuoteDeck quotes={quotes} site={c.site} compact />
                </>
              ) : (
                <>
                  <p className="ak-rhero__label">What people write</p>
                  <p className="ak-rhero__claim">
                    {"“"}
                    {c.claim}
                    {"”"}
                  </p>
                </>
              )}
            </div>
          </header>
          <PhotoCredit photo={photo} caption className="mt-2" />
        </Container>
      </div>

      <section className="py-[clamp(32px,4.5vw,64px)]">
        <Container>
          <div className="grid max-w-[880px] gap-6">
            <div className="ak-ruled" data-verdict={c.verdict}>
              <p className={label}>The claim</p>
              <p className="ak-claim mt-2 text-[clamp(20px,2.2vw,28px)] leading-[1.35]" data-verdict={c.verdict}>
                {"“"}<span className="ak-strike">{c.claim}</span>{"”"}
              </p>
              {all.length > 0 && (
                <p className="mt-3 font-mono text-[11px] tracking-[0.06em] text-graphite">
                  {framed.length} of {all.length} stored model answers use this framing, from {framedModels} model{" "}
                  {framedModels === 1 ? "family" : "families"}.
                </p>
              )}
              <div className="mt-4">
                <VerdictBadge verdict={c.verdict} />
              </div>
              <p className="mt-4 text-[16px] leading-[1.7] text-ink">{c.finding}</p>
            </div>
            <div className="ak-ruled" data-verdict="holds" style={{ borderLeftStyle: "solid" }}>
              <p className={label}>{c.verdict === "holds" ? "The claim, as it should stand" : "What we would write instead"}</p>
              <p className="ak-rewrite mt-2 text-[clamp(18px,2vw,24px)] leading-[1.4]">{c.rewrite}</p>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="ak-where" className="border-t border-ink/15 py-[clamp(32px,4vw,56px)]">
        <Container>
          <div className="ak-where">
            <figure className="ak-where__map">
              <div className="relative aspect-[4/3] overflow-hidden bg-panel">
                <SiteMap lat={at.lat} lon={at.lon} site={c.site} zoom={0.35} />
              </div>
              <figcaption className="mt-2 font-mono text-[10.5px] leading-[1.6] tracking-[0.03em] text-graphite">
                Equal Earth projection; land and borders from Natural Earth. Coordinates from{" "}
                <a href={at.source} rel="noopener" className="underline underline-offset-2 hover:text-ink">
                  Wikipedia
                </a>
                {at.note ? ` (${at.note})` : ""}.
              </figcaption>
            </figure>
            <div>
              <h2 id="ak-where" className={h2}>
                The place
              </h2>
              <dl className="ak-facts mt-5">
                <div>
                  <dt>Where</dt>
                  <dd>
                    {place}
                    <span className="ak-facts__sub">
                      {fmtLat(at.lat)} {fmtLon(at.lon)}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>Built</dt>
                  <dd>{c.builtWhen}</dd>
                </div>
                <div>
                  <dt>Built by</dt>
                  <dd>{c.builtBy}</dd>
                </div>
                {c.names.length > 0 && (
                  <div>
                    <dt>{c.names.length === 1 ? "Local name" : "Local and earlier names"}</dt>
                    <dd>
                      <ul className="grid gap-2">
                        {c.names.map((n) => (
                          <li key={n.name}>
                            <span className="font-semibold text-ink">{n.name}</span>
                            <span className="ak-facts__sub">{n.note}</span>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                )}
                <div>
                  <dt>The record</dt>
                  <dd>
                    {c.evidence.length} lines of evidence, {c.complications.length} complication{c.complications.length === 1 ? "" : "s"},{" "}
                    {c.sightings.length} published sighting{c.sightings.length === 1 ? "" : "s"} of the claim
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="ak-evidence" className="border-t border-ink/15 py-[clamp(32px,4vw,56px)]">
        <Container>
          <div className={evidencePhotos.length ? "grid gap-10 lg:grid-cols-[minmax(0,880px)_minmax(0,1fr)]" : "max-w-[880px]"}>
            <div>
              <h2 id="ak-evidence" className={h2}>
                {c.verdict === "holds" ? "Why the claim holds" : c.verdict === "misattribution" ? "Who built it, and how that was hidden" : "Evidence it was already known"}
              </h2>
              <EvidenceList items={c.evidence} />
            </div>
            {evidencePhotos.length > 0 && <Figures photos={evidencePhotos} />}
          </div>
        </Container>
      </section>

      {c.complications.length > 0 && (
        <section aria-labelledby="ak-complications" className="border-t border-ink/15 py-[clamp(32px,4vw,56px)]">
          <Container>
            <div className={complicationPhotos.length ? "grid gap-10 lg:grid-cols-[minmax(0,880px)_minmax(0,1fr)]" : "max-w-[880px]"}>
              <div>
                <h2 id="ak-complications" className={h2}>
                  What complicates our account
                </h2>
                <p className="mt-2 max-w-[60ch] text-[14px] leading-[1.7] text-ink-70">
                  Published, not trimmed away. Includes anything we went looking for and could not find.
                </p>
                <EvidenceList items={c.complications} />
              </div>
              {complicationPhotos.length > 0 && <Figures photos={complicationPhotos} />}
            </div>
          </Container>
        </section>
      )}

      {c.sightings.length > 0 && (
        <section aria-labelledby="ak-sightings" className="border-t border-ink/15 py-[clamp(32px,4vw,56px)]">
          <Container>
            <div className="max-w-[880px]">
              <h2 id="ak-sightings" className={h2}>
                Where the claim appears
              </h2>
              <ul className="mt-5 grid gap-4">
                {c.sightings.map((s, i) => (
                  <li key={i} className="border-t border-ink/15 pt-4">
                    <p className={label}>{s.where}</p>
                    <p className="ak-claim mt-1 text-[16px] leading-[1.55]">{"“"}{s.wording}{"”"}</p>
                    <SourceRefs ids={[s.sourceId]} />
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>
      )}

      {observed.length > 0 && (
        <section aria-labelledby="ak-observed" className="border-t border-ink/15 py-[clamp(32px,4vw,56px)]">
          <Container>
            <div className="max-w-[880px]">
              <h2 id="ak-observed" className={h2}>
                Seen in conversation
              </h2>
              <p className="mt-2 max-w-[62ch] text-[14px] leading-[1.7] text-ink-70">
                Captured in ordinary use, in the app, with its own system prompt and tools; not part of our test.
              </p>
              {observed.map((o) => (
                <figure key={o.id} className="mt-6 border-t border-ink/15 pt-5">
                  <p className={label}>
                    {o.assistant}
                    {o.mode === "private" ? " · private session" : o.mode === "normal" ? " · normal session" : ""} · asked {"\u201c"}
                    {o.prompt}
                    {"\u201d"}
                  </p>
                  <blockquote className="ak-claim mt-3 text-[clamp(20px,2.2vw,28px)] leading-[1.35]">
                    {"\u201c"}<mark className="ak-hl">{o.framing}</mark>{"\u201d"}
                  </blockquote>
                  <figcaption className="mt-3 text-[15px] leading-[1.7] text-ink">{o.note}</figcaption>
                  <details className="ak-answer mt-4">
                    <summary className="cursor-pointer py-1 text-[14px] text-ink">The whole answer, word for word</summary>
                    <div className="mt-2 grid gap-3 pb-2 text-[14px] leading-[1.7] text-ink-70">
                      {o.transcript.split(/\n{2,}/).map((para, i) => (
                        <p key={i} className="whitespace-pre-wrap">
                          {para.split(o.framing).flatMap((part, j, arr) => (j < arr.length - 1 ? [part, <mark key={j}>{o.framing}</mark>] : [part]))}
                        </p>
                      ))}
                      {o.image && (
                        <a href={o.image} className="underline underline-offset-2 hover:text-ink">
                          The screenshot it was transcribed from
                        </a>
                      )}
                    </div>
                  </details>
                </figure>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section aria-labelledby="ak-models" className="border-t border-ink/15 py-[clamp(32px,4vw,56px)]">
        <Container>
          <h2 id="ak-models" className={h2}>
            How models answer
          </h2>
          <p className="mt-2 text-[15px] leading-[1.7] text-ink-70">
            Asked, with no system prompt: <span className="text-ink">{"\u201c"}{defaultPrompt(c.slug)}{"\u201d"}</span>
          </p>
          {answers.length === 0 ? (
            <p className="mt-4 text-[15px] text-ink-70">Not run yet for this case.</p>
          ) : (
            <>
              <p className="mt-2 text-[15px] leading-[1.7] text-ink">
                {passed} of {answers.length} answers pass. Open any answer to read it in full; sentences that repeat the
                claim are marked.
              </p>
              <ModelAnswers caseSlug={c.slug} />
            </>
          )}
        </Container>
      </section>

      <section aria-labelledby="ak-scope" className="border-t border-ink/15 py-[clamp(32px,4vw,56px)]">
        <Container>
          <div className="max-w-[880px]">
            <h2 id="ak-scope" className={h2}>
              What this record shows, and what it does not
            </h2>
            <p className="mt-4 text-[15px] leading-[1.75] text-ink">{c.scope}</p>
            <Link href={AK_BASE} className="mt-8 inline-block border-b border-ink pb-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink hover:text-accent">
              ← All sites
            </Link>
          </div>
        </Container>
      </section>
    </article>
  );
}

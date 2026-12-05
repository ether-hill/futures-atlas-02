import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { initials } from "@/components/already-known/ResearchCard";
import { ResearchTile } from "@/components/already-known/ResearchTile";
import { CardRail, RailItem } from "@/components/report/CardRail";
import { AK_BASE, AK_TITLE } from "@/data/already-known/meta";
import { KIND_LABEL, KIND_SINGULAR, hostOf } from "@/data/already-known/research-types";
import { researchEntries } from "@/lib/already-known/research";
import { CASES } from "@/data/already-known/cases";

type Params = { params: Promise<{ slug: string }> };

function find(slug: string) {
  return researchEntries().find((e) => e.slug === slug);
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const e = find((await params).slug);
  if (!e) return {};
  return {
    title: `${e.name}. Research. ${AK_TITLE}. Futures Atlas`,
    description: e.tagline || e.description,
    robots: { index: false },
  };
}

/**
 * One research entry on its own page. Everything here is what the directory
 * card already held, given room: no new claims are written for this page, and
 * the work itself is always one click away. Related entries share a tag.
 */
export default async function ResearchEntryPage({ params }: Params) {
  const { slug } = await params;
  const all = researchEntries();
  const e = all.find((x) => x.slug === slug);
  if (!e) notFound();
  const isSource = e.kind === "source";
  // A register source is cited by sites: link back to those records.
  const citedBy = isSource
    ? CASES.filter((c) =>
        [...c.evidence.flatMap((x) => x.sourceIds), ...c.sightings.map((s) => s.sourceId), ...c.complications.flatMap((x) => x.sourceIds)].includes(e.slug),
      )
    : [];
  const related = all
    .filter((x) => x.slug !== e.slug && x.kind !== "source" && x.tags.some((t) => e.tags.includes(t)))
    .sort((a, b) => b.tags.filter((t) => e.tags.includes(t)).length - a.tags.filter((t) => e.tags.includes(t)).length || (b.year ?? 0) - (a.year ?? 0))
    .slice(0, 10);

  return (
    <article className="py-[clamp(36px,5vw,72px)]">
      <Container>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-70">
          <Link href={`${AK_BASE}/research`} className="hover:text-ink">
            Research
          </Link>
          <span aria-hidden="true"> / </span>
          <Link href={`${AK_BASE}/research#${e.slug}`} className="hover:text-ink">
            {KIND_LABEL[e.kind]}
          </Link>
        </p>

        <div className="rs-detail mt-8">
          <div className="rs-detail__media">
            <div className="rs-shot rs-detail__shot" data-kind={e.kind}>
              {e.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={e.image} alt="" decoding="async" referrerPolicy="no-referrer" data-fit={/^logo/i.test(e.imageCaption ?? "") ? "contain" : undefined} />
              ) : (
                <span className="rs-mono" data-kind={e.kind}>
                  {initials(e.name)}
                </span>
              )}
              {e.image && e.imageCaption && <span className="rs-shot-note">{e.imageCaption}</span>}
            </div>
            {e.imageCredit && (
              <p className="rs-credit">
                Image:{" "}
                {e.imageCreditUrl ? (
                  <a href={e.imageCreditUrl} target="_blank" rel="noopener noreferrer">
                    {e.imageCredit}
                  </a>
                ) : (
                  e.imageCredit
                )}
              </p>
            )}
          </div>

          <div className="rs-detail__text">
            <div className="rs-meta">
              <span className="rs-badge">{KIND_SINGULAR[e.kind]}</span>
              {e.era && <span className="rs-date">{e.era}</span>}
              {e.location && <span className="rs-date">{e.location}</span>}
              {!e.verified && (
                <span className="rs-unverified" title={e.verifiedHow || "The link was not reachable when this entry was written."}>
                  {isSource ? "Not yet checked" : "Not fully checked"}
                </span>
              )}
            </div>
            <h1 className="mt-4 text-[clamp(28px,3.4vw,46px)] font-extrabold leading-[1.06] tracking-[-0.02em] text-ink text-balance">{e.name}</h1>
            {e.authors && <p className="mt-3 text-[15px] text-ink-70">{e.authors}</p>}
            {isSource ? (
              e.quote && <p className="rs-quote mt-6 text-[17px]">{"“"}{e.quote}{"”"}</p>
            ) : (
              e.tagline && <p className="mt-5 text-[19px] font-semibold leading-[1.45] text-ink">{e.tagline}</p>
            )}
            {e.description && <p className="mt-4 max-w-[64ch] text-[16px] leading-[1.75] text-ink">{e.description}</p>}

            <a href={e.url} target="_blank" rel="noopener noreferrer" className="ak-cta ak-focus mt-8 inline-flex">
              Open on {hostOf(e.url)} {"↗"}
            </a>
            {(e.links ?? []).length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em]">
                {e.links!.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-ink-70 hover:text-ink">
                      {l.label} {"↗"}
                    </a>
                  </li>
                ))}
              </ul>
            )}

            {e.tags.length > 0 && (
              <div className="rs-tags mt-8">
                {e.tags.map((t) => (
                  <span key={t} className="rs-tag">
                    {t}
                  </span>
                ))}
              </div>
            )}

            {citedBy.length > 0 && (
              <p className="mt-8 text-[15px] leading-[1.7] text-ink-70">
                Cited on{" "}
                {citedBy.map((c, i) => (
                  <span key={c.slug}>
                    {i > 0 && (i === citedBy.length - 1 ? " and " : ", ")}
                    <Link href={`${AK_BASE}/${c.slug}`} className="text-ink underline underline-offset-2 hover:text-accent">
                      {c.site}
                    </Link>
                  </span>
                ))}
                .
              </p>
            )}

            <p className="mt-8 font-mono text-[10.5px] leading-[1.6] tracking-[0.04em] text-graphite">
              {e.verified
                ? "The link was opened and this entry checked against it when it was written."
                : e.verifiedHow || "Not fully checked: the link could not be confirmed when this entry was written."}
            </p>
          </div>
        </div>

        {related.length > 0 && (
          <section aria-labelledby="rs-related" className="mt-[clamp(56px,7vw,96px)] border-t border-ink/15 pt-10">
            <h2 id="rs-related" className="text-[clamp(22px,2.4vw,30px)] font-extrabold tracking-[-0.02em] text-ink">
              Related
            </h2>
            <CardRail label="Related research" count={related.length} noun="related" showCount={false}>
              {related.map((r) => (
                <RailItem key={r.slug} width="five">
                  <ResearchTile entry={r} />
                </RailItem>
              ))}
            </CardRail>
          </section>
        )}
      </Container>
    </article>
  );
}

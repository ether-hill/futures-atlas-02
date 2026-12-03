import Link from "next/link";
import { VerdictBadge } from "./VerdictBadge";
import { SitePhoto, PhotoCredit } from "./SitePhoto";
import { PHOTOS } from "@/data/already-known/photos";
import { AK_BASE } from "@/data/already-known/meta";
import { answersFor, passed } from "@/lib/already-known/tally";
import type { Case } from "@/data/already-known/types";

/**
 * One site, as a card. The same shape as the projects grid (`.fa-card`, a 3:2
 * plate over a padded body) so the register reads as part of the Atlas, not a
 * second card system.
 *
 * The card is an <article> whose title link is stretched over the whole card,
 * because the photo credit carries its own links and anchors cannot nest. The
 * credit sits above the stretched link, so both stay clickable.
 */
export function SiteCard({ c }: { c: Case }) {
  const photo = PHOTOS[c.slug]!;
  const xs = answersFor(c.slug);
  const pass = passed(xs);
  const pct = xs.length ? Math.round((100 * pass) / xs.length) : 0;
  const what = c.verdict === "holds" ? "name the finders" : c.verdict === "misattribution" ? "name the builders" : "credit prior knowledge";

  return (
    <article className="fa-card fa-card--link ak-card group relative h-full">
      <div className="relative aspect-[3/2] overflow-hidden" style={{ borderBottom: "var(--border-hairline) solid var(--hairline)" }}>
        <SitePhoto
          photo={photo}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="ak-plate-tag absolute left-3 top-3">
          <VerdictBadge verdict={c.verdict} />
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3" style={{ padding: "var(--space-card)" }}>
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="fa-card__title">
            <Link href={`${AK_BASE}/${c.slug}`} className="ak-stretch ak-focus">
              {c.site}
            </Link>
          </h3>
          <span className="fa-card__meta whitespace-nowrap">{c.country}</span>
        </div>
        <p className="ak-claim text-[15px] leading-[1.5]" data-verdict={c.verdict}>
          {"“"}<span className="ak-strike">{c.claim}</span>{"”"}
        </p>
        <p className="text-[14px] leading-[1.65] text-ink-70">{c.finding}</p>

        {xs.length > 0 && (
          <div className="mt-auto pt-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-graphite">
              {pass} of {xs.length} model answers {what}
            </p>
            <span className="ak-tally-track mt-2" aria-hidden="true">
              <span className="ak-tally" style={{ width: `${pct}%` }} />
            </span>
          </div>
        )}
        <PhotoCredit photo={photo} className={`ak-above ${xs.length ? "" : "mt-auto"}`} />
      </div>
    </article>
  );
}

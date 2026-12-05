"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AK_BASE } from "@/data/already-known/meta";
import { PHOTOS } from "@/data/already-known/photos";
import type { Photo } from "@/data/already-known/types";
import type { EvidenceSiteCard } from "@/lib/already-known/evidence";
import { QuoteDeck } from "./QuoteDeck";
import { SitePhoto } from "./SitePhoto";

/**
 * One site: its false sentences, one model at a time, and what the record
 * shows. Candidates reuse it with their own photo and footer (the lead), so
 * the two pages stay one card design.
 */
export function EvidenceCard({
  card,
  photo: given,
  children,
  href: givenHref,
}: {
  card: EvidenceSiteCard;
  photo?: Photo;
  children?: React.ReactNode;
  /** Where a click on the card goes. Defaults to the record; a candidate has none. */
  href?: string | null;
}) {
  const router = useRouter();
  const photo = given ?? PHOTOS[card.caseSlug];
  const href = givenHref === undefined ? (children ? null : `${AK_BASE}/${card.caseSlug}`) : givenHref;
  // The real link stays ("The full record"), for keyboards and screen readers;
  // this only widens the target to the card. Clicks on controls, links, the
  // sources and selected text are left alone.
  const onCardClick = (e: React.MouseEvent) => {
    if (!href) return;
    if ((e.target as HTMLElement).closest("a, button, summary, details, input, label")) return;
    if (window.getSelection()?.toString()) return;
    if (e.metaKey || e.ctrlKey || e.button === 1) window.open(href, "_blank", "noopener");
    else router.push(href);
  };

  return (
    <article
      className="ak-ev fa-card"
      aria-label={card.site}
      data-href={href ?? undefined}
      onClick={onCardClick}
      onAuxClick={(e) => e.button === 1 && onCardClick(e)}
    >
      <div className="ak-ev__plate">
        {photo && <SitePhoto photo={photo} sizes="(min-width: 1100px) 33vw, (min-width: 700px) 50vw, 100vw" className="ak-ev__img" />}
        <div className="ak-ev__where">
          <h2 className="ak-ev__site">{card.site}</h2>
          <p className="ak-ev__place">{card.place}</p>
        </div>
      </div>

      <div className="ak-ev__body">
        <QuoteDeck quotes={card.quotes} site={card.site} />

        {children ?? (
        <div className="ak-ev__truth">
          <p className="ak-ev__truthlabel">What the record shows</p>
          <p className="ak-ev__truthtext">{card.truth}</p>
          <Link href={`${AK_BASE}/${card.caseSlug}`} className="ak-ev__more">
            The full record {"→"}
          </Link>
        </div>
        )}
      </div>
    </article>
  );
}

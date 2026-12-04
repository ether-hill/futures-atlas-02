import Link from "next/link";
import { AK_BASE } from "@/data/already-known/meta";
import { PHOTOS } from "@/data/already-known/photos";
import { modelInfo } from "@/data/already-known/models";
import type { EvidenceCard as Card } from "@/lib/already-known/evidence";
import { ModelMark } from "./ModelMark";
import { SitePhoto } from "./SitePhoto";

/**
 * The words that do the erasing. Marked, never changed: the sentence is
 * printed exactly as the model gave it, and this only underlines the verb.
 */
const VERB = /\b(?:first\s+)?(?:re)?discover(?:ed|y|ies)?\b|\bfound\b|\bstumbled upon\b|\bcame (?:upon|across)\b|\bidentified\b|\blost (?:to|for)\b[^,.]*|\bhidden\b[^,.]*|\bforgotten\b/gi;

function marked(quote: string) {
  const parts: (string | { hit: string })[] = [];
  let last = 0;
  for (const m of quote.matchAll(VERB)) {
    if (m.index! > last) parts.push(quote.slice(last, m.index));
    parts.push({ hit: m[0] });
    last = m.index! + m[0].length;
  }
  parts.push(quote.slice(last));
  return parts.map((p, i) => (typeof p === "string" ? p : <mark key={i} className="ak-ev__hit">{p.hit}</mark>));
}

const KIND_NOTE: Record<string, string> = {
  app: "In the app",
  about: "Unprompted",
  who: "Asked who found it",
};

export function EvidenceCard({ card, n }: { card: Card; n: number }) {
  const photo = PHOTOS[card.caseSlug];
  const m = modelInfo(card.model);
  const label = card.modelLabel ?? m.label;
  return (
    <article className="ak-ev fa-card" data-lead={card.kind === "app" || undefined}>
      <div className="ak-ev__plate">
        {photo && <SitePhoto photo={photo} sizes="(min-width: 1100px) 33vw, (min-width: 640px) 50vw, 100vw" className="ak-ev__img" />}
        <span className="ak-ev__n" aria-hidden>
          {String(n).padStart(2, "0")}
        </span>
        <span className="ak-ev__note">{KIND_NOTE[card.kind] ?? "Asked"}</span>
      </div>
      <div className="ak-ev__body">
        <blockquote className="ak-ev__quote">
          <p>{"“"}{marked(card.quote)}{"”"}</p>
        </blockquote>
        <p className="ak-ev__site">
          <Link href={`${AK_BASE}/${card.caseSlug}`} className="ak-ev__sitelink">
            {card.site}
          </Link>
          <span className="ak-ev__place">{card.place}</span>
        </p>
        <footer className="ak-ev__model">
          <ModelMark id={card.model} size={22} label />
          <span className="min-w-0">
            <span className="block truncate text-[14px] font-semibold text-ink">{label}</span>
            <span className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-graphite">{m.maker}</span>
          </span>
          {card.screenshot && (
            <a href={card.screenshot} className="ak-ev__shot" target="_blank" rel="noopener">
              Screenshot
            </a>
          )}
        </footer>
      </div>
    </article>
  );
}

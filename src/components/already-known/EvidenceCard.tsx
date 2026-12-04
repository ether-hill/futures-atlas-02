"use client";

import Link from "next/link";
import { useState } from "react";
import { AK_BASE } from "@/data/already-known/meta";
import { PHOTOS } from "@/data/already-known/photos";
import { modelInfo } from "@/data/already-known/models";
import type { EvidenceSiteCard } from "@/lib/already-known/evidence";
import { ModelMark } from "./ModelMark";
import { SitePhoto } from "./SitePhoto";

/**
 * The words that do the erasing. Marked, never changed: the sentence is
 * printed exactly as the model gave it, and this only underlines the verb.
 */
const VERB = /\b(?:first\s+)?discovered\b|\bfound\b|\bstumbled (?:up)?on\b|\bcame (?:up)?on\b|\bcame across\b/gi;

function marked(quote: string) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of quote.matchAll(VERB)) {
    if (m.index! > last) out.push(quote.slice(last, m.index));
    out.push(
      <mark key={m.index} className="ak-ev__hit">
        {m[0]}
      </mark>,
    );
    last = m.index! + m[0].length;
  }
  out.push(quote.slice(last));
  return out;
}

/** One site: its false sentences, one model at a time, and what the record shows. */
export function EvidenceCard({ card }: { card: EvidenceSiteCard }) {
  const [i, setI] = useState(0);
  const n = card.quotes.length;
  const q = card.quotes[i]!;
  const m = modelInfo(q.model);
  const photo = PHOTOS[card.caseSlug];
  const go = (d: number) => setI((x) => (x + d + n) % n);

  return (
    <article className="ak-ev fa-card" aria-label={card.site}>
      <div className="ak-ev__plate">
        {photo && <SitePhoto photo={photo} sizes="(min-width: 900px) 50vw, 100vw" className="ak-ev__img" />}
        <div className="ak-ev__where">
          <h2 className="ak-ev__site">{card.site}</h2>
          <p className="ak-ev__place">{card.place}</p>
        </div>
      </div>

      <div className="ak-ev__body">
        <div className="ak-ev__slide" aria-live="polite">
          <blockquote className="ak-ev__quote" key={i}>
            <p>
              {"“"}
              {marked(q.quote)}
              {"”"}
            </p>
          </blockquote>
          <div className="ak-ev__model">
            <ModelMark id={q.model} size={22} label />
            <span className="min-w-0">
              <span className="block truncate text-[14px] font-semibold text-ink">{q.modelLabel ?? m.label}</span>
              <span className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-graphite">{m.maker}</span>
            </span>
            {q.screenshot && (
              <a href={q.screenshot} className="ak-ev__shot" target="_blank" rel="noopener">
                Screenshot
              </a>
            )}
          </div>
        </div>

        {n > 1 && (
          <div className="ak-ev__pager">
            <button type="button" onClick={() => go(-1)} aria-label={`Previous model on ${card.site}`}>
              {"←"}
            </button>
            <span className="ak-ev__dots" aria-hidden>
              {card.quotes.map((_, j) => (
                <span key={j} data-on={j === i || undefined} />
              ))}
            </span>
            <span className="ak-ev__count">
              {i + 1} / {n} models
            </span>
            <button type="button" onClick={() => go(1)} aria-label={`Next model on ${card.site}`}>
              {"→"}
            </button>
          </div>
        )}

        <div className="ak-ev__truth">
          <p className="ak-ev__truthlabel">What the record shows</p>
          <p className="ak-ev__truthtext">{card.truth}</p>
          <Link href={`${AK_BASE}/${card.caseSlug}`} className="ak-ev__more">
            The full record {"→"}
          </Link>
        </div>
      </div>
    </article>
  );
}

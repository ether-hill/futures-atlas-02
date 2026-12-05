"use client";

import { useRef, useState } from "react";
import { modelInfo } from "@/data/already-known/models";
import type { EvidenceQuote } from "@/lib/already-known/evidence";
import { ModelMark } from "./ModelMark";

/**
 * The words that do the erasing. Marked, never changed: the sentence is
 * printed exactly as the model gave it, and this only underlines the verb.
 */
const VERB = /\b(?:first\s+)?discovered\b|\bfound\b|\bstumbled (?:up)?on\b|\bcame (?:up)?on\b|\bcame across\b/gi;

export function marked(quote: string) {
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

/**
 * One site's false sentences, one model at a time, on a sliding track (swipe
 * on touch and pen; a mouse uses the arrows). Shared by the Claims card and
 * the register page's hero, so the two stay one design. `compact` is the
 * hero's mini pager: no rules, smaller arrows. The click that ends a swipe is
 * swallowed here, so a clickable card around the deck does not open.
 */
export function QuoteDeck({ quotes, site, compact = false }: { quotes: EvidenceQuote[]; site: string; compact?: boolean }) {
  const [i, setI] = useState(0);
  const n = quotes.length;
  const go = (d: number) => setI((x) => (x + d + n) % n);
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") start.current = { x: e.clientX, y: e.clientY };
  };
  const onUp = (e: React.PointerEvent) => {
    const s0 = start.current;
    start.current = null;
    if (!s0 || n < 2) return;
    const dx = e.clientX - s0.x;
    // 40px is a deliberate horizontal move, not a scroll that drifted.
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - s0.y)) {
      swiped.current = true;
      go(dx < 0 ? 1 : -1);
    }
  };

  return (
    <div className="ak-deck" data-compact={compact || undefined}>
      <div
        className="ak-ev__viewport"
        aria-live="polite"
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerCancel={() => (start.current = null)}
        onClickCapture={(e) => {
          if (swiped.current) {
            swiped.current = false;
            e.stopPropagation();
          }
        }}
      >
        <div className="ak-ev__track" style={{ transform: `translateX(-${i * 100}%)` }}>
          {quotes.map((qq, j) => {
            const mm = modelInfo(qq.model);
            return (
              <div key={j} className="ak-ev__slide" aria-hidden={j !== i || undefined} inert={j !== i || undefined}>
                <blockquote className="ak-ev__quote">
                  <p>
                    {"“"}
                    {marked(qq.quote)}
                    {"”"}
                  </p>
                </blockquote>
                <div className="ak-ev__model">
                  <ModelMark id={qq.model} size={compact ? 20 : 22} label />
                  <span className="min-w-0">
                    <span className="ak-ev__mname">{qq.modelLabel ?? mm.label}</span>
                    <span className="ak-ev__mmaker">{mm.maker}</span>
                  </span>
                  {qq.screenshot && (
                    <a href={qq.screenshot} className="ak-ev__shot" target="_blank" rel="noopener">
                      Screenshot
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {n > 1 && (
        <div className="ak-ev__pager">
          <button type="button" onClick={() => go(-1)} aria-label={`Previous model on ${site}`}>
            {"←"}
          </button>
          <span className="ak-ev__dots" aria-hidden>
            {quotes.map((_, j) => (
              <span key={j} data-on={j === i || undefined} />
            ))}
          </span>
          <span className="ak-ev__count">
            {i + 1} / {n} models
          </span>
          <button type="button" onClick={() => go(1)} aria-label={`Next model on ${site}`}>
            {"→"}
          </button>
        </div>
      )}
    </div>
  );
}

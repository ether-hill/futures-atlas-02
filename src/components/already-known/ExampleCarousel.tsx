"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { srcFor } from "@/data/already-known/photos";
import type { Photo } from "@/data/already-known/types";

export interface Example {
  slug: string;
  href: string;
  site: string;
  country: string;
  claim: string;
  fact: string; // one evidence line, verbatim from the record
  factLabel: string;
  factDate?: string;
  modelLine: string; // computed from the stored answers, server side
  photo: Photo;
}

/**
 * Four records where the error is plain once you see the evidence. A native
 * scroll-snap track (swipe, trackpad and keyboard all work without script)
 * with buttons on top; the counter follows whichever card is in view.
 */
export function ExampleCarousel({ examples }: { examples: Example[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [cur, setCur] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCur(Number((e.target as HTMLElement).dataset.n));
      },
      { root: el, threshold: 0.6 },
    );
    el.querySelectorAll("[data-n]").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  const go = (n: number) => {
    const el = track.current;
    const li = el?.querySelector<HTMLElement>(`[data-n="${n}"]`);
    if (el && li) el.scrollTo({ left: li.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };

  return (
    <div aria-roledescription="carousel" aria-label="Four examples">
      <div className="flex items-center justify-end gap-3">
        <span className="font-mono text-[12px] tracking-[0.1em] text-graphite" aria-live="polite">
          {String(cur + 1).padStart(2, "0")} / {String(examples.length).padStart(2, "0")}
        </span>
        <button type="button" className="ak-arrow ak-focus" onClick={() => go(Math.max(0, cur - 1))} disabled={cur === 0} aria-label="Previous example">
          ←
        </button>
        <button
          type="button"
          className="ak-arrow ak-focus"
          onClick={() => go(Math.min(examples.length - 1, cur + 1))}
          disabled={cur === examples.length - 1}
          aria-label="Next example"
        >
          →
        </button>
      </div>

      <ul ref={track} className="ak-track mt-5" tabIndex={0} aria-label="Examples, scroll sideways">
        {examples.map((e, n) => (
          <li key={e.slug} data-n={n} className="ak-slide" aria-roledescription="slide" aria-label={`${n + 1} of ${examples.length}: ${e.site}`}>
            <article className="fa-card ak-example h-full overflow-hidden">
              <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[460px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={e.photo.src}
                  srcSet={`${srcFor(e.photo, 500)} 500w, ${e.photo.src} 960w, ${srcFor(e.photo, 1280)} 1280w`}
                  sizes="(min-width: 768px) 45vw, 90vw"
                  alt={e.photo.alt}
                  loading="lazy"
                  decoding="async"
                  crossOrigin="anonymous"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-5" style={{ padding: "var(--space-card)" }}>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[clamp(24px,2.4vw,32px)] font-extrabold tracking-[-0.015em] text-ink">{e.site}</h3>
                  <span className="fa-card__meta">{e.country}</span>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-graphite">What gets written</p>
                  <p className="ak-claim mt-1 text-[clamp(18px,1.7vw,22px)] leading-[1.4]" data-verdict="erasure">
                    {"“"}
                    <span className="ak-strike">{e.claim}</span>
                    {"”"}
                  </p>
                </div>
                <div className="ak-ruled" data-verdict="holds" style={{ borderLeftStyle: "solid" }}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-graphite">
                    {e.factLabel}
                    {e.factDate ? ` · ${e.factDate}` : ""}
                  </p>
                  <p className="mt-1 text-[16px] leading-[1.6] text-ink">{e.fact}</p>
                </div>
                <p className="text-[14px] leading-[1.6] text-ink-70">{e.modelLine}</p>
                <div className="mt-auto flex flex-wrap items-end justify-between gap-3">
                  <Link href={e.href} className="ak-focus border-b border-ink pb-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink hover:text-accent">
                    Read the record →
                  </Link>
                  <p className="font-mono text-[10px] leading-[1.6] tracking-[0.04em] text-graphite">
                    Photo: {e.photo.credit} ·{" "}
                    {e.photo.licenseUrl ? (
                      <a href={e.photo.licenseUrl} rel="noopener license" className="underline underline-offset-2 hover:text-ink">
                        {e.photo.license}
                      </a>
                    ) : (
                      e.photo.license
                    )}{" "}
                    ·{" "}
                    <a href={e.photo.sourceUrl} rel="noopener" className="underline underline-offset-2 hover:text-ink">
                      Commons
                    </a>
                  </p>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}

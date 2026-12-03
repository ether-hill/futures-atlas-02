"use client";

import { useEffect, useRef, useState } from "react";
import { srcFor } from "@/data/already-known/photos";
import type { Photo } from "@/data/already-known/types";

export interface Slide {
  site: string;
  photo: Photo;
}

const INTERVAL_MS = 6500;

/**
 * The banner: full-bleed photographs of the sites, crossfading, with the
 * title over them. Every slide shows its own credit and licence; that line is
 * a licence term, not decoration.
 *
 * Motion rules: it does not advance for a visitor who asked for reduced
 * motion, it stops while the tab is hidden, and there is always a visible
 * pause button (WCAG 2.2.2: anything that moves for more than five seconds
 * must be pausable).
 */
export function HeroSlideshow({ slides, children }: { slides: Slide[]; children: React.ReactNode }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  const running = playing && !reduced;
  useEffect(() => {
    if (!running) return;
    const tick = () => {
      if (!document.hidden) setI((n) => (n + 1) % slides.length);
    };
    timer.current = window.setInterval(tick, INTERVAL_MS);
    return () => window.clearInterval(timer.current);
  }, [running, slides.length, i]);

  const cur = slides[i]!;

  return (
    <section aria-roledescription="carousel" aria-label="Photographs of the sites" className="ak-hero">
      {slides.map((s, n) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={s.photo.src}
          src={s.photo.src}
          srcSet={`${srcFor(s.photo, 960)} 960w, ${srcFor(s.photo, 1280)} 1280w, ${srcFor(s.photo, 1920)} 1920w`}
          sizes="100vw"
          alt={n === i ? s.photo.alt : ""}
          aria-hidden={n === i ? undefined : true}
          loading={n < 2 ? "eager" : "lazy"}
          fetchPriority={n === 0 ? "high" : undefined}
          decoding="async"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
          className="ak-hero__img"
          data-on={n === i}
        />
      ))}
      <div className="ak-hero__scrim" aria-hidden="true" />

      <div className="ak-hero__body">{children}</div>

      <div className="ak-hero__bar">
        <div className="ak-hero__controls">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="ak-hero__btn ak-focus"
            aria-label={running ? "Pause the slideshow" : "Play the slideshow"}
            disabled={reduced}
            title={reduced ? "Paused because your system asks for reduced motion" : undefined}
          >
            {running ? (
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="currentColor">
                <rect x="3" y="2" width="3.5" height="12" />
                <rect x="9.5" y="2" width="3.5" height="12" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="currentColor">
                <path d="M4 2l10 6-10 6z" />
              </svg>
            )}
          </button>
          <ol className="ak-hero__dots">
            {slides.map((s, n) => (
              <li key={s.site}>
                <button
                  type="button"
                  onClick={() => setI(n)}
                  aria-label={`Show ${s.site}`}
                  aria-current={n === i ? "true" : undefined}
                  className="ak-hero__dot ak-focus"
                />
              </li>
            ))}
          </ol>
        </div>
        <p className="ak-hero__credit" aria-live="polite">
          <span className="ak-hero__site">{cur.site}</span> · Photo: {cur.photo.credit} ·{" "}
          {cur.photo.licenseUrl ? (
            <a href={cur.photo.licenseUrl} rel="noopener license">
              {cur.photo.license}
            </a>
          ) : (
            cur.photo.license
          )}{" "}
          ·{" "}
          <a href={cur.photo.sourceUrl} rel="noopener">
            Wikimedia Commons
          </a>
        </p>
      </div>
    </section>
  );
}

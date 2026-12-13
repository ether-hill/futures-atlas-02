"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The overview's banner: a montage cut from the gallery's renders
 * (public/physaria/hero.mp4). Muted, looping, with a pause button; under
 * reduced motion it opens paused on its poster.
 */
export function HeroMontage({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      setPlaying(false);
    } else void v.play().catch(() => setPlaying(false));
  }, []);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) { void v.play(); setPlaying(true); } else { v.pause(); setPlaying(false); }
  };
  return (
    <>
      <video ref={ref} className="phy-hero__video" src={src} poster={poster} muted loop playsInline preload="auto" aria-hidden="true" />
      <button type="button" className="phy-hero__pause" onClick={toggle} aria-label={playing ? "Pause the montage" : "Play the montage"}>
        {playing ? "❚❚" : "▶"}
      </button>
    </>
  );
}

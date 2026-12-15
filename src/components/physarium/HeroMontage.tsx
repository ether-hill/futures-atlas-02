"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The overview's banner: a montage cut from the gallery's renders
 * (public/physarium/hero.mp4). Muted, looping, with a pause button; under
 * reduced motion it opens paused on its poster. `videoClass` / `pauseClass`
 * let the site homepage (staging only) use it outside the .physarium scope.
 */
export function HeroMontage({ src, poster, videoClass = "phy-hero__video", pauseClass = "phy-hero__pause" }: { src: string; poster: string; videoClass?: string; pauseClass?: string }) {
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
      <video ref={ref} className={videoClass} src={src} poster={poster} muted loop playsInline preload="auto" aria-hidden="true" />
      <button type="button" className={pauseClass} onClick={toggle} aria-label={playing ? "Pause the montage" : "Play the montage"}>
        {playing ? "❚❚" : "▶"}
      </button>
    </>
  );
}

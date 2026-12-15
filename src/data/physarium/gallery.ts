/**
 * The gallery: renders made with the studio.
 *
 * Sources are the MP4s in projects/Physaria/gallery (not served; 2 GB at up
 * to 2984 px). What is served lives in public/physarium/gallery/<id>.*:
 *   <id>.mp4       the whole clip with its own soundtrack, 1080 px on the
 *                  short side, aspect kept (audio stream-copied, never dropped)
 *   <id>-loop.mp4  480 px square, 6 s, silent: the card's hover preview
 *   <id>.jpg       800 px square poster, from the same moment as the loop
 * The preset name, seed and size come from each source file's name (the
 * studio writes them there), never retyped. Which tool made a clip is not
 * shown. One master is not listed: a second encode of bubblegum-108443255 at
 * a lower bitrate (same seed, same frames).
 */
export interface GalleryItem {
  id: string;
  title: string;
  /** The preset, as the file name gives it. */
  preset?: string;
  seed?: number;
  /** The master's frame, px. */
  width: number;
  height: number;
  /** The master's length, s. */
  seconds: number;
  /**
   * Seconds per frame to export at this size, timed with the studio's own
   * exporter (scratchpad rbench.mjs, 2026-12-13) on a 2019 MacBook Pro
   * (i7-9750H, Intel UHD 630): the clip's preset family at its size, 1024 px
   * simulation detail, sound off. An estimate: terrain, 3D, more agents or a
   * finer simulation take longer.
   */
  spf: number;
}

const SPF = { neon1080: 0.048, neon1920: 0.062, star1080: 0.053, star1920: 0.072, star2984: 0.087, bubble2984: 0.081, v7_2556: 0.06 };

export const GALLERY: GalleryItem[] = [
  { id: "neon-colonies-452874373", title: "Crater rim", preset: "Neon colonies", seed: 452874373, width: 1920, height: 1920, seconds: 20, spf: SPF.neon1920 },
  { id: "solarseed-686099055", title: "Vortex", preset: "Solarseed", seed: 686099055, width: 1920, height: 1920, seconds: 30, spf: SPF.star1920 },
  { id: "neon-colonies-870384368", title: "Halo", preset: "Neon colonies", seed: 870384368, width: 1920, height: 1920, seconds: 60, spf: SPF.neon1920 },
  { id: "amber-filaments", title: "Amber filaments", width: 2984, height: 2984, seconds: 18, spf: SPF.star2984 },
  { id: "neon-colonies-277871980", title: "Bloom", preset: "Neon colonies", seed: 277871980, width: 1920, height: 1920, seconds: 20, spf: SPF.neon1920 },
  { id: "starseed-201786755", title: "Web", preset: "Starseed", seed: 201786755, width: 2984, height: 2984, seconds: 29, spf: SPF.star2984 },
  { id: "neon-colonies-853280779", title: "Red cells", preset: "Neon colonies", seed: 853280779, width: 1920, height: 1920, seconds: 20, spf: SPF.neon1920 },
  { id: "bubblegum-108443255", title: "Eclipse", preset: "Bubblegum", seed: 108443255, width: 2984, height: 2984, seconds: 46, spf: SPF.bubble2984 },
  { id: "neon-colonies-773217382", title: "Ridgeline", preset: "Neon colonies", seed: 773217382, width: 1920, height: 1920, seconds: 30, spf: SPF.neon1920 },
  { id: "solarseed-940689655", title: "Burst", preset: "Solarseed", seed: 940689655, width: 2012, height: 2012, seconds: 15, spf: SPF.star1920 },
  { id: "neon-colonies-283542613", title: "Tangle", preset: "Neon colonies", seed: 283542613, width: 1080, height: 1080, seconds: 20, spf: SPF.neon1080 },
  { id: "sma-v7-377858803", title: "Ring", seed: 377858803, width: 2556, height: 2556, seconds: 20, spf: SPF.v7_2556 },
  { id: "neon-colonies-896311993", title: "Two nests", preset: "Neon colonies", seed: 896311993, width: 1080, height: 1080, seconds: 20, spf: SPF.neon1080 },
  { id: "solarseed-993209949", title: "Embers", preset: "Solarseed", seed: 993209949, width: 1920, height: 1080, seconds: 120, spf: SPF.star1920 },
  { id: "neon-colonies-693902328", title: "Tide", preset: "Neon colonies", seed: 693902328, width: 1920, height: 1920, seconds: 20, spf: SPF.neon1920 },
  { id: "solarseed-373370705", title: "Cells", preset: "Solarseed", seed: 373370705, width: 1920, height: 1920, seconds: 15, spf: SPF.star1920 },
  { id: "starseed-3566262", title: "Terrain I", preset: "Starseed", seed: 3566262, width: 1080, height: 1080, seconds: 15, spf: SPF.star1080 },
  { id: "neon-colonies-89875390", title: "Green drift", preset: "Neon colonies", seed: 89875390, width: 1920, height: 1920, seconds: 20, spf: SPF.neon1920 },
  { id: "starseed-627835574", title: "Terrain II", preset: "Starseed", seed: 627835574, width: 1080, height: 1080, seconds: 15, spf: SPF.star1080 },
];

export const galleryMedia = (id: string) => ({
  video: `/physarium/gallery/${id}.mp4`,
  loop: `/physarium/gallery/${id}-loop.mp4`,
  poster: `/physarium/gallery/${id}.jpg`,
});

/** "Neon colonies · seed 452874373": only what the file name said. */
export const galleryMeta = (g: GalleryItem) =>
  [g.preset, g.seed !== undefined ? `seed ${g.seed}` : null].filter(Boolean).join(" · ");

const clock = (s: number) => (s < 60 ? `${Math.max(10, Math.round(s / 10) * 10)} s` : `${Math.round(s / 60)} min`);
/** "0:20 · 1920 × 1920 · ~40 s to render" */
export const galleryFacts = (g: GalleryItem) => {
  const len = `${Math.floor(g.seconds / 60)}:${String(Math.round(g.seconds % 60)).padStart(2, "0")}`;
  return `${len} · ${g.width} × ${g.height} · ~${clock(g.seconds * 30 * g.spf)} to render`;
};

/**
 * The gallery: renders made with the studio and its sibling, SMA Config.
 *
 * Sources are the MP4s in projects/Physaria/gallery (not served; 2 GB at up
 * to 2984 px). What is served lives in public/physaria/gallery/<id>.*:
 *   <id>.mp4       1080 px, H.264, the first 30 s at most
 *   <id>-loop.mp4  480 px, 6 s, for cards and hover previews
 *   <id>.jpg       800 px poster, from the same moment as the loop
 * The preset name, seed and size come from each source file's name (the
 * studio writes them there), never retyped. `tool` is only set where the file
 * name says which tool made it. One file was a duplicate render of the same
 * seed at a different bitrate and is left out.
 */
export interface GalleryItem {
  id: string;
  title: string;
  /** The studio the file name says made it; absent when the name does not say. */
  tool?: "Physaria" | "SMA Config";
  /** The preset, as the file name gives it. */
  preset?: string;
  seed?: number;
  /** The original render's side, px (all square). */
  size: number;
  /** The original render's length, s. The web copy stops at 30. */
  seconds: number;
}

export const GALLERY: GalleryItem[] = [
  { id: "neon-colonies-452874373", title: "Crater rim", tool: "Physaria", preset: "Neon colonies", seed: 452874373, size: 1920, seconds: 20 },
  { id: "solarseed-686099055", title: "Vortex", tool: "SMA Config", preset: "Solarseed", seed: 686099055, size: 1920, seconds: 30 },
  { id: "neon-colonies-870384368", title: "Halo", tool: "Physaria", preset: "Neon colonies", seed: 870384368, size: 1920, seconds: 60 },
  { id: "amber-filaments", title: "Amber filaments", size: 2984, seconds: 18 },
  { id: "neon-colonies-277871980", title: "Bloom", tool: "Physaria", preset: "Neon colonies", seed: 277871980, size: 1920, seconds: 20 },
  { id: "starseed-201786755", title: "Web", tool: "SMA Config", preset: "Starseed", seed: 201786755, size: 2984, seconds: 29 },
  { id: "neon-colonies-853280779", title: "Red cells", tool: "Physaria", preset: "Neon colonies", seed: 853280779, size: 1920, seconds: 20 },
  { id: "bubblegum-108443255", title: "Eclipse", tool: "SMA Config", preset: "Bubblegum", seed: 108443255, size: 2984, seconds: 46 },
  { id: "neon-colonies-773217382", title: "Ridgeline", tool: "Physaria", preset: "Neon colonies", seed: 773217382, size: 1920, seconds: 30 },
  { id: "solarseed-940689655", title: "Burst", tool: "SMA Config", preset: "Solarseed", seed: 940689655, size: 2012, seconds: 15 },
  { id: "neon-colonies-283542613", title: "Tangle", tool: "Physaria", preset: "Neon colonies", seed: 283542613, size: 1080, seconds: 20 },
  { id: "sma-v7-377858803", title: "Ring", tool: "SMA Config", seed: 377858803, size: 2556, seconds: 20 },
  { id: "neon-colonies-896311993", title: "Two nests", tool: "Physaria", preset: "Neon colonies", seed: 896311993, size: 1080, seconds: 20 },
  { id: "solarseed-993209949", title: "Embers", tool: "SMA Config", preset: "Solarseed", seed: 993209949, size: 2984, seconds: 120 },
  { id: "neon-colonies-693902328", title: "Tide", tool: "Physaria", preset: "Neon colonies", seed: 693902328, size: 1920, seconds: 20 },
  { id: "solarseed-373370705", title: "Cells", tool: "SMA Config", preset: "Solarseed", seed: 373370705, size: 1920, seconds: 15 },
  { id: "starseed-3566262", title: "Terrain I", tool: "SMA Config", preset: "Starseed", seed: 3566262, size: 1080, seconds: 15 },
  { id: "neon-colonies-89875390", title: "Green drift", tool: "Physaria", preset: "Neon colonies", seed: 89875390, size: 1920, seconds: 20 },
  { id: "starseed-627835574", title: "Terrain II", tool: "SMA Config", preset: "Starseed", seed: 627835574, size: 1080, seconds: 15 },
];

export const galleryMedia = (id: string) => ({
  video: `/physaria/gallery/${id}.mp4`,
  loop: `/physaria/gallery/${id}-loop.mp4`,
  poster: `/physaria/gallery/${id}.jpg`,
});

/** "Physaria · Neon colonies · seed 452874373": only what the file name said. */
export const galleryMeta = (g: GalleryItem) =>
  [g.tool, g.preset, g.seed !== undefined ? `seed ${g.seed}` : null].filter(Boolean).join(" · ");

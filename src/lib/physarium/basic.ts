/**
 * Physarium Basic: the same engine, sized to run on a slow laptop or a phone.
 *
 * What makes it light, against the advanced studio's defaults:
 *   - 65,536 agents (256²) instead of 262,144, on a 640 px stage instead of 1024,
 *     so every step touches about a quarter of the pixels and agents;
 *   - no depth of field, occlusion, cast shadow or fibres (the costly loops in
 *     the compose shader); the volume look falls back to wet relief;
 *   - at most 3 steps a frame, and the run slows down rather than queueing work
 *     when a frame is late (see the loop in PhysariumBasic.tsx);
 *   - no terrain, camera motion, metronome or sound.
 *
 * `lite()` rescales a preset to that stage so it keeps its look: distances in
 * pixels shrink with the stage, and the deposit is rescaled by the change in
 * agents per pixel, so a vein is as bright with fewer agents. Pure functions,
 * no DOM: the page is src/components/physarium/PhysariumBasic.tsx.
 */
import { PRESET_BY_ID, STYLE_BY_ID, type Params, type Preset } from "./params";
import { SMA_PRESETS } from "./smaPresets";

export const BASIC_SIDE = 640;
export const BASIC_AGENTS = 256; // agentTexW: 256² = 65,536 agents
const REF_SIDE = 1024; // the stage the presets were tuned on

export function lite(p: Params, agentTexW = BASIC_AGENTS): Params {
  const k = BASIC_SIDE / REF_SIDE;
  const before = (p.agentTexW * p.agentTexW) / (REF_SIDE * REF_SIDE);
  const after = (agentTexW * agentTexW) / (BASIC_SIDE * BASIC_SIDE);
  return {
    ...p,
    agentTexW,
    sensorDist: p.sensorDist * k,
    stepSize: p.stepSize * k,
    foodRadius: p.foodRadius * k,
    deposit: p.deposit * (before / after),
    stepsPerFrame: Math.min(3, p.stepsPerFrame),
    look: p.look === "volume" ? "relief" : p.look,
    occlusion: 0, shadow: 0, fuzz: 0, subsurface: 0,
    dof: 0,
  };
}

/**
 * A preset fitted to a stage of w×h with `agentTexW`² agents. `k` scales the
 * pixel distances (sensor, step, food), so a pattern keeps its size RELATIVE
 * TO THE FRAME: 1 at a 1080 px short side (the HD export, where presets are
 * used as tuned), less on Basic's smaller live stage. The deposit is rescaled
 * by the change in agents per pixel, so a vein is as bright either way.
 */
export function fitStage(p: Params, agentTexW: number, w: number, h: number, k: number): Params {
  const before = (p.agentTexW * p.agentTexW) / (REF_SIDE * REF_SIDE);
  const after = (agentTexW * agentTexW) / (w * h);
  return { ...p, agentTexW, sensorDist: p.sensorDist * k, stepSize: p.stepSize * k, foodRadius: p.foodRadius * k, deposit: p.deposit * (before / after) };
}
/** What Basic's live view drops to stay light (the export keeps them). */
export function liteLook(p: Params): Params {
  return { ...p, stepsPerFrame: Math.min(3, p.stepsPerFrame), look: p.look === "volume" ? "relief" : p.look, occlusion: 0, shadow: 0, fuzz: 0, subsurface: 0, dof: 0 };
}

/** The video shapes, all HD, and the live stage that previews each (about the same pixel count). */
export const BASIC_SHAPES = {
  portrait: { label: "portrait 1080×1920", w: 1080, h: 1920, lw: 450, lh: 800 },
  square: { label: "square 1080×1080", w: 1080, h: 1080, lw: 640, lh: 640 },
  wide: { label: "wide 1920×1080", w: 1920, h: 1080, lw: 800, lh: 450 },
} as const;
export type BasicShape = keyof typeof BASIC_SHAPES;

/**
 * "Random life": the slime's rules wander, slowly and differently per run.
 * Each setting drifts toward a point that moves on two slow sines seeded from
 * the run's seed and the setting's name, so a video export replays it exactly.
 * `amount` 0 = the preset as set, 1 = all the way to the wandering point.
 */
const DRIFT: { k: keyof Params; min: number; max: number }[] = [
  { k: "sensorAngle", min: 8, max: 65 }, { k: "sensorDist", min: 4, max: 26 }, { k: "turnSpeed", min: 8, max: 60 },
  { k: "stepSize", min: 0.5, max: 2 }, { k: "behaviour", min: 0, max: 0.85 }, { k: "decay", min: 0.87, max: 0.98 },
  { k: "affAB", min: -1, max: 1 }, { k: "affBC", min: -1, max: 1 }, { k: "affCA", min: -1, max: 1 },
];
const hashKey = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
function wander(seed: number, t: number): number {
  const TAU = Math.PI * 2, ph = ((seed % 1000) / 1000) * TAU;
  const fa = 0.11 + (seed % 7) * 0.017, fb = 0.05 + (seed % 5) * 0.013;
  const n = 0.6 * Math.sin(t * fa * TAU + ph) + 0.4 * Math.sin(t * fb * TAU + ph * 1.7);
  return 0.5 + 0.5 * Math.max(-1, Math.min(1, n));
}
export function randomLife(p: Params, seed: number, t: number, amount: number): Params {
  if (amount <= 0) return p;
  const out = { ...p } as Record<string, unknown>;
  for (const d of DRIFT) {
    const base = p[d.k] as unknown as number;
    if (typeof base !== "number") continue;
    const target = d.min + wander((hashKey(d.k) ^ seed) >>> 0, t * 0.5) * (d.max - d.min);
    out[d.k] = base + amount * (target - base);
  }
  return out as unknown as Params;
}

export interface BasicPreset { id: string; label: string; blurb: string; preset: Preset }

const smaById = Object.fromEntries(SMA_PRESETS.map((p) => [p.id, p]));
const pick = (id: string) => PRESET_BY_ID[id] ?? smaById[id];

/** A dozen starting points, picked to look different from each other. */
export const BASIC_PRESETS: BasicPreset[] = [
  { id: "neon-colonies", label: "Neon colonies", blurb: "Three glowing species carve out territories." },
  { id: "v4-v6", label: "Aurora Veil", blurb: "A slow violet web on long sensors." },
  { id: "veins", label: "Transport veins", blurb: "One species, thick golden veins." },
  { id: "turf-war", label: "Turf war", blurb: "Three species that avoid each other." },
  { id: "v4-bubblegum", label: "Bubble Gum", blurb: "Long pink worms that fold and loop." },
  { id: "petri", label: "Petri dish", blurb: "A stained slide under a microscope." },
  { id: "symbiosis", label: "Symbiosis", blurb: "Species that braid together." },
  { id: "v4-v7", label: "Monochrome Drift", blurb: "Stark white veins on black." },
  { id: "tidepool", label: "Tidepool", blurb: "Cool, wet, rock-pool colours." },
  { id: "v4-starseed", label: "Starseed", blurb: "A golden knot grows from a ring." },
  { id: "lichen", label: "Lichen", blurb: "Crusty growth on pale ground." },
  { id: "v4-lava", label: "Lava Gum", blurb: "Molten loops in red and orange." },
].flatMap((b) => {
  const preset = pick(b.id);
  return preset ? [{ ...b, preset }] : [];
});

/** Colour swatches: the cheap looks' styles only (glow, wet, microscope). */
export const BASIC_COLOURS = ["bioluminescent", "ember", "acid", "abyss", "rose-gold", "petri", "indigo-ink"]
  .map((id) => STYLE_BY_ID[id])
  .filter(Boolean);

/** The four sliders, each a multiplier on the preset's own value (1 = as the preset is). */
export interface BasicKnobs { speed: number; size: number; trails: number; glow: number }
export const KNOBS_DEFAULT: BasicKnobs = { speed: 1, size: 1, trails: 1, glow: 1 };

export function applyKnobs(p: Params, k: BasicKnobs): Params {
  // trails: 1 keeps the decay; above it the trail lasts longer (decay toward 1), below it fades faster
  const life = 1 / Math.max(1e-3, 1 - p.decay);
  const decay = Math.min(0.995, Math.max(0.6, 1 - 1 / (life * k.trails)));
  return {
    ...p,
    stepsPerFrame: Math.max(1, Math.min(3, Math.round(p.stepsPerFrame * k.speed))),
    stepSize: p.stepSize * (k.speed < 1 ? k.speed : 1),
    sensorDist: p.sensorDist * k.size,
    decay,
    intensity: p.intensity * k.glow,
  };
}

/**
 * SMA Config V4's presets, brought into Physarium: the five V4 opened with
 * (Aurora Veil, Monochrome Drift, Blue Field, Starseed, Bubble Gum) and the
 * ten V2 bred from them, in V4's menu order.
 *
 * The values are SMA's own, read from the shared, committed files where they
 * live (engine/versions.ts for v6 and v7, v2/presets.ts for the ten). Blue
 * Field, Starseed and Bubble Gum are defined inside V4's playground and not
 * exported, so they are copied here verbatim.
 *
 * `fromSma()` turns SMA's parameters into Physarium's so the run is the SAME
 * model: with mutation, behaviour map, flux, food, sources and jitter all off,
 * Physarium's update shader is SMA's line for line (one channel per species,
 * SMA's `avoid` is a negative affinity). The picture uses the two classic
 * looks, which are SMA's display shader: "classic" is its rgb mode (each
 * species adds its colour) and "ramp" its palette mode (background → low →
 * high; low is species 1's colour, high the vein core). The lens is off,
 * because SMA had none.
 */
import { DEFAULTS as SMA_DEFAULTS, type Params as SmaParams } from "../sma-config/engine/physarum";
import { VERSION_BY_ID } from "../sma-config/engine/versions";
import { V2_PRESETS } from "../sma-config/v2/presets";
import { DEFAULTS, type Params, type Preset } from "./params";

const sma = (o: Partial<SmaParams>): SmaParams => ({ ...SMA_DEFAULTS, ...o });

// V4's own three (sma-config/v4/playground.ts, EXTRA_PRESETS), verbatim
const BLUE = sma({
  agentTexW: 256, sensorAngle: 6.341, sensorDist: 8.739, turnSpeed: 26.023, stepSize: 1.7,
  deposit: 0.09, decay: 0.9052, diffuse: 0.0353, stepsPerFrame: 3, spawn: "random",
  bg: "#04060a", lo: "#0b3a6b", hi: "#7df3ff", intensity: 3, gamma: 0.3,
  displayMode: "palette", species: 1, avoid: 0,
});
const STARSEED = sma({
  agentTexW: 512, sensorAngle: 10, sensorDist: 7, turnSpeed: 23, stepSize: 1.5,
  deposit: 0.04, decay: 0.815, diffuse: 0, stepsPerFrame: 3, intensity: 3.15, gamma: 0.3,
  bg: "#1a1438", lo: "#2a1457", hi: "#a8963e", spawn: "ring", species: 2, avoid: 0,
  mouseFood: 0, foodRadius: 36, displayMode: "rgb", colR: "#e1c45b", colG: "#937a34", colB: "#ffd23d",
});
const BUBBLE = sma({
  agentTexW: 256, sensorAngle: 26, sensorDist: 24, turnSpeed: 45.383, stepSize: 2.6,
  deposit: 0.5888, decay: 0.899, diffuse: 0.1, stepsPerFrame: 3, intensity: 0.865, gamma: 0.4859,
  bg: "#2b1226", lo: "#5a2490", hi: "#f0a8ec", spawn: "center", species: 3, avoid: 0.28,
  mouseFood: 0, foodRadius: 36, displayMode: "rgb", colR: "#b65e77", colG: "#c7527b", colB: "#f47c94",
});

const SPAWN: Record<string, Params["spawn"]> = { center: "center", ring: "ring", random: "random" };

export function fromSma(s: SmaParams): Params {
  const rgb = s.displayMode === "rgb";
  return {
    ...DEFAULTS,
    agentTexW: s.agentTexW, species: s.species, spawn: SPAWN[s.spawn] ?? "random",
    sensorAngle: s.sensorAngle, sensorDist: s.sensorDist, turnSpeed: s.turnSpeed, stepSize: s.stepSize, jitter: 0,
    mutation: 0, behaviour: 0, selfPull: 1, affAB: -s.avoid, affBC: -s.avoid, affCA: -s.avoid,
    deposit: s.deposit, decay: s.decay, diffuse: s.diffuse, flux: 0, stepsPerFrame: s.stepsPerFrame,
    foodPull: 0, foodEat: 0, foodRegrow: 0, feedDeposit: 0, sources: 0,
    mouseFood: s.mouseFood || DEFAULTS.mouseFood, foodRadius: s.foodRadius,
    look: rgb ? "classic" : "ramp", bg: s.bg,
    col1: rgb ? s.colR : s.lo, col2: rgb ? s.colG : s.lo, col3: rgb ? s.colB : s.lo, core: rgb ? DEFAULTS.core : s.hi,
    intensity: s.intensity, gamma: s.gamma,
    relief: 0, shine: 0, iridescence: 0, outline: 0, seams: 0, trace: 0,
    occlusion: 0, shadow: 0, fuzz: 0, subsurface: 0,
    bloom: 0, dof: 0, vignette: 0, grain: 0, saturation: 1,
  };
}

const LIST: { id: string; label: string; params: SmaParams }[] = [
  { id: "v6", label: "Aurora Veil", params: VERSION_BY_ID.v6!.params },
  { id: "v7", label: "Monochrome Drift", params: VERSION_BY_ID.v7!.params },
  { id: "blue", label: "Blue Field", params: BLUE },
  { id: "starseed", label: "Starseed", params: STARSEED },
  { id: "bubblegum", label: "Bubble Gum", params: BUBBLE },
  ...V2_PRESETS.map((v) => ({ id: v.id, label: v.label, params: v.params })),
];

/** The fifteen, as Physarium presets, ids prefixed `v4-` so they never collide with Physarium's own. */
export const SMA_PRESETS: Preset[] = LIST.map((v) => ({ id: `v4-${v.id}`, label: v.label, params: fromSma(v.params), group: "SMA Config V4" }));

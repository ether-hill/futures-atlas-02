/**
 * LIFETIME: one life cycle of the run, `seconds` long. The colony is born,
 * holds, and dies off, as an envelope 0..1 over the run's clock: a rise over
 * the first `birth` share of the life, a plateau, a fall over the last `death`
 * share, each with its own easing. When birth + death = 1 there is no plateau
 * and it is a bell.
 *
 * The envelope is a pure function of the run time, like everything else that
 * moves in Physarium, so an export dies on the same frame as the live view.
 * What it drives (the trail, the glow, the movement, the sound) is chosen in
 * the panel and applied in playground.ts.
 */

export type Ease = "linear" | "in" | "out" | "inOut";
export type LifeEnd = "hold" | "rebirth";

export interface LifeState {
  on: boolean;
  /** One whole life, seconds. */
  seconds: number;
  /** Share of the life spent being born (0..1). */
  birth: number;
  /** Share of the life spent dying (0..1). */
  death: number;
  birthEase: Ease;
  deathEase: Ease;
  /** How sharp each ease is: 1 gentle (sine-like), up to 5 steep. */
  curve: number;
  /** Where the life rests at the very start and the very end (0 = nothing). */
  floor: number;
  /** After the end: stay dead, or start a new life (a new spawn, seeded from the run's seed and the life's number). */
  end: LifeEnd;
  // what dies off
  trail: boolean;
  glow: boolean;
  motion: boolean;
  sound: boolean;
}

export const LIFE_DEFAULTS: LifeState = {
  on: false, seconds: 60, birth: 0.15, death: 0.35, birthEase: "out", deathEase: "inOut", curve: 2, floor: 0,
  end: "hold", trail: true, glow: true, motion: false, sound: false,
};

/** One ease, x and the result 0..1. `k` is the power: 1 is close to a sine, higher is steeper. */
export function ease(x: number, kind: Ease, k: number): number {
  const t = Math.max(0, Math.min(1, x));
  const p = Math.max(1, k);
  switch (kind) {
    case "linear": return t;
    case "in": return Math.pow(t, p);
    case "out": return 1 - Math.pow(1 - t, p);
    default: return t < 0.5 ? Math.pow(2 * t, p) / 2 : 1 - Math.pow(2 - 2 * t, p) / 2;
  }
}

/** Which life the run is in at time t (0 for the first; always 0 when the end holds). */
export function lifeIndex(t: number, st: LifeState): number {
  if (!st.on || st.end !== "rebirth") return 0;
  return Math.floor(Math.max(0, t) / Math.max(1, st.seconds));
}

/** How alive the colony is at run time t, 0..1. 1 when the lifetime is off. */
export function lifeAt(t: number, st: LifeState): number {
  if (!st.on) return 1;
  const D = Math.max(1, st.seconds);
  let x = Math.max(0, t) / D;
  if (st.end === "rebirth") x -= Math.floor(x);
  else if (x >= 1) return Math.max(0, Math.min(1, st.floor));
  // the two shares can't overlap: scaled down together when they add past the whole life
  let b = Math.max(0, st.birth), d = Math.max(0, st.death);
  if (b + d > 1) { const s = 1 / (b + d); b *= s; d *= s; }
  let v = 1;
  if (b > 0 && x < b) v = ease(x / b, st.birthEase, st.curve);
  else if (d > 0 && x > 1 - d) v = 1 - ease((x - (1 - d)) / d, st.deathEase, st.curve);
  const f = Math.max(0, Math.min(1, st.floor));
  return f + (1 - f) * v;
}

/** The engine's seed for life k: the run's own seed for the first, a seeded new one for each rebirth. */
export const lifeSeed = (seed: number, k: number) => (k === 0 ? seed >>> 0 : (Math.imul(seed ^ 0x1b873593, 31) + Math.imul(k, 0x9e3779b1)) >>> 0);

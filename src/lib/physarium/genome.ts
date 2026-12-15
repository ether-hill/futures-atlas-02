/**
 * Physarium genome: what makes the three species different from each other.
 *
 * Two parts, both drawn from one integer seed (`genome`), so a run replays and
 * a preset carries its species with it:
 *
 *   1. MUTATIONS of the shared settings. Each species multiplies the sensor
 *      angle, sensor distance, turn speed, step size and deposit by its own
 *      factor, and adds its own wobble. `mutation` scales how far the factors
 *      stray from 1 (0: three identical species, told apart only by colour).
 *
 *   2. A BEHAVIOUR MAP. Classic Jones steering compares three sensors and turns
 *      towards the strongest. The map instead feeds four sensed quantities
 *      (own trail ahead, own trail left minus right, the other species ahead,
 *      the other species left minus right) through a few terms built from
 *      Chebyshev polynomials of tanh-squashed projections of them, and reads out
 *      a forward speed change, a turn and a sideways drift. It is evaluated
 *      twice, once with left and right swapped, and combined so a species
 *      never prefers one side: a mirror image of a situation gets the mirror
 *      image of the response. Random weights give each species a rule nobody
 *      wrote, which is where blobs, rings, rafts and runners come from.
 *
 * The idea of a polynomial behaviour map per species comes from Enes Altun's
 * physarum shader for cuneus (github.com/altunenes/cuneus, CC BY-NC-SA 4.0).
 * This is an independent implementation in GLSL; no code is shared.
 */

/** mulberry32: small, fast, good enough for spawn positions, turn noise and genomes. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Terms per species in the behaviour map; three vec4 each (weights, coefficients, outputs). */
export const MAP_TERMS = 3;

export interface Genome {
  /** Per species: sensor angle ×, sensor distance ×, turn ×, step ×. */
  spec: Float32Array; // 3 × vec4
  /** Per species: deposit ×, extra jitter, self-pull ×, unused. */
  spec2: Float32Array; // 3 × vec4
  /** Per species, per term: input weights, polynomial coefficients, output weights. */
  rule: Float32Array; // 3 × MAP_TERMS × 3 × vec4
}

/** A normal deviate (Box–Muller) from a uniform source. */
function gauss(R: () => number): number {
  const u = Math.max(1e-9, R()), v = R();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

export function makeGenome(seed: number, mutation: number): Genome {
  const R = rng((seed * 2654435761) >>> 0 ^ 0x51ed270b);
  const m = Math.max(0, Math.min(1.5, mutation));
  const spec = new Float32Array(12);
  const spec2 = new Float32Array(12);
  const rule = new Float32Array(3 * MAP_TERMS * 3 * 4);
  // log-normal factors: as likely to halve as to double, never negative
  const f = (spread: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, Math.exp(gauss(R) * spread * m)));
  for (let s = 0; s < 3; s++) {
    spec[s * 4] = f(0.55, 0.25, 3.5); // sensor angle
    spec[s * 4 + 1] = f(0.5, 0.3, 3); // sensor distance
    spec[s * 4 + 2] = f(0.5, 0.3, 3); // turn
    spec[s * 4 + 3] = f(0.35, 0.4, 2.2); // step
    spec2[s * 4] = f(0.4, 0.35, 2.5); // deposit
    spec2[s * 4 + 1] = Math.abs(gauss(R)) * 0.25 * m; // extra jitter (radians)
    spec2[s * 4 + 2] = f(0.3, 0.5, 2); // self-pull
    spec2[s * 4 + 3] = 0;
  }
  // the map's weights are drawn whatever `mutation` is: `behaviour` decides how much it counts
  for (let s = 0; s < 3; s++) {
    for (let k = 0; k < MAP_TERMS; k++) {
      const o = (s * MAP_TERMS + k) * 12;
      for (let i = 0; i < 4; i++) rule[o + i] = gauss(R) * 1.2; // input weights
      for (let i = 0; i < 4; i++) rule[o + 4 + i] = gauss(R); // polynomial coefficients
      // outputs: forward, turn, drift, and how much of the term is spent at all
      rule[o + 8] = gauss(R) * 0.8;
      rule[o + 9] = gauss(R) * 1.2;
      rule[o + 10] = gauss(R) * 0.6;
      rule[o + 11] = 0;
    }
  }
  return { spec, spec2, rule };
}

export const genomeKey = (seed: number, mutation: number) => `${seed >>> 0}:${mutation.toFixed(4)}`;

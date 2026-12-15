/**
 * Physarium's terrain: a COPY of SMA Config V7's (../sma-config/v7/terrain.ts),
 * so the two tools can drift apart. The heightmap, the landforms, gravity, flow
 * and the orbit camera are V7's; what differs is the 3D drape. V7 lays its
 * trail over a ground colour; Physarium drapes the whole finished picture (the
 * look, its ground included, after the lens), so the mesh shades that, and the
 * "invisible" view cuts it out by the trail's own coverage.
 *
 * As in V7, the heightmap texture holds h (0..1) and its gradient per unit of
 * the stage (dh/du, dh/dv), and the terrain's world height is `relief` × the
 * stage's long edge, which is also the slope the agents feel.
 *
 * `ground` and `trailOpacity` are kept in the state so a V7 terrain pasted in
 * still loads, but Physarium has no use for them: the look's own background is
 * the ground.
 */

export type Landform = "mountains" | "hills" | "valley" | "dunes" | "crater" | "basin" | "incline";
export type TerrainView = "smooth" | "mesh" | "invisible" | "flat";

export interface TerrainState {
  on: boolean;
  view: TerrainView;
  landform: Landform;
  /** The terrain's own seed: a new landscape without changing the run. */
  tseed: number;
  /** Feature size: about how many hills across the stage. */
  features: number;
  /** 0 smooth .. 1 craggy: how much each finer octave adds. */
  roughness: number;
  /** Blur passes over the heightmap, to round off crags. */
  smooth: number;
  /** Height of the highest point, as a share of the stage's long edge. */
  relief: number;
  /** Pull downhill (negative: uphill). 0 is V4's flat world. */
  gravity: number;
  /** Trail runs downhill, px per step at a 1:1 slope. 0 = off. */
  flow: number;
  // ---- the look
  meshDensity: number;
  diagonals: boolean;
  sky: string;
  ground: string;
  wire: string;
  wireOpacity: number;
  trailOpacity: number;
  /** 0 = the trail glows (unlit), 1 = it is shaded by the sun like the ground. */
  trailLit: number;
  /** Physarium: how much the hills shade the flat (top-down) view, 0..1. */
  shade2D: number;
  sunAz: number;
  sunEl: number;
  haze: number;
  // ---- the camera
  yaw: number;
  pitch: number;
  distance: number;
  fov: number;
  /** Degrees per second the camera circles the terrain. */
  orbit: number;
  /** Swing of the camera's height, degrees, and its speed (cycles/s). */
  bob: number;
  bobSpeed: number;
}

export const TERRAIN_DEFAULTS: TerrainState = {
  on: false,
  shade2D: 0.6,
  view: "smooth",
  landform: "mountains",
  tseed: 1234,
  features: 3,
  roughness: 0.45,
  smooth: 2,
  relief: 0.16,
  gravity: 0.6,
  flow: 0,
  meshDensity: 112,
  diagonals: true,
  sky: "#0b0c10",
  ground: "#5a5e67",
  wire: "#8a90a0",
  wireOpacity: 0.3,
  trailOpacity: 1,
  trailLit: 0.7,
  sunAz: 300,
  sunEl: 38,
  haze: 0.2,
  yaw: 25,
  pitch: 40,
  distance: 1.3,
  fov: 40,
  orbit: 0,
  bob: 0,
  bobSpeed: 0.05,
};

export const LANDFORMS: Landform[] = ["mountains", "hills", "valley", "dunes", "crater", "basin", "incline"];

// ---------------------------------------------------------------- heightmap

/** mulberry32-style integer hash of a lattice point, 0..1. */
function hash3(x: number, y: number, s: number): number {
  let h = Math.imul(x, 0x27d4eb2d) ^ Math.imul(y, 0x165667b1) ^ Math.imul(s, 0x1b873593);
  h = Math.imul(h ^ (h >>> 15), h | 1);
  h ^= h + Math.imul(h ^ (h >>> 7), h | 61);
  return ((h ^ (h >>> 14)) >>> 0) / 4294967296;
}
const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
/** Gradient noise, periodic in px × py lattice cells (so it tiles), about -0.7..0.7. */
function gnoise(x: number, y: number, px: number, py: number, s: number): number {
  const x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0;
  const g = (ix: number, iy: number, dx: number, dy: number) => {
    const a = hash3(((ix % px) + px) % px, ((iy % py) + py) % py, s) * Math.PI * 2;
    return Math.cos(a) * dx + Math.sin(a) * dy;
  };
  const u = fade(fx), v = fade(fy);
  const n00 = g(x0, y0, fx, fy), n10 = g(x0 + 1, y0, fx - 1, fy);
  const n01 = g(x0, y0 + 1, fx, fy - 1), n11 = g(x0 + 1, y0 + 1, fx - 1, fy - 1);
  return (n00 + (n10 - n00) * u) + ((n01 + (n11 - n01) * u) - (n00 + (n10 - n00) * u)) * v;
}

export interface Heightmap {
  /** RGBA float: h, dh/du, dh/dv, 0. Row 0 is the bottom of the stage (GL order). */
  data: Float32Array;
  w: number;
  h: number;
}

/**
 * The heightmap for a stage `aspect` (w/h) wide. `wrap` makes the noise tile
 * and the gradient wrap. The long edge is 512 samples: the mesh is at most that
 * fine, and the agents read it through linear filtering.
 */
export function buildHeightmap(s: TerrainState, aspect: number, wrap: boolean): Heightmap {
  const L = 512;
  const w = aspect >= 1 ? L : Math.max(16, Math.round(L * aspect));
  const h = aspect >= 1 ? Math.max(16, Math.round(L / aspect)) : L;
  const ax = aspect >= 1 ? aspect : 1, ay = aspect >= 1 ? 1 : 1 / aspect; // the stage, in short edges
  const base = Math.max(0.5, s.features);
  // integer lattice periods per octave, so the field tiles across the stage
  const P0x = Math.max(1, Math.round(base * ax)), P0y = Math.max(1, Math.round(base * ay));
  const seed = s.tseed | 0;
  const octaves = 7;
  const rough = Math.max(0, Math.min(1, s.roughness));
  const gain = 0.32 + rough * 0.36; // amplitude kept from one octave to the next

  const fbm = (u: number, v: number, off: number) => {
    let sum = 0, amp = 1, norm = 0;
    for (let o = 0; o < octaves; o++) {
      const k = 1 << o;
      sum += amp * gnoise(u * P0x * k, v * P0y * k, P0x * k, P0y * k, seed + off + o * 101);
      norm += amp; amp *= gain;
    }
    return sum / norm; // about -0.5..0.5
  };
  const ridged = (u: number, v: number, off: number) => {
    // ridged multifractal: sharp crests, each octave weighted by the one before
    let sum = 0, amp = 1, norm = 0, weight = 1;
    for (let o = 0; o < octaves; o++) {
      const k = 1 << o;
      let n = 1 - Math.abs(gnoise(u * P0x * k, v * P0y * k, P0x * k, P0y * k, seed + off + o * 131) * 1.45);
      n = n * n * weight;
      weight = Math.min(1, n * 1.6);
      sum += amp * n; norm += amp; amp *= gain;
    }
    return sum / norm; // 0..1
  };

  const R = hash3(seed, 7, 99), R2 = hash3(seed, 11, 3);
  const H = new Float32Array(w * h);
  for (let j = 0; j < h; j++) {
    const v = (j + 0.5) / h;
    for (let i = 0; i < w; i++) {
      const u = (i + 0.5) / w;
      // centred, in short-edge units, for the round landforms
      const cx = (u - 0.5) * ax / Math.min(ax, ay), cy = (v - 0.5) * ay / Math.min(ax, ay);
      const r = Math.hypot(cx, cy);
      let z: number;
      switch (s.landform) {
        case "hills":
          z = fbm(u, v, 0);
          break;
        case "valley": {
          // a winding valley across the stage (periodic, so it tiles left to right)
          const bend = 0.5 + 0.16 * Math.sin(2 * Math.PI * (u * Math.max(1, Math.round(ax)) + R)) + 0.12 * fbm(u, 0.5, 40);
          const d = Math.abs(v - bend) * ay;
          const valley = 1 - Math.exp(-(d * d) / (2 * 0.14 * 0.14));
          z = valley * 0.75 + ridged(u, v, 0) * 0.45 + fbm(u, v, 9) * 0.15;
          break;
        }
        case "dunes": {
          const a = R * Math.PI;
          const warp = fbm(u, v, 70) * 1.6;
          const sCoord = ((u * ax) * Math.cos(a) + (v * ay) * Math.sin(a)) * base * 1.6 + warp;
          const f = sCoord - Math.floor(sCoord);
          // a long windward slope and a short slip face
          const dune = f < 0.72 ? Math.sin((f / 0.72) * Math.PI / 2) : Math.cos(((f - 0.72) / 0.28) * Math.PI / 2);
          z = dune * 0.7 + fbm(u, v, 5) * 0.35;
          break;
        }
        case "crater": {
          const Rr = 0.3;
          const bowl = r < Rr ? 0.12 + 0.5 * Math.pow(r / Rr, 3) : 0.62 * Math.exp(-Math.pow((r - Rr) / 0.13, 2)) + 0.18;
          const rim = 0.32 * Math.exp(-Math.pow((r - Rr) / 0.035, 2));
          z = bowl + rim + fbm(u, v, 3) * 0.25 + ridged(u, v, 17) * 0.12 * Math.min(1, r / Rr);
          break;
        }
        case "basin":
          // everything drains to the middle
          z = Math.min(1, r * r * 1.6) + fbm(u, v, 0) * 0.35;
          break;
        case "incline": {
          // a tilted plain: everything drains one way
          const a = R2 * Math.PI * 2;
          z = (Math.cos(a) * (u - 0.5) * ax + Math.sin(a) * (v - 0.5) * ay) * 0.9 + fbm(u, v, 0) * 0.3;
          break;
        }
        default: // mountains
          z = ridged(u, v, 0) * 0.85 + fbm(u, v, 50) * 0.45;
      }
      H[j * w + i] = z;
    }
  }

  // smoothing: box-blur passes
  const at = (i: number, j: number) => {
    if (wrap) { i = (i + w) % w; j = (j + h) % h; } else { i = Math.max(0, Math.min(w - 1, i)); j = Math.max(0, Math.min(h - 1, j)); }
    return H[j * w + i];
  };
  for (let pass = 0; pass < Math.round(s.smooth); pass++) {
    const T = new Float32Array(w * h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      let sum = 0;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) sum += at(i + di, j + dj);
      T[j * w + i] = sum / 9;
    }
    H.set(T);
  }

  // normalise to 0..1
  let lo = Infinity, hi = -Infinity;
  for (let k = 0; k < H.length; k++) { if (H[k] < lo) lo = H[k]; if (H[k] > hi) hi = H[k]; }
  const span = hi - lo || 1;
  for (let k = 0; k < H.length; k++) H[k] = (H[k] - lo) / span;

  const data = new Float32Array(w * h * 4);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const o = (j * w + i) * 4;
    data[o] = H[j * w + i];
    data[o + 1] = ((at(i + 1, j) - at(i - 1, j)) * w) / 2; // dh/du
    data[o + 2] = ((at(i, j + 1) - at(i, j - 1)) * h) / 2; // dh/dv
    data[o + 3] = 0;
  }
  return { data, w, h };
}

// ---------------------------------------------------------------- camera

export interface TerrainCam {
  /** Projection × view, column-major. */
  mvp: Float32Array;
  eye: [number, number, number];
  sun: [number, number, number];
}

const rad = (d: number) => (d * Math.PI) / 180;

/**
 * The orbit camera at run time t, for a canvas `aspect` wide and a stage of
 * world size sx × sy (long edge 1). Yaw 0 looks from the bottom of the stage
 * towards its top.
 */
export function terrainCamAt(t: number, s: TerrainState, aspect: number): TerrainCam {
  const az = rad(s.yaw + s.orbit * t);
  const el = rad(Math.max(2, Math.min(89, s.pitch + s.bob * Math.sin(2 * Math.PI * s.bobSpeed * t))));
  const tgt = [0, 0, s.relief * 0.3];
  const D = Math.max(0.1, s.distance);
  const eye: [number, number, number] = [
    tgt[0] + D * Math.sin(az) * Math.cos(el),
    tgt[1] - D * Math.cos(az) * Math.cos(el),
    tgt[2] + D * Math.sin(el),
  ];
  // view matrix (lookAt, z up)
  const f = norm([tgt[0] - eye[0], tgt[1] - eye[1], tgt[2] - eye[2]]);
  const r = norm(cross(f, [0, 0, 1]));
  const u = cross(r, f);
  const V = [
    r[0], u[0], -f[0], 0,
    r[1], u[1], -f[1], 0,
    r[2], u[2], -f[2], 0,
    -dot(r, eye), -dot(u, eye), dot(f, eye), 1,
  ];
  const near = 0.01, far = 40;
  const k = 1 / Math.tan(rad(Math.max(5, Math.min(120, s.fov))) / 2);
  const P = [k / aspect, 0, 0, 0, 0, k, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0];
  const mvp = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let rr = 0; rr < 4; rr++) {
    let sum = 0;
    for (let i = 0; i < 4; i++) sum += P[i * 4 + rr] * V[c * 4 + i];
    mvp[c * 4 + rr] = sum;
  }
  const sa = rad(s.sunAz), se = rad(s.sunEl);
  const sun: [number, number, number] = [Math.sin(sa) * Math.cos(se), -Math.cos(sa) * Math.cos(se), Math.sin(se)];
  return { mvp, eye, sun };
}
function cross(a: number[], b: number[]): [number, number, number] { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function dot(a: number[], b: number[]) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function norm(a: number[]): [number, number, number] { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }

// ---------------------------------------------------------------- shaders

/** The mesh: a grid in stage uv, lifted by the heightmap. */
export const TERRAIN_VERT = /* glsl */ `#version 300 es
precision highp float;
layout(location = 0) in vec2 aUv;
uniform sampler2D uHeight;
uniform mat4  uMVP;
uniform vec2  uSize;    // the stage in world units (long edge 1)
uniform float uRelief;
out vec2 vUv;
out vec3 vWorld;
void main() {
  float h = texture(uHeight, aUv).r;
  vec3 p = vec3((aUv - 0.5) * uSize, h * uRelief);
  vUv = aUv;
  vWorld = p;
  gl_Position = uMVP * vec4(p, 1.0);
}`;

/**
 * The draped picture. uMode 0 smooth (the picture lit by the sun), 1 mesh (the
 * same with the grid's wire), 2 invisible (only where there is slime, over the
 * sky: the terrain only hides what is behind a hill).
 */
export const TERRAIN_FRAG = /* glsl */ `#version 300 es
precision highp float;
in vec2 vUv;
in vec3 vWorld;
uniform sampler2D uHeight;
uniform sampler2D uDrape;
uniform sampler2D uTrail;
uniform int   uMode;
uniform int   uCircle;
uniform vec2  uSize;
uniform vec2  uCells;
uniform int   uDiag;
uniform float uRelief;
uniform vec3  uSky, uWire;
uniform float uWireOp, uLit, uHaze;
uniform vec3  uSun, uEye;
out vec4 frag;
void main() {
  if (uCircle == 1) {
    vec2 c = (vUv - 0.5) * uSize / min(uSize.x, uSize.y);
    if (length(c) > 0.5) discard;
  }
  vec3 g = texture(uHeight, vUv).rgb;
  vec3 n = normalize(vec3(-uRelief * g.g / uSize.x, -uRelief * g.b / uSize.y, 1.0));
  float lam = max(dot(n, uSun), 0.0);
  float light = 0.38 + 0.22 * n.z + 0.85 * lam;
  vec3 tr = texture(uTrail, vUv).rgb;
  float cover = 1.0 - exp(-(tr.r + tr.g + tr.b) * 1.5);
  vec3 dr = texture(uDrape, vUv).rgb;
  vec3 col = dr * mix(1.0, light, uLit);
  // a dark ground would hide the land entirely: lift bare, dark ground a little by the sun
  float dark = 1.0 - smoothstep(0.0, 0.25, dot(dr, vec3(0.299, 0.587, 0.114)));
  col += vec3(0.07, 0.075, 0.085) * (light - 0.3) * dark * (1.0 - cover) * uLit;
  if (uMode == 2) col = mix(uSky, col, cover);
  if (uMode == 1) {
    vec2 q = vUv * uCells;
    vec2 fw = max(fwidth(q), vec2(1e-5));
    vec2 e = abs(fract(q - 0.5) - 0.5) / fw;
    float d = min(e.x, e.y);
    if (uDiag == 1) { float s = q.x - q.y; d = min(d, abs(fract(s - 0.5) - 0.5) / max(fwidth(s), 1e-5)); }
    float line = 1.0 - smoothstep(0.0, 1.1, d);
    line *= 1.0 - smoothstep(0.3, 0.75, max(fw.x, fw.y));
    col = mix(col, uWire * mix(0.6, 1.0, light), line * uWireOp * (1.0 - 0.7 * cover));
  }
  float dist = length(vWorld - uEye);
  float hz = 1.0 - exp(-uHaze * max(0.0, dist - 0.4) * 1.2);
  frag = vec4(mix(col, uSky, hz), 1.0);
}`;

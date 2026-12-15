/**
 * Physarium's parameters, defaults and built-in presets.
 *
 * Physarium is a sibling of the SMA Config series, not a version of it: the
 * same Jones (2010) agent model underneath, with up to three SPECIES that each
 * carry their own MUTATION of the shared settings and their own BEHAVIOUR MAP
 * (./genome.ts), a FOOD field that the colony eats and that grows back, food
 * SOURCES that come and go, and a render made for it (./shaders.ts): glow,
 * wet relief or microscope, then bloom and depth of field.
 */

export type Spawn = "center" | "ring" | "ringOut" | "random" | "horizon" | "top" | "bottom" | "colonies" | "clusters";
export const SPAWNS: readonly Spawn[] = ["colonies", "clusters", "center", "ring", "ringOut", "random", "horizon", "top", "bottom"];
export const SPAWN_LABELS: Record<string, Spawn> = {
  "colonies (one per species)": "colonies", "clusters (scattered)": "clusters", center: "center", ring: "ring",
  "ring out": "ringOut", random: "random", horizon: "horizon", "top down": "top", "bottom up": "bottom",
};

export type Look = "glow" | "relief" | "microscope" | "volume" | "classic" | "ramp";

export interface Params {
  // ---- agents
  agentTexW: number; // agents = agentTexW²
  species: number; // 1..3
  spawn: Spawn;
  // ---- sensing (shared; each species mutates them)
  sensorAngle: number; // degrees
  sensorDist: number; // px
  turnSpeed: number; // degrees
  stepSize: number; // px
  jitter: number; // random wobble per step, radians
  // ---- species
  genome: number; // the mutations' seed
  mutation: number; // 0 = every species the same, 1 = far apart
  behaviour: number; // 0 = classic Jones steering, 1 = the behaviour map only
  selfPull: number; // attraction to the species' own trail
  affAB: number; // attraction between species 1 and 2 (negative: avoid)
  affBC: number;
  affCA: number;
  // ---- trail
  deposit: number;
  decay: number; // per step
  diffuse: number; // 0..1
  flux: number; // 0..1: busy veins hold, idle ones starve
  stepsPerFrame: number;
  // ---- food
  foodPull: number; // how much agents smell the food field
  foodEat: number; // how fast the trail eats it
  foodRegrow: number; // how fast it grows back
  feedDeposit: number; // 0..1: well-fed agents lay more trail
  sources: number; // 0..8 food sources that fade in and out
  sourceLife: number; // seconds each source lasts
  sourceStr: number; // how strongly a source calls
  // ---- touch
  mouseFood: number;
  foodRadius: number;
  // ---- look
  look: Look;
  bg: string;
  col1: string;
  col2: string;
  col3: string;
  core: string; // the dense heart of a vein
  intensity: number;
  gamma: number;
  relief: number; // bump height (relief, microscope)
  shine: number; // wet specular
  iridescence: number; // thin-film colour on thick veins
  outline: number; // dark contour at the edge of the slime
  seams: number; // where two species meet
  trace: number; // the eaten-out agar left behind
  // ---- depth (every look; the volume look is built on them)
  occlusion: number; // ambient occlusion: crevices and the ground beside a vein darken
  shadow: number; // cast shadows from a low light
  fuzz: number; // fibres along the veins and a hairy edge
  subsurface: number; // light through the thin parts, in the core colour
  // ---- lens
  bloom: number;
  bloomThreshold: number;
  dof: number; // depth-of-field blur
  focusX: number; // 0..1 across the stage
  focusY: number;
  focusRadius: number; // sharp radius, share of the short edge
  focusDepth: number; // 0 = the agar is sharp, 1 = the tops of the veins
  vignette: number;
  grain: number;
  saturation: number;
}

export const DEFAULTS: Params = {
  agentTexW: 512, // 262,144 agents: on an integrated GPU, 1M costs 2–3× the time for the same look
  species: 3,
  spawn: "colonies",
  sensorAngle: 30,
  sensorDist: 12,
  turnSpeed: 30,
  stepSize: 1.2,
  jitter: 0.1,
  genome: 4127,
  mutation: 0.45,
  behaviour: 0.35,
  selfPull: 1,
  affAB: -0.4,
  affBC: -0.4,
  affCA: -0.4,
  deposit: 0.45,
  decay: 0.93,
  diffuse: 0.4,
  flux: 0.35,
  stepsPerFrame: 2,
  foodPull: 0.4,
  foodEat: 0.4,
  foodRegrow: 0.25,
  feedDeposit: 0.5,
  sources: 3,
  sourceLife: 14,
  sourceStr: 0.8,
  mouseFood: 0.8,
  foodRadius: 36,
  look: "relief",
  bg: "#06070b",
  col1: "#38e8c8",
  col2: "#c45bff",
  col3: "#ffb43a",
  core: "#fff4dc",
  intensity: 1.2,
  gamma: 0.9,
  relief: 0.6,
  shine: 0.55,
  iridescence: 0.35,
  outline: 0.4,
  seams: 0.5,
  trace: 0.25,
  occlusion: 0,
  shadow: 0,
  fuzz: 0,
  subsurface: 0,
  bloom: 0.45,
  bloomThreshold: 0.55,
  dof: 0.25,
  focusX: 0.5,
  focusY: 0.5,
  focusRadius: 0.35,
  focusDepth: 0.7,
  vignette: 0.35,
  grain: 0.25,
  saturation: 1.1,
};

/** `group` names the menu section; Physarium's own have none. */
export interface Preset { id: string; label: string; params: Params; group?: string }

const P = (o: Partial<Params>): Params => ({ ...DEFAULTS, ...o });

/**
 * The built-in presets, each a starting point in a different part of the
 * space. Tuned by eye on this engine; the names describe the look, nothing more.
 */
export const PRESETS: Preset[] = [
  { id: "wet-relief", label: "Wet relief", params: P({}) },
  {
    id: "petri", label: "Petri dish (microscope)", params: P({
      look: "microscope", bg: "#dfe4e6", col1: "#2bb59a", col2: "#6a4fd8", col3: "#e0567a", core: "#20283a",
      intensity: 1.1, gamma: 1, relief: 0.8, shine: 0.35, iridescence: 0.5, outline: 0.75, seams: 0.6, trace: 0.35,
      bloom: 0.08, dof: 0.35, focusDepth: 0.85, vignette: 0.2, grain: 0.15, saturation: 1.15,
      mutation: 0.55, behaviour: 0.45, sources: 4,
    }),
  },
  {
    id: "neon-colonies", label: "Neon colonies", params: P({
      look: "glow", spawn: "clusters", bg: "#000000", col1: "#2dfcc0", col2: "#ff3fd0", col3: "#f2ff3a", core: "#ffffff",
      intensity: 1.5, gamma: 0.8, bloom: 0.9, bloomThreshold: 0.35, dof: 0.1, vignette: 0.45, grain: 0.3,
      mutation: 0.8, behaviour: 0.6, affAB: -0.7, affBC: 0.2, affCA: -0.7, sensorDist: 9, stepSize: 1.4,
      deposit: 0.34, decay: 0.9, diffuse: 0.3, trace: 0.15,
    }),
  },
  {
    id: "veins", label: "Transport veins", params: P({
      species: 1, spawn: "random", look: "relief", col1: "#ffcf5a", core: "#fff8e6", bg: "#0b0703",
      sensorAngle: 22, sensorDist: 14, turnSpeed: 26, stepSize: 1.1, flux: 0.3, decay: 0.94, deposit: 0.34,
      foodPull: 0.15, foodEat: 0.15, sources: 4, sourceLife: 20, sourceStr: 0.5, relief: 0.75, shine: 0.7, iridescence: 0.2,
      behaviour: 0.1, mutation: 0, bloom: 0.35,
    }),
  },
  {
    id: "turf-war", label: "Turf war", params: P({
      spawn: "random", look: "glow", bg: "#040406", col1: "#ff4a3d", col2: "#3d8bff", col3: "#ffe14a",
      affAB: -1, affBC: -1, affCA: -1, selfPull: 1.3, seams: 0.9, mutation: 0.3, behaviour: 0.2,
      sensorDist: 10, deposit: 0.56, decay: 0.92, bloom: 0.55, dof: 0.05,
    }),
  },
  {
    id: "symbiosis", label: "Symbiosis", params: P({
      spawn: "colonies", look: "relief", bg: "#05060a", col1: "#7fffd4", col2: "#ff8ad8", col3: "#ffd27a",
      affAB: 0.6, affBC: 0.6, affCA: 0.6, selfPull: 0.8, mutation: 0.6, behaviour: 0.55, iridescence: 0.6,
      shine: 0.7, flux: 0.5, bloom: 0.5,
    }),
  },
  {
    id: "tidepool", label: "Tidepool", params: P({
      spawn: "clusters", look: "relief", bg: "#020a10", col1: "#20e0ff", col2: "#2bff88", col3: "#b6a8ff", core: "#eafcff",
      mutation: 0.9, behaviour: 0.75, jitter: 0.2, affAB: 0.1, affBC: -0.5, affCA: 0.3, sensorDist: 16, stepSize: 0.9,
      deposit: 0.28, decay: 0.95, diffuse: 0.55, relief: 0.85, shine: 0.8, iridescence: 0.7, outline: 0.55,
      dof: 0.45, focusRadius: 0.25, bloom: 0.3, grain: 0.35,
    }),
  },
  {
    id: "lichen", label: "Lichen (microscope)", params: P({
      look: "microscope", spawn: "clusters", bg: "#efe9dc", col1: "#7c9a2e", col2: "#c96f2d", col3: "#4d6b8a", core: "#1d1a14",
      mutation: 0.7, behaviour: 0.5, sensorAngle: 45, sensorDist: 7, turnSpeed: 40, stepSize: 0.8, deposit: 0.62,
      decay: 0.96, diffuse: 0.25, flux: 0.2, relief: 0.6, outline: 0.9, seams: 0.8, trace: 0.5, iridescence: 0.15,
      bloom: 0, dof: 0.15, vignette: 0.25,
    }),
  },
];

/**
 * Styles: a look and its colours (and, for the depth looks, how much depth),
 * without touching the simulation. Picking one in the Look panel restyles
 * whatever is running.
 */
type StyleKeys = "look" | "bg" | "col1" | "col2" | "col3" | "core" | "occlusion" | "shadow" | "fuzz" | "subsurface" | "relief" | "shine" | "iridescence" | "outline" | "bloom" | "bloomThreshold" | "saturation" | "intensity" | "gamma";
export interface Style { id: string; label: string; set: Partial<Pick<Params, StyleKeys>>; }
const FLAT = { occlusion: 0, shadow: 0, fuzz: 0, subsurface: 0 };
export const STYLES: Style[] = [
  // ---- depth: matte, shadowed, fibrous
  { id: "bone", label: "Bone (grey fur)", set: { look: "volume", bg: "#121212", col1: "#d2d2d2", col2: "#bcbcbc", col3: "#e4e4e4", core: "#ffffff", occlusion: 0.85, shadow: 0.55, fuzz: 0.75, subsurface: 0.2, relief: 0.9, shine: 0.1, iridescence: 0, outline: 0, bloom: 0.15, bloomThreshold: 0.7, saturation: 1, intensity: 1.2, gamma: 0.9 } },
  { id: "spore", label: "Spore (pink cream)", set: { look: "volume", bg: "#000000", col1: "#ecd3cc", col2: "#d9b4c6", col3: "#ebdc9e", core: "#fff1e8", occlusion: 0.8, shadow: 0.45, fuzz: 0.45, subsurface: 0.75, relief: 1.1, shine: 0.25, iridescence: 0, outline: 0, bloom: 0.25, bloomThreshold: 0.65, saturation: 1.05, intensity: 1.3, gamma: 0.85 } },
  { id: "mycelium", label: "Mycelium (on amber)", set: { look: "volume", bg: "#ad7e34", col1: "#f2eadb", col2: "#e6dac4", col3: "#fbf7ee", core: "#ffffff", occlusion: 0.45, shadow: 0.3, fuzz: 1, subsurface: 0.6, relief: 0.45, shine: 0.05, iridescence: 0, outline: 0, bloom: 0.05, bloomThreshold: 0.9, saturation: 1, intensity: 1.4, gamma: 0.8 } },
  { id: "snow-coral", label: "Snow coral (white)", set: { look: "volume", bg: "#000000", col1: "#f1f1f1", col2: "#e3e3e3", col3: "#ffffff", core: "#ffffff", occlusion: 0.95, shadow: 0.85, fuzz: 0.4, subsurface: 0.15, relief: 1.2, shine: 0.15, iridescence: 0, outline: 0, bloom: 0.15, bloomThreshold: 0.75, saturation: 1, intensity: 1.5, gamma: 0.8 } },
  { id: "moss", label: "Moss", set: { look: "volume", bg: "#0b0e06", col1: "#a3c25c", col2: "#6f9038", col3: "#dbe59c", core: "#f4f8d8", occlusion: 0.8, shadow: 0.5, fuzz: 0.8, subsurface: 0.45, relief: 0.9, shine: 0.1, iridescence: 0, outline: 0, bloom: 0.2, bloomThreshold: 0.7, saturation: 1.1, intensity: 1.3, gamma: 0.9 } },
  { id: "clay", label: "Clay", set: { look: "volume", bg: "#2a1c14", col1: "#cc8d6c", col2: "#a86a4f", col3: "#e3b694", core: "#f7dfca", occlusion: 0.85, shadow: 0.65, fuzz: 0.2, subsurface: 0.3, relief: 1, shine: 0.2, iridescence: 0, outline: 0, bloom: 0.1, bloomThreshold: 0.8, saturation: 1, intensity: 1.3, gamma: 0.9 } },
  { id: "velvet", label: "Velvet (deep red)", set: { look: "volume", bg: "#070103", col1: "#b3203f", col2: "#7d1430", col3: "#e0566b", core: "#ffc9c4", occlusion: 0.75, shadow: 0.45, fuzz: 0.85, subsurface: 0.6, relief: 0.9, shine: 0.1, iridescence: 0, outline: 0, bloom: 0.3, bloomThreshold: 0.6, saturation: 1.1, intensity: 1.3, gamma: 0.9 } },
  // ---- light and colour
  { id: "bioluminescent", label: "Bioluminescent (glow)", set: { look: "glow", bg: "#000000", col1: "#2dfcc0", col2: "#ff3fd0", col3: "#f2ff3a", core: "#ffffff", ...FLAT, bloom: 0.9, bloomThreshold: 0.35, saturation: 1.1, intensity: 1.5, gamma: 0.8 } },
  { id: "ember", label: "Ember (glow)", set: { look: "glow", bg: "#050100", col1: "#ff5a1f", col2: "#ffae00", col3: "#ff2a6d", core: "#fff1c9", ...FLAT, bloom: 0.8, bloomThreshold: 0.4, saturation: 1.15, intensity: 1.4, gamma: 0.85 } },
  { id: "acid", label: "Acid (glow)", set: { look: "glow", bg: "#020302", col1: "#b6ff00", col2: "#00ffa3", col3: "#e6ff6b", core: "#ffffff", ...FLAT, bloom: 0.7, bloomThreshold: 0.4, saturation: 1.1, intensity: 1.4, gamma: 0.85 } },
  { id: "abyss", label: "Abyss (wet)", set: { look: "relief", bg: "#01040a", col1: "#2fd4ff", col2: "#3a6bff", col3: "#9cffe9", core: "#e9fdff", ...FLAT, relief: 0.85, shine: 0.8, iridescence: 0.6, outline: 0.5, bloom: 0.4, bloomThreshold: 0.55, saturation: 1.1, intensity: 1.2, gamma: 0.9 } },
  { id: "rose-gold", label: "Rose gold (wet)", set: { look: "relief", bg: "#0a0605", col1: "#f2b5a0", col2: "#d98c7a", col3: "#ffd9b8", core: "#fff3ea", ...FLAT, relief: 0.7, shine: 0.75, iridescence: 0.4, outline: 0.35, bloom: 0.45, bloomThreshold: 0.55, saturation: 1.05, intensity: 1.2, gamma: 0.9 } },
  { id: "petri", label: "Petri (microscope)", set: { look: "microscope", bg: "#dfe4e6", col1: "#2bb59a", col2: "#6a4fd8", col3: "#e0567a", core: "#20283a", ...FLAT, relief: 0.8, shine: 0.35, iridescence: 0.5, outline: 0.75, bloom: 0.08, saturation: 1.15, intensity: 1.1, gamma: 1 } },
  { id: "indigo-ink", label: "Indigo ink (microscope)", set: { look: "microscope", bg: "#f3efe6", col1: "#2a3d8f", col2: "#3b5bb5", col3: "#1c2a5e", core: "#0b0f20", ...FLAT, relief: 0.5, shine: 0.1, iridescence: 0, outline: 0.6, bloom: 0, saturation: 1, intensity: 1.1, gamma: 1 } },
];
export const STYLE_BY_ID: Record<string, Style> = Object.fromEntries(STYLES.map((t) => [t.id, t]));
const S = (id: string) => STYLE_BY_ID[id].set;


// the depth presets, after STYLES so they can borrow a style's colours
PRESETS.push(
  {
    id: "bone-lattice", label: "Bone lattice (depth)", params: P({
      ...S("bone"), species: 2, spawn: "random", genome: 77, sensorAngle: 34, sensorDist: 20, turnSpeed: 32, stepSize: 1.1, jitter: 0.12,
      deposit: 0.4, decay: 0.95, diffuse: 0.5, flux: 0.35, mutation: 0.7, behaviour: 0.1, affAB: 0.2, sources: 2, foodPull: 0.15, foodEat: 0.15,
      dof: 0.1, vignette: 0.25, grain: 0.3,
    }),
  },
  {
    id: "spore-cushion", label: "Spore cushion (depth)", params: P({
      // one disc colony; a sensor angle well over the turn makes it break into rounded lumps
      ...S("spore"), species: 1, spawn: "colonies", sensorAngle: 70, sensorDist: 8, turnSpeed: 25, stepSize: 0.6, jitter: 0.25,
      deposit: 0.6, decay: 0.9, diffuse: 0.25, flux: 0.1, mutation: 0, behaviour: 0.4,
      sources: 0, foodPull: 0.05, dof: 0.2, focusRadius: 0.4, vignette: 0.3, grain: 0.2,
    }),
  },
  {
    id: "mycelium-mat", label: "Mycelium mat (depth)", params: P({
      ...S("mycelium"), species: 1, spawn: "random", sensorAngle: 40, sensorDist: 12, turnSpeed: 20, stepSize: 1, jitter: 0.35,
      deposit: 0.3, decay: 0.95, diffuse: 0.35, flux: 0.25, mutation: 0, behaviour: 0.3, intensity: 2, trace: 0.6,
      dof: 0.35, focusRadius: 0.3, focusDepth: 0.9, vignette: 0.2, grain: 0.25,
    }),
  },
  {
    id: "snow-coral", label: "Snow coral (depth)", params: P({
      ...S("snow-coral"), species: 2, spawn: "ringOut", sensorAngle: 40, sensorDist: 7, turnSpeed: 38, stepSize: 0.8, jitter: 0.2,
      deposit: 0.6, decay: 0.93, diffuse: 0.2, flux: 0.15, affAB: 0.5, affBC: 0.5, affCA: 0.5, mutation: 0.5, behaviour: 0.5,
      sources: 0, foodPull: 0.2, foodEat: 0.6, foodRegrow: 0.05, dof: 0.15, vignette: 0.3, grain: 0.2,
    }),
  },
);
export const PRESET_BY_ID: Record<string, Preset> = Object.fromEntries(PRESETS.map((p) => [p.id, p]));
export const HERO_PRESET = PRESETS[0].id;

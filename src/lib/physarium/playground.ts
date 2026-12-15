/* eslint-disable @typescript-eslint/no-explicit-any -- forked from SMA Config's playground, whose loose typing is kept as is */
// Physarium: the studio. A fork of SMA Config V7's playground
// (../sma-config/v7/playground.ts) without the algorithm chooser or the older
// engines, driving Physarium's own engine (./engine.ts). What carries over from
// the SMA series, unchanged in behaviour: the STAGE (shape, edges, padding,
// detail), V7's TERRAIN and 3D VIEW (./terrain.ts), the SEED and replay,
// MOTION (a camera over the stage, and the endless dive), the METRONOME
// (remixes the parameters ticked ♩ every bar), PULSE, the SOUNDSCAPE, the
// MP4 RENDER (frame by frame, sound rendered offline), PNG stills, SAVED
// PRESETS, share links and .json files, UNDO / REDO, the GPU USE limit,
// auto-random drift and the 🎲 / ♩ flags on every row.
//
// What is Physarium's: SPECIES with their own mutations and behaviour maps
// (./genome.ts) and affinities between them, FOOD (a field the colony eats and
// that grows back, and sources that come and go), and the LOOK and LENS
// panels (glow, wet relief or microscope; bloom, depth of field, grain), and
// the DRUM MACHINE (./drums.ts: an 808, a 909 and a Juno on the metronome's
// clock, played live and rendered offline into the export).
import GUI from "lil-gui";
import { Physarium, rng, type StageSpec } from "./engine";
import { DEFAULTS, PRESETS, PRESET_BY_ID, HERO_PRESET, SPAWNS, SPAWN_LABELS, STYLES, STYLE_BY_ID, type Params, type Preset } from "./params";
import { renderSequence, bitrateFor, fitPlayable, MAX_SIDE, SIM_HZ } from "../sma-config/v2/render";
import { renderSoundOffline, soundConfigOf, soundForBar, type SoundConfig, type SoundChange } from "../sma-config/biomeOffline";
import { Biome, randomConfig } from "@/lib/sma-config/instruments/biomeEngine";
import { ensureAudio, suspendAudio } from "@/lib/sma-config/instruments/shared";
import { preferLatency } from "@/lib/sma-config/audioCtx";
import { attachTips } from "./tips";
import { MOTION_DEFAULTS, motionActive, cameraAt, viewToFrame, type MotionState, type Camera } from "./camera";
import { applyRemix, REMIX, REMIX_KEYS, DEFAULT_KEYS, barSeconds, type MetroState, type BeatInfo } from "./metronome";
import { TERRAIN_DEFAULTS, LANDFORMS, buildHeightmap, terrainCamAt, type TerrainState, type Heightmap } from "./terrain";
import { aacDelay, advance } from "./aacDelay";
import { LIFE_DEFAULTS, lifeAt, lifeIndex, lifeSeed, type LifeState } from "./lifetime";
import { DrumMachine, DRUM_DEFAULTS, DRUM_STYLES, normalizeDrums, machineOn, PATTERNS, PATTERN_IDS, NOTE_NAMES, kickLevel, stepTime, stepSeconds, renderDrumsOffline, mixBuffers, type DrumState } from "./drums";
import { FEATURED } from "./featured";
import { SMA_PRESETS } from "./smaPresets";
// SMA Config V4's presets, in their own section of the menu (registered here:
// smaPresets.ts reads params.ts, so params.ts cannot import it back)
for (const p of SMA_PRESETS) if (!PRESET_BY_ID[p.id]) { PRESETS.push(p); PRESET_BY_ID[p.id] = p; }

export function mount(): () => void {
  let __rafId = 0, __stopped = false, __timer = 0;
  // the studio's sound is scheduled ahead, never played from a key: a bigger
  // audio buffer (21 ms, not 5) keeps it whole while the GPU is busy; the
  // drum scheduler books by the output timestamp, so the beat stays on the picture
  preferLatency("playback");
const rootEl = document.getElementById("root") as HTMLElement;

const canvas = document.getElementById("gl") as HTMLCanvasElement;
const fpsEl = document.getElementById("fps")!;
const fatalEl = document.getElementById("fatal")!;
const versionSel = document.getElementById("version") as HTMLSelectElement;

interface AutoState { on: boolean; speed: number; jump?: boolean; ms?: number; }
interface Snapshot {
  app?: "physarium";
  ver?: 1;
  name?: string;
  v: string;
  p?: Partial<Params>;
  auto?: { sense: AutoState; trail: AutoState; look: AutoState };
  stage?: StageState;
  sound?: (SoundConfig & { on: boolean; volume: number }) | null;
  exp?: ExportSave;
  metro?: MetroState & { keys: string[] };
  /** Parameters RANDOMISE may change. */
  rand?: string[];
  motion?: MotionState;
  pulse?: PulseState;
  touch?: boolean;
  terrain?: TerrainState;
  drums?: DrumState;
  life?: LifeState;
}

// ---- the stage ----
type StageShape = "square" | "rectangle" | "circle" | "custom";
interface StageState {
  shape: StageShape;
  /** Rectangle only: "w:h". */
  aspect: string;
  /** Custom only: exact pixels, which are also the export size. */
  width: number;
  height: number;
  /** Simulation size (long edge, px) for square / rectangle / circle. */
  detail: number;
  /** wrap (not for a circle) · walls (bounce, and trails follow the edge) · open (agents walk off and are lost) */
  edges: "wrap" | "walls" | "open";
  /** Circle, or any shape with padding: the colour around the stage. */
  surround: string;
  /** Margin around the shape, in pixels of the exported video. */
  padding: number;
  seed: number;
  lockSeed: boolean;
}
interface ExportSave { size: number; fps: string; seconds: number; quality: number; }
const ASPECTS = ["16:9", "9:16", "4:3", "3:4", "3:2", "2:3", "4:5", "5:4", "21:9", "2:1", "1:2"];
// The simulation's largest size: 6000 px, or less if this GPU says so. At 6000
// the two half-float trail maps alone are ~0.6 GB, and each step touches 36 M
// pixels, so it runs slowly live; a GPU that runs out of memory loses the
// WebGL context, which is caught below and recovered at SAFE_DETAIL.
const SIM_CAP = 6000;
const SAFE_DETAIL = 2048;
const GPU_MAX = (() => {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    if (!gl) return SAFE_DETAIL;
    const vp = gl.getParameter(gl.MAX_VIEWPORT_DIMS) as Int32Array;
    const n = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE) as number, gl.getParameter(gl.MAX_RENDERBUFFER_SIZE) as number, vp[0], vp[1]);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return n;
  } catch { return SAFE_DETAIL; }
})();
const SIM_MAX = Math.min(SIM_CAP, GPU_MAX);
const newSeed = () => Math.floor(Math.random() * 1e9);
const stage: StageState = {
  shape: "square", aspect: "16:9", width: 1920, height: 1080, detail: 1024,
  edges: "wrap", surround: "#000000", padding: 0, seed: newSeed(), lockSeed: false,
};
// export settings live up here: padding is in video pixels, so the stage's
// frame depends on the export size before the engine is built
const exportState: ExportSave = { size: 1080, fps: "30", seconds: 8, quality: 60 };
const evenFloor = (n: number) => Math.max(2, Math.floor(n / 2) * 2);
/** w/h of the stage. */
function stageAspect(): number {
  if (stage.shape === "rectangle") { const [a, b] = stage.aspect.split(":").map(Number); return a / b; }
  if (stage.shape === "custom") return stage.width / stage.height;
  return 1;
}
/** Long edge `long` at the stage's aspect. */
function dimsAt(long: number): { w: number; h: number } {
  const a = stageAspect();
  return a >= 1 ? { w: evenFloor(long), h: evenFloor(long / a) } : { w: evenFloor(long * a), h: evenFloor(long) };
}
/**
 * Padding is in pixels of the exported VIDEO, so "40" is 40 px in the file.
 * The frame is the stage plus that margin on every side:
 *   · custom: the frame IS width × height, and the stage is inset by the padding;
 *   · otherwise: the frame's long edge is the export size, and the stage (in the
 *     chosen shape) fills it less the padding.
 * The simulation runs on the stage only, scaled to `detail` (or the custom
 * stage's own size, up to SIM_MAX); the padding is scaled by the same factor
 * for the canvas, so the live view is the video's layout.
 */
function frameOut(): { W: number; H: number; sw: number; sh: number; P: number } {
  if (stage.shape === "custom") {
    const W = stage.width, H = stage.height;
    const P = Math.max(0, Math.min(stage.padding, Math.floor(Math.min(W, H) / 2) - 16));
    return { W, H, sw: evenFloor(W - 2 * P), sh: evenFloor(H - 2 * P), P };
  }
  const L = exportState.size;
  const P = Math.max(0, Math.min(stage.padding, Math.floor(L / 2) - 16));
  const { w, h } = dimsAt(L - 2 * P);
  return { W: w + 2 * P, H: h + 2 * P, sw: w, sh: h, P };
}
function simDims(): { w: number; h: number; pad: number } {
  const f = frameOut();
  const long = Math.max(f.sw, f.sh);
  const target = stage.shape === "custom" ? Math.min(SIM_MAX, long) : Math.min(SIM_MAX, stage.detail);
  // the canvas (stage + padding) must also fit the GPU's limits
  const k = Math.min(target / long, GPU_MAX / (long + 2 * f.P));
  return { w: evenFloor(f.sw * k), h: evenFloor(f.sh * k), pad: Math.round(f.P * k) };
}
function stageSpec(): StageSpec {
  const { w, h, pad } = simDims();
  return { w, h, pad, edge: stage.edges, shape: stage.shape === "circle" ? "circle" : "rect", surround: stage.surround, seed: stage.seed };
}
/** After a size or padding change: re-pad the canvas, or rebuild if the stage itself changed. */
function syncPadding() {
  const d = simDims();
  const cur = engine;
  if (canvas.width - 2 * (cur.pad ?? 0) === d.w && canvas.height - 2 * (cur.pad ?? 0) === d.h && cur.setPadding) cur.setPadding(d.pad);
  else applyStage();
  showStageControls();
  showEstimate();
}

// ---- saved presets (this browser) ----
interface SavedPreset { id: string; name: string; savedAt: string; snap: Snapshot; }
// The storage keys keep the project's old name (Physaria, renamed 2026-12-15) on
// purpose: renaming them would empty everyone's saved presets and settings.
const SAVED_KEY = "physaria-saved";
function readSaved(): SavedPreset[] {
  try { const v = JSON.parse(localStorage.getItem(SAVED_KEY) || "[]"); return Array.isArray(v) ? v : []; } catch { return []; }
}
function writeSaved(list: SavedPreset[]) { localStorage.setItem(SAVED_KEY, JSON.stringify(list)); }

// UTF-8 safe (a preset name with "·" or an emoji broke plain btoa); old latin-1 links still decode
const encode = (s: Snapshot) => {
  const b = new TextEncoder().encode(JSON.stringify(s));
  let bin = "";
  for (let i = 0; i < b.length; i += 8192) bin += String.fromCharCode(...b.subarray(i, i + 8192));
  return encodeURIComponent(btoa(bin));
};
const decode = (str: string): Snapshot => {
  const bin = atob(decodeURIComponent(str));
  try { return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)))); }
  catch { return JSON.parse(bin); }
};

let suppressHash = false;
function setHash(h: string) { suppressHash = true; location.hash = h; }


// ---- initial state ----
let initSnap: Snapshot | null = null;
const hash = location.hash.replace("#", "");
if (hash.startsWith("s=")) { try { initSnap = decode(hash.slice(2)); } catch { /* ignore */ } }
const LAST_KEY = "physaria-preset";
const lastId = localStorage.getItem(LAST_KEY);
// Published presets (an editor's "publish for everyone", stored server-side) join the
// built-in Featured list once /api/physarium/presets answers; ids start "p-".
interface Published { id: string; name: string; by: string; at: number; snap: Snapshot }
let published: Published[] = [];
const featuredList = () => [...FEATURED.map((x) => ({ id: x.id, name: x.name, snap: x.snap as unknown as Snapshot })), ...published];
const featuredSnap = (id: string | null | undefined) => featuredList().find((x) => x.id === id)?.snap ?? null;
const isFeatured = (id: string | null | undefined) => !!id && (id.startsWith("f-") || id.startsWith("p-"));
// a featured preset opens from its link (#f-…), and a saved or featured one reopens exactly as it was saved
if (!initSnap && hash.startsWith("f-")) initSnap = featuredSnap(hash);
if (!initSnap && lastId?.startsWith("f-")) initSnap = featuredSnap(lastId);
if (!initSnap && lastId?.startsWith("u-")) initSnap = readSaved().find((x) => x.id === lastId)?.snap ?? null;
if (initSnap?.stage) Object.assign(stage, { padding: 0 }, initSnap.stage);
if (initSnap?.exp) Object.assign(exportState, initSnap.exp);
const wantId = initSnap?.v || (hash.startsWith("f-") ? "" : hash) || lastId || HERO_PRESET;
let current: Preset = PRESET_BY_ID[wantId] ?? PRESET_BY_ID[HERO_PRESET];
const params: Params = { ...current.params };
// ---- the terrain (SMA Config V7's; its panels are further down) ----
const terrain: TerrainState = { ...TERRAIN_DEFAULTS, tseed: newSeed() % 100000 };
if (initSnap?.terrain) Object.assign(terrain, initSnap.terrain);
let hmKey = "";
let hmCache: Heightmap | null = null;
/** The heightmap for the current stage, rebuilt only when what shapes it changes. */
function terrainMap(): Heightmap | null {
  if (!terrain.on) return null;
  const { w, h } = simDims();
  const wrap = stage.edges === "wrap" && stage.shape !== "circle";
  const key = JSON.stringify([terrain.landform, terrain.tseed, terrain.features, terrain.roughness, Math.round(terrain.smooth), (w / h).toFixed(4), wrap]);
  if (key !== hmKey) { hmCache = buildHeightmap(terrain, w / h, wrap); hmKey = key; }
  return hmCache;
}
/** Hand the engine the current heightmap (after a terrain edit, or a new engine). */
function refreshTerrain() { engine?.setTerrain(terrainMap()); }
const terrain3D = () => terrain.on && terrain.view !== "flat";
// ---- the drum machine (its panel is under the soundscape) ----
const drums: DrumState = { ...DRUM_DEFAULTS };
if (initSnap?.drums) Object.assign(drums, normalizeDrums(initSnap.drums as unknown as Record<string, unknown>));
// ---- the lifetime (its panel is under the metronome) ----
const life: LifeState = { ...LIFE_DEFAULTS };
if (initSnap?.life) Object.assign(life, initSnap.life);
// ---- metronome state (the panel is further down) ----
// `home` is your own settings; while the metronome runs, the ticked
// parameters in `params` are remixed around it every bar.
const metro: MetroState = { on: false, bpm: 120, beats: 4, amount: 0.6, glide: 0, soundEveryBar: false };
// ---- what RANDOMISE may touch (🎲 on each row) ----
const RAND_KEYS = ["sensorAngle", "sensorDist", "turnSpeed", "stepSize", "jitter",
  "mutation", "behaviour", "genome", "selfPull", "affAB", "affBC", "affCA",
  "deposit", "decay", "diffuse", "flux", "foodPull", "foodEat", "foodRegrow", "feedDeposit", "sources",
  "spawn", "look", "intensity", "gamma", "relief", "shine", "iridescence", "outline", "seams", "trace",
  "occlusion", "shadow", "fuzz", "subsurface",
  "bg", "col1", "col2", "col3", "core", "bloom", "dof"];
const randKeys = new Set<string>(RAND_KEYS);
const metroKeys = new Set<string>(DEFAULT_KEYS);
const home: Params = { ...params };
let beatInfo: BeatInfo = { bar: 0, beat: 0 };
/** Your settings, with home values where the metronome is remixing. */
function effectiveParams(): Params {
  const p = { ...params } as Record<string, unknown>;
  if (metro.on) for (const k of metroKeys) p[k] = (home as unknown as Record<string, unknown>)[k];
  return p as unknown as Params;
}
/** After a preset, RANDOMISE, an undo or a loaded file: those are the new home. */
function rebaseHome() { Object.assign(home, params); }

// ---- crash-loop breaker ----
// A stage bigger than SAFE_DETAIL² is flagged in localStorage while it is
// built and cleared after it has run for a few seconds. If the flag is still
// there on the next load, that stage took the GPU down (and Chrome may have
// switched WebGL off for the site), so open at SAFE_DETAIL instead of
// rebuilding it, and crash again, on every reload.
const BIG_KEY = "physaria-big-stage";
let crashNote = "";
if (localStorage.getItem(BIG_KEY)) {
  localStorage.removeItem(BIG_KEY);
  const was = stage.shape === "custom" ? Math.max(stage.width, stage.height) : stage.detail;
  if (was > SAFE_DETAIL) {
    if (stage.shape === "custom") {
      const k = SAFE_DETAIL / was;
      stage.width = Math.round((stage.width * k) / 2) * 2; stage.height = Math.round((stage.height * k) / 2) * 2;
    } else stage.detail = SAFE_DETAIL;
    crashNote = `Last time the ${was} px stage stopped the GPU, so this opened at ${SAFE_DETAIL}. `;
    // the saved preset is applied again at the end of start-up: give it the safe size too
    if (initSnap?.stage) Object.assign(initSnap.stage, { detail: stage.detail, width: stage.width, height: stage.height });
  }
}
let bigSince = 0;
function markBigStage() {
  const { w, h } = simDims();
  if (w * h > SAFE_DETAIL * SAFE_DETAIL) { localStorage.setItem(BIG_KEY, String(Date.now())); bigSince = performance.now(); }
  else { localStorage.removeItem(BIG_KEY); bigSince = 0; }
}


let engine: Physarium;
try {
  engine = makeEngine();
} catch (err) {
  fatalEl.style.display = "grid";
  const msg = (err as Error).message;
  fatalEl.textContent = /WebGL2 is not available/.test(msg)
      ? "WebGL is switched off. If this studio worked before, the browser has probably turned WebGL off for this site after the GPU crashed (very large stages can do that). Quit the browser completely (⌘Q) and reopen it; the studio will open at a safe size. chrome://gpu shows whether WebGL is enabled."
      : "Could not start the simulation: " + msg;
  throw err;
}
function makeEngine(): Physarium {
  markBigStage();
  const e = new Physarium(canvas, stageSpec(), params);
  e.setTerrain(terrainMap());
  return e;
}

// ---- controls ----
const gui = new GUI({ title: "Controls", container: document.getElementById("guihost")! });
// the root heading is a static title, not a collapse toggle
{
  const t = gui.domElement.querySelector(":scope > .title") as HTMLElement | null;
  if (t) { t.removeAttribute("tabindex"); t.setAttribute("role", "heading"); t.setAttribute("aria-level", "2"); t.removeAttribute("aria-expanded"); }
  gui.open();
}
const syncGui = () => gui.controllersRecursive().forEach((c) => c.updateDisplay());
const ctl: Record<string, any> = {};
// jump: instead of wandering smoothly, jump to a new random value every `ms`
const autoSense: AutoState = { on: false, speed: 0.3, jump: false, ms: 500 };
const autoTrail: AutoState = { on: false, speed: 0.3, jump: false, ms: 500 };
const autoLook: AutoState = { on: false, speed: 0.25, jump: false, ms: 500 };
const AUTO_RESET = { jump: false, ms: 500 }; // for presets saved before jump existed
/** The jump toggle and its interval, under a folder's auto-random switches. */
function addJump(folder: GUI, st: AutoState) {
  folder.add(st, "jump").name("↻ jump").onChange((v: boolean) => { if (v && !st.on) { st.on = true; syncGui(); } });
  folder.add(st, "ms").name("↻ jump every (ms)").onFinishChange((v: number) => {
    st.ms = Math.max(16, Math.round(Number(v) || 500)); // at least one frame
    syncGui();
  });
}

const fStage = gui.addFolder("Stage");
const stageCtl: Record<string, any> = {};
stageCtl.shape = fStage.add(stage, "shape", ["square", "rectangle", "circle", "custom"]).name("shape").onChange(() => applyStage());
stageCtl.aspect = fStage.add(stage, "aspect", ASPECTS).name("aspect (w:h)").onChange(() => applyStage());
stageCtl.width = fStage.add(stage, "width", 128, MAX_SIDE, 2).name("width (px)").onFinishChange(() => applyStage());
stageCtl.height = fStage.add(stage, "height", 128, MAX_SIDE, 2).name("height (px)").onFinishChange(() => applyStage());
stageCtl.padding = fStage.add(stage, "padding", 0, 1000, 1).name("padding (px)").onFinishChange(() => syncPadding());
stageCtl.detail = fStage.add(stage, "detail", 256, SIM_MAX, 8).name("detail (px)").onFinishChange(() => applyStage());
stageCtl.edges = fStage.add(stage, "edges", ["wrap", "walls", "open"]).name("edges").onChange(() => applyStage());
stageCtl.surround = fStage.addColor(stage, "surround").name("surround / padding").onChange((v: string) => engine.setSurround(v));
stageCtl.seed = fStage.add(stage, "seed", 0, 999_999_999, 1).name("seed").onFinishChange(() => { engine.seed = stage.seed; restartSim(false); });
stageCtl.lockSeed = fStage.add(stage, "lockSeed").name("lock seed (replay)");
const stageNote = document.createElement("div");
stageNote.className = "studio-exportnote";
fStage.domElement.querySelector(".children")?.appendChild(stageNote);
// Out of GPU memory: the browser drops the WebGL context. Ask for it back and
// rebuild at a size that fits, instead of leaving a blank canvas.
canvas.addEventListener("webglcontextlost", (e) => {
  e.preventDefault();
  // keep the crash flag: if the page is reloaded now, it opens at a safe size
  localStorage.setItem(BIG_KEY, String(Date.now())); bigSince = 0;
  fatalEl.style.display = "grid";
  fatalEl.textContent = `The GPU ran out of memory at ${simDims().w}×${simDims().h}. Recovering at ${SAFE_DETAIL} px…`;
});
canvas.addEventListener("webglcontextrestored", () => {
  stage.detail = Math.min(stage.detail, SAFE_DETAIL);
  if (stage.shape === "custom" && Math.max(stage.width, stage.height) > SAFE_DETAIL) {
    const k = SAFE_DETAIL / Math.max(stage.width, stage.height);
    stage.width = Math.round(stage.width * k / 2) * 2; stage.height = Math.round(stage.height * k / 2) * 2;
  }
  lastGoodDetail = stage.detail;
  applyStage();
  fatalEl.style.display = "none";
});
function showStageControls() {
  const sh = stage.shape;
  setCtl(stageCtl.aspect, sh === "rectangle");
  setCtl(stageCtl.width, sh === "custom");
  setCtl(stageCtl.height, sh === "custom");
  setCtl(stageCtl.detail, sh !== "custom");
  setCtl(stageCtl.edges, true);
  setCtl(stageCtl.surround, sh === "circle" || stage.padding > 0);
  const f = frameOut();
  const { w, h } = simDims();
  const pad = f.P > 0 ? `Shape ${f.sw}×${f.sh} inside ${f.P} px of padding (${f.W}×${f.H} frame, in video pixels). ` : "";
  const sim = `Simulated at ${w}×${h}. `;
  const where = sh === "circle" ? "the rim" : "the edges";
  const edgeText = stage.edges === "open"
    ? `Open: agents that cross ${where} are gone for good, so the population thins from the outside in (RESTART refills it).`
    : stage.edges === "walls" || sh === "circle"
      ? `Walls: agents bounce off ${where}, and trails run along ${sh === "circle" ? "it" : "them"}.${sh === "circle" && stage.edges === "wrap" ? " (A circle cannot wrap, so it has walls.)" : ""}`
      : "Wrap: what leaves one side comes back on the other.";
  stageNote.textContent = crashNote + pad + sim + edgeText;
}
function setCtl(c: any, vis: boolean) { c.domElement.style.display = vis ? "" : "none"; }
const setVis = (folder: GUI, vis: boolean) => { folder.domElement.style.display = vis ? "" : "none"; };
/** Rebuild the simulation at the stage's size and shape, and restart it. */
let lastGoodDetail = Math.min(stage.detail, SAFE_DETAIL);
function applyStage() {
  crashNote = "";
  if (stage.shape === "custom") {
    const fit = fitPlayable(stage.width, stage.height);
    stage.width = fit.width; stage.height = fit.height;
  }
  try {
    rebuildEngine();
    lastGoodDetail = stage.detail;
  } catch (err) {
    // the GPU refused this size (an incomplete framebuffer): back to the last one that worked
    console.error("stage too large for this GPU", err);
    stage.detail = lastGoodDetail;
    rebuildEngine();
    stageNote.textContent = `This GPU could not allocate that stage; back to ${lastGoodDetail} px. ` + stageNote.textContent;
  }
  restartSim(false);
  showStageControls();
  showEstimate();
  showPerf();
  showMotionNote();
  syncGui();
}

// ---- TERRAIN: a landscape under the stage, and gravity on it (SMA Config V7's) ----
const fTerrain = gui.addFolder("Terrain");
const reshape = () => { refreshTerrain(); showTerrainNote(); };
fTerrain.add(terrain, "on").name("terrain on").onChange(() => { reshape(); showTerrainControls(); });
fTerrain.add(terrain, "landform", LANDFORMS).name("landform").onChange(reshape);
fTerrain.add(terrain, "tseed", 0, 99999, 1).name("terrain seed").onFinishChange(reshape);
fTerrain.add({ roll: () => { terrain.tseed = Math.floor(Math.random() * 100000); reshape(); syncGui(); commitHistory(); } }, "roll").name("↻ new landscape");
fTerrain.add(terrain, "features", 1, 10, 0.5).name("features (across)").onFinishChange(reshape);
fTerrain.add(terrain, "roughness", 0, 1, 0.01).name("roughness").onFinishChange(reshape);
fTerrain.add(terrain, "smooth", 0, 8, 1).name("smoothing (passes)").onFinishChange(reshape);
fTerrain.add(terrain, "relief", 0, 0.5, 0.005).name("terrain height");
fTerrain.add(terrain, "gravity", -2, 2, 0.01).name("gravity");
fTerrain.add(terrain, "flow", 0, 3, 0.01).name("trail runs downhill");
fTerrain.add(terrain, "shade2D", 0, 1, 0.01).name("hillshade (flat view)");
const terrainNote = document.createElement("div");
terrainNote.className = "studio-exportnote";
fTerrain.domElement.querySelector(".children")?.appendChild(terrainNote);
function showTerrainNote() {
  const g = terrain.gravity;
  terrainNote.textContent = !terrain.on
    ? "Terrain off: a flat world."
    : (g > 0 ? "Gravity pulls the colony downhill: it gathers in the valleys."
      : g < 0 ? "Negative gravity: the colony climbs to the ridges."
        : "Gravity 0: the terrain is only scenery; the agents do not feel it.")
      + (terrain.flow > 0 ? " The trail itself runs downhill and pools." : "")
      + " A new landscape does not restart the run: the colony carries on over the new ground.";
}
const fView = gui.addFolder("3D view");
const viewCtl: Record<string, any> = {};
viewCtl.view = fView.add(terrain, "view", { "smooth": "smooth", "mesh": "mesh", "invisible (slime only)": "invisible", "flat (top-down, 2D)": "flat" }).name("terrain view").onChange(() => showTerrainControls());
viewCtl.meshDensity = fView.add(terrain, "meshDensity", 16, 512, 1).name("mesh density (cells)");
viewCtl.diagonals = fView.add(terrain, "diagonals").name("mesh diagonals");
viewCtl.wire = fView.addColor(terrain, "wire").name("mesh colour");
viewCtl.wireOpacity = fView.add(terrain, "wireOpacity", 0, 1, 0.01).name("mesh opacity");
viewCtl.sky = fView.addColor(terrain, "sky").name("sky colour");
viewCtl.trailLit = fView.add(terrain, "trailLit", 0, 1, 0.01).name("lit by the sun");
viewCtl.sunAz = fView.add(terrain, "sunAz", 0, 360, 1).name("sun direction (°)");
viewCtl.sunEl = fView.add(terrain, "sunEl", 2, 90, 1).name("sun height (°)");
viewCtl.haze = fView.add(terrain, "haze", 0, 3, 0.01).name("haze");
viewCtl.yaw = fView.add(terrain, "yaw", -180, 180, 0.5).name("camera turn (°)");
viewCtl.pitch = fView.add(terrain, "pitch", 2, 89, 0.5).name("camera height (°)");
viewCtl.distance = fView.add(terrain, "distance", 0.3, 4, 0.01).name("camera distance");
viewCtl.fov = fView.add(terrain, "fov", 10, 100, 1).name("lens (field of view °)");
viewCtl.orbit = fView.add(terrain, "orbit", -60, 60, 0.5).name("orbit speed (°/s)");
viewCtl.bob = fView.add(terrain, "bob", 0, 40, 0.5).name("rise and fall (°)");
viewCtl.bobSpeed = fView.add(terrain, "bobSpeed", 0, 1, 0.01).name("rise and fall speed (cycles/s)");
viewCtl.reset = fView.add({ reset: () => {
  for (const k of ["yaw", "pitch", "distance", "fov", "orbit", "bob", "bobSpeed"] as const) (terrain as any)[k] = TERRAIN_DEFAULTS[k];
  syncGui(); commitHistory();
} }, "reset").name("⟲ reset camera");
function showTerrainControls() {
  const three = terrain3D();
  setVis(fView, terrain.on);
  for (const [k, c] of Object.entries(viewCtl)) if (k !== "view") setCtl(c, three);
  for (const k of ["diagonals", "wire", "wireOpacity"]) setCtl(viewCtl[k], three && terrain.view === "mesh");
  for (const c of fTerrain.controllers) if (c.property !== "on") setCtl(c, terrain.on);
  showTerrainNote();
}
fTerrain.onChange(() => showTerrainNote());
/** The terrain at run time t: gravity for the agents and, in 3D, the orbit camera. */
function applyTerrain(t: number) {
  engine.setGravity(terrain.on ? terrain.gravity : 0, terrain.on ? terrain.flow : 0, terrain.relief, terrain.shade2D, terrain.sunAz, terrain.sunEl);
  engine.setTerrainView(terrain3D() ? { s: terrain, cam: terrainCamAt(t, terrain, canvas.width / canvas.height) } : null);
}

// ---- MOTION: a camera over the stage ----
const motion: MotionState = { ...MOTION_DEFAULTS };
let lastCam: Camera | null = null;
let camTile = false;
const fMotion = gui.addFolder("Motion");
fMotion.add(motion, "on").name("motion on");
fMotion.add({ reset: () => { Object.assign(motion, MOTION_DEFAULTS, { on: motion.on }); syncGui(); commitHistory(); } }, "reset").name("⟲ reset motion");
fMotion.add(motion, "rotate", -180, 180, 1).name("rotate (°)");
fMotion.add(motion, "spin", -180, 180, 0.5).name("rotate speed (°/s)");
fMotion.add(motion, "dive", 0, 50, 0.5).name("dive in, endless (%/s)");
fMotion.add(motion, "zoom", 0.25, 8, 0.01).name("zoom (×)");
fMotion.add(motion, "zoomDepth", 0, 3, 0.01).name("zoom in/out (octaves)");
fMotion.add(motion, "zoomSpeed", 0, 2, 0.01).name("zoom speed (cycles/s)");
fMotion.add(motion, "dolly", 0.2, 4, 0.01).name("dolly (distance)");
fMotion.add(motion, "dollyDepth", 0, 2, 0.01).name("dolly push/pull");
fMotion.add(motion, "dollySpeed", 0, 2, 0.01).name("dolly speed (cycles/s)");
fMotion.add(motion, "vertigo").name("dolly zoom (vertigo)");
fMotion.add(motion, "panX", -1, 1, 0.005).name("pan X (frames/s)");
fMotion.add(motion, "panY", -1, 1, 0.005).name("pan Y (frames/s)");
fMotion.add(motion, "tiltX", -80, 80, 0.5).name("tilt X (°)");
fMotion.add(motion, "tiltY", -80, 80, 0.5).name("tilt Y (°)");
fMotion.add(motion, "tiltSwing", 0, 60, 0.5).name("tilt wobble (°)");
fMotion.add(motion, "tiltSpeed", 0, 2, 0.01).name("tilt speed (cycles/s)");
fMotion.add(motion, "skewX", -1.5, 1.5, 0.01).name("skew X");
fMotion.add(motion, "skewY", -1.5, 1.5, 0.01).name("skew Y");
fMotion.add(motion, "skewSwing", 0, 1, 0.01).name("skew wobble");
fMotion.add(motion, "skewSpeed", 0, 2, 0.01).name("skew speed (cycles/s)");
fMotion.add(motion, "outside", { "auto": "auto", "tile the frame": "tile", "flat colour": "colour" }).name("beyond the frame");
const motionNote = document.createElement("div");
motionNote.className = "studio-exportnote";
fMotion.domElement.querySelector(".children")?.appendChild(motionNote);
function showMotionNote() {
  motionNote.textContent = motion.on
      ? "The camera moves over the finished frame; the simulation itself is untouched. Every motion follows the run's clock, so STOP freezes it, RESTART rewinds it, and exports replay it exactly."
      : "Switch motion on to move a camera over the stage.";
}
fMotion.onChange(() => showMotionNote());
/** The camera at run time t, handed to the engine (or none, when nothing moves). */
function applyMotion(t: number) {
  const e = engine;
  e.setDive(motion.on ? motion.dive / 100 : 0);
  if (!motionActive(motion)) { if (lastCam) { e.setCamera(null, false); lastCam = null; } return; }
  const aspect = canvas.width / canvas.height;
  camTile = motion.outside === "tile" || (motion.outside === "auto" && stage.edges === "wrap" && stage.shape !== "circle" && !(stage.padding > 0));
  lastCam = cameraAt(t, motion, aspect);
  e.setCamera(lastCam, camTile);
}

// ---- GPU use ----
// A page cannot reserve a slice of the GPU, but it can leave it idle: after a
// frame, wait for the GPU to finish (gl.finish), time the frame, then hold off
// for work × (1/share − 1) so the studio uses about `share` of the GPU. "auto"
// takes less as the stage gets bigger. Kept per machine, not in presets.
const GPU_OPTIONS = ["auto", "25%", "50%", "75%", "100%"];
const perf = { gpu: localStorage.getItem("physaria-gpu") ?? "auto" };
if (!GPU_OPTIONS.includes(perf.gpu)) perf.gpu = "auto";
function gpuShare(): number {
  if (perf.gpu !== "auto") return parseInt(perf.gpu, 10) / 100;
  const { w, h } = simDims();
  const mp = (w * h) / 1e6; // megapixels per step
  return mp <= 1.2 ? 1 : mp <= 4.5 ? 0.6 : mp <= 12 ? 0.4 : 0.3;
}
const fPerf = gui.addFolder("GPU");
fPerf.add(perf, "gpu", GPU_OPTIONS).name("GPU use").onChange((v: string) => { localStorage.setItem("physaria-gpu", v); showPerf(); });
const perfNote = document.createElement("div");
perfNote.className = "studio-exportnote";
fPerf.domElement.querySelector(".children")?.appendChild(perfNote);
function showPerf() {
  const sh = gpuShare();
  perfNote.textContent = sh >= 1
    ? "Full speed: the studio takes as much of the GPU as it can get."
    : `About ${Math.round(sh * 100)}% of the GPU${perf.gpu === "auto" ? " (auto, for this stage size)" : ""}: it idles the rest of the time, so other apps stay responsive. The live view and exports run correspondingly slower; the result is the same.`;
}
/** Wait out the idle part of the GPU budget after a frame that took `workMs`. */
function gpuRest(workMs: number): Promise<void> {
  const sh = gpuShare();
  const idle = sh >= 1 ? 0 : workMs * (1 / sh - 1);
  return new Promise((r) => setTimeout(r, Math.min(5000, idle)));
}
const glOf = () => engine.gl;

const fMetro = gui.addFolder("Metronome");
const metroCtl: Record<string, any> = {};
metroCtl.on = fMetro.add(metro, "on").name("♩ metronome").onChange((on: boolean) => {
  if (on) { rebaseHome(); }
  else { for (const k of metroKeys) (params as unknown as Record<string, unknown>)[k] = (home as unknown as Record<string, unknown>)[k]; engine.setParams(params); syncGui(); }
  showBeat();
});
metroCtl.bpm = fMetro.add(metro, "bpm", 20, 300, 1).name("bpm");
metroCtl.beats = fMetro.add(metro, "beats", 1, 32, 1).name("bar length (beats)");
metroCtl.amount = fMetro.add(metro, "amount", 0, 1, 0.01).name("remix amount");
metroCtl.glide = fMetro.add(metro, "glide", 0, 1, 0.01).name("glide");
const metroActions = {
  keep: () => { for (const k of metroKeys) (home as unknown as Record<string, unknown>)[k] = (params as unknown as Record<string, unknown>)[k]; commitHistory(); },
  all: () => { for (const r of REMIX) metroKeys.add(r.k); syncTicks(); commitHistory(); },
  none: () => { for (const k of [...metroKeys]) setTick(k, false); syncTicks(); commitHistory(); },
};
fMetro.add(metroActions, "keep").name("keep this remix as my settings");
fMetro.add(metroActions, "all").name("tick every parameter ♩");
fMetro.add(metroActions, "none").name("untick all");
const metroNote = document.createElement("div");
metroNote.className = "studio-exportnote";
fMetro.domElement.querySelector(".children")?.appendChild(metroNote);
const showMetroNote = () => {
  const bs = barSeconds(metro);
  metroNote.textContent = `A remix every ${metro.beats} beat${metro.beats === 1 ? "" : "s"} at ${metro.bpm} bpm = every ${bs < 10 ? bs.toFixed(2) : bs.toFixed(1)} s. Tick ♩ beside a parameter to include it (${metroKeys.size} ticked). Exports replay the same remixes${metro.soundEveryBar ? ", and a new soundscape lands on every bar" : ""}.`;
};
// folder-level, so it does not replace the controls' own handlers (lil-gui keeps one per control)
fMetro.onChange(() => showMetroNote());
// the ♩ tick boxes on each remixable parameter (made after the whole panel exists)
const ticks = new Map<string, { set: (v: boolean) => void }>();
const randTicks = new Map<string, { set: (v: boolean) => void }>();
function setTick(k: string, on: boolean) {
  if (on) metroKeys.add(k);
  else {
    metroKeys.delete(k);
    // let go of it: back to your value
    if (metro.on) { (params as unknown as Record<string, unknown>)[k] = (home as unknown as Record<string, unknown>)[k]; engine.setParams(params); }
  }
}
function syncTicks() {
  for (const [k, f] of ticks) f.set(metroKeys.has(k));
  for (const [k, f] of randTicks) f.set(randKeys.has(k));
  showMetroNote(); syncGui();
}


// ---- LIFETIME: birth, a life, and dying off, over the run's clock (./lifetime.ts) ----
const fLife = gui.addFolder("Lifetime");
fLife.add(life, "on").name("⏳ lifetime");
fLife.add(life, "seconds").min(1).step(1).name("life (s)").onFinishChange((v: number) => { life.seconds = Math.max(1, Math.round(Number(v) || 1)); syncGui(); });
fLife.add(life, "birth", 0, 1, 0.01).name("birth (share)");
fLife.add(life, "birthEase", { linear: "linear", "ease in (slow start)": "in", "ease out (fast start)": "out", "ease in-out": "inOut" }).name("birth curve");
fLife.add(life, "death", 0, 1, 0.01).name("death (share)");
fLife.add(life, "deathEase", { linear: "linear", "ease in (slow start)": "in", "ease out (fast start)": "out", "ease in-out": "inOut" }).name("death curve");
fLife.add(life, "curve", 1, 5, 0.1).name("curve steepness");
fLife.add(life, "floor", 0, 1, 0.01).name("floor (start & end)");
fLife.add(life, "end", { "stay dead": "hold", "start a new life": "rebirth" }).name("after the end");
fLife.add(life, "trail").name("dies: trail");
fLife.add(life, "glow").name("dies: brightness");
fLife.add(life, "motion").name("dies: movement");
fLife.add(life, "sound").name("dies: sound");
fLife.add({ fit: () => { exportState.seconds = Math.max(1, Math.round(life.seconds)); showEstimate(); syncGui(); } }, "fit").name("set export length to one life");
// the envelope, drawn, with the run's position on it
const lifeCanvas = document.createElement("canvas");
lifeCanvas.className = "studio-lifecurve";
lifeCanvas.width = 560; lifeCanvas.height = 150;
const lifeNote = document.createElement("div");
lifeNote.className = "studio-exportnote";
fLife.domElement.querySelector(".children")?.append(lifeCanvas, lifeNote);
function drawLife(t: number) {
  const c = lifeCanvas.getContext("2d");
  if (!c) return;
  const W = lifeCanvas.width, H = lifeCanvas.height, pad = 8;
  const cs = getComputedStyle(rootEl);
  const on = cs.getPropertyValue("--phy-on").trim() || "white";
  c.clearRect(0, 0, W, H);
  c.globalAlpha = 0.2; c.strokeStyle = on; c.lineWidth = 1;
  c.beginPath(); c.moveTo(pad, H - pad); c.lineTo(W - pad, H - pad); c.moveTo(pad, pad); c.lineTo(W - pad, pad); c.stroke();
  const shown = { ...life, on: true, end: "hold" as const };
  const D = Math.max(1, life.seconds);
  const X = (x: number) => pad + x * (W - 2 * pad), Y = (v: number) => H - pad - v * (H - 2 * pad);
  c.globalAlpha = life.on ? 1 : 0.45; c.lineWidth = 2;
  c.beginPath();
  for (let i = 0; i <= 200; i++) { const x = i / 200; const v = lifeAt(x * D * 0.99999, shown); if (i) c.lineTo(X(x), Y(v)); else c.moveTo(X(x), Y(v)); }
  c.stroke();
  c.globalAlpha = 0.08; c.lineTo(X(1), Y(0)); c.lineTo(X(0), Y(0)); c.fillStyle = on; c.fill();
  if (life.on) {
    const x = life.end === "rebirth" ? (t / D) % 1 : Math.min(1, t / D);
    c.globalAlpha = 0.6; c.lineWidth = 1; c.beginPath(); c.moveTo(X(x), pad); c.lineTo(X(x), H - pad); c.stroke();
    c.globalAlpha = 1; c.beginPath(); c.arc(X(x), Y(lifeAt(t, life)), 4, 0, Math.PI * 2); c.fillStyle = on; c.fill();
  }
  c.globalAlpha = 1;
}
const showLifeNote = () => {
  const what = [life.trail && "the trail", life.glow && "the brightness", life.motion && "the movement", life.sound && "the sound"].filter(Boolean).join(", ") || "nothing (tick what dies)";
  lifeNote.textContent = life.on
    ? `One life is ${life.seconds} s: born over the first ${Math.round(life.birth * 100)}%, dying over the last ${Math.round(life.death * 100)}%. It fades ${what}. ${life.end === "rebirth" ? "Then a new colony is born from a new spawn, and again every life." : "Then it stays where the floor leaves it."} Exports follow the same curve from their first frame.`
    : "Off: the colony lives for ever. Switch it on to give the run a life cycle.";
};
fLife.onChange(() => { showLifeNote(); drawLife(simTick / SIM_HZ); if (!(life.on && life.sound)) restoreLifeSound(); });
showLifeNote();

// ---- SPECIES: mutations, behaviour maps and affinities ----
const fSpecies = gui.addFolder("Species");
const speciesNote = document.createElement("div");
speciesNote.className = "studio-exportnote";
fSpecies.add(params, "species", { "1": 1, "2": 2, "3": 3 }).name("species").onChange((v: string) => { params.species = Number(v); engine.setParams(params); showSpeciesNote(); });
ctl.genome = fSpecies.add(params, "genome", 0, 99999, 1).name("genome (mutation seed)");
fSpecies.add({ roll: () => { params.genome = Math.floor(Math.random() * 100000); home.genome = params.genome; engine.setParams(params); syncGui(); commitHistory(); } }, "roll").name("↻ reroll mutations");
ctl.mutation = fSpecies.add(params, "mutation", 0, 1.5, 0.01).name("mutation");
ctl.behaviour = fSpecies.add(params, "behaviour", 0, 1, 0.01).name("behaviour map");
ctl.selfPull = fSpecies.add(params, "selfPull", 0, 2, 0.01).name("pull of own trail");
ctl.affAB = fSpecies.add(params, "affAB", -1.5, 1.5, 0.01).name("1 ↔ 2 (− avoid, + attract)");
ctl.affBC = fSpecies.add(params, "affBC", -1.5, 1.5, 0.01).name("2 ↔ 3");
ctl.affCA = fSpecies.add(params, "affCA", -1.5, 1.5, 0.01).name("3 ↔ 1");
fSpecies.domElement.querySelector(".children")?.appendChild(speciesNote);
function showSpeciesNote() {
  const n = params.species;
  const a = [params.affAB, params.affBC, params.affCA].slice(0, n === 3 ? 3 : n === 2 ? 1 : 0);
  const mood = !a.length ? "" : a.every((x) => x < -0.15) ? " They avoid each other, so they carve out territories." : a.every((x) => x > 0.15) ? " They are drawn to each other, so they braid together." : " Some pairs attract and some avoid.";
  speciesNote.textContent = n === 1
    ? "One species: the mutation and behaviour map still apply to it, the affinities do nothing."
    : `${n} species, each with its own mutation of the sensing settings and its own behaviour map, both rolled from the genome.${mood}`;
}
fSpecies.onChange(() => showSpeciesNote());

const fSense = gui.addFolder("Sensing");
fSense.add(autoSense, "on").name("↻ auto-random");
fSense.add(autoSense, "speed", 0, 1, 0.01).name("↻ speed");
addJump(fSense, autoSense);
ctl.sensorAngle = fSense.add(params, "sensorAngle", 1, 90, 1).name("sensor angle°");
ctl.sensorDist = fSense.add(params, "sensorDist", 1, 40, 0.5).name("sensor dist");
ctl.turnSpeed = fSense.add(params, "turnSpeed", 1, 90, 1).name("turn speed°");
ctl.stepSize = fSense.add(params, "stepSize", 0.2, 4, 0.05).name("step size");
ctl.jitter = fSense.add(params, "jitter", 0, 1, 0.01).name("wobble");

const fTrail = gui.addFolder("Trail");
fTrail.add(autoTrail, "on").name("↻ auto-random");
fTrail.add(autoTrail, "speed", 0, 1, 0.01).name("↻ speed");
addJump(fTrail, autoTrail);
ctl.deposit = fTrail.add(params, "deposit", 0.01, 2, 0.01).name("deposit");
ctl.decay = fTrail.add(params, "decay", 0.7, 0.999, 0.001).name("decay");
ctl.diffuse = fTrail.add(params, "diffuse", 0, 1, 0.01).name("diffuse");
ctl.flux = fTrail.add(params, "flux", 0, 1, 0.01).name("flux (veins thicken)");
fTrail.add(params, "stepsPerFrame", 1, 12, 1).name("sim speed");

const fFoodField = gui.addFolder("Food");
ctl.foodPull = fFoodField.add(params, "foodPull", 0, 2, 0.01).name("smell of food");
ctl.foodEat = fFoodField.add(params, "foodEat", 0, 1, 0.01).name("eaten by trail");
ctl.foodRegrow = fFoodField.add(params, "foodRegrow", 0, 1, 0.01).name("grows back");
ctl.feedDeposit = fFoodField.add(params, "feedDeposit", 0, 1, 0.01).name("well fed lay more");
ctl.sources = fFoodField.add(params, "sources", 0, 8, 1).name("food sources");
fFoodField.add(params, "sourceLife", 2, 60, 0.5).name("source life (s)");
fFoodField.add(params, "sourceStr", 0, 3, 0.01).name("source pull");

const fLook = gui.addFolder("Look");
fLook.add(autoLook, "on").name("↻ auto-random");
fLook.add(autoLook, "speed", 0, 1, 0.01).name("↻ speed");
addJump(fLook, autoLook);
// a style: look, colours and depth in one pick; the simulation is left alone
const styleSel = { style: "" };
ctl.style = fLook.add(styleSel, "style", { "—": "", ...Object.fromEntries(STYLES.map((t) => [t.label, t.id])) }).name("style").onChange((id: string) => {
  const t = STYLE_BY_ID[id];
  if (!t) return;
  Object.assign(params, t.set);
  rebaseHome(); syncGui(); commitHistory();
});
ctl.look = fLook.add(params, "look", { "glow": "glow", "wet relief": "relief", "microscope": "microscope", "volume (depth)": "volume", "classic (SMA, additive)": "classic", "ramp (SMA, palette)": "ramp" }).name("look").onChange((v: string) => {
  // the volume look is built on the depth settings: give it some if they are all off
  if (v === "volume" && !params.occlusion && !params.shadow && !params.fuzz && !params.subsurface) {
    Object.assign(params, { occlusion: 0.8, shadow: 0.55, fuzz: 0.5, subsurface: 0.35 });
    syncGui();
  }
});
ctl.bg = fLook.addColor(params, "bg").name("background");
ctl.col1 = fLook.addColor(params, "col1").name("species 1");
ctl.col2 = fLook.addColor(params, "col2").name("species 2");
ctl.col3 = fLook.addColor(params, "col3").name("species 3");
ctl.core = fLook.addColor(params, "core").name("vein core");
ctl.intensity = fLook.add(params, "intensity", 0.2, 4, 0.05).name("intensity");
ctl.gamma = fLook.add(params, "gamma", 0.3, 2.5, 0.05).name("gamma");
ctl.relief = fLook.add(params, "relief", 0, 1.5, 0.01).name("relief");
ctl.shine = fLook.add(params, "shine", 0, 1, 0.01).name("wet shine");
ctl.iridescence = fLook.add(params, "iridescence", 0, 1, 0.01).name("iridescence");
ctl.outline = fLook.add(params, "outline", 0, 1, 0.01).name("outline");
ctl.seams = fLook.add(params, "seams", 0, 1, 0.01).name("species seams");
ctl.trace = fLook.add(params, "trace", 0, 1, 0.01).name("eaten trace");
ctl.occlusion = fLook.add(params, "occlusion", 0, 1, 0.01).name("depth: occlusion");
ctl.shadow = fLook.add(params, "shadow", 0, 1, 0.01).name("depth: shadow");
ctl.fuzz = fLook.add(params, "fuzz", 0, 1, 0.01).name("depth: fuzz");
ctl.subsurface = fLook.add(params, "subsurface", 0, 1, 0.01).name("depth: light through");

const fLens = gui.addFolder("Lens");
ctl.bloom = fLens.add(params, "bloom", 0, 2, 0.01).name("bloom");
ctl.bloomThreshold = fLens.add(params, "bloomThreshold", 0, 1.5, 0.01).name("bloom threshold");
ctl.dof = fLens.add(params, "dof", 0, 1, 0.01).name("depth of field");
fLens.add(params, "focusX", 0, 1, 0.005).name("focus X");
fLens.add(params, "focusY", 0, 1, 0.005).name("focus Y");
fLens.add(params, "focusRadius", 0, 1, 0.01).name("sharp radius");
fLens.add(params, "focusDepth", 0, 1, 0.01).name("focus depth");
ctl.vignette = fLens.add(params, "vignette", 0, 1, 0.01).name("vignette");
ctl.grain = fLens.add(params, "grain", 0, 1, 0.01).name("grain");
ctl.saturation = fLens.add(params, "saturation", 0, 2, 0.01).name("saturation");

const fFood = gui.addFolder("Touch (cursor)");
// the cursor's scent can be switched off, so a mouse crossing the stage leaves the run alone
const touch = { on: false };
fFood.add(touch, "on").name("touch on").onChange((on: boolean) => { if (!on) engine.setMouse(0, 0, false); });
fFood.add(params, "mouseFood", 0, 1.5, 0.05).name("strength");
fFood.add(params, "foodRadius", 8, 120, 1).name("radius");

const fAgents = gui.addFolder("Agents");
const AGENT_OPTIONS: Record<string, number> = { "65K": 256, "256K": 512, "1M": 1024, "4M": 2048 };
const agentState = { count: "1M" };
function rebuildAgentSelect() {
  const m = Object.entries(AGENT_OPTIONS).find(([, w]) => w === params.agentTexW);
  agentState.count = m ? m[0] : "1M";
}
rebuildAgentSelect();
fAgents.add(agentState, "count", Object.keys(AGENT_OPTIONS)).name("count").onChange((val: string) => {
  params.agentTexW = AGENT_OPTIONS[val];
  engine.setParams(params);
});
fAgents.add(params, "spawn", SPAWN_LABELS).name("spawn").onChange(() => engine.setParams(params));
// Pulse: every interval (or every metronome bar), a share of the agents is
// picked up and spawned again over the running network. On the run's clock
// and seeded, so an export pulses at the same moments in the same places.
const pulse = { pulse: false, pulseStrength: 0.25, pulseMs: 2000, pulseSync: false, pulseRandom: false };
type PulseState = typeof pulse;
const PULSE_DEFAULTS: PulseState = { ...pulse };
fAgents.add(pulse, "pulse").name("pulse");
fAgents.add(pulse, "pulseStrength", 0.01, 1, 0.01).name("pulse strength");
const pulseMsCtl = fAgents.add(pulse, "pulseMs", 50, 20000, 10).name("pulse interval (ms)");
fAgents.add(pulse, "pulseSync").name("sync to metronome bar").onChange(() => setCtl(pulseMsCtl, !pulse.pulseSync));
fAgents.add(pulse, "pulseRandom").name("random spawn each pulse");


interface AutoSpec { k: string; min?: number; max?: number; color?: boolean; s?: number; l?: number; }

// ---- biome soundscape (in the controls panel, where sonification was) ----
// A living generative soundscape; when it's playing, its audio is mixed into the
// video export. Lives as a lil-gui folder like the old sonification controls.
// The voice you hear (and the one the controls edit). A change of soundscape is
// a CROSSFADE between two voices, not Biome.apply() on one: apply rebuilds a
// strand's oscillators the moment its pitch changes, so only the levels would
// glide. The new voice fades in while the old one fades out, equal power, over
// the metronome's glide (glide × bar length), and the old one is then torn down.
let biome = new Biome();
const faderOf = new WeakMap<Biome, GainNode>();
const fadingOut = new Set<Biome>();
/** Seconds a soundscape change takes: the metronome's glide, as a share of its bar. */
const soundGlide = () => metro.glide * barSeconds(metro);
/** Equal-power ramp of a voice's fader from where it is now, in or out, over `dur` s. */
function rampFader(g: GainNode, dir: "in" | "out", dur: number, at?: number) {
  const p = g.gain, now = g.context.currentTime;
  const t0 = Math.max(now, at ?? now);
  // a fade booked ahead (on the bar) starts from rest: the old voice full, the new one silent
  const v0 = t0 > now + 0.005 ? (dir === "in" ? 0 : 1) : p.value;
  p.cancelAndHoldAtTime(t0); // truncates a crossfade still in progress, so a new curve can start then
  if (dur < 0.02) { p.setValueAtTime(dir === "in" ? 1 : 0, t0); return; }
  const n = 64, c = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = (i / (n - 1)) * Math.PI / 2;
    c[i] = dir === "in" ? v0 + (1 - v0) * Math.sin(x) : v0 * Math.cos(x);
  }
  p.setValueCurveAtTime(c, t0, dur);
}
/** Stop every node of a voice (Biome has no dispose; its graph is reached on purpose). */
function killVoice(b: Biome) {
  fadingOut.delete(b);
  b.setGrowing(false);
   
  const a = b as any;
  if (!a.started) return;
  for (const st of a.nodes ?? []) {
    for (const n of st.sources) { try { n.stop?.(); } catch { /* already */ } try { n.disconnect(); } catch { /* already */ } }
    try { st.breathLfo.stop(); st.panner.disconnect(); } catch { /* already */ }
  }
  try { a.masterBreathLfo.stop(); a.comp.disconnect(); } catch { /* already */ }
  faderOf.get(b)?.disconnect();
}
/** A new voice playing `cfg`, silent behind its own fader. */
async function newVoice(cfg: Omit<SoundChange, "at">): Promise<Biome> {
  const b = new Biome();
  b.apply(cfg.strands, cfg.master); // before start(): the strands are built as they are, not rebuilt
  b.setPalette(cfg.palette);
  await b.start();
   
  const comp = (b as any).comp as DynamicsCompressorNode;
  const fader = comp.context.createGain();
  fader.gain.value = 0;
  comp.disconnect(); comp.connect(fader); fader.connect(comp.context.destination);
  faderOf.set(b, fader);
  return b;
}
/** Crossfade from the voice playing now (if any) to `cfg`. */
/** At glide 0 the picture cuts; the sound still takes 30 ms, or the cut clicks. */
const DECLICK = 0.03;
/** Bumped by every STOP: a voice still being built when it changes is thrown away, not played. */
let soundGen = 0;
async function crossTo(cfg: Omit<SoundChange, "at">, minDur = 0, at?: number): Promise<boolean> {
  const gen = soundGen;
  const nb = await newVoice(cfg);
  if (gen !== soundGen) { killVoice(nb); return false; } // stopped while it was loading
  const dur = Math.max(minDur, DECLICK, soundGlide());
  const old = biome;
  biome = nb;
  nb.setGrowing(soundState.grow);
  rampFader(faderOf.get(nb)!, "in", dur, at);
  if (biomeOn && faderOf.has(old)) {
    old.setGrowing(false);
    fadingOut.add(old);
    rampFader(faderOf.get(old)!, "out", dur, at);
    const lead = at !== undefined && biomeCtx ? Math.max(0, at - biomeCtx.currentTime) : 0;
    setTimeout(() => killVoice(old), (lead + dur) * 1000 + 250);
  } else killVoice(old); // silent already (stopped, or never started)
  return true;
}
let biomeOn = false;
let biomeCtx: AudioContext | null = null;
/** `on` is the sound switch: what you want, kept through STOP, renders and presets. */
const soundState = { on: false, volume: 0.7, grow: false };
// ---- SOUND: one switch per source, side by side (the same switches as in each source's own panel)
const fMix = gui.addFolder("Sound");
const mix = {
  get soundscape() { return soundState.on; }, set soundscape(v: boolean) { soundState.on = v; },
  get drums() { return drums.on; }, set drums(v: boolean) { drums.on = v; },
  get synth() { return drums.synthOn; }, set synth(v: boolean) { drums.synthOn = v; },
};
fMix.add(mix, "soundscape").name("🌊 soundscape").onChange(() => { syncSound(); syncGui(); });
fMix.add(mix, "drums").name("🥁 drums").onChange(() => { drumMachine?.set(drums, metro.bpm); syncDrums(); syncGui(); });
fMix.add(mix, "synth").name("🎹 synth").onChange(() => { drumMachine?.set(drums, metro.bpm); syncDrums(); syncGui(); });
const mixNote = document.createElement("div");
mixNote.className = "studio-exportnote";
mixNote.textContent = "Each source has its own switch: any one can play alone, or any together. All three keep the same beat, and an export includes whichever are on.";
fMix.domElement.querySelector(".children")?.appendChild(mixNote);

const fSound = gui.addFolder("Soundscape");
/** The soundscape to save: the live one, or the last one played, or one loaded and not yet started. */
let soundCfg: (SoundConfig & { volume: number }) | null = null;
/** The soundscape bar 0 starts from when it changes every bar (the one you chose). */
let soundHome: SoundConfig | null = null;
let liveSoundBar = -1;
/** The last bar whose soundscape change is booked on the audio clock. */
let schedBar = -1;
/**
 * Book the next bar's crossfade on the AUDIO clock, ahead of time, so it
 * starts exactly on the bar with the visual glide. Triggered from the render
 * loop it would start up to a frame late, and a heavy stage runs at a few
 * frames a second. Booked as soon as the bar before it starts.
 */
function scheduleSoundBar(frameSec: number) {
  if (!(metro.on && metro.soundEveryBar && biomeOn && playing && soundHome && biomeCtx)) return;
  // the run's clock NOW (not the frame's start: a heavy frame has used some of it)
  const tNow = performance.now() / 1000 - liveT0;
  const bs = barSeconds(metro);
  const next = Math.floor(Math.max(0, tNow) / bs) + 1;
  if (next <= schedBar) return;
  const lead = next * bs - tNow;
  if (lead > Math.max(bs, 0.5, 3 * frameSec)) return; // a whole bar ahead: no frame gap can miss it
  schedBar = next;
  // the bar's moment on the audio clock, through the context's own clock pairing
  const ts = biomeCtx.getOutputTimestamp?.();
  const at = ts && ts.contextTime !== undefined && ts.performanceTime
    ? ts.contextTime + ((next * bs + liveT0) * 1000 + (soundOnly ? 0 : visLagMs) - ts.performanceTime) / 1000
    : biomeCtx.currentTime + lead + (soundOnly ? 0 : visLagMs) / 1000; // heard when the bar's frame is seen (see drumTick)
  void crossTo(soundForBar(stage.seed, next, soundState.volume), 0, at);
}
/** A start in progress (the voice is loading): STOP must catch it too. */
let soundStarting = false;
let suspendTimer = 0;
async function startSound(cfg?: SoundConfig): Promise<void> {
  // a STOP just before may still have the audio's suspend pending: cancel it, and
  // resume regardless of the state the context reports ("running" while a suspend is in flight)
  clearTimeout(suspendTimer);
  soundStarting = true;
  const gen = soundGen;
  biomeCtx = await ensureAudio();
  await biomeCtx.resume().catch(() => undefined);
  if (gen !== soundGen) return; // stopped meanwhile
  if (cfg) {
    soundState.volume = cfg.master.volume;
    soundState.grow = cfg.grow;
  }
  const r = cfg ? null : randomConfig();
  // every strand, exactly, enabled or not; from silence it still fades in (at least 0.25 s, no click)
  const ok = await crossTo(cfg ?? { strands: r!.strands, master: { ...r!.master, volume: soundState.volume }, palette: r!.palette }, biomeOn ? 0 : 0.25);
  if (!ok || gen !== soundGen) return; // stopped while it loaded
  soundStarting = false;
  if (biomeCtx.state !== "running") await biomeCtx.resume().catch(() => undefined);
  biomeOn = true;
  soundHome = soundConfigOf(biome, soundState.grow);
  liveSoundBar = beatInfo.bar; // a hand-picked soundscape holds until the next bar
  soundState.on = true;
  syncGui();
}
/** Live: a new soundscape on each bar (bar 0 is yours), the same ones the export renders. */
function soundOnBar(bar: number) {
  if (!biomeOn || !soundHome) return;
  const cfg = bar <= 0
    ? { strands: soundHome.strands, master: { ...soundHome.master, volume: soundState.volume }, palette: soundHome.palette }
    : soundForBar(stage.seed, bar, soundState.volume);
  void crossTo(cfg);
}
function stopSound() {
  if (!biomeOn && !soundStarting) return;
  soundGen++; // any voice still loading (a start, a bar booked ahead) is dropped when it arrives
  if (biomeOn) soundCfg = { ...soundConfigOf(biome, soundState.grow), volume: soundState.volume };
  soundStarting = false;
  biome.setMuted(true);
  biome.setGrowing(false);
  for (const b of [...fadingOut]) killVoice(b); // a crossfade in progress stops with it
  biomeOn = false;
  clearTimeout(suspendTimer);
  suspendTimer = window.setTimeout(() => { if (!biomeOn && !soundStarting && !drumMachine && !drumStarting) suspendAudio(); }, 240);
}
/** Make the audio match the switch: on and playing → sounding; otherwise silent. */
function syncSound() {
  if (soundState.on && playing && !exporting) {
    if (biomeOn || soundStarting) return;
    const home = soundHome; // resuming a per-bar soundscape must not make it the new home
    void startSound(soundCfg ?? undefined).then(() => { if (home && metro.on && metro.soundEveryBar) soundHome = home; });
  } else if (biomeOn || soundStarting) stopSound();
}
// a saved preset with sound on can only start once you touch the page (browser rule)
window.addEventListener("pointerdown", () => {
  if (soundState.on && playing && !biomeOn && !soundStarting) syncSound();
  if (machineOn(drums) && playing && !exporting) { if (!drumMachine) syncDrums(); else void drumCtx?.resume(); }
}, { capture: true });
const rollBiome = () => startSound();
const soundChk = fSound.add(soundState, "on").name("🌊 soundscape").onChange(() => { syncSound(); syncGui(); });
fSound.add({ randomise: () => rollBiome() }, "randomise").name("⟲ new soundscape");
fSound.add(metro, "soundEveryBar").name("⟲ new soundscape every bar").onChange(() => { liveSoundBar = -1; schedBar = -1; showMetroNote(); });
fSound.add(soundState, "grow").name("❀ grow").onChange((g: boolean) => { if (biomeOn) biome.setGrowing(g); });
fSound.add(soundState, "volume", 0, 1, 0.01).name("volume").onChange((v: number) => biome.setMaster({ volume: v }));
// The export renders the soundscape offline from its exact current state.
function soundtrack() {
  // the switch decides, not whether it is sounding now (STOP silences it, the render still has it)
  if (!soundState.on) return null;
  const cur: SoundConfig | null = biomeOn ? soundConfigOf(biome, soundState.grow) : soundCfg;
  const home0 = soundHome ?? cur;
  if (!home0) return null;
  if (metro.on && metro.soundEveryBar) {
    // bar 0 is your soundscape, then the same per-bar soundscapes as live, at the bar times
    const base = { ...home0, master: { ...home0.master, volume: soundState.volume }, grow: soundState.grow };
    const seed = stage.seed, bs = barSeconds(metro), vol = soundState.volume, glide = soundGlide();
    return (seconds: number) => {
      const changes: SoundChange[] = [];
      for (let n = 1; n * bs < seconds; n++) changes.push({ at: n * bs, ...soundForBar(seed, n, vol) });
      return renderSoundOffline(base, seconds, 48000, changes, glide);
    };
  }
  const cfg = { ...cur!, master: { ...cur!.master, volume: soundState.volume }, grow: soundState.grow };
  return (seconds: number) => renderSoundOffline(cfg, seconds);
}

// ---- DRUM MACHINE: an 808 / 909 and a Juno, on the metronome's clock (./drums.ts) ----
// Live, a 25 ms timer books every step due in the next LOOKAHEAD seconds on the
// audio clock (the usual Web Audio lookahead scheduler, so a slow frame never
// makes a beat late). Steps are counted on the RUN's clock, not the wall's, so
// bar 1 lands with the remix, RESTART starts the beat from the top, and when the
// GPU cannot keep up and the run slips, the beat stays with the picture.
let drumMachine: DrumMachine | null = null;
let drumCtx: AudioContext | null = null;
let drumStarting = false;
let drumTimer = 0;
let drumNext = -1;
let drumLastT = 0;
const LOOKAHEAD = 0.15;
async function startDrums() {
  if (drumMachine || drumStarting) return;
  drumStarting = true;
  clearTimeout(suspendTimer);
  drumCtx = await ensureAudio();
  await drumCtx.resume().catch(() => undefined);
  drumStarting = false;
  if (!(machineOn(drums) && playing && !exporting) || drumMachine) return;
  drumMachine = new DrumMachine(drumCtx, drumCtx.destination);
  drumMachine.set(drums, metro.bpm);
  if (life.on && life.sound) drumMachine.setLife(lifeAt(simTick / SIM_HZ, life));
  drumNext = -1;
  drumTimer = window.setInterval(drumTick, 25);
  drumTick();
}
function stopDrums() {
  clearInterval(drumTimer); drumTimer = 0;
  drumMachine?.dispose(); drumMachine = null;
  drumNext = -1;
  clearTimeout(suspendTimer);
  suspendTimer = window.setTimeout(() => { if (!biomeOn && !soundStarting && !drumMachine && !drumStarting) suspendAudio(); }, 240);
}
/** Make the drums match the switch: on and playing → sounding; otherwise silent. */
function syncDrums() {
  if (machineOn(drums) && playing && !exporting) void startDrums();
  else if (drumMachine || drumStarting) stopDrums();
}
function drumTick() {
  const m = drumMachine, ctx = drumCtx;
  if (!m || !ctx) return;
  // a context still waiting for a click books nothing (its clock is not moving)
  if (ctx.state !== "running") { drumNext = -1; return; }
  const tNow = performance.now() / 1000 - liveT0;
  const bpm = metro.bpm;
  // the run's clock jumped (RESTART, a slip, a new tempo): pick up at the step now due
  if (drumNext < 0 || tNow < drumLastT - 0.05 || stepTime(drumNext, bpm, drums.swing) < tNow - 0.1) {
    drumNext = Math.max(0, Math.ceil(tNow / stepSeconds(bpm) - 0.02));
  }
  drumLastT = tNow;
  // A step should be HEARD when its frame is SEEN. Its frame reaches the screen
  // visLagMs after the step's run time (measured in the loop), plus your sync
  // offset. The audio clock's output timestamp says when a sample scheduled at
  // context time T comes out of the speakers, so it covers the audio side's
  // own latency; without one, currentTime minus outputLatency approximates it.
  const now = ctx.currentTime;
  const o = ctx.getOutputTimestamp?.();
  const pNow = performance.now();
  const outLat = ctx.outputLatency || ctx.baseLatency || 0;
  const ctxAt = (perfMs: number) => (o && o.contextTime !== undefined && o.performanceTime && pNow - o.performanceTime < 1000
    ? o.contextTime + (perfMs - o.performanceTime) / 1000
    : now + (perfMs - pNow) / 1000 - outLat);
  // + half a tick: a change can only show on the first 60 Hz tick at or after its beat, on average half a tick late
  // sound only: nothing on screen to wait for, so no picture lag (the sync offset still applies)
  const shift = (soundOnly ? 0 : visLagMs + 500 / SIM_HZ) + (drums.sync || 0);
  for (;;) {
    const ts = stepTime(drumNext, bpm, drums.swing);
    const at = ctxAt((liveT0 + ts) * 1000 + shift);
    if (at > now + LOOKAHEAD) break;
    if (at > now - 0.01) m.play(drumNext, Math.max(at, now), drums, stage.seed, bpm, metro.beats);
    drumNext++;
  }
}
/**
 * How long after a tick's run time its frame is on screen, ms, smoothed. The
 * loop draws the frame for tick n; the next animation-frame callback is about
 * when that frame was presented, and scan-out adds about half a refresh.
 */
let visLagMs = 30;
let drawnTickWall = 0;
function measureVisLag(rafNow: number) {
  if (drawnTickWall > 0) {
    const lag = rafNow - drawnTickWall + 8;
    if (lag > 0 && lag < 400) visLagMs += (lag - visLagMs) * 0.08;
  }
  drawnTickWall = 0;
}
/** The kick's push on the picture at run time t (the pump), on top of your settings. */
function pumped(t: number): Params {
  const k = drums.pump > 0 ? kickLevel(t, drums, stage.seed, metro.bpm, metro.beats) * drums.pump : 0;
  const L = lifeAt(t, life);
  if (k < 0.002 && L >= 0.9999) return params;
  const p = { ...params, deposit: params.deposit * (1 + 0.9 * k), intensity: params.intensity * (1 + 0.5 * k) };
  // the lifetime: dying lays less trail and lets what is there fade faster, dims, slows
  if (L < 0.9999) {
    if (life.trail) { p.deposit *= L; p.decay *= 0.9 + 0.1 * L; }
    if (life.glow) p.intensity *= L;
    if (life.motion) p.stepSize *= 0.1 + 0.9 * L;
  }
  return p;
}
/** A new life (the "start a new life" end): a new spawn, seeded from the run's seed and the life's number, so an export is reborn the same way. */
let lastLife = 0;
function applyLife(t: number) {
  const k = lifeIndex(t, life);
  if (k === lastLife) return;
  lastLife = k;
  if (k === 0) return; // the run's own start (restart) already spawned it
  engine.seed = lifeSeed(stage.seed, k);
  engine.reset();
}
/** The sound's share of the lifetime: the drum machine's and the soundscape's level. */
let lifeSoundLast = -1;
let lifeSoundAt = 0;
let lifeDrawAt = 0;
/** Called from the loop: the sound's level (every 100 ms; a new soundscape bar sets its own volume, so it is re-applied) and the curve's marker. */
function lifeFrame(t: number) {
  const w = performance.now();
  if (w - lifeDrawAt > 120 && !fLife._closed) { lifeDrawAt = w; drawLife(t); }
  if (!(life.on && life.sound)) { restoreLifeSound(); return; }
  if (w - lifeSoundAt < 100) return;
  lifeSoundAt = w;
  const L = lifeAt(t, life);
  lifeSoundLast = L;
  drumMachine?.setLife(L);
  if (biomeOn) biome.setMaster({ volume: soundState.volume * L });
}
function restoreLifeSound() {
  if (lifeSoundLast === 1 || lifeSoundLast < 0) return;
  lifeSoundLast = 1;
  drumMachine?.setLife(1);
  if (biomeOn) biome.setMaster({ volume: soundState.volume });
}
const fDrums = gui.addFolder("Drum machine");
const drumNote = document.createElement("div");
drumNote.className = "studio-exportnote";
function showDrumNote() {
  const bs = barSeconds(metro);
  drumNote.textContent = `${metro.bpm} bpm, ${metro.beats} beat${metro.beats === 1 ? "" : "s"} a bar (${bs < 10 ? bs.toFixed(2) : bs.toFixed(1)} s): the metronome's tempo, so bar 1 of the beat lands with the remix${metro.on ? "" : " (the remix is off; the beat plays anyway)"}. RESTART starts it from the top, and a video export renders it into the soundtrack${soundState.on ? ", mixed with the soundscape" : ""}.`;
}
fDrums.add(drums, "on").name("🥁 drums").onChange(() => { drumMachine?.set(drums, metro.bpm); syncDrums(); syncGui(); });
fDrums.add(drums, "synthOn").name("🎹 synth").onChange(() => { drumMachine?.set(drums, metro.bpm); syncDrums(); syncGui(); });
const drumStyleSel = { style: "" };
fDrums.add(drumStyleSel, "style", { "—": "", ...Object.fromEntries(DRUM_STYLES.map((d) => [d.label, d.id])) }).name("starting point").onChange((id: string) => {
  const d = DRUM_STYLES.find((x) => x.id === id);
  if (!d) return;
  Object.assign(drums, d.set);
  showFxControls(); drumMachine?.set(drums, metro.bpm); syncDrums(); syncGui(); commitHistory();
});
const drumBpm = fDrums.add(metro, "bpm", 20, 300, 1).name("bpm (metronome)");
const drumBeats = fDrums.add(metro, "beats", 1, 32, 1).name("bar length (beats)");
fDrums.add(drums, "pump", 0, 1, 0.01).name("kick pumps the slime");
fDrums.add(drums, "sync", -200, 400, 5).name("sync: sound later (ms)");
// ---- the drums
const fBeat = fDrums.addFolder("Drums");
fBeat.add(drums, "kit", { "Robo (electronic pop)": "robo", "TR-808": "808", "TR-909": "909" }).name("kit");
fBeat.add(drums, "pattern", Object.fromEntries(PATTERN_IDS.map((id) => [PATTERNS[id].label, id]))).name("pattern");
fBeat.add(drums, "swing", 0, 0.6, 0.01).name("swing");
fBeat.add(drums, "fills", 0, 1, 0.01).name("fills & variation");
fBeat.add(drums, "kick", 0, 1, 0.01).name("kick");
fBeat.add(drums, "snare", 0, 1, 0.01).name("snare & clap");
fBeat.add(drums, "hats", 0, 1, 0.01).name("hi-hats");
fBeat.add(drums, "toms", 0, 1, 0.01).name("toms");
fBeat.add(drums, "perc", 0, 1, 0.01).name("perc");
fBeat.add(drums, "percSound", { "the kit's own": "kit", "cowbell (808)": "cowbell", "rim shot": "rim", "claves (808)": "clave", "congas (808)": "conga", "maracas": "shaker", "blip": "blip" }).name("perc sound");
fBeat.add(drums, "drumCutoff", 0, 1, 0.01).name("drum filter cutoff");
fBeat.add(drums, "drumReso", 0, 1, 0.01).name("drum resonance");
fBeat.add(drums, "volume", 0, 1.5, 0.01).name("drum volume");
// ---- the synth: shared settings, then one folder per part
const fJuno = fDrums.addFolder("Synth");
fJuno.add(drums, "key", Object.fromEntries(NOTE_NAMES.map((n, i) => [n, i]))).name("key");
fJuno.add(drums, "scale", ["minor", "dorian", "major", "phrygian"]).name("scale");
fJuno.add(drums, "cutoff", 0, 1, 0.01).name("synth filter cutoff");
fJuno.add(drums, "reso", 0, 1, 0.01).name("synth resonance");
fJuno.add(drums, "chorus", { off: 0, I: 1, II: 2 }).name("chorus");
fJuno.add(drums, "synthVol", 0, 1.5, 0.01).name("synth volume");
fJuno.add(drums, "variety", 0, 1, 0.01).name("variety");
fJuno.add(drums, "section", { "4 bars": 4, "8 bars": 8, "16 bars": 16, "32 bars": 32 }).name("section length");
fJuno.add(drums, "sweep", 0, 1, 0.01).name("filter sweep depth");
fJuno.add(drums, "sweepBars", { "4 bars": 4, "8 bars": 8, "16 bars": 16, "32 bars": 32, "64 bars": 64 }).name("filter sweep length");
const BASS_SOUNDS = { off: "off", "Juno (saw + PWM + sub)": "juno", "sub (sine)": "sub", "acid (resonant saw)": "acid", square: "square", "reese (detuned saws)": "reese", "FM": "fm", "808 boom": "808" };
const CHORD_SOUNDS = { off: "off", "choir (vocoder)": "choir", "Juno pad": "pad", "Juno strings": "strings", "Juno brass": "brass", "Juno stabs": "stabs", sine: "sine", organ: "organ", "electric piano (FM)": "epiano", "square stabs": "square", "supersaw stabs": "supersaw" };
const LEAD_SOUNDS = { off: "off", whistle: "whistle", sine: "sine", triangle: "triangle", "pulse (PWM)": "pulse", saw: "saw", square: "square", "FM bell": "fm", organ: "organ" };
const ARP_SOUNDS = { off: "off", "pulse (PWM)": "pulse", saw: "saw", sine: "sine", square: "square", pluck: "pluck", "FM bell": "bell" };
const fBass = fJuno.addFolder("Bass");
fBass.add(drums, "bass", BASS_SOUNDS).name("sound");
fBass.add(drums, "bassOct", { "octave down": -1, normal: 0, "octave up": 1 }).name("octave");
fBass.add(drums, "bassVol", 0, 1.5, 0.01).name("level");
const fChords = fJuno.addFolder("Chords");
fChords.add(drums, "chords", CHORD_SOUNDS).name("sound");
fChords.add(drums, "chordVol", 0, 1.5, 0.01).name("level");
const fLead = fJuno.addFolder("Melody");
fLead.add(drums, "melody", LEAD_SOUNDS).name("sound");
fLead.add(drums, "leadVol", 0, 1.5, 0.01).name("level");
const fArp = fJuno.addFolder("Arpeggio");
fArp.add(drums, "arp", ARP_SOUNDS).name("sound");
fArp.add(drums, "arpMode", { "sequencer shapes": "pattern", up: "up", down: "down", "up and down": "upDown", random: "random" }).name("direction");
fArp.add(drums, "arpRate", { "16ths": 1, "8ths": 2, quarters: 4 }).name("speed");
fArp.add(drums, "arpOctaves", { "1 octave": 1, "2 octaves": 2, "3 octaves": 3 }).name("range");
fArp.add(drums, "arpVol", 0, 1.5, 0.01).name("level");
for (const f of [fBass, fChords, fLead, fArp]) f.close();
const fFx = fDrums.addFolder("Effects");
fFx.add(drums, "fxOn", { "drums and synth": "both", "synth only": "synth", "drums only": "drums" }).name("effects on");
fFx.add(drums, "delayMix", 0, 1, 0.01).name("delay mix");
const delaySyncCtl = fFx.add(drums, "delaySync").name("delay in steps (tempo)").onChange(() => showFxControls());
const delayStepsCtl = fFx.add(drums, "delaySteps", 1, 16, 1).name("delay (16th steps)");
const delayMsCtl = fFx.add(drums, "delayMs", 10, 2000, 5).name("delay time (ms)");
fFx.add(drums, "feedback", 0, 0.95, 0.01).name("delay feedback");
fFx.add(drums, "pingPong").name("ping-pong");
fFx.add(drums, "reverbMix", 0, 1, 0.01).name("reverb mix");
fFx.add(drums, "reverbSize", 0.2, 8, 0.1).name("reverb size (s)");
function showFxControls() { setCtl(delayStepsCtl, drums.delaySync); setCtl(delayMsCtl, !drums.delaySync); }
void delaySyncCtl;
showFxControls();
fDrums.domElement.querySelector(".children")?.appendChild(drumNote);
fDrums.onChange(() => {
  drumMachine?.set(drums, metro.bpm);
  metroCtl.bpm.updateDisplay(); metroCtl.beats.updateDisplay();
  showMetroNote(); showDrumNote();
});
fMetro.onChange(() => { showMetroNote(); drumBpm.updateDisplay(); drumBeats.updateDisplay(); showDrumNote(); drumMachine?.set(drums, metro.bpm); });
showDrumNote();
/** The export's soundtrack: the soundscape and the drum machine, each rendered offline, laid together. */
function exportAudio() {
  const snd = soundtrack();
  const dr = machineOn(drums) ? { ...drums } : null;
  if (!snd && !dr) return null;
  const seed = stage.seed, bpm = metro.bpm, beats = metro.beats;
  const lf = life.on && life.sound ? { ...life } : null;
  return async (seconds: number) => {
    const [a, b, lead] = await Promise.all([snd ? snd(seconds) : null, dr ? renderDrumsOffline(dr, seed, bpm, beats, seconds) : null, aacDelay()]);
    // the lifetime's fade, on the run's clock (sample i is run time i / rate, before the priming advance)
    if (lf) for (const buf of [a, b]) {
      if (!buf) continue;
      const sr = buf.sampleRate, n = buf.length, env = new Float32Array(n);
      for (let i = 0; i < n; i += 64) { const v = lifeAt(i / sr, lf); env.fill(v, i, Math.min(n, i + 64)); }
      for (let c = 0; c < buf.numberOfChannels; c++) { const d = buf.getChannelData(c); for (let i = 0; i < n; i++) d[i] *= env[i]; }
    }
    // the encoder primes the track with `lead` samples of silence (aacDelay.ts): start the sound that much early
    return advance(mixBuffers(a, b)!, lead);
  };
}

// ---- video export ----
let exporting = false;
const fExport = gui.addFolder("Export");
/** The video's size: the stage's shape at `size` on the long edge, or a custom
 *  stage's own pixels; always brought inside what plays (render.ts). */
function exportDims(): { width: number; height: number; clamped: boolean } {
  const f = frameOut();
  return fitPlayable(f.W, f.H);
}
// padding is in video pixels, so a new size re-pads the canvas
const sizeCtl = fExport.add(exportState, "size", 128, MAX_SIDE, 2).name("size (long edge px)").onChange(() => showEstimate()).onFinishChange(() => syncPadding());
fExport.add(exportState, "fps", ["24", "30", "60"]).name("frame rate");
// any length, typed in seconds (no slider, no cap): long clips take long to render and the
// whole file is held in memory until it is saved, so the estimate below says how big it will be
fExport.add(exportState, "seconds").min(1).step(1).name("duration (s)").onChange(() => showEstimate()).onFinishChange((v: number) => {
  exportState.seconds = Math.max(1, Math.round(Number(v) || 1)); showEstimate(); syncGui();
});
fExport.add(exportState, "quality", 1, 100, 1).name("quality").onChange(() => showEstimate());
const recBtn = fExport.add({ rec: recordVideo }, "rec").name("● render video");
const exportNote = document.createElement("div");
exportNote.className = "studio-exportnote";
const exportEst = document.createElement("div");
exportEst.className = "studio-exportnote";
exportNote.textContent = "MP4 (H.264) in the stage's shape, up to 4096 a side and 8.9 megapixels a frame (2984×2984 square, 3840×2160): beyond that most players cannot open it. Rendered frame by frame from the start of the current run (same seed), not recorded from the screen. Sound, if on, is rendered offline from the soundscape's current settings and starts with the clip.";
fExport.domElement.querySelector(".children")?.append(exportEst, exportNote);
function showEstimate() {
  const d = exportDims();
  const spec = { width: d.width, height: d.height, fps: Number(exportState.fps), quality: exportState.quality };
  const bps = bitrateFor(spec);
  const mb = (bps * exportState.seconds) / 8 / 1e6;
  const sim = simDims();
  const f = frameOut();
  const up = Math.max(f.sw, f.sh) > Math.max(sim.w, sim.h) ? ` The stage is upscaled from the ${sim.w}×${sim.h} simulation.` : "";
  const fit = d.clamped ? " Brought down to the largest of this shape that plays." : "";
  setCtl(sizeCtl, stage.shape !== "custom");
  const secs = exportState.seconds;
  const len = secs >= 60 ? ` · ${Math.floor(secs / 60)} min${secs % 60 ? ` ${secs % 60} s` : ""}` : "";
  // the finished file (and the soundtrack, rendered whole) sit in memory until saved
  const big = mb > 1500 ? " Very large: the browser holds the whole file in memory while it renders, and may run out. A lower quality or size keeps it smaller." : "";
  exportEst.textContent = `${d.width}×${d.height}${len} · ≈ ${(bps / 1e6).toFixed(bps < 1e7 ? 1 : 0)} Mb/s · about ${mb < 10 ? mb.toFixed(1) : mb < 1000 ? Math.round(mb) + "" : (mb / 1000).toFixed(1) + " G"}${mb >= 1000 ? "B" : " MB"}.${fit}${up}${big}`;
}
for (const c of fExport.controllers) if (c.property === "fps") c.onChange(showEstimate);


function rebuildEngine() {
  engine.dispose();
  engine = makeEngine();
  engine.setParams(params);
}
function activePresetId() { return current.id; }

// pause / cancel, shown only while a render runs
let renderAbort: AbortController | null = null;
let renderPaused = false;
let resumeRender: (() => void) | null = null;
const renderCtl = {
  pause: () => {
    renderPaused = !renderPaused;
    pauseBtn.name(renderPaused ? "▶ resume render" : "❚❚ pause render");
    if (renderPaused) recBtn.name(recBtn._name.replace("rendering…", "paused at"));
    if (!renderPaused) { resumeRender?.(); resumeRender = null; }
  },
  cancel: () => {
    renderAbort?.abort();
    renderPaused = false;
    resumeRender?.(); resumeRender = null; // a paused render wakes up to see it is cancelled
  },
};
const pauseBtn = fExport.add(renderCtl, "pause").name("❚❚ pause render");
const cancelBtn = fExport.add(renderCtl, "cancel").name("✕ cancel render");
recBtn.domElement.after(pauseBtn.domElement, cancelBtn.domElement);
function showRenderCtl(on: boolean) { setCtl(pauseBtn, on); setCtl(cancelBtn, on); pauseBtn.name("❚❚ pause render"); }
showRenderCtl(false);

async function recordVideo() {
  if (exporting) return;
  exporting = true;
  syncDrums(); // the render has its own, offline
  setUiBusy(true);
  renderAbort = new AbortController();
  renderPaused = false;
  showRenderCtl(true);
  recBtn.name("● rendering… 0%");
  engine.setMouse(0, 0, false);
  const fps = Number(exportState.fps);
  try {
    const { blob, ext } = await renderSequence(
      { ...exportDims(), fps, seconds: exportState.seconds, quality: exportState.quality },
      {
        source: canvas,
        // the clip is the current run from its first frame: same seed, so it
        // replays what the live view showed (cursor touches aside)
        restart: () => { engine.paused = false; engine.seed = stage.seed; engine.reset(); resetClock(); },
        // one tick of the run, exactly as the live loop does it (simTick): the
        // parameters at sequence time t, then one step batch
        tick: (t) => { stepParams(t); engine.paused = false; advanceEngine(); simTick++; },
        present: () => drawEngine(),
        audio: exportAudio(),
        frameAtStart: true, // frame i is the run at i/fps, the clock the soundtrack is timed to
        // exports keep to the same GPU share, so a long render leaves the machine usable
        pace: async (ms) => { if (gpuShare() < 1) { glOf()?.finish(); await gpuRest(ms); } else await new Promise((r) => setTimeout(r, 0)); },
        onProgress: (done, total) => {
          recBtn.name(`● ${renderPaused ? "paused at" : "rendering…"} ${Math.round((done / total) * 100)}%`);
          fpsEl.textContent = `rendering frame ${done} / ${total}`;
        },
        hold: () => (renderPaused ? new Promise<void>((r) => { resumeRender = r; fpsEl.textContent = "render paused"; }) : Promise.resolve()),
        signal: renderAbort.signal,
      },
    );
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    const d = exportDims();
    a.download = `physarium-${activePresetId()}-${stage.shape}-${d.width}x${d.height}-${fps}fps-seed${stage.seed}.${ext}`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    recBtn.name("● render video");
  } catch (e) {
    if ((e as Error).name === "AbortError") {
      recBtn.name("● render cancelled");
      setTimeout(() => recBtn.name("● render video"), 2500);
    } else {
      console.error("render failed", e);
      recBtn.name("● render failed: " + ((e as Error).message || "see console").slice(0, 60));
      setTimeout(() => recBtn.name("● render video"), 6000);
    }
  }
  renderAbort = null; renderPaused = false; resumeRender = null;
  showRenderCtl(false);
  // the live view carries on from where the render left the simulation
  exporting = false;
  setUiBusy(false);
  syncSound();
  syncDrums();
  liveT0 = performance.now() / 1000 - simTick / SIM_HZ;
}


// ---- preset selection ----
function populatePresets() {
  versionSel.innerHTML = "";
  // Physarium's own first, then each group (SMA Config V4's) in its own section
  const groups = new Map<string, Preset[]>();
  for (const it of PRESETS) {
    const k = it.group ?? "Presets";
    groups.set(k, [...(groups.get(k) ?? []), it]);
  }
  for (const [label, items] of groups) {
    const g = document.createElement("optgroup");
    g.label = label;
    for (const it of items) {
      const o = document.createElement("option");
      o.value = it.id; o.textContent = it.label; g.appendChild(o);
    }
    versionSel.appendChild(g);
  }
  const fg = document.createElement("optgroup");
  fg.label = "Featured";
  for (const it of featuredList()) {
    const o = document.createElement("option");
    o.value = it.id; o.textContent = it.name; fg.appendChild(o);
  }
  versionSel.prepend(fg);
  const saved = readSaved();
  if (saved.length) {
    const g = document.createElement("optgroup");
    g.label = "Saved";
    for (const it of saved) {
      const o = document.createElement("option");
      o.value = it.id; o.textContent = it.name; g.appendChild(o);
    }
    versionSel.appendChild(g);
  }
}
populatePresets();
versionSel.value = current.id;

function loadBuiltIn(id: string) {
  const v = PRESET_BY_ID[id];
  if (!v) return;
  Object.assign(params, DEFAULTS, v.params);
  current = v;
  engine.setParams(params);
  restartSim();
  versionSel.value = id;
  setHash(id);
  localStorage.setItem(LAST_KEY, id);
  rebuildAgentSelect();
  rebaseHome();
  syncGui();
}
function loadPreset(id: string) {
  if (isFeatured(id)) {
    const snap = featuredSnap(id);
    if (snap) { applySnapshot(snap); versionSel.value = id; setHash(id); localStorage.setItem(LAST_KEY, id); }
    return;
  }
  if (id.startsWith("u-")) {
    const sp = readSaved().find((x) => x.id === id);
    if (sp) { applySnapshot(sp.snap); versionSel.value = id; localStorage.setItem(LAST_KEY, id); }
    return;
  }
  loadBuiltIn(id);
}
versionSel.addEventListener("change", () => { loadPreset(versionSel.value); commitHistory(); });

// ---- settings snapshot + share ----
function snapshot(): Snapshot {
  const perBar = metro.on && metro.soundEveryBar && soundHome; // save your soundscape, not this bar's
  const live = biomeOn ? { ...(perBar ? soundHome! : soundConfigOf(biome, soundState.grow)), grow: soundState.grow, volume: soundState.volume } : soundCfg;
  return {
    app: "physarium", ver: 1, v: current.id, p: effectiveParams(),
    metro: { ...metro, keys: [...metroKeys] },
    rand: [...randKeys],
    auto: { sense: { ...autoSense }, trail: { ...autoTrail }, look: { ...autoLook } },
    stage: { ...stage },
    sound: live ? { ...live, on: soundState.on } : null,
    exp: { ...exportState },
    motion: { ...motion },
    pulse: { ...pulse },
    touch: touch.on,
    terrain: { ...terrain },
    drums: { ...drums },
    life: { ...life },
  };
}
/** Bring back a saved soundscape. It starts at once when the preset was picked
 *  by hand (a click may start audio); on page load it waits for "enable sound". */
function applySound(snd: Snapshot["sound"]) {
  if (biomeOn || soundStarting) stopSound();
  if (!snd) { soundCfg = null; soundHome = null; soundState.on = false; soundChk.updateDisplay(); return; }
  soundCfg = { strands: snd.strands, master: snd.master, palette: snd.palette, grow: snd.grow, volume: snd.volume };
  soundHome = null; // the preset's soundscape becomes bar 0 when it starts
  soundState.grow = snd.grow;
  soundState.volume = snd.volume;
  soundState.on = !!snd.on;
  syncGui();
  // starts now if this came from a click; on page load it waits for the first touch
  const gesture = (navigator as Navigator & { userActivation?: { isActive: boolean } }).userActivation?.isActive;
  if (gesture) syncSound();
}
function applySnapshot(s: Snapshot) {
  const v = PRESET_BY_ID[s.v] ?? PRESETS[0];
  Object.assign(params, DEFAULTS, v.params, s.p);
  current = v;
  if (s.stage) {
    // the run replays from the saved seed; RESTART rerolls unless it was locked
    Object.assign(stage, { padding: 0 }, s.stage);
    rebuildEngine();
    restartSim(false);
    showStageControls();
  } else { engine.setParams(params); restartSim(); }
  if (s.exp) Object.assign(exportState, s.exp);
  Object.assign(motion, MOTION_DEFAULTS, s.motion ?? {});
  Object.assign(pulse, PULSE_DEFAULTS, s.pulse ?? {});
  touch.on = s.touch ?? false;
  if (!touch.on) engine.setMouse(0, 0, false);
  setCtl(pulseMsCtl, !pulse.pulseSync);
  lastCam = null; engine.setCamera(null, false);
  if (s.sound !== undefined) applySound(s.sound);
  // a preset without terrain or drums opens with them off
  Object.assign(terrain, TERRAIN_DEFAULTS, { tseed: terrain.tseed }, s.terrain ?? {});
  refreshTerrain(); showTerrainControls();
  Object.assign(drums, DRUM_DEFAULTS, normalizeDrums((s.drums ?? {}) as unknown as Record<string, unknown>));
  Object.assign(life, LIFE_DEFAULTS, s.life ?? {});
  showLifeNote(); restoreLifeSound();
  showFxControls();
  drumMachine?.set(drums, metro.bpm);
  if ((navigator as Navigator & { userActivation?: { isActive: boolean } }).userActivation?.isActive) syncDrums();
  else if (!machineOn(drums)) syncDrums();
  if (s.metro) {
    const { keys, ...m } = s.metro;
    Object.assign(metro, m);
    metroKeys.clear(); for (const k of keys) if (REMIX_KEYS.has(k)) metroKeys.add(k);
  } else metro.on = false;
  randKeys.clear(); for (const k of s.rand ?? RAND_KEYS) randKeys.add(k);
  rebaseHome();
  syncTicks();
  showEstimate();
  if (s.auto) { Object.assign(autoSense, AUTO_RESET, s.auto.sense); Object.assign(autoTrail, AUTO_RESET, s.auto.trail); Object.assign(autoLook, AUTO_RESET, s.auto.look); }
  versionSel.value = current.id;
  rebuildAgentSelect();
  showSpeciesNote();
  syncGui();
}

const fShare = gui.addFolder("Save preset");
const selectedSaved = () => (versionSel.value.startsWith("u-") ? versionSel.value : null);
function saveAs(name: string, snap: Snapshot): string {
  const id = "u-" + Date.now().toString(36);
  const list = readSaved();
  list.push({ id, name, savedAt: new Date().toISOString(), snap: { ...snap, name } });
  writeSaved(list);
  populatePresets();
  versionSel.value = id;
  localStorage.setItem(LAST_KEY, id);
  return id;
}
const fileSlug = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "preset";
const shareCtl = {
  save: () => {
    const base = selectedSaved() ? readSaved().find((x) => x.id === selectedSaved())?.name : current.label;
    const name = window.prompt("Name this preset", `${base} · ${stage.shape}`);
    if (!name?.trim()) return;
    saveAs(name.trim(), snapshot());
    flash(saveBtn, "✓ saved", "save preset…");
  },
  update: () => {
    const id = selectedSaved();
    if (!id) { flash(updateBtn, "pick a saved preset first", "update saved preset"); return; }
    const list = readSaved();
    const it = list.find((x) => x.id === id);
    if (!it) return;
    it.snap = { ...snapshot(), name: it.name };
    it.savedAt = new Date().toISOString();
    writeSaved(list);
    flash(updateBtn, "✓ updated", "update saved preset");
  },
  remove: () => {
    const id = selectedSaved();
    if (!id) { flash(removeBtn, "pick a saved preset first", "delete saved preset"); return; }
    const it = readSaved().find((x) => x.id === id);
    if (!it || !window.confirm(`Delete "${it.name}"?`)) return;
    writeSaved(readSaved().filter((x) => x.id !== id));
    populatePresets();
    versionSel.value = current.id;
    localStorage.setItem(LAST_KEY, current.id);
  },
  copy: async () => {
    const link = location.origin + location.pathname + "#s=" + encode(snapshot());
    setHash("s=" + encode(snapshot()));
    try { await navigator.clipboard.writeText(link); flash(shareBtn, "✓ link copied", "copy share link"); }
    catch { flash(shareBtn, "link in address bar", "copy share link"); }
  },
  download: () => {
    const id = selectedSaved();
    const name = id ? readSaved().find((x) => x.id === id)?.name ?? "preset" : `${activePresetId()}-${stage.shape}`;
    const blob = new Blob([JSON.stringify({ ...snapshot(), name }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `physarium-preset-${fileSlug(name)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  },
  load: () => fileInput.click(),
};
function flash(c: any, msg: string, back: string) { c.name(msg); setTimeout(() => c.name(back), 1600); }
const saveBtn = fShare.add(shareCtl, "save").name("save preset…");
const updateBtn = fShare.add(shareCtl, "update").name("update saved preset");
const removeBtn = fShare.add(shareCtl, "remove").name("delete saved preset");
const shareBtn = fShare.add(shareCtl, "copy").name("copy share link");
fShare.add(shareCtl, "download").name("download .json");
// Editors only (the readable fa_editor flag decides whether the buttons show; the
// server checks the signed cookie on every write).
let pubBtn: any, unpubBtn: any;
if (/(?:^|;\s*)fa_editor=/.test(document.cookie)) {
  const pub = {
    publish: async () => {
      const sel = versionSel.value;
      const mine = sel.startsWith("p-") ? published.find((x) => x.id === sel) : null;
      const base = mine?.name ?? featuredList().find((x) => x.id === sel)?.name ?? readSaved().find((x) => x.id === sel)?.name ?? current.label;
      const name = window.prompt(mine ? "Publish for everyone (same name replaces it)" : "Publish for everyone, as", base);
      if (!name?.trim()) return;
      const body = { id: mine && name.trim() === mine.name ? mine.id : undefined, name: name.trim(), snap: snapshot() };
      const r = await fetch("/api/physarium/presets", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
      const j = r ? await r.json().catch(() => null) : null;
      if (!r?.ok || !j?.preset) { flash(pubBtn, j?.error ?? "could not publish", "publish for everyone…"); return; }
      published = [...published.filter((x) => x.id !== j.preset.id), j.preset];
      populatePresets();
      versionSel.value = j.preset.id;
      localStorage.setItem(LAST_KEY, j.preset.id);
      flash(pubBtn, "✓ published", "publish for everyone…");
    },
    unpublish: async () => {
      const sel = versionSel.value;
      const it = published.find((x) => x.id === sel);
      if (!it) { flash(unpubBtn, sel.startsWith("f-") ? "built in: ask to remove" : "pick a published preset", "unpublish"); return; }
      if (!window.confirm(`Unpublish "${it.name}" for everyone?`)) return;
      const r = await fetch(`/api/physarium/presets?id=${encodeURIComponent(it.id)}`, { method: "DELETE" }).catch(() => null);
      if (!r?.ok) { flash(unpubBtn, "could not unpublish", "unpublish"); return; }
      published = published.filter((x) => x.id !== it.id);
      populatePresets();
      versionSel.value = current.id;
      localStorage.setItem(LAST_KEY, current.id);
      flash(unpubBtn, "✓ unpublished", "unpublish");
    },
  };
  pubBtn = fShare.add(pub, "publish").name("publish for everyone…");
  unpubBtn = fShare.add(pub, "unpublish").name("unpublish");
}
fShare.add(shareCtl, "load").name("load .json");
const saveNote = document.createElement("div");
saveNote.className = "studio-exportnote";
saveNote.textContent = "A preset keeps everything: species and genome, behaviour, food, look, lens, motion, metronome, auto drift, stage, seed, soundscape and export settings. Saved presets live in this browser, under Saved in the preset menu; download a .json to keep or share one. Featured presets are there for everyone.";
fShare.domElement.querySelector(".children")?.appendChild(saveNote);

const fileInput = document.createElement("input");
fileInput.type = "file";
fileInput.accept = "application/json";
fileInput.style.display = "none";
fileInput.addEventListener("change", async () => {
  const f = fileInput.files?.[0];
  if (!f) return;
  try {
    const snap = JSON.parse(await f.text()) as Snapshot;
    applySnapshot(snap);
    // a loaded file joins the saved presets, so it is in the menu from now on
    if (snap.app === "physarium" || snap.app === "physaria") saveAs(snap.name || f.name.replace(/\.json$/i, ""), snap);
    commitHistory();
  } catch (e) { console.error("bad settings file", e); }
  fileInput.value = "";
});
document.body.appendChild(fileInput);


// ---- actions ----
const actions = {
  pause: () => setPlaying(!playing),
  reset: () => restartSim(),
  randomize: () => { randomizeKeys(RAND_KEYS); syncGui(); },
  savePNG: () => {
    drawEngine(); // draw only: a still must not move the run on
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = `physarium-${activePresetId()}-seed${stage.seed}-${Date.now()}.png`;
    a.click();
  },
};
// play/stop is the button over the display (and the space bar); the still sits with the video
const pngBtn = fExport.add(actions, "savePNG").name("save PNG ⤓");
cancelBtn.domElement.after(pngBtn.domElement);
// RESTART / RANDOMISE live in the top-right bar (#topctl) over the display.
document.getElementById("p3-restart")?.addEventListener("click", actions.reset);
document.getElementById("p3-rand")?.addEventListener("click", () => { actions.randomize(); rebaseHome(); commitHistory(); });

const r = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)];
/** A colour as hue, saturation, lightness ranges: kept viewable for the look it is used in. */
const rhsl = (s: [number, number], l: [number, number]) => hslToHex(Math.random(), r(s[0], s[1]), r(l[0], l[1]));
/** Roll the given parameters, skipping any unticked 🎲. */
function randomizeKeys(keys: string[]) {
  const look = randKeys.has("look") && keys.includes("look") ? pick(["glow", "relief", "relief", "microscope", "volume", "volume"] as const) : params.look;
  const light = look === "microscope";
  // the volume look wants pale, muted bodies (bone, cream, moss) over a dark or earthy ground
  const vol = look === "volume";
  const body = () => rhsl([0.08, 0.45], [0.62, 0.85]);
  const roll: Record<string, () => unknown> = {
    sensorAngle: () => r(8, 65), sensorDist: () => r(4, 28), turnSpeed: () => r(8, 60),
    stepSize: () => r(0.5, 2.2), jitter: () => r(0, 0.4),
    mutation: () => r(0, 1), behaviour: () => r(0, 0.85), genome: () => Math.floor(Math.random() * 100000),
    selfPull: () => r(0.5, 1.5), affAB: () => r(-1, 1), affBC: () => r(-1, 1), affCA: () => r(-1, 1),
    deposit: () => r(0.15, 0.9), decay: () => r(0.87, 0.98), diffuse: () => r(0.05, 0.75), flux: () => r(0, 0.9),
    foodPull: () => r(0, 1.2), foodEat: () => r(0, 0.8), foodRegrow: () => r(0.05, 0.6), feedDeposit: () => r(0, 1),
    sources: () => Math.floor(r(0, 7)),
    spawn: () => pick(SPAWNS),
    look: () => look,
    intensity: () => r(0.8, 1.8), gamma: () => r(0.7, 1.2),
    relief: () => r(0.3, 1), shine: () => r(0.2, 0.9), iridescence: () => r(0, 0.8), outline: () => r(0, 0.9),
    seams: () => r(0, 0.9), trace: () => r(0, 0.5),
    occlusion: () => (look === "volume" ? r(0.5, 1) : pick([0, 0, r(0, 0.6)])), shadow: () => (look === "volume" ? r(0.3, 0.9) : pick([0, 0, r(0, 0.5)])),
    fuzz: () => (look === "volume" ? r(0.2, 1) : pick([0, 0, r(0, 0.5)])), subsurface: () => (look === "volume" ? r(0, 0.8) : 0),
    bg: () => (vol ? (Math.random() < 0.7 ? rhsl([0, 0.3], [0, 0.05]) : rhsl([0.25, 0.6], [0.2, 0.45])) : light ? rhsl([0.05, 0.25], [0.82, 0.93]) : rhsl([0.2, 0.6], [0.01, 0.06])),
    col1: () => (vol ? body() : light ? rhsl([0.4, 0.8], [0.3, 0.55]) : rhsl([0.6, 1], [0.5, 0.65])),
    col2: () => (vol ? body() : light ? rhsl([0.4, 0.8], [0.3, 0.55]) : rhsl([0.6, 1], [0.5, 0.65])),
    col3: () => (vol ? body() : light ? rhsl([0.4, 0.8], [0.3, 0.55]) : rhsl([0.6, 1], [0.5, 0.65])),
    core: () => (vol ? rhsl([0.05, 0.3], [0.88, 0.97]) : light ? rhsl([0.1, 0.4], [0.08, 0.2]) : rhsl([0.1, 0.5], [0.85, 0.95])),
    bloom: () => (light ? r(0, 0.15) : r(0.1, 1)), dof: () => r(0, 0.5),
  };
  for (const k of keys) if (randKeys.has(k) && roll[k]) (params as unknown as Record<string, unknown>)[k] = roll[k]();
  engine.setParams(params);
  showSpeciesNote();
}

// ---- 🎲 per folder: randomise just this category (first row of each folder) ----
function folderDice(folder: GUI, label: string, fn: () => void) {
  const c = folder.add({ dice: () => { fn(); rebaseHome(); syncGui(); commitHistory(); } }, "dice").name(label);
  (folder as unknown as { $children: HTMLElement }).$children.prepend(c.domElement);
}
folderDice(fMotion, "🎲 randomise motion", () => {
  // a few motions at a time, gently: all of them at once is just noise
  const r = Math.random, pick = (p: number) => r() < p;
  Object.assign(motion, MOTION_DEFAULTS, { on: true, outside: motion.outside });
  if (pick(0.7)) motion.spin = Math.round((r() * 2 - 1) * 30 * 2) / 2;
  if (pick(0.5)) { motion.zoom = +(1 + r() * 1.5).toFixed(2); motion.zoomDepth = +(r() * 1.2).toFixed(2); motion.zoomSpeed = +(0.03 + r() * 0.2).toFixed(2); }
  if (pick(0.35)) { motion.dollyDepth = +(r() * 0.5).toFixed(2); motion.dollySpeed = +(0.03 + r() * 0.15).toFixed(2); motion.vertigo = pick(0.4); }
  if (pick(0.5)) { motion.tiltX = Math.round((r() * 2 - 1) * 45); motion.tiltSwing = Math.round(r() * 20); motion.tiltSpeed = +(0.03 + r() * 0.15).toFixed(2); }
  if (pick(0.3)) { motion.skewSwing = +(r() * 0.4).toFixed(2); motion.skewSpeed = +(0.03 + r() * 0.2).toFixed(2); }
  if (pick(0.3)) { motion.panX = +((r() * 2 - 1) * 0.08).toFixed(3); motion.panY = +((r() * 2 - 1) * 0.08).toFixed(3); }
  if (!motionActive(motion)) motion.spin = 10;
});
folderDice(fStage, "🎲 randomise stage", () => {
  // shape, proportions and edges; custom pixel sizes are left alone
  stage.shape = pick(["square", "rectangle", "circle"] as const);
  stage.aspect = pick(ASPECTS);
  stage.edges = pick(stage.shape === "circle" ? (["walls", "open"] as const) : (["wrap", "walls", "open"] as const));
  applyStage();
});
folderDice(fMetro, "🎲 randomise metronome", () => {
  metro.bpm = Math.round(60 + Math.random() * 120);
  metro.beats = pick([2, 3, 4, 4, 6, 8, 16]);
  metro.amount = Math.round((0.3 + Math.random() * 0.7) * 100) / 100;
  metro.glide = pick([0, 0, 0.25, 0.5, 1]);
  showMetroNote();
});
folderDice(fSpecies, "🎲 randomise species", () => randomizeKeys(["mutation", "behaviour", "genome", "selfPull", "affAB", "affBC", "affCA"]));
folderDice(fSense, "🎲 randomise sensing", () => randomizeKeys(["sensorAngle", "sensorDist", "turnSpeed", "stepSize", "jitter"]));
folderDice(fTrail, "🎲 randomise trail", () => randomizeKeys(["deposit", "decay", "diffuse", "flux"]));
folderDice(fFoodField, "🎲 randomise food", () => randomizeKeys(["foodPull", "foodEat", "foodRegrow", "feedDeposit", "sources"]));
folderDice(fLook, "🎲 randomise look", () => randomizeKeys(["look", "intensity", "gamma", "relief", "shine", "iridescence", "outline", "seams", "trace", "occlusion", "shadow", "fuzz", "subsurface", "bg", "col1", "col2", "col3", "core"]));
folderDice(fLens, "🎲 randomise lens", () => {
  params.bloom = params.look === "microscope" ? r(0, 0.15) : r(0.1, 1);
  params.bloomThreshold = r(0.3, 0.9);
  params.dof = r(0, 0.6); params.focusX = r(0.3, 0.7); params.focusY = r(0.3, 0.7);
  params.focusRadius = r(0.15, 0.5); params.focusDepth = r(0.3, 1);
  params.vignette = r(0, 0.6); params.grain = r(0, 0.5);
});
folderDice(fTerrain, "🎲 randomise terrain", () => {
  const r = Math.random;
  terrain.on = true;
  terrain.landform = pick(LANDFORMS);
  terrain.tseed = Math.floor(r() * 100000);
  terrain.features = Math.round((1.5 + r() * 5) * 2) / 2;
  terrain.roughness = +(0.25 + r() * 0.6).toFixed(2);
  terrain.smooth = Math.floor(r() * 4);
  terrain.relief = +(0.08 + r() * 0.2).toFixed(3);
  terrain.gravity = +((r() < 0.8 ? 1 : -1) * (0.3 + r() * 1.2)).toFixed(2);
  terrain.flow = r() < 0.3 ? +(r() * 1.2).toFixed(2) : 0;
  refreshTerrain(); showTerrainControls();
});
folderDice(fView, "🎲 randomise view", () => {
  const r = Math.random;
  terrain.yaw = Math.round(r() * 360 - 180);
  terrain.pitch = Math.round(18 + r() * 50);
  terrain.distance = +(1.1 + r() * 0.9).toFixed(2);
  terrain.fov = Math.round(30 + r() * 30);
  terrain.sunAz = Math.round(r() * 360);
  terrain.sunEl = Math.round(15 + r() * 50);
  terrain.orbit = r() < 0.5 ? +((r() < 0.5 ? -1 : 1) * (2 + r() * 6)).toFixed(1) : 0;
});
showTerrainControls();
// ---- 🎲 for every part of the drum machine; the folder's own dice rolls them all
const R2 = (a: number, b: number) => +r(a, b).toFixed(2);
const drumRolls = {
  beat() {
    drums.kit = pick(["robo", "808", "808", "909", "909"] as const);
    drums.pattern = pick(PATTERN_IDS);
    drums.swing = drums.kit === "robo" ? 0 : pick([0, 0, 0.1, 0.2, 0.35]); // machines do not shuffle
    drums.fills = R2(0.1, 0.6);
    drums.kick = R2(0.75, 1); drums.snare = R2(0.5, 0.9); drums.hats = R2(0.3, 0.75);
    drums.toms = pick([0, R2(0.3, 0.8)]); drums.perc = pick([0, R2(0.3, 0.8)]);
    drums.percSound = pick(["kit", "kit", "cowbell", "rim", "clave", "conga", "shaker", "blip"] as const);
    drums.drumCutoff = pick([1, 1, R2(0.55, 0.95)]); drums.drumReso = drums.drumCutoff < 1 ? R2(0, 0.5) : 0;
  },
  synth() {
    drums.key = Math.floor(Math.random() * 12);
    drums.scale = pick(["minor", "minor", "dorian", "major", "phrygian"] as const);
    drums.cutoff = R2(0.25, 0.8); drums.reso = R2(0.05, 0.6);
    drums.chorus = pick([0, 1, 2, 2]);
    drums.variety = R2(0.3, 0.9); drums.section = pick([4, 8, 8, 16, 16, 32]);
    drums.sweep = pick([0, R2(0.3, 0.9)]); drums.sweepBars = pick([8, 16, 16, 32, 64]);
  },
  bass() {
    drums.bass = pick(["off", "juno", "juno", "sub", "acid", "acid", "square", "reese", "fm", "808"] as const); drums.bassVol = R2(0.7, 1.1);
    drums.bassOct = drums.bass === "acid" ? pick([0, 1, 1]) : drums.bass === "808" || drums.bass === "sub" ? 0 : pick([0, 0, 1, -1]);
    if (drums.bass === "acid") { drums.reso = R2(0.6, 0.9); drums.cutoff = R2(0.2, 0.45); }
  },
  chords() { drums.chords = pick(["off", "choir", "pad", "strings", "brass", "stabs", "sine", "organ", "epiano", "square", "supersaw"] as const); drums.chordVol = R2(0.7, 1.1); },
  lead() { drums.melody = pick(["off", "whistle", "sine", "triangle", "pulse", "saw", "square", "fm", "organ"] as const); drums.leadVol = R2(0.7, 1.1); },
  arp() {
    drums.arp = pick(["off", "off", "pulse", "saw", "sine", "square", "pluck", "bell"] as const);
    drums.arpMode = pick(["pattern", "up", "down", "upDown", "random"] as const);
    drums.arpRate = pick([1, 1, 2, 4]); drums.arpOctaves = pick([1, 1, 2, 3]); drums.arpVol = R2(0.6, 1);
  },
  fx() {
    drums.fxOn = pick(["both", "both", "synth", "drums"] as const);
    drums.delayMix = pick([0, R2(0.1, 0.45)]); drums.delaySync = Math.random() < 0.8;
    drums.delaySteps = pick([2, 3, 3, 4, 6, 8]); drums.delayMs = Math.round(r(120, 700) / 5) * 5;
    drums.feedback = R2(0.15, 0.6); drums.pingPong = Math.random() < 0.6;
    drums.reverbMix = R2(0.05, 0.4); drums.reverbSize = +r(0.6, 4).toFixed(1);
    showFxControls();
  },
};
const rolled = (fn: () => void) => () => { fn(); drumMachine?.set(drums, metro.bpm); };
folderDice(fDrums, "🎲 randomise everything", rolled(() => { drums.on = true; drums.synthOn = true; for (const f of Object.values(drumRolls)) f(); syncDrums(); }));
folderDice(fBeat, "🎲 randomise drums", rolled(drumRolls.beat));
folderDice(fJuno, "🎲 randomise synth (all parts)", rolled(() => { drumRolls.synth(); drumRolls.bass(); drumRolls.chords(); drumRolls.lead(); drumRolls.arp(); }));
folderDice(fBass, "🎲 randomise bass", rolled(drumRolls.bass));
folderDice(fChords, "🎲 randomise chords", rolled(drumRolls.chords));
folderDice(fLead, "🎲 randomise melody", rolled(drumRolls.lead));
folderDice(fArp, "🎲 randomise arpeggio", rolled(drumRolls.arp));
folderDice(fFx, "🎲 randomise effects", rolled(drumRolls.fx));
folderDice(fAgents, "🎲 randomise agents", () => {
  if (randKeys.has("spawn")) params.spawn = pick(SPAWNS);
  params.species = pick([1, 2, 3, 3]);
  engine.setParams(params); // a new spawn or species count restarts the run
  rebuildAgentSelect();
  showSpeciesNote();
});

// ---- undo / redo ----
// Each committed edit (a slider released, a menu changed, a colour picked, a
// preset picked, RANDOMISE) pushes the state from before it. Covered: the
// behaviour and look parameters, auto-drift switches, stage and export
// settings, and which preset is selected. Not covered: the soundscape (undoing
// a slider should not restart the audio), and the run itself: undoing a
// parameter carries the simulation on with the old value, it does not rewind
// the growth. A stage change does rebuild the stage, as it did going forward.
interface HistoryState { sel: string; v: string; p: Params; auto: Snapshot["auto"]; stage: StageState; exp: ExportSave; m: MetroState; keys: string[]; rand: string[]; mo: MotionState; pu: PulseState; to: boolean; te: TerrainState; dr: DrumState; lf: LifeState; }
const HISTORY_MAX = 100;
const undoStack: HistoryState[] = [];
const redoStack: HistoryState[] = [];
let historyHead: HistoryState | null = null;
let restoring = false;
const historyNow = (): HistoryState => ({
  sel: versionSel.value, v: current.id, p: effectiveParams(), m: { ...metro }, keys: [...metroKeys].sort(), rand: [...randKeys].sort(),
  auto: { sense: { ...autoSense }, trail: { ...autoTrail }, look: { ...autoLook } },
  stage: { ...stage }, exp: { ...exportState }, mo: { ...motion }, pu: { ...pulse }, to: touch.on,
  te: { ...terrain }, dr: { ...drums }, lf: { ...life },
});
const sameState = (a: HistoryState, b: HistoryState) => JSON.stringify(a) === JSON.stringify(b);
function commitHistory() {
  if (restoring) return;
  const now = historyNow();
  if (historyHead && !sameState(historyHead, now)) {
    undoStack.push(historyHead);
    if (undoStack.length > HISTORY_MAX) undoStack.shift();
    redoStack.length = 0;
  }
  historyHead = now;
  showHistory();
}
const STRUCTURAL: (keyof StageState)[] = ["shape", "aspect", "width", "height", "detail", "edges"];
function restoreHistory(h: HistoryState) {
  restoring = true;
  const prevStage = { ...stage };
  const prevSpecies = params.species, prevSpawn = params.spawn, prevAgents = params.agentTexW;
  current = PRESET_BY_ID[h.v] ?? current;
  Object.assign(params, h.p);
  Object.assign(metro, h.m);
  metroKeys.clear(); for (const k of h.keys) metroKeys.add(k);
  randKeys.clear(); for (const k of h.rand) randKeys.add(k);
  rebaseHome();
  syncTicks();
  if (h.auto) { Object.assign(autoSense, h.auto.sense); Object.assign(autoTrail, h.auto.trail); Object.assign(autoLook, h.auto.look); }
  Object.assign(exportState, h.exp);
  if (h.mo) Object.assign(motion, h.mo);
  if (h.pu) { Object.assign(pulse, h.pu); setCtl(pulseMsCtl, !pulse.pulseSync); }
  if (h.to !== undefined) { touch.on = h.to; if (!touch.on) engine.setMouse(0, 0, false); }
  if (h.te) { Object.assign(terrain, h.te); refreshTerrain(); showTerrainControls(); }
  if (h.lf) { Object.assign(life, h.lf); showLifeNote(); }
  if (h.dr) { Object.assign(drums, normalizeDrums(h.dr as unknown as Record<string, unknown>)); showFxControls(); drumMachine?.set(drums, metro.bpm); syncDrums(); }
  Object.assign(stage, h.stage);
  if (STRUCTURAL.some((k) => prevStage[k] !== stage[k])) applyStage();
  else {
    if (prevStage.padding !== stage.padding) syncPadding();
    if (prevStage.surround !== stage.surround) engine.setSurround(stage.surround);
    if (prevStage.seed !== stage.seed) restartSim(false);
    engine.setParams(params); // reseeds by itself if agents / spawn / species changed
    if (prevSpecies !== params.species || prevSpawn !== params.spawn || prevAgents !== params.agentTexW) { engine.seed = stage.seed; engine.reset(); }
  }
  versionSel.value = h.sel;
  rebuildAgentSelect();
  showStageControls();
  showEstimate();
  syncGui();
  historyHead = h;
  restoring = false;
  showHistory();
}
function undo() {
  if (exporting || !undoStack.length || !historyHead) return;
  redoStack.push(historyHead);
  restoreHistory(undoStack.pop()!);
}
function redo() {
  if (exporting || !redoStack.length || !historyHead) return;
  undoStack.push(historyHead);
  restoreHistory(redoStack.pop()!);
}
const histCtl = {
  undo, redo,
};
const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
// undo / redo are keyboard only (⌘Z / ⇧⌘Z, Ctrl+Z / Ctrl+Y): no panel buttons
void histCtl; void isMac;
function showHistory() { /* nothing on the panel to update */ }
// every committed panel edit, from any folder
gui.onFinishChange(() => commitHistory());
// a hand edit to a parameter is an edit to YOUR setting: the metronome remixes around it
gui.onChange((e) => {
  if (e.object === params && REMIX_KEYS.has(e.property)) (home as unknown as Record<string, unknown>)[e.property] = e.value;
});

// ---- PLAY / STOP: first in the top-right bar. Stopping freezes the simulation
// and the auto drift where they are; PLAY carries on from that frame.
let playing = true;
const topctl = document.getElementById("topctl");
const playBtn = document.createElement("button");
playBtn.id = "p3-play";
playBtn.type = "button";
playBtn.addEventListener("click", () => actions.pause());
topctl?.prepend(playBtn);
/**
 * SOUND ONLY: the simulation and the drawing stop and the GPU goes idle, while
 * the run's clock, the metronome, the drums and the soundscape carry on, so the
 * sound can be shaped without the picture competing for the machine. The
 * picture freezes where it was and picks up from that frame when it comes back
 * (the clock does not wait for it). Not saved in presets: it is a way of working.
 */
let soundOnly = false;
const soundOnlyBtn = document.createElement("button");
soundOnlyBtn.id = "p3-soundonly";
soundOnlyBtn.type = "button";
soundOnlyBtn.textContent = "♪ SOUND ONLY";
soundOnlyBtn.setAttribute("aria-pressed", "false");
soundOnlyBtn.title = "Pause the visuals and keep only the sound running";
const soundOnlyEl = document.createElement("div");
soundOnlyEl.className = "studio-soundonly";
soundOnlyEl.hidden = true;
soundOnlyEl.innerHTML = "<strong>Sound only</strong><span>The visuals are paused so the GPU is idle. The drums, synth and soundscape keep playing on the run's clock.</span>";
canvas.parentElement?.appendChild(soundOnlyEl);
function setSoundOnly(v: boolean) {
  soundOnly = v;
  soundOnlyBtn.setAttribute("aria-pressed", String(v));
  soundOnlyBtn.textContent = v ? "♪ SOUND ONLY · ON" : "♪ SOUND ONLY";
  soundOnlyEl.hidden = !v;
  canvas.style.visibility = v ? "hidden" : "";
  drawnTickWall = 0;
  // the picture comes back on the frame it froze at, while the clock has moved on:
  // let the loop pick up from now rather than racing to catch up
  if (!v && playing) liveT0 = performance.now() / 1000 - simTick / SIM_HZ;
  drumNext = -1; // re-book the drums against the new picture lag
}
soundOnlyBtn.addEventListener("click", () => setSoundOnly(!soundOnly));
playBtn.after(soundOnlyBtn);
function setPlaying(v: boolean) {
  if (exporting) return;
  if (v && !playing) liveT0 = performance.now() / 1000 - simTick / SIM_HZ; // resume the run's clock where it stopped
  playing = v;
  // STOP silences the soundscape; PLAY brings it back if the sound switch is on (the switch itself stays)
  syncSound();
  syncDrums();
  engine.paused = !v;
  playBtn.textContent = v ? "■ STOP" : "▶ PLAY";
  playBtn.setAttribute("aria-pressed", String(!v));
  playBtn.setAttribute("aria-label", v ? "Stop the simulation" : "Play the simulation");
}
function setUiBusy(b: boolean) {
  for (const el of topctl?.querySelectorAll("button") ?? []) (el as HTMLButtonElement).disabled = b;
  versionSel.disabled = b;
}


// ---- pointer: the cursor's scent ----
let dragging = false;
// the canvas is contain-fitted (the whole stage is visible), so map through the fit
const pointerXY = (e: PointerEvent) => {
  const rc = canvas.getBoundingClientRect();
  const cw = canvas.width, ch = canvas.height;
  const k = Math.min(rc.width / cw, rc.height / ch);
  const ox = rc.left + (rc.width - cw * k) / 2, oy = rc.top + (rc.height - ch * k) / 2;
  let x = (e.clientX - ox) / k, y = ch - (e.clientY - oy) / k;
  if (lastCam) {
    // through the camera: the point of the frame under the cursor (off the frame: nowhere)
    const f = viewToFrame(x / cw, y / ch, lastCam, cw / ch, camTile);
    if (!f) return { x: -1e6, y: -1e6 };
    x = f[0] * cw; y = f[1] * ch;
  }
  return { x: x - engine.pad, y: y - engine.pad };
};
// in the 3D terrain view a drag turns the camera instead (sideways: around; up and down: its height)
let lastX = 0, lastY = 0, orbited = false;
canvas.addEventListener("pointerdown", (e) => {
  dragging = true; lastX = e.clientX; lastY = e.clientY; orbited = false;
  if (terrain3D()) { canvas.setPointerCapture?.(e.pointerId); return; }
  if (touch.on) { const { x, y } = pointerXY(e); engine.setMouse(x, y, true); }
});
canvas.addEventListener("pointermove", (e) => {
  if (terrain3D()) {
    if (!dragging) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    terrain.yaw = ((terrain.yaw - dx * 0.35 + 540) % 360) - 180;
    terrain.pitch = Math.max(2, Math.min(89, terrain.pitch + dy * 0.25));
    orbited = true;
    viewCtl.yaw.updateDisplay(); viewCtl.pitch.updateDisplay();
    return;
  }
  if (touch.on && (dragging || e.pointerType === "mouse")) { const { x, y } = pointerXY(e); engine.setMouse(x, y, true); }
});
const endDrag = () => { dragging = false; engine.setMouse(0, 0, false); if (orbited) { orbited = false; commitHistory(); } };
canvas.addEventListener("pointerup", endDrag);
canvas.addEventListener("pointerleave", endDrag);

window.addEventListener("keydown", (e) => {
  // a text box keeps its own undo while you are typing in it
  if (e.target instanceof HTMLInputElement && e.target.type === "text" && document.activeElement === e.target) return;
  const mod = e.metaKey || e.ctrlKey;
  if (mod && (e.key === "z" || e.key === "Z")) { e.preventDefault(); (e.shiftKey ? redo : undo)(); return; }
  if (mod && (e.key === "y" || e.key === "Y")) { e.preventDefault(); redo(); return; }
  if (mod) return; // leave other shortcuts (⌘S, ⌘R…) to the browser
  if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
  if (e.key === " ") { e.preventDefault(); actions.pause(); }
  else if (e.key === "r") actions.reset();
  else if (e.key === "s") actions.savePNG();
});


window.addEventListener("hashchange", () => {
  if (suppressHash) { suppressHash = false; return; }
  const h = location.hash.replace("#", "");
  if (h.startsWith("s=")) { try { applySnapshot(decode(h.slice(2))); } catch { /* ignore */ } }
  else if (isFeatured(h)) loadPreset(h);
  else if (PRESET_BY_ID[h]) loadBuiltIn(h);
});

// ---- auto-random ----
const TAU = Math.PI * 2;
function seedOf(k: string): number {
  let h = 2166136261;
  for (let i = 0; i < k.length; i++) { h ^= k.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function wander(seed: number, tt: number): number {
  const ph = (seed % 1000) / 1000 * TAU;
  const fa = 0.11 + (seed % 7) * 0.017;
  const fb = 0.05 + (seed % 5) * 0.013;
  const n = 0.6 * Math.sin(tt * fa * TAU + ph) + 0.4 * Math.sin(tt * fb * TAU + ph * 1.7);
  return 0.5 + 0.5 * Math.max(-1, Math.min(1, n));
}
function hslToHex(h: number, s: number, l: number): string {
  const f = (n: number) => {
    const k = (n + h * 12) % 12;
    const a = s * Math.min(l, 1 - l);
    const c = l - a * Math.max(-1, Math.min(k - 3, Math.min(9 - k, 1)));
    return Math.round(255 * c).toString(16).padStart(2, "0");
  };
  return "#" + f(0) + f(8) + f(4);
}
const slimeAutoGroups: { state: { on: boolean; speed: number }; specs: AutoSpec[] }[] = [
  { state: autoSense, specs: [
    { k: "sensorAngle", min: 8, max: 65 }, { k: "sensorDist", min: 4, max: 26 },
    { k: "turnSpeed", min: 8, max: 60 }, { k: "stepSize", min: 0.5, max: 2 }, { k: "jitter", min: 0, max: 0.4 },
    { k: "behaviour", min: 0, max: 0.85 }, { k: "mutation", min: 0, max: 1 },
    { k: "affAB", min: -1, max: 1 }, { k: "affBC", min: -1, max: 1 }, { k: "affCA", min: -1, max: 1 },
  ] },
  { state: autoTrail, specs: [
    { k: "deposit", min: 0.15, max: 0.9 }, { k: "decay", min: 0.87, max: 0.98 }, { k: "diffuse", min: 0.05, max: 0.75 },
    { k: "flux", min: 0, max: 0.9 }, { k: "foodPull", min: 0, max: 1.2 },
  ] },
  { state: autoLook, specs: [
    { k: "intensity", min: 0.8, max: 1.8 }, { k: "relief", min: 0.3, max: 1 }, { k: "iridescence", min: 0, max: 0.8 },
    { k: "col1", color: true, s: 0.8, l: 0.58 }, { k: "col2", color: true, s: 0.8, l: 0.58 }, { k: "col3", color: true, s: 0.8, l: 0.58 },
  ] },
];
let autoTick = 0;
/** 0..1 from (seed, step, key): the same jump for the same run, live or exported. */
function jump01(seed: number, step: number, key: string): number {
  let h = (seed ^ Math.imul(step + 1, 0x9e3779b1)) >>> 0;
  for (let i = 0; i < key.length; i++) { h ^= key.charCodeAt(i); h = Math.imul(h, 16777619); }
  h ^= h >>> 16; h = Math.imul(h, 0x7feb352d); h ^= h >>> 15; h = Math.imul(h, 0x846ca68b); h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
function driftSpecs(t: number, state: AutoState, specs: AutoSpec[], target: any, ctlMap: Record<string, any>, salt: string, refresh: boolean) {
  if (!state.on) return;
  if (state.jump) {
    // a new random value every `ms` of the run's clock, anywhere in the auto range
    const step = Math.floor((Math.max(0, t) * 1000) / Math.max(16, state.ms ?? 500));
    for (const s of specs) {
      const r = jump01(stage.seed, step, salt + s.k);
      if (s.color) target[s.k] = hslToHex(r, s.s!, s.l!);
      else target[s.k] = s.min! + (s.max! - s.min!) * r;
    }
    if (refresh) for (const s of specs) ctlMap[s.k]?.updateDisplay();
    return;
  }
  const tt = t * (0.012 * Math.pow(260, state.speed));
  for (const s of specs) {
    const seed = seedOf(salt + s.k);
    if (s.color) target[s.k] = hslToHex((wander(seed, tt * 0.6) + (seed % 360) / 360) % 1, s.s!, s.l!);
    else target[s.k] = s.min! + (s.max! - s.min!) * wander(seed, tt);
  }
  if (refresh) for (const s of specs) ctlMap[s.k]?.updateDisplay();
}
function applyAutoSlime(t: number) {
  const refresh = autoTick++ % 4 === 0;
  // only the parameters ticked 🎲 drift: the same toggles that decide what RANDOMISE changes
  for (const g of slimeAutoGroups) driftSpecs(t, g.state, g.specs.filter((sp) => randKeys.has(sp.k)), params, ctl, "", refresh);
}
// ---- left "about the model" panel · responsive toggles (no live-math here) ----
const panelBody = document.getElementById("panelbody")!;
const panelToggle = document.getElementById("paneltoggle")!;
const ctrlToggle = document.getElementById("ctrltoggle")!;
const caret = panelToggle.querySelector(".caret")!;
function setPanel(v: boolean) { panelBody.classList.toggle("hidden", !v); caret.textContent = v ? "▾" : "▸"; }
function setCtrl(v: boolean) { gui.domElement.style.display = v ? "" : "none"; }
panelToggle.addEventListener("click", () => setPanel(panelBody.classList.contains("hidden")));
ctrlToggle.addEventListener("click", () => setCtrl(gui.domElement.style.display === "none"));
if (window.innerWidth < 820) { setPanel(false); setCtrl(false); }

// ---- loop ----
let last = performance.now();
let frames = 0;
// the auto drift's clock, in seconds; held while stopped and set to the clip's
// end after a render, so the live view continues the rendered sequence
let liveT0 = performance.now() / 1000;
/**
 * The run's clock is a count of ticks, SIM_HZ a second, each one parameter
 * update + one step batch. The export (v2/render.ts) runs the same ticks, so
 * live and rendered are the same sequence: tick n has the same parameters, the
 * same pulses and the same steps either way. Live, the loop runs as many ticks
 * as the wall clock says are due (a slow frame runs several); when the GPU
 * cannot keep up even then, the clock slips and the run plays slower, but it
 * is still the same run. (One step batch per screen frame, as before, made a
 * slow frame rate grow less per second of drift than the export did.)
 */
let simTick = 0;
let lastPulse = 0;
/** The most ticks one frame may run to catch up before the clock slips instead. */
const MAX_CATCH = 4;
function resetClock() { simTick = 0; lastPulse = 0; autoTick = 0; lastLife = 0; }
// development only: lets a test stop the run on an exact tick, to compare live against an export
let stopAtTick = -1;
if (process.env.NODE_ENV === "development") {
  (window as unknown as Record<string, unknown>).__physarium = {
    tick: () => simTick, stopAt: (n: number) => { stopAtTick = n; },
    lag: () => ({ visLagMs, out: drumCtx ? (drumCtx.outputLatency || drumCtx.baseLatency) : null }),
    drums: (o: Partial<DrumState>) => { Object.assign(drums, o); drumMachine?.set(drums, metro.bpm); syncGui(); },
    metro: (o: Partial<MetroState>) => { Object.assign(metro, o); syncGui(); },
    set: (o: Partial<Params>) => { Object.assign(params, o); Object.assign(home, o); engine.setParams(params); syncGui(); },
    stage: (o: Partial<StageState>) => { Object.assign(stage, o); applyStage(); },
    life: (o: Partial<LifeState>) => { Object.assign(life, o); syncGui(); showLifeNote(); },
  };
}
function advanceEngine() { engine.advance(); }
function drawEngine() { engine.draw(); }
/** Start the run again. A new seed unless it is locked (or `reroll` is false),
 *  and the auto drift's clock back to 0, so the live view is the sequence the
 *  export renders. */
function restartSim(reroll = true) {
  if (reroll && !stage.lockSeed) stage.seed = newSeed();
  engine.seed = stage.seed;
  engine.reset();
  resetClock();
  liveT0 = performance.now() / 1000;
  beatInfo = { bar: 0, beat: 0 };
  liveSoundBar = -1; schedBar = -1;
  stageCtl.seed?.updateDisplay();
}
function stepParams(t: number) {
  applyAutoSlime(t);
  if (metro.on) {
    beatInfo = applyRemix(t, metro, stage.seed, home, metroKeys, params);
    if (autoTick % 4 === 0) for (const c of remixCtls) c.updateDisplay();
  }
  applyLife(t);
  engine.setParams(pumped(t));
  engine.setTime(t);
  applyTerrain(t);
  applyPulse(t);
  applyMotion(t);
}
/** Pulse number at time t: by the interval, or by the metronome's bar. 0 is the start's own spawn. */
function pulseIndex(t: number): number {
  return pulse.pulseSync ? Math.floor(Math.max(0, t) / barSeconds(metro)) : Math.floor((Math.max(0, t) * 1000) / Math.max(50, pulse.pulseMs));
}
function applyPulse(t: number) {
  const k = pulseIndex(t);
  // counted while off too, so switching it on waits for the next pulse instead of firing at once
  if (k <= lastPulse) { lastPulse = k; return; }
  lastPulse = k;
  const e = engine;
  if (!pulse.pulse) return;
  const seed = (Math.imul(stage.seed ^ 0x5bd1e995, 31) + Math.imul(k, 0x9e3779b1)) >>> 0;
  const kind = pulse.pulseRandom ? SPAWNS[(rng(seed ^ 0xa5a5a5)() * SPAWNS.length) | 0] : params.spawn;
  e.pulse(pulse.pulseStrength, kind, seed);
}
let curFps = 60;
let ticksRun = 0;
if (initSnap) applySnapshot(initSnap);
// The address bar always holds the whole current setup (#s=…): copy it at any
// moment and it opens exactly this, sound and all; a reload keeps it too.
// replaceState, so it neither fills the back button nor fires hashchange.
let lastLiveHash = "";
function syncUrl() {
  if (exporting) return;
  try {
    const h = "#s=" + encode(snapshot());
    if (h !== lastLiveHash) { lastLiveHash = h; history.replaceState(history.state, "", h); }
  } catch { /* leave the address as it is */ }
}
const urlTimer = window.setInterval(syncUrl, 1000);
setPlaying(true);
showStageControls();
showEstimate();
if (lastId?.startsWith("u-") && readSaved().some((x) => x.id === lastId)) versionSel.value = lastId;
{ const fid = hash.startsWith("f-") ? hash : lastId; if (fid?.startsWith("f-") && featuredSnap(fid)) versionSel.value = fid; }
// Fetch the published presets; a link or last session on one (#p-…) opens it when they arrive.
fetch("/api/physarium/presets", { cache: "no-store" })
  .then((r) => (r.ok ? r.json() : null))
  .then((j: { presets?: Published[] } | null) => {
    if (!j?.presets) return;
    const keep = versionSel.value;
    published = j.presets;
    populatePresets();
    const want = location.hash.startsWith("#p-") ? location.hash.slice(1) : lastId?.startsWith("p-") && !initSnap ? lastId : null;
    if (want && featuredSnap(want)) loadPreset(want);
    else versionSel.value = keep;
  })
  .catch(() => { /* the built-in list still stands */ });
commitHistory(); // the starting point
showPerf();
showMotionNote();
showSpeciesNote();
// Per-row toggles: 🎲 = RANDOMISE may change it, ♩ = the metronome remixes it.
// Two fixed slots on every row that has either, so the columns line up.
function flag(glyph: string, label: string, on: boolean, cls: string, toggle: (on: boolean) => void) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = `studio-flag ${cls}`;
  b.textContent = glyph;
  b.title = label;
  b.setAttribute("aria-label", label);
  const set = (v: boolean) => b.setAttribute("aria-pressed", String(v));
  set(on);
  b.addEventListener("click", (e) => { e.stopPropagation(); const v = b.getAttribute("aria-pressed") !== "true"; set(v); toggle(v); commitHistory(); });
  return { el: b, set };
}
const remixCtls = gui.controllersRecursive().filter((c) => c.object === params && REMIX_KEYS.has(c.property));
for (const c of gui.controllersRecursive().filter((c) => c.object === params && (REMIX_KEYS.has(c.property) || RAND_KEYS.includes(c.property)))) {
  const k = c.property, name = c._name ?? k;
  const wrap = document.createElement("span");
  wrap.className = "studio-flags";
  if (RAND_KEYS.includes(k)) {
    const f = flag("🎲", `RANDOMISE and auto-random change ${name}`, randKeys.has(k), "rand", (v) => { if (v) randKeys.add(k); else randKeys.delete(k); });
    randTicks.set(k, f); wrap.appendChild(f.el);
  } else wrap.appendChild(Object.assign(document.createElement("span"), { className: "studio-flag-gap" }));
  if (REMIX_KEYS.has(k)) {
    const f = flag("♩", `Metronome remixes ${name}`, metroKeys.has(k), "metro", (v) => { setTick(k, v); showMetroNote(); });
    ticks.set(k, f); wrap.appendChild(f.el);
  } else wrap.appendChild(Object.assign(document.createElement("span"), { className: "studio-flag-gap" }));
  c.domElement.classList.add("has-flags");
  c.domElement.appendChild(wrap);
}
showMetroNote();
// the beat, over the display
const beatEl = document.createElement("div");
beatEl.className = "studio-beat";
canvas.parentElement?.appendChild(beatEl);
let lastBeatKey = "";
function showBeat() {
  beatEl.hidden = !metro.on;
  if (!metro.on) return;
  const key = `${beatInfo.bar}:${beatInfo.beat}`;
  if (key === lastBeatKey) return;
  lastBeatKey = key;
  const dots = Array.from({ length: Math.min(metro.beats, 16) }, (_, i) => `<i class="${i === beatInfo.beat ? "now" : ""}${i === 0 ? " down" : ""}"></i>`).join("");
  beatEl.innerHTML = `<span>♩ ${metro.bpm}</span><span class="dots">${dots}</span><span>bar ${beatInfo.bar + 1}</span>`;
}
showBeat();
const detachTips = attachTips(gui, rootEl);

function loop(now: number) {
  if (__stopped) return;
  // a render owns the simulation while it runs
  if (exporting) { __rafId = requestAnimationFrame(loop); drawnTickWall = 0; return; }
  if (soundOnly) {
    // keep the run's clock and the beat moving, touch nothing on the GPU, and wake rarely
    if (playing) {
      const due = Math.floor((performance.now() / 1000 - liveT0) * SIM_HZ);
      if (due > simTick) { simTick = due; stepParams(simTick / SIM_HZ); }
    }
    showBeat();
    if (beatInfo.bar > liveSoundBar && beatInfo.bar <= schedBar) liveSoundBar = beatInfo.bar;
    if (metro.on && metro.soundEveryBar && biomeOn && playing && beatInfo.bar !== liveSoundBar) {
      liveSoundBar = beatInfo.bar; schedBar = beatInfo.bar; soundOnBar(beatInfo.bar);
    }
    if (playing) scheduleSoundBar(0.1);
    lifeFrame(simTick / SIM_HZ);
    fpsEl.textContent = "sound only · visuals paused";
    frames = 0; last = now; ticksRun = 0;
    __timer = window.setTimeout(() => { __rafId = requestAnimationFrame(loop); }, 50);
    return;
  }
  measureVisLag(now);
  engine.paused = !playing; // survives engine rebuilds (preset, size, algorithm)
  // a big stage that has run for a few seconds is not going to take the GPU down on load
  if (bigSince && performance.now() - bigSince > 4000) { localStorage.removeItem(BIG_KEY); bigSince = 0; }
  const w0 = performance.now();
  if (playing) {
    const due = Math.floor((w0 / 1000 - liveT0) * SIM_HZ) - simTick;
    // too far behind: run what a frame can and let the clock slip (the run slows, it does not change)
    if (due > MAX_CATCH) liveT0 += (due - MAX_CATCH) / SIM_HZ;
    for (let i = 0, n = Math.max(0, Math.min(MAX_CATCH, due)); i < n; i++) {
      if (stopAtTick >= 0 && simTick >= stopAtTick) { stopAtTick = -1; setPlaying(false); break; }
      stepParams(simTick / SIM_HZ);
      advanceEngine();
      simTick++; ticksRun++;
    }
  } else stepParams(Math.max(0, simTick - 1) / SIM_HZ); // stopped: edits still show, the clock holds
  drawEngine();
  // GPU budget: time the frame (finish waits for the GPU), then idle for the rest
  const share = gpuShare();
  let rest = 0;
  if (share < 1) { glOf()?.finish(); rest = (performance.now() - w0) * (1 / share - 1); }
  // the run time of the frame just drawn, to time the drums against it (not across a GPU rest: that delays the callback, not the frame)
  if (playing && rest <= 2 && simTick > 0) drawnTickWall = (liveT0 + (simTick - 1) / SIM_HZ) * 1000;
  showBeat();
  lifeFrame(simTick / SIM_HZ);
  // a bar booked ahead (scheduleSoundBar) plays by itself; this catches the rest
  // (bar 0 after RESTART, the toggle switched on mid-bar), then books the next
  // a bar already booked on the audio clock is playing by itself
  if (beatInfo.bar > liveSoundBar && beatInfo.bar <= schedBar) liveSoundBar = beatInfo.bar;
  if (metro.on && metro.soundEveryBar && biomeOn && playing && beatInfo.bar !== liveSoundBar) {
    liveSoundBar = beatInfo.bar;
    schedBar = beatInfo.bar;
    soundOnBar(beatInfo.bar);
  }
  if (playing) scheduleSoundBar(1 / Math.max(1, curFps));
  frames++;
  if (now - last > 500) {
    curFps = Math.round((frames * 1000) / (now - last));
    // how fast the run is going against real time (below 100%: the GPU cannot keep up, so it slows)
    const speed = playing ? (ticksRun * 1000) / (now - last) / SIM_HZ : 1;
    fpsEl.textContent = `${curFps} fps · ${(engine.agentCount() / 1e6).toFixed(2)}M cells${share < 1 ? ` · GPU ${Math.round(share * 100)}%` : ""}${speed < 0.95 ? ` · run at ${Math.round(speed * 100)}% speed` : ""}`;
    frames = 0; last = now; ticksRun = 0;
  }
  if (rest > 2) __timer = window.setTimeout(() => { __rafId = requestAnimationFrame(loop); }, Math.min(5000, rest));
  else __rafId = requestAnimationFrame(loop);
}
__rafId = requestAnimationFrame(loop);

  return () => { clearInterval(urlTimer); clearInterval(drumTimer); drumMachine?.dispose(); drumMachine = null; detachTips(); __stopped = true; cancelAnimationFrame(__rafId); clearTimeout(__timer); try { biome.setMuted(true); for (const b of [...fadingOut]) killVoice(b); suspendAudio(); } catch { /* no audio */ } };
}

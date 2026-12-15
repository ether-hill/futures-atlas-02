// Physarium engine. The studio plumbing (stage, seed, padding, pulse, dive,
// camera, terrain) is SMA Config V7's engine (../sma-config/v7/physarum.ts);
// the simulation and the render are Physarium's own (./shaders.ts). The terrain
// (./terrain.ts) is felt by the agents (gravity), moves the trail (flow), shades
// the flat view, and in 3D carries the finished picture draped over its mesh.
import { createProgram, createTarget, hexToRgb, getContext, type Target } from "../sma-config/engine/gl";
import { CAMERA_FRAG, type Camera } from "./camera";
import { FULLSCREEN_VERT, UPDATE_FRAG, DEPOSIT_VERT, DEPOSIT_FRAG, FIELD_FRAG, COMPOSE_FRAG, FINAL_FRAG } from "./shaders";
import { makeGenome, genomeKey, rng, type Genome } from "./genome";
import { TERRAIN_VERT, TERRAIN_FRAG, type Heightmap, type TerrainState, type TerrainCam } from "./terrain";
import type { Params, Spawn } from "./params";

export { rng };

export type StageEdge = "wrap" | "walls" | "open";
export type StageShapeKind = "rect" | "circle";
export interface StageSpec {
  w: number;
  h: number;
  edge: StageEdge;
  shape: StageShapeKind;
  surround: string;
  pad: number;
  seed: number;
}
const EDGE_CODE: Record<StageEdge, number> = { wrap: 0, walls: 1, open: 2 };
const LOOK_CODE: Record<Params["look"], number> = { glow: 0, relief: 1, microscope: 2, volume: 3, classic: 4, ramp: 5 };
const D2R = Math.PI / 180;
const MAX_SOURCES = 8;

export class Physarium {
  readonly gl: WebGL2RenderingContext;
  private W: number;
  private H: number;
  private edge: StageEdge;
  private shape: StageShapeKind;
  private surround: [number, number, number];
  private canvas: HTMLCanvasElement;
  pad = 0;
  seed: number;
  private rand: () => number = Math.random;
  private p: Params;

  private progUpdate: WebGLProgram;
  private progDeposit: WebGLProgram;
  private progField: WebGLProgram;
  private progCompose: WebGLProgram;
  private progFinal: WebGLProgram;
  private progCamera: WebGLProgram;
  private progFade: WebGLProgram;
  private progTerrain: WebGLProgram;
  // terrain: the heightmap (a 1×1 flat one when there is none), the drape the
  // finished picture is drawn into for the 3D view, and the mesh
  private heightTex: WebGLTexture;
  private hasTerrain = false;
  private gravity = 0;
  private flow = 0;
  private terrRelief = 0;
  private shade2D = 0;
  private sun: [number, number, number] = [0, 0, 1];
  private drape: Target | null = null;
  private viewDepth: WebGLRenderbuffer | null = null;
  private meshVao: WebGLVertexArrayObject | null = null;
  private meshBufs: WebGLBuffer[] = [];
  private meshKey = 0;
  private meshCount = 0;
  private meshNx = 2;
  private meshNy = 2;
  private look: { s: TerrainState; cam: TerrainCam } | null = null;
  private loc = new Map<WebGLProgram, Map<string, WebGLUniformLocation | null>>();

  private agentsA!: Target;
  private agentsB!: Target;
  private trailA!: Target;
  private trailB!: Target;
  /** The composed look at stage size, mipmapped for depth of field and bloom. */
  private img!: Target;
  private imgLevels = 1;
  private view: Target | null = null;
  private cam: Camera | null = null;
  private camTile = false;
  private dive = 0;
  private vao: WebGLVertexArrayObject;

  private genome: Genome;
  private gKey = "";
  private srcBuf = new Float32Array(MAX_SOURCES * 4);
  private srcN = 0;
  /** Steps since the run began: seeds the grain, so an export replays it too. */
  private steps = 0;

  paused = false;
  private mouseX = 0;
  private mouseY = 0;
  private mouseActive = false;
  private prevAgentTexW: number;
  private prevSpawn: Spawn;
  private prevSpecies: number;

  readonly is3D = false as const;

  constructor(canvas: HTMLCanvasElement, stage: StageSpec, params: Params) {
    const gl = getContext(canvas);
    this.gl = gl;
    this.W = Math.max(16, Math.round(stage.w));
    this.H = Math.max(16, Math.round(stage.h));
    this.shape = stage.shape;
    this.edge = stage.shape === "circle" && stage.edge === "wrap" ? "walls" : stage.edge;
    this.surround = hexToRgb(stage.surround);
    this.seed = stage.seed >>> 0;
    this.p = params;
    this.prevAgentTexW = params.agentTexW;
    this.prevSpawn = params.spawn;
    this.prevSpecies = params.species;
    this.canvas = canvas;
    this.setPadding(stage.pad);
    this.genome = makeGenome(params.genome, params.mutation);
    this.gKey = genomeKey(params.genome, params.mutation);

    this.progUpdate = createProgram(gl, FULLSCREEN_VERT, UPDATE_FRAG);
    this.progDeposit = createProgram(gl, DEPOSIT_VERT, DEPOSIT_FRAG);
    this.progField = createProgram(gl, FULLSCREEN_VERT, FIELD_FRAG);
    this.progCompose = createProgram(gl, FULLSCREEN_VERT, COMPOSE_FRAG);
    this.progFinal = createProgram(gl, FULLSCREEN_VERT, FINAL_FRAG);
    this.progCamera = createProgram(gl, FULLSCREEN_VERT, CAMERA_FRAG);
    this.progFade = createProgram(gl, FULLSCREEN_VERT, "#version 300 es\nprecision mediump float;\nout vec4 o;\nvoid main() { o = vec4(0.0); }");
    this.progTerrain = createProgram(gl, TERRAIN_VERT, TERRAIN_FRAG);
    this.heightTex = gl.createTexture()!;
    this.setTerrain(null);

    this.vao = gl.createVertexArray()!;
    this.initTargets();
    this.reset();
  }

  private initTargets() {
    const gl = this.gl;
    this.trailA = createTarget(gl, this.W, this.H, gl.RGBA16F, gl.HALF_FLOAT, null, gl.LINEAR);
    this.trailB = createTarget(gl, this.W, this.H, gl.RGBA16F, gl.HALF_FLOAT, null, gl.LINEAR);
    this.img = createTarget(gl, this.W, this.H, gl.RGBA16F, gl.HALF_FLOAT, null, gl.LINEAR);
    gl.bindTexture(gl.TEXTURE_2D, this.img.tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.bindTexture(gl.TEXTURE_2D, null);
    this.imgLevels = Math.floor(Math.log2(Math.max(this.W, this.H)));
  }

  private u(prog: WebGLProgram, name: string): WebGLUniformLocation | null {
    let m = this.loc.get(prog);
    if (!m) { m = new Map(); this.loc.set(prog, m); }
    if (!m.has(name)) m.set(name, this.gl.getUniformLocation(prog, name));
    return m.get(name)!;
  }

  // ------------------------------------------------------------ spawning

  /** One agent: x, y, heading, for species `sp`. y = 0 is the bottom of the stage. */
  private spawnOne(kind: Spawn, R: () => number, sp: number, nSpecies: number, clusters: [number, number][]): [number, number, number] {
    const W = this.W, H = this.H, m = Math.min(W, H), cx = W / 2, cy = H / 2;
    const circle = this.shape === "circle";
    const UP = Math.PI / 2, DOWN = -Math.PI / 2;
    const line = (y: number): number => {
      if (!circle) return 2 + R() * (W - 4);
      const r = m / 2 - 2, dy = y - cy, half = Math.sqrt(Math.max(0, r * r - dy * dy));
      return cx - half + R() * 2 * half;
    };
    const jitter = () => (R() - 0.5) * 0.6;
    if (kind === "colonies") {
      // one round colony per species, around the middle, each spraying towards the centre
      const n = Math.max(1, nSpecies);
      const a0 = n === 1 ? 0 : (sp / n) * Math.PI * 2 + Math.PI / 2;
      const off = n === 1 ? 0 : m * 0.27;
      const ccx = cx + Math.cos(a0) * off, ccy = cy + Math.sin(a0) * off;
      const rad = Math.sqrt(R()) * m * 0.11, t = R() * Math.PI * 2;
      const inward = n === 1 ? t : a0 + Math.PI + (R() - 0.5) * 1.6;
      return [ccx + Math.cos(t) * rad, ccy + Math.sin(t) * rad, inward];
    }
    if (kind === "clusters") {
      // scattered seeded blobs; each blob takes agents of every species, in its own mix
      const c = clusters[Math.floor(R() * clusters.length)];
      const rad = Math.sqrt(R()) * m * 0.045, t = R() * Math.PI * 2;
      return [c[0] + Math.cos(t) * rad, c[1] + Math.sin(t) * rad, t + jitter()];
    }
    if (kind === "center") {
      const rad = R() * m * 0.04, t = R() * Math.PI * 2;
      return [cx + Math.cos(t) * rad, cy + Math.sin(t) * rad, R() * Math.PI * 2];
    }
    if (kind === "ring") {
      const rad = m * 0.36, t = R() * Math.PI * 2;
      return [cx + Math.cos(t) * rad, cy + Math.sin(t) * rad, t + Math.PI + (R() - 0.5)];
    }
    if (kind === "ringOut") {
      const rad = m * 0.06, t = R() * Math.PI * 2;
      return [cx + Math.cos(t) * rad, cy + Math.sin(t) * rad, t + jitter() * 0.5];
    }
    if (kind === "horizon") {
      const y = cy + (R() - 0.5) * 2;
      return [line(y), y, (R() < 0.5 ? UP : DOWN) + jitter()];
    }
    if (kind === "top" || kind === "bottom") {
      const top = kind === "top";
      const edge = circle ? (m / 2 - 2) * 0.92 : H / 2 - 3;
      const y = cy + (top ? edge : -edge) + (R() - 0.5) * 2;
      return [line(y), y, (top ? DOWN : UP) + jitter()];
    }
    if (circle) {
      const rad = Math.sqrt(R()) * (m / 2 - 2), t = R() * Math.PI * 2;
      return [cx + Math.cos(t) * rad, cy + Math.sin(t) * rad, R() * Math.PI * 2];
    }
    return [R() * W, R() * H, R() * Math.PI * 2];
  }

  /** Blob centres for the "clusters" spawn, from the generator (so seeded). */
  private clusterCentres(R: () => number): [number, number][] {
    const n = 5 + Math.floor(R() * 6), m = Math.min(this.W, this.H), out: [number, number][] = [];
    for (let i = 0; i < n; i++) {
      if (this.shape === "circle") { const r = Math.sqrt(R()) * m * 0.38, t = R() * Math.PI * 2; out.push([this.W / 2 + Math.cos(t) * r, this.H / 2 + Math.sin(t) * r]); }
      else out.push([this.W * (0.1 + 0.8 * R()), this.H * (0.1 + 0.8 * R())]);
    }
    return out;
  }

  private spawnRange(kind: Spawn, R: () => number, first: number, count: number): Float32Array {
    const data = new Float32Array(count * 4);
    const species = Math.max(1, Math.min(3, Math.round(this.p.species)));
    const clusters = kind === "clusters" ? this.clusterCentres(R) : [];
    for (let j = 0; j < count; j++) {
      const sp = (first + j) % species;
      const [x, y, a] = this.spawnOne(kind, R, sp, species, clusters);
      data[j * 4] = x;
      data[j * 4 + 1] = y;
      data[j * 4 + 2] = a;
      data[j * 4 + 3] = sp;
    }
    return data;
  }

  /** A share of the agents respawned over the running network (SMA Config V4's pulse). */
  pulse(fraction: number, kind: Spawn, seed: number) {
    const gl = this.gl, w = this.p.agentTexW;
    if (fraction <= 0) return;
    const full = fraction >= 0.999;
    const rows = full ? w : Math.max(1, Math.min(w, Math.round(fraction * w)));
    this.fadeTrail(full ? 0 : 1 - fraction);
    const R = rng(seed);
    const row0 = Math.floor(R() * w);
    gl.bindTexture(gl.TEXTURE_2D, this.agentsA.tex);
    const first = Math.min(rows, w - row0);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, row0, w, first, gl.RGBA, gl.FLOAT, this.spawnRange(kind, R, row0 * w, first * w));
    if (rows > first) gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, w, rows - first, gl.RGBA, gl.FLOAT, this.spawnRange(kind, R, 0, (rows - first) * w));
    gl.bindTexture(gl.TEXTURE_2D, null);
  }

  /** Multiply the trails by `keep` (0 clears them); the food in alpha is left alone. */
  private fadeTrail(keep: number) {
    const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.trailA.fbo);
    gl.viewport(0, 0, this.W, this.H);
    gl.useProgram(this.progFade);
    gl.bindVertexArray(this.vao);
    gl.enable(gl.BLEND);
    gl.blendColor(0, 0, 0, Math.max(0, keep));
    gl.blendFuncSeparate(gl.ZERO, gl.CONSTANT_ALPHA, gl.ZERO, gl.ONE);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  reset() {
    const gl = this.gl;
    const w = this.p.agentTexW;
    if (this.agentsA) {
      for (const t of [this.agentsA, this.agentsB]) { gl.deleteTexture(t.tex); gl.deleteFramebuffer(t.fbo); }
    }
    this.rand = rng(this.seed);
    const data = this.spawnRange(this.p.spawn, this.rand, 0, w * w);
    this.agentsA = createTarget(gl, w, w, gl.RGBA32F, gl.FLOAT, data);
    this.agentsB = createTarget(gl, w, w, gl.RGBA32F, gl.FLOAT, null);
    // trails empty, food full
    for (const t of [this.trailA, this.trailB]) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, t.fbo);
      gl.viewport(0, 0, t.w, t.h);
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.steps = 0;
  }

  setParams(p: Params) {
    const reseed = p.agentTexW !== this.prevAgentTexW || p.spawn !== this.prevSpawn || p.species !== this.prevSpecies;
    this.p = p;
    this.prevAgentTexW = p.agentTexW;
    this.prevSpawn = p.spawn;
    this.prevSpecies = p.species;
    const k = genomeKey(p.genome, p.mutation);
    if (k !== this.gKey) { this.genome = makeGenome(p.genome, p.mutation); this.gKey = k; }
    if (reseed) this.reset();
  }

  setMouse(x: number, y: number, active: boolean) {
    this.mouseX = x; this.mouseY = y; this.mouseActive = active;
  }

  /**
   * The food sources at run time t: each lives `sourceLife` seconds, fading in
   * and out, staggered, and comes back somewhere new. A pure function of the
   * seed and t, so an export puts them in the same places at the same moments.
   */
  setTime(t: number) {
    const p = this.p, n = Math.max(0, Math.min(MAX_SOURCES, Math.round(p.sources)));
    const L = Math.max(2, p.sourceLife), m = Math.min(this.W, this.H);
    this.srcN = n;
    for (let i = 0; i < n; i++) {
      const ph = Math.max(0, t) / L + i / n, gen = Math.floor(ph), f = ph - gen;
      const R = rng(((this.seed ^ 0x2545f491) + Math.imul(i + 1, 0x9e3779b1) + Math.imul(gen + 1, 0x85ebca6b)) >>> 0);
      let x: number, y: number;
      if (this.shape === "circle") { const r = Math.sqrt(R()) * m * 0.4, a = R() * Math.PI * 2; x = this.W / 2 + Math.cos(a) * r; y = this.H / 2 + Math.sin(a) * r; }
      else { x = this.W * (0.08 + 0.84 * R()); y = this.H * (0.08 + 0.84 * R()); }
      const env = smooth(Math.min(1, f / 0.15)) * smooth(Math.min(1, (1 - f) / 0.3));
      this.srcBuf.set([x, y, env, 0], i * 4);
    }
  }

  private sourceUniforms(prog: WebGLProgram) {
    const gl = this.gl;
    gl.uniform4fv(this.u(prog, "uSrc"), this.srcBuf);
    gl.uniform1i(this.u(prog, "uSrcN"), this.srcN);
    gl.uniform1f(this.u(prog, "uSrcR"), Math.min(this.W, this.H) * 0.06);
  }

  private stageUniforms(prog: WebGLProgram) {
    const gl = this.gl;
    gl.uniform2f(this.u(prog, "uRes"), this.W, this.H);
    gl.uniform1i(this.u(prog, "uEdge"), EDGE_CODE[this.edge]);
    gl.uniform1i(this.u(prog, "uShape"), this.shape === "circle" ? 1 : 0);
  }

  private step() {
    const gl = this.gl;
    const p = this.p, g = this.genome;
    const W = this.W, H = this.H;
    const w = p.agentTexW;
    const dive = this.dive > 0 ? Math.pow(1 + this.dive, 1 / (60 * Math.max(1, p.stepsPerFrame))) : 1;
    gl.bindVertexArray(this.vao);

    // --- sense & move ---
    let pr = this.progUpdate;
    gl.useProgram(pr);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.agentsB.fbo);
    gl.viewport(0, 0, w, w);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.agentsA.tex);
    gl.uniform1i(this.u(pr, "uAgents"), 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.trailA.tex);
    gl.uniform1i(this.u(pr, "uTrail"), 1);
    this.stageUniforms(pr);
    gl.uniform1f(this.u(pr, "uSensorAngle"), p.sensorAngle * D2R);
    gl.uniform1f(this.u(pr, "uSensorDist"), p.sensorDist);
    gl.uniform1f(this.u(pr, "uTurnSpeed"), p.turnSpeed * D2R);
    gl.uniform1f(this.u(pr, "uStepSize"), p.stepSize);
    gl.uniform1f(this.u(pr, "uJitter"), p.jitter);
    gl.uniform1f(this.u(pr, "uFrame"), this.rand() * 1000);
    gl.uniform4fv(this.u(pr, "uSpec"), g.spec);
    gl.uniform4fv(this.u(pr, "uSpec2"), g.spec2);
    gl.uniform4fv(this.u(pr, "uRule"), g.rule);
    gl.uniform1f(this.u(pr, "uBehaviour"), Math.max(0, Math.min(1, p.behaviour)));
    gl.uniform1f(this.u(pr, "uSelfPull"), p.selfPull);
    // affinity rows: species s smells channel c with weight aff(s, c); its own channel is selfPull's
    const aff = new Float32Array([0, p.affAB, p.affCA, p.affAB, 0, p.affBC, p.affCA, p.affBC, 0]);
    gl.uniform3fv(this.u(pr, "uAff"), aff);
    gl.uniform1f(this.u(pr, "uFoodPull"), p.foodPull);
    gl.uniform1f(this.u(pr, "uSrcPull"), p.sourceStr);
    this.sourceUniforms(pr);
    gl.uniform2f(this.u(pr, "uMouse"), this.mouseX, this.mouseY);
    gl.uniform1f(this.u(pr, "uMouseStr"), this.mouseActive && p.mouseFood > 0 ? p.mouseFood : 0);
    gl.uniform1f(this.u(pr, "uMouseRad"), Math.max(1, p.foodRadius));
    gl.uniform1f(this.u(pr, "uDive"), dive);
    gl.uniform1f(this.u(pr, "uGravity"), this.hasTerrain ? this.gravity : 0);
    this.bindHeight(pr, 2);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // --- deposit (agentsB → trailA, additive into RGB only) ---
    pr = this.progDeposit;
    gl.useProgram(pr);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.trailA.fbo);
    gl.viewport(0, 0, W, H);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.agentsB.tex);
    gl.uniform1i(this.u(pr, "uAgents"), 0);
    // reading the food from the target being drawn into would be a feedback loop: read the other copy
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.trailB.tex);
    gl.uniform1i(this.u(pr, "uTrail"), 1);
    gl.uniform1f(this.u(pr, "uAgentTexW"), w);
    gl.uniform2f(this.u(pr, "uRes"), W, H);
    gl.uniform4fv(this.u(pr, "uSpec2"), g.spec2);
    gl.uniform1f(this.u(pr, "uDeposit"), p.deposit);
    gl.uniform1f(this.u(pr, "uFeed"), Math.max(0, Math.min(1, p.feedDeposit)));
    gl.drawArrays(gl.POINTS, 0, w * w);
    gl.disable(gl.BLEND);

    // --- diffuse, decay, food (trailA → trailB) ---
    pr = this.progField;
    gl.useProgram(pr);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.trailB.fbo);
    gl.viewport(0, 0, W, H);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.trailA.tex);
    gl.uniform1i(this.u(pr, "uTrail"), 0);
    this.stageUniforms(pr);
    gl.uniform1f(this.u(pr, "uDecay"), p.decay);
    gl.uniform1f(this.u(pr, "uDiffuse"), p.diffuse);
    gl.uniform1f(this.u(pr, "uFlux"), p.flux);
    gl.uniform1f(this.u(pr, "uEat"), p.foodEat);
    gl.uniform1f(this.u(pr, "uRegrow"), p.foodRegrow);
    gl.uniform1f(this.u(pr, "uDive"), dive);
    this.sourceUniforms(pr);
    gl.uniform1f(this.u(pr, "uFlow"), this.hasTerrain ? this.flow : 0);
    this.bindHeight(pr, 1);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    [this.agentsA, this.agentsB] = [this.agentsB, this.agentsA];
    [this.trailA, this.trailB] = [this.trailB, this.trailA];
    this.steps++;
  }

  /** One step batch (one 60 Hz tick of the run), no drawing. */
  advance() {
    if (!this.paused) for (let i = 0; i < this.p.stepsPerFrame; i++) this.step();
  }

  render() { this.advance(); this.draw(); }

  /** Draw the current state; the simulation does not move. */
  draw() {
    const gl = this.gl, p = this.p;
    const cam = this.cam;
    if (cam) this.ensureView();
    gl.bindVertexArray(this.vao);

    // 1. the look, at stage size
    let pr = this.progCompose;
    gl.useProgram(pr);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.img.fbo);
    gl.viewport(0, 0, this.W, this.H);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.trailA.tex);
    gl.uniform1i(this.u(pr, "uTrail"), 0);
    this.stageUniforms(pr);
    gl.uniform1i(this.u(pr, "uLook"), LOOK_CODE[p.look] ?? 1);
    gl.uniform3fv(this.u(pr, "uBg"), hexToRgb(p.bg));
    gl.uniform3fv(this.u(pr, "uC1"), hexToRgb(p.col1));
    gl.uniform3fv(this.u(pr, "uC2"), hexToRgb(p.col2));
    gl.uniform3fv(this.u(pr, "uC3"), hexToRgb(p.col3));
    gl.uniform3fv(this.u(pr, "uCore"), hexToRgb(p.core));
    gl.uniform3fv(this.u(pr, "uSurround"), this.surround);
    gl.uniform1f(this.u(pr, "uIntensity"), p.intensity);
    gl.uniform1f(this.u(pr, "uGamma"), p.gamma);
    gl.uniform1f(this.u(pr, "uRelief"), p.relief);
    gl.uniform1f(this.u(pr, "uShine"), p.shine);
    gl.uniform1f(this.u(pr, "uIri"), p.iridescence);
    gl.uniform1f(this.u(pr, "uOutline"), p.outline);
    gl.uniform1f(this.u(pr, "uSeams"), p.seams);
    gl.uniform1f(this.u(pr, "uTrace"), p.trace);
    gl.uniform1f(this.u(pr, "uOcc"), p.occlusion ?? 0);
    gl.uniform1f(this.u(pr, "uShadow"), p.shadow ?? 0);
    gl.uniform1f(this.u(pr, "uFuzz"), p.fuzz ?? 0);
    gl.uniform1f(this.u(pr, "uSss"), p.subsurface ?? 0);
    gl.uniform1f(this.u(pr, "uDof"), p.dof);
    gl.uniform1f(this.u(pr, "uFocusR"), p.focusRadius);
    gl.uniform1f(this.u(pr, "uFocusDepth"), p.focusDepth);
    gl.uniform2f(this.u(pr, "uFocus"), p.focusX, p.focusY);
    // the hillshade is for the flat view; in 3D the mesh does the shading
    const three = this.hasTerrain && !!this.look;
    gl.uniform1f(this.u(pr, "uShade"), this.hasTerrain && !three ? this.shade2D : 0);
    gl.uniform1f(this.u(pr, "uHRelief"), this.terrRelief);
    gl.uniform3fv(this.u(pr, "uSun"), this.sun);
    this.bindHeight(pr, 1);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindTexture(gl.TEXTURE_2D, this.img.tex);
    gl.generateMipmap(gl.TEXTURE_2D);

    // 2. lens and tone, onto the canvas (or the camera's view), inside the padding;
    //    in the 3D terrain view, into the drape at stage size instead
    if (three) {
      this.ensureDrape();
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.drape!.fbo);
      gl.viewport(0, 0, this.W, this.H);
    } else {
      gl.bindFramebuffer(gl.FRAMEBUFFER, cam ? this.view!.fbo : null);
      if (this.pad > 0) {
        gl.viewport(0, 0, this.canvas.width, this.canvas.height);
        gl.clearColor(this.surround[0], this.surround[1], this.surround[2], 1);
        gl.clear(gl.COLOR_BUFFER_BIT);
      }
      gl.viewport(this.pad, this.pad, this.W, this.H);
    }
    pr = this.progFinal;
    gl.useProgram(pr);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.img.tex);
    gl.uniform1i(this.u(pr, "uImg"), 0);
    gl.uniform2f(this.u(pr, "uRes"), this.W, this.H);
    gl.uniform1f(this.u(pr, "uBloom"), p.bloom);
    gl.uniform1f(this.u(pr, "uThr"), p.bloomThreshold);
    gl.uniform1f(this.u(pr, "uVig"), three ? 0 : p.vignette); // a vignette painted on the ground would read as a stain
    gl.uniform1f(this.u(pr, "uGrain"), p.grain);
    gl.uniform1f(this.u(pr, "uSat"), p.saturation);
    // the classic looks are SMA's display, which had no highlight shoulder
    gl.uniform1f(this.u(pr, "uTone"), p.look === "classic" || p.look === "ramp" ? 0 : 1);
    gl.uniform1f(this.u(pr, "uSeed"), (this.steps % 997) * 1.618);
    gl.uniform1f(this.u(pr, "uMaxLod"), this.imgLevels);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (three) { this.drawTerrain(cam); return; }
    if (cam) this.drawCamera(cam);
  }

  // ------------------------------------------------------------ terrain

  /** The heightmap the agents feel and the mesh is lifted by; null = flat. */
  setTerrain(hm: Heightmap | null) {
    const gl = this.gl;
    gl.bindTexture(gl.TEXTURE_2D, this.heightTex);
    if (hm) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, hm.w, hm.h, 0, gl.RGBA, gl.FLOAT, hm.data);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, 1, 1, 0, gl.RGBA, gl.FLOAT, new Float32Array(4));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    // a wrapping stage reads across the seam; otherwise the edge holds
    const wrap = this.edge === "wrap" && this.shape === "rect" ? gl.REPEAT : gl.CLAMP_TO_EDGE;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    gl.bindTexture(gl.TEXTURE_2D, null);
    this.hasTerrain = !!hm;
  }

  /** Gravity (downhill pull), flow (the trail runs down), relief (height, share of the long edge), hillshade of the flat view, and the sun. */
  setGravity(gravity: number, flow: number, relief: number, shade2D = 0, sunAz = 300, sunEl = 38) {
    this.gravity = gravity; this.flow = Math.max(0, flow); this.terrRelief = Math.max(0, relief);
    this.shade2D = Math.max(0, Math.min(1, shade2D));
    const a = sunAz * D2R, e = sunEl * D2R;
    this.sun = [Math.sin(a) * Math.cos(e), -Math.cos(a) * Math.cos(e), Math.sin(e)];
  }

  /** The 3D view for the next frames, or null to draw the stage flat (gravity still acts). */
  setTerrainView(look: { s: TerrainState; cam: TerrainCam } | null) { this.look = look; }

  /** World size of the stage, long edge 1. */
  private stageSize(): [number, number] {
    const L = Math.max(this.W, this.H);
    return [this.W / L, this.H / L];
  }

  private bindHeight(prog: WebGLProgram, unit: number) {
    const gl = this.gl, L = Math.max(this.W, this.H);
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, this.heightTex);
    gl.uniform1i(this.u(prog, "uHeight"), unit);
    // dh/du (per stage width) → rise over run in px: relief·L px of height over W px
    gl.uniform2f(this.u(prog, "uSlopeK"), (this.terrRelief * L) / this.W, (this.terrRelief * L) / this.H);
    gl.activeTexture(gl.TEXTURE0);
  }

  private ensureDrape() {
    const gl = this.gl;
    if (this.drape && this.drape.w === this.W && this.drape.h === this.H) return;
    if (this.drape) { gl.deleteTexture(this.drape.tex); gl.deleteFramebuffer(this.drape.fbo); }
    this.drape = createTarget(gl, this.W, this.H, gl.RGBA8, gl.UNSIGNED_BYTE, null, gl.LINEAR);
    gl.bindTexture(gl.TEXTURE_2D, this.drape.tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.generateMipmap(gl.TEXTURE_2D);
    // anisotropic filtering keeps the picture sharp on slopes seen at a glancing angle
    const ext = gl.getExtension("EXT_texture_filter_anisotropic");
    if (ext) gl.texParameterf(gl.TEXTURE_2D, ext.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT) as number));
  }

  /** A grid of cells across the long edge, in stage uv. */
  private ensureMesh(cells: number) {
    const gl = this.gl;
    const L = Math.max(this.W, this.H);
    const nx = Math.max(2, Math.round((cells * this.W) / L)), ny = Math.max(2, Math.round((cells * this.H) / L));
    const key = nx * 100000 + ny;
    if (this.meshVao && this.meshKey === key) return;
    this.disposeMesh();
    const pos = new Float32Array((nx + 1) * (ny + 1) * 2);
    for (let j = 0, k = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { pos[k++] = i / nx; pos[k++] = j / ny; }
    const idx = new Uint32Array(nx * ny * 6);
    for (let j = 0, k = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1;
      idx[k++] = a; idx[k++] = b; idx[k++] = d; idx[k++] = a; idx[k++] = d; idx[k++] = c;
    }
    const vao = gl.createVertexArray()!;
    gl.bindVertexArray(vao);
    const vb = gl.createBuffer()!, ib = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, pos, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    this.meshVao = vao; this.meshBufs = [vb, ib]; this.meshKey = key; this.meshCount = idx.length;
    this.meshNx = nx; this.meshNy = ny;
  }

  private disposeMesh() {
    const gl = this.gl;
    if (this.meshVao) gl.deleteVertexArray(this.meshVao);
    for (const b of this.meshBufs) gl.deleteBuffer(b);
    this.meshVao = null; this.meshBufs = []; this.meshKey = 0;
  }

  /** The drape (already drawn) over the mesh, seen by the orbit camera, over the whole canvas. */
  private drawTerrain(cam: Camera | null) {
    const gl = this.gl;
    const { s, cam: tc } = this.look!;
    gl.bindTexture(gl.TEXTURE_2D, this.drape!.tex);
    gl.generateMipmap(gl.TEXTURE_2D);
    this.ensureMesh(Math.max(8, Math.min(512, Math.round(s.meshDensity))));
    gl.bindFramebuffer(gl.FRAMEBUFFER, cam ? this.view!.fbo : null);
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    const sky = hexToRgb(s.sky);
    gl.clearColor(sky[0], sky[1], sky[2], 1);
    gl.clearDepth(1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    const pr = this.progTerrain;
    gl.useProgram(pr);
    gl.bindVertexArray(this.meshVao);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.heightTex);
    gl.uniform1i(this.u(pr, "uHeight"), 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.drape!.tex);
    gl.uniform1i(this.u(pr, "uDrape"), 1);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, this.trailA.tex);
    gl.uniform1i(this.u(pr, "uTrail"), 2);
    gl.activeTexture(gl.TEXTURE0);
    const [sx, sy] = this.stageSize();
    gl.uniformMatrix4fv(this.u(pr, "uMVP"), false, tc.mvp);
    gl.uniform2f(this.u(pr, "uSize"), sx, sy);
    gl.uniform1f(this.u(pr, "uRelief"), this.terrRelief);
    gl.uniform1i(this.u(pr, "uMode"), s.view === "mesh" ? 1 : s.view === "invisible" ? 2 : 0);
    gl.uniform1i(this.u(pr, "uCircle"), this.shape === "circle" ? 1 : 0);
    gl.uniform2f(this.u(pr, "uCells"), this.meshNx, this.meshNy);
    gl.uniform1i(this.u(pr, "uDiag"), s.diagonals ? 1 : 0);
    gl.uniform3fv(this.u(pr, "uSky"), sky);
    gl.uniform3fv(this.u(pr, "uWire"), hexToRgb(s.wire));
    gl.uniform1f(this.u(pr, "uWireOp"), s.wireOpacity);
    gl.uniform1f(this.u(pr, "uLit"), s.trailLit);
    gl.uniform1f(this.u(pr, "uHaze"), s.haze);
    gl.uniform3fv(this.u(pr, "uSun"), tc.sun);
    gl.uniform3fv(this.u(pr, "uEye"), tc.eye);
    gl.drawElements(gl.TRIANGLES, this.meshCount, gl.UNSIGNED_INT, 0);
    gl.disable(gl.DEPTH_TEST);
    gl.bindVertexArray(this.vao);
    if (cam) this.drawCamera(cam, sky);
  }

  /** SMA Config V4: zoom into the simulation itself, endlessly: `perSecond` growth (0 = off). */
  setDive(perSecond: number) { this.dive = Math.max(0, perSecond); }

  setCamera(cam: Camera | null, tile: boolean) {
    this.cam = cam;
    this.camTile = tile;
    if (!cam && this.view) { this.gl.deleteTexture(this.view.tex); this.gl.deleteFramebuffer(this.view.fbo); this.view = null; }
  }

  private ensureView() {
    const gl = this.gl, w = this.canvas.width, h = this.canvas.height;
    if (this.view && this.view.w === w && this.view.h === h) return;
    if (this.view) { gl.deleteTexture(this.view.tex); gl.deleteFramebuffer(this.view.fbo); }
    this.view = createTarget(gl, w, h, gl.RGBA8, gl.UNSIGNED_BYTE, null, gl.LINEAR);
    // the terrain is drawn into the view when the motion camera runs too, so it needs depth
    if (this.viewDepth) gl.deleteRenderbuffer(this.viewDepth);
    this.viewDepth = gl.createRenderbuffer()!;
    gl.bindRenderbuffer(gl.RENDERBUFFER, this.viewDepth);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.view.fbo);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, this.viewDepth);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.bindTexture(gl.TEXTURE_2D, this.view.tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
  }

  private drawCamera(cam: Camera, out?: [number, number, number]) {
    const gl = this.gl, pr = this.progCamera, v = this.view!;
    gl.bindTexture(gl.TEXTURE_2D, v.tex);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.useProgram(pr);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, v.tex);
    gl.uniform1i(this.u(pr, "uView"), 0);
    gl.uniform2f(this.u(pr, "uCanvas"), this.canvas.width, this.canvas.height);
    gl.uniformMatrix3fv(this.u(pr, "uR"), false, cam.R);
    gl.uniform3fv(this.u(pr, "uC"), cam.C);
    gl.uniform1f(this.u(pr, "uF"), cam.f);
    gl.uniform2fv(this.u(pr, "uSkew"), cam.skew);
    gl.uniform1i(this.u(pr, "uTile"), this.camTile ? 1 : 0);
    gl.uniform3fv(this.u(pr, "uOut"), out ?? (this.pad > 0 || this.shape === "circle" ? this.surround : hexToRgb(this.p.bg)));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  agentCount(): number { return this.p.agentTexW * this.p.agentTexW; }

  setSurround(hex: string) { this.surround = hexToRgb(hex); }

  setPadding(px: number) {
    this.pad = Math.max(0, Math.round(px));
    const w = this.W + 2 * this.pad, h = this.H + 2 * this.pad;
    if (this.canvas.width !== w) this.canvas.width = w;
    if (this.canvas.height !== h) this.canvas.height = h;
  }

  dispose() {
    const gl = this.gl;
    for (const t of [this.agentsA, this.agentsB, this.trailA, this.trailB, this.img]) { gl.deleteTexture(t.tex); gl.deleteFramebuffer(t.fbo); }
    this.setCamera(null, false);
    if (this.viewDepth) gl.deleteRenderbuffer(this.viewDepth);
    if (this.drape) { gl.deleteTexture(this.drape.tex); gl.deleteFramebuffer(this.drape.fbo); }
    this.disposeMesh();
    gl.deleteTexture(this.heightTex);
    for (const pr of [this.progUpdate, this.progDeposit, this.progField, this.progCompose, this.progFinal, this.progCamera, this.progFade, this.progTerrain]) gl.deleteProgram(pr);
    gl.deleteVertexArray(this.vao);
  }
}

const smooth = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };

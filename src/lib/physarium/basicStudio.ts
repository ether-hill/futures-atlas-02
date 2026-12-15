/**
 * Physarium Basic, mounted into the advanced studio's own layout: the same
 * stage, preset bar, top buttons, fps line and lil-gui "Controls" panel (with
 * the same ⓘ tips), so the two pages look alike and Basic simply has fewer,
 * gentler controls. What keeps it light is unchanged (see basic.ts): 65K
 * agents on a 640 px stage, no depth effects, at most two ticks a frame, half
 * the agents if it cannot hold 24 fps, and nothing drawn while off screen.
 */
import GUI from "lil-gui";
import { Physarium } from "./engine";
import type { Params } from "./params";
import { BASIC_AGENTS, BASIC_COLOURS, BASIC_PRESETS, BASIC_SIDE, KNOBS_DEFAULT, applyKnobs, lite, type BasicKnobs } from "./basic";
import { attachTips } from "./tips";

const SIM_HZ = 60;
const newSeed = () => Math.floor(Math.random() * 1_000_000_000);

const SCAFFOLD = `
<div class="studio-grid">
  <div class="studio-visual">
    <canvas data-b="canvas" width="${BASIC_SIDE}" height="${BASIC_SIDE}" role="img" aria-label="Physarium Basic, growing live"></canvas>
    <div class="studio-presetbar">
      <label for="phyb-preset">Preset</label>
      <select id="phyb-preset" data-b="preset" aria-label="Preset"></select>
    </div>
    <div class="studio-topctl">
      <button data-b="play" aria-pressed="false">❚❚ Pause</button>
      <button data-b="restart">Restart</button>
      <button data-b="surprise">Surprise me</button>
    </div>
    <div class="studio-fps" data-b="fps"></div>
    <div class="studio-fatal" data-b="fatal"></div>
  </div>
  <aside class="studio-side">
    <button class="studio-ctrltoggle" data-b="ctrltoggle" aria-label="Toggle controls">⚙ Controls</button>
    <div class="studio-controls" data-b="guihost"></div>
  </aside>
</div>`;

/** The settings in the advanced studio's share-link format (#s=…), so Basic can hand a setup over. */
function advancedLink(base: string, presetId: string, p: Params, seed: number) {
  const snap = { app: "physarium", ver: 1, v: presetId, p, stage: { shape: "square", aspect: "1:1", width: 1080, height: 1080, detail: 1024, edges: "wrap", surround: "#000000", padding: 0, seed, lockSeed: false } };
  const b = new TextEncoder().encode(JSON.stringify(snap));
  let bin = "";
  for (let i = 0; i < b.length; i += 8192) bin += String.fromCharCode(...b.subarray(i, i + 8192));
  return `${base}#s=${encodeURIComponent(btoa(bin))}`;
}

export function mountBasic(root: HTMLElement, studioHref: string): () => void {
  root.innerHTML = SCAFFOLD;
  const $ = <T extends HTMLElement>(k: string) => root.querySelector(`[data-b="${k}"]`) as T;
  const canvas = $<HTMLCanvasElement>("canvas");
  const presetSel = $<HTMLSelectElement>("preset");
  const playBtn = $<HTMLButtonElement>("play");
  const fpsEl = $<HTMLElement>("fps");

  // ---- state ----
  const state = { preset: BASIC_PRESETS[0]!.id, colour: "", draw: true };
  const knobs: BasicKnobs = { ...KNOBS_DEFAULT };
  let seed = newSeed();
  let tick = 0;
  let playing = true;
  let visible = true;
  let agents = BASIC_AGENTS;

  const basic = () => BASIC_PRESETS.find((b) => b.id === state.preset) ?? BASIC_PRESETS[0]!;
  /** the preset with your colour and sliders, at full size (what Advanced gets) */
  const fullParams = (): Params => {
    const style = state.colour ? BASIC_COLOURS.find((s) => s.id === state.colour) : null;
    return applyKnobs({ ...basic().preset.params, ...(style ? style.set : {}) } as Params, knobs);
  };
  /** …and scaled down to Basic's stage (what runs here) */
  const params = () => lite(fullParams(), agents);

  for (const b of BASIC_PRESETS) {
    const o = document.createElement("option");
    o.value = b.id; o.textContent = b.label; o.title = b.blurb;
    presetSel.appendChild(o);
  }

  // ---- engine ----
  let engine: Physarium | null = null;
  try {
    engine = new Physarium(canvas, { w: BASIC_SIDE, h: BASIC_SIDE, edge: "wrap", shape: "rect", surround: "#000000", pad: 0, seed }, params());
  } catch (e) {
    $<HTMLElement>("fatal").textContent = `This browser could not start WebGL2, which Physarium needs. (${(e as Error).message || e})`;
  }
  const push = () => engine?.setParams(params());
  const restart = (reseed = true) => {
    if (!engine) return;
    if (reseed) seed = newSeed();
    engine.seed = seed;
    engine.reset();
    tick = 0;
  };

  // ---- the panel: Advanced's look, Basic's controls ----
  const gui = new GUI({ title: "Controls", container: $<HTMLElement>("guihost") });
  const fShape = gui.addFolder("Shape it");
  const kSpeed = fShape.add(knobs, "speed", 0.5, 2, 0.01).name("speed").onChange(push);
  const kSize = fShape.add(knobs, "size", 0.5, 1.8, 0.01).name("pattern size").onChange(push);
  const kTrails = fShape.add(knobs, "trails", 0.4, 2.5, 0.01).name("trails").onChange(push);
  const kGlow = fShape.add(knobs, "glow", 0.4, 2, 0.01).name("brightness").onChange(push);
  const fCol = gui.addFolder("Colour");
  const colourOpts: Record<string, string> = { "the preset's own": "" };
  for (const s of BASIC_COLOURS) colourOpts[s.label.replace(/ \(.*\)$/, "")] = s.id;
  const kColour = fCol.add(state, "colour", colourOpts).name("colours").onChange(push);
  const fPlay = gui.addFolder("Play with it");
  fPlay.add(state, "draw").name("draw on it").onChange((v: boolean) => { if (!v) engine?.setMouse(0, 0, false); canvas.style.touchAction = v ? "none" : "pan-y"; });
  const actions = {
    save: () => {
      if (!engine) return;
      engine.draw(); // the drawing buffer is only readable in the same task as a draw
      const a = document.createElement("a");
      a.download = `physarium-basic-${state.preset}-seed${seed}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
    },
    advanced: () => { window.location.href = advancedLink(studioHref, basic().preset.id, fullParams(), seed); },
  };
  const fMore = gui.addFolder("Picture");
  fMore.add(actions, "save").name("⤓ save picture");
  fMore.add(actions, "advanced").name("open this in Advanced →");
  const note = document.createElement("div");
  note.className = "studio-exportnote";
  note.textContent = "Advanced has everything: sound, video export, terrain, camera moves and every setting. \"Open this in Advanced\" takes this picture's preset, sliders, colours and seed with it.";
  fMore.domElement.querySelector(".children")?.appendChild(note);
  const detachTips = attachTips(gui, root);

  const syncPanel = () => { for (const c of [kSpeed, kSize, kTrails, kGlow, kColour]) c.updateDisplay(); };
  const choose = (id: string) => {
    state.preset = id; state.colour = "";
    Object.assign(knobs, KNOBS_DEFAULT);
    presetSel.value = id;
    syncPanel(); push(); restart();
  };
  presetSel.addEventListener("change", () => choose(presetSel.value));

  // ---- top buttons ----
  const setPlaying = (v: boolean) => { playing = v; playBtn.textContent = v ? "❚❚ Pause" : "▶ Play"; playBtn.setAttribute("aria-pressed", String(!v)); };
  playBtn.addEventListener("click", () => setPlaying(!playing));
  $<HTMLButtonElement>("restart").addEventListener("click", () => restart());
  $<HTMLButtonElement>("surprise").addEventListener("click", () => {
    const b = BASIC_PRESETS[Math.floor(Math.random() * BASIC_PRESETS.length)]!;
    const r = (lo: number, hi: number) => +(lo + Math.random() * (hi - lo)).toFixed(2);
    state.preset = b.id; presetSel.value = b.id;
    state.colour = Math.random() < 0.4 ? BASIC_COLOURS[Math.floor(Math.random() * BASIC_COLOURS.length)]!.id : "";
    Object.assign(knobs, { speed: r(0.8, 1.5), size: r(0.7, 1.4), trails: r(0.7, 1.6), glow: r(0.8, 1.4) });
    syncPanel(); push(); restart();
  });

  // ---- phones: the panel folds away, as in Advanced ----
  const ctrlToggle = $<HTMLButtonElement>("ctrltoggle");
  const setCtrl = (v: boolean) => { gui.domElement.style.display = v ? "" : "none"; };
  ctrlToggle.addEventListener("click", () => setCtrl(gui.domElement.style.display === "none"));
  if (window.innerWidth < 820) setCtrl(false);

  // ---- touch: the cursor or a finger lays a scent the agents follow ----
  // the canvas is letterboxed (object-fit: contain), so map through the square it draws in
  const pointer = (ev: PointerEvent, active: boolean) => {
    if (!engine || !state.draw) return;
    const r = canvas.getBoundingClientRect();
    const s = Math.min(r.width, r.height);
    const x = ((ev.clientX - r.left - (r.width - s) / 2) / s) * BASIC_SIDE;
    const y = (1 - (ev.clientY - r.top - (r.height - s) / 2) / s) * BASIC_SIDE;
    engine.setMouse(x, y, active && x >= 0 && y >= 0 && x <= BASIC_SIDE && y <= BASIC_SIDE);
  };
  canvas.style.touchAction = "none";
  const onDown = (ev: PointerEvent) => { canvas.setPointerCapture(ev.pointerId); pointer(ev, true); };
  const onMove = (ev: PointerEvent) => { if (ev.buttons || ev.pointerType === "mouse") pointer(ev, ev.buttons > 0); };
  const onUp = (ev: PointerEvent) => pointer(ev, false);
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointerleave", onUp);

  // ---- loop: a fixed 60 Hz clock; a late frame runs at most two ticks ----
  let raf = 0, alive = true;
  let last = performance.now(), acc = 0, frames = 0, fpsT = last, slow = 0, light = false;
  const loop = (now: number) => {
    if (!alive) return;
    raf = requestAnimationFrame(loop);
    if (!engine) return;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (!visible) return;
    if (playing) {
      acc += dt * SIM_HZ;
      let n = Math.min(2, Math.floor(acc));
      acc = Math.min(acc - n, 1);
      if (n === 0 && acc > 0.5) n = 1;
      for (let i = 0; i < n; i++) { engine.setTime(tick / SIM_HZ); engine.advance(); tick++; }
    }
    engine.draw();
    frames++;
    if (now - fpsT > 1000) {
      const f = (frames * 1000) / (now - fpsT);
      frames = 0; fpsT = now;
      // three slow seconds in a row while playing: halve the agents, once
      slow = playing && f < 24 ? slow + 1 : 0;
      if (slow >= 3 && !light) { light = true; agents = 181; push(); } // 181² ≈ 32,761
      fpsEl.textContent = `${Math.round(f)} fps · ${light ? "33K agents (light mode)" : "65K agents"}`;
    }
  };
  raf = requestAnimationFrame(loop);

  // stop drawing while off screen or in a background tab
  const io = new IntersectionObserver(([en]) => { visible = !!en?.isIntersecting && !document.hidden; });
  io.observe(canvas);
  const onVis = () => { visible = !document.hidden; };
  document.addEventListener("visibilitychange", onVis);

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    io.disconnect();
    document.removeEventListener("visibilitychange", onVis);
    detachTips();
    gui.destroy();
    engine?.dispose();
    engine = null;
    root.innerHTML = "";
  };
}

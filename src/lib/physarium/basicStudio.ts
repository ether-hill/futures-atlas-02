/**
 * Physarium Basic, mounted into the advanced studio's own layout: the same
 * stage, preset bar, top buttons, fps line and lil-gui "Controls" panel (with
 * the same ⓘ tips), so the two pages look alike and Basic simply has fewer,
 * gentler controls.
 *
 * Live it stays light (basic.ts): 65K agents on a stage of about 640² in the
 * video's shape, no depth effects, at most two ticks a frame, half the agents
 * if it cannot hold 24 fps, nothing drawn while off screen.
 *
 * The video export is the real thing, not an upscale of that: a second engine
 * at the HD size with Advanced's default 262K agents, run from the same seed
 * through the shared exporter (sma-config/v2/render.ts), with the music
 * rendered offline (drums.ts) and laid under it. Everything that moves the
 * picture is a pure function of seed + run time (random life, the pump), so
 * the export replays the run.
 */
import GUI from "lil-gui";
import { Physarium } from "./engine";
import type { Params } from "./params";
import {
  BASIC_AGENTS, BASIC_COLOURS, BASIC_PRESETS, BASIC_SHAPES, KNOBS_DEFAULT,
  applyKnobs, fitStage, liteLook, randomLife, type BasicKnobs, type BasicShape,
} from "./basic";
import { attachTips } from "./tips";
import { DRUM_DEFAULTS, DRUM_STYLES, DrumMachine, kickLevel, renderDrumsOffline, stepTime, type DrumState } from "./drums";
import { aacDelay, advance } from "./aacDelay";
import { renderSequence } from "../sma-config/v2/render";
import { ensureAudio } from "@/lib/sma-config/instruments/shared";
import { preferLatency } from "@/lib/sma-config/audioCtx";

const SIM_HZ = 60;
const BEATS = 4;
const EXPORT_AGENTS = 512; // 262,144: Advanced's default
const EXPORT_FPS = 30;
const newSeed = () => Math.floor(Math.random() * 1_000_000_000);

const SCAFFOLD = `
<div class="studio-grid">
  <div class="studio-visual">
    <canvas data-b="canvas" role="img" aria-label="Physarium Basic, growing live"></canvas>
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

/** The settings in the advanced studio's share-link format (#s=…), so Basic can hand a setup over: shape, length and music too. */
function advancedLink(base: string, presetId: string, p: Params, seed: number, shape: BasicShape, seconds: number, drums: DrumState | null, bpm: number) {
  const sh = BASIC_SHAPES[shape];
  const snap = {
    app: "physarium", ver: 1, v: presetId, p,
    stage: { shape: shape === "square" ? "square" : "rectangle", aspect: shape === "wide" ? "16:9" : "9:16", width: sh.w, height: sh.h, detail: 1024, edges: "wrap", surround: "#000000", padding: 0, seed, lockSeed: false },
    exp: { size: Math.max(sh.w, sh.h), fps: "30", seconds, quality: 80 },
    ...(drums ? { drums, metro: { bpm, beats: BEATS } } : {}),
  };
  const b = new TextEncoder().encode(JSON.stringify(snap));
  let bin = "";
  for (let i = 0; i < b.length; i += 8192) bin += String.fromCharCode(...b.subarray(i, i + 8192));
  return `${base}#s=${encodeURIComponent(btoa(bin))}`;
}

export function mountBasic(root: HTMLElement, studioHref: string): () => void {
  preferLatency("playback"); // scheduled music only: a bigger buffer, so the sound does not break up
  root.innerHTML = SCAFFOLD;
  const $ = <T extends HTMLElement>(k: string) => root.querySelector(`[data-b="${k}"]`) as T;
  const canvas = $<HTMLCanvasElement>("canvas");
  const presetSel = $<HTMLSelectElement>("preset");
  const playBtn = $<HTMLButtonElement>("play");
  const fpsEl = $<HTMLElement>("fps");

  // ---- state ----
  const state = { preset: BASIC_PRESETS[0]!.id, colour: "", texture: "", species: 0, randomLife: false, wildness: 0.6, draw: true };
  const knobs: BasicKnobs = { ...KNOBS_DEFAULT };
  const music = { style: "off", tempo: 122, volume: 0.8, pump: 0.7 };
  const video = { shape: "square" as BasicShape, seconds: 15 };
  let seed = newSeed();
  let tick = 0;
  let playing = true;
  let visible = true;
  let exporting = false;
  let agents = BASIC_AGENTS;

  const basic = () => BASIC_PRESETS.find((b) => b.id === state.preset) ?? BASIC_PRESETS[0]!;
  /** The preset with your colours, texture, species and sliders, at full size (what Advanced and the export get). */
  const fullParams = (): Params => {
    const style = state.colour ? BASIC_COLOURS.find((s) => s.id === state.colour) : null;
    const p = { ...basic().preset.params, ...(style ? style.set : {}) } as Params;
    if (state.texture) p.look = state.texture as Params["look"];
    if (state.species) p.species = state.species;
    return applyKnobs(p, knobs);
  };
  const drumState = (): DrumState | null => {
    const s = DRUM_STYLES.find((d) => d.id === music.style);
    return s ? { ...DRUM_DEFAULTS, ...s.set, on: true, synthOn: true, volume: music.volume, pump: music.pump } : null;
  };
  /**
   * The parameters at run time t with the kick's level k: random life, then
   * the pump (a push in trail and brightness on each kick, a little stronger
   * than Advanced's so it reads on a small stage), then fitted to the stage.
   */
  const paramsAt = (t: number, k: number, w: number, h: number, agentsN: number, live: boolean): Params => {
    let p = fullParams();
    if (state.randomLife) p = randomLife(p, seed, t, state.wildness);
    if (k > 0.002) p = { ...p, deposit: p.deposit * (1 + 1.2 * k), intensity: p.intensity * (1 + 0.7 * k) };
    p = fitStage(p, agentsN, w, h, Math.min(w, h) / 1080);
    return live ? liteLook(p) : p;
  };
  const liveDims = () => { const s = BASIC_SHAPES[video.shape]; return { w: s.lw, h: s.lh }; };

  for (const b of BASIC_PRESETS) {
    const o = document.createElement("option");
    o.value = b.id; o.textContent = b.label; o.title = b.blurb;
    presetSel.appendChild(o);
  }

  // ---- engine (rebuilt when the shape changes) ----
  let engine: Physarium | null = null;
  const build = () => {
    engine?.dispose();
    engine = null;
    const { w, h } = liveDims();
    try {
      engine = new Physarium(canvas, { w, h, edge: "wrap", shape: "rect", surround: "#000000", pad: 0, seed }, paramsAt(0, 0, w, h, agents, true));
    } catch (e) {
      $<HTMLElement>("fatal").textContent = `This browser could not start WebGL2, which Physarium needs. (${(e as Error).message || e})`;
    }
    tick = 0;
  };
  build();
  const restart = (reseed = true) => {
    if (!engine) return;
    if (reseed) seed = newSeed();
    engine.seed = seed;
    engine.reset();
    tick = 0;
    restartMusic(); // the music is the run's too: step 0 with the run, from its seed
  };

  // ---- music: the drum machine and synth, live ----
  let ac: AudioContext | null = null;
  let dm: DrumMachine | null = null;
  let mT0 = 0; // audio-clock time of step 0
  let nextStep = 0;
  let musicTimer = 0;
  let musicStarting = false;
  const schedule = () => {
    const st = drumState();
    if (!ac || !dm || !st) return;
    while (mT0 + stepTime(nextStep, music.tempo, st.swing) < ac.currentTime + 0.15) {
      const at = mT0 + stepTime(nextStep, music.tempo, st.swing);
      if (at >= ac.currentTime - 0.01) dm.play(nextStep, at, st, seed, music.tempo, BEATS);
      nextStep++;
    }
  };
  const stopMusic = () => {
    clearInterval(musicTimer); musicTimer = 0;
    dm?.dispose(); dm = null;
  };
  const startMusic = async () => {
    const st = drumState();
    if (!st || dm || musicStarting || !playing || exporting) return;
    musicStarting = true;
    try { ac = await ensureAudio(); } finally { musicStarting = false; }
    if (dm || !drumState() || !playing || exporting) return;
    dm = new DrumMachine(ac, ac.destination);
    dm.set(st, music.tempo);
    mT0 = ac.currentTime + 0.12; nextStep = 0;
    musicTimer = window.setInterval(schedule, 25);
    schedule();
  };
  function restartMusic() { stopMusic(); void startMusic(); }
  /** Settings changed: keep the beat going from where it is. */
  const retuneMusic = () => {
    const st = drumState();
    if (!st) { stopMusic(); return; }
    if (!dm || !ac) { void startMusic(); return; }
    dm.set(st, music.tempo);
    mT0 = ac.currentTime + 0.05 - stepTime(nextStep, music.tempo, st.swing);
  };
  /** The kick heard right now (0..1), for the live pump: the music's own clock, less the speakers' latency, plus about a frame. */
  const liveKick = () => {
    const st = drumState();
    if (!ac || !dm || !st) return 0;
    // what is coming out of the speakers now, on the context's clock (smooth, where
    // currentTime moves in whole buffers); a frame (~16 ms) ahead, for the draw
    const o = ac.getOutputTimestamp?.();
    const heard = o && o.contextTime !== undefined && o.performanceTime
      ? o.contextTime + (performance.now() - o.performanceTime) / 1000
      : ac.currentTime - (ac.outputLatency || ac.baseLatency || 0);
    const t = heard - mT0 + 0.016;
    return kickLevel(t, st, seed, music.tempo, BEATS) * music.pump;
  };

  // ---- the panel: Advanced's look, Basic's controls ----
  const gui = new GUI({ title: "Controls", container: $<HTMLElement>("guihost") });
  const fShape = gui.addFolder("Shape it");
  const kSpeed = fShape.add(knobs, "speed", 0.5, 2, 0.01).name("speed");
  const kSize = fShape.add(knobs, "size", 0.5, 1.8, 0.01).name("pattern size");
  const kTrails = fShape.add(knobs, "trails", 0.4, 2.5, 0.01).name("trails");
  const kGlow = fShape.add(knobs, "glow", 0.4, 2, 0.01).name("brightness");

  const fCol = gui.addFolder("Colour");
  const colourOpts: Record<string, string> = { "the preset's own": "" };
  for (const s of BASIC_COLOURS) colourOpts[s.label.replace(/ \(.*\)$/, "")] = s.id;
  const kColour = fCol.add(state, "colour", colourOpts).name("colours");
  const kTexture = fCol.add(state, "texture", { "the preset's own": "", glow: "glow", "wet relief": "relief", microscope: "microscope" }).name("texture");

  const fLife = gui.addFolder("Life");
  const kSpecies = fLife.add(state, "species", { "the preset's own": 0, "1 species": 1, "2 species": 2, "3 species": 3 }).name("species");
  const kRandom = fLife.add(state, "randomLife").name("random life");
  const kWild = fLife.add(state, "wildness", 0.1, 1, 0.01).name("how wild");
  fLife.add(state, "draw").name("draw on it").onChange((v: boolean) => { if (!v) engine?.setMouse(0, 0, false); canvas.style.touchAction = v ? "none" : "pan-y"; });

  const fMusic = gui.addFolder("Music");
  const musicOpts: Record<string, string> = { off: "off" };
  for (const d of DRUM_STYLES) musicOpts[d.label] = d.id;
  fMusic.add(music, "style", musicOpts).name("music").onChange(() => { retuneMusic(); showMusic(); });
  fMusic.add(music, "tempo", 80, 160, 1).name("tempo (bpm)").onChange(retuneMusic);
  fMusic.add(music, "volume", 0, 1, 0.01).name("volume").onChange(retuneMusic);
  fMusic.add(music, "pump", 0, 1, 0.01).name("beat pumps the slime");
  const musicNote = document.createElement("div");
  musicNote.className = "studio-exportnote";
  fMusic.domElement.querySelector(".children")?.appendChild(musicNote);
  function showMusic() {
    musicNote.textContent = music.style === "off"
      ? "Pick a style to start the music. Drums and synth are generated from the run's seed, so every run plays its own track."
      : "Each kick pushes the trail and brightens it (\"beat pumps the slime\"). The video export carries the same track, in sync.";
  }
  showMusic();

  const fVideo = gui.addFolder("Video");
  const shapeOpts: Record<string, BasicShape> = {};
  for (const [k, v] of Object.entries(BASIC_SHAPES)) shapeOpts[v.label] = k as BasicShape;
  fVideo.add(video, "shape", shapeOpts).name("shape").onChange(() => { build(); restart(false); showVideo(); });
  fVideo.add(video, "seconds", 5, 60, 1).name("length (s)").onChange(() => showVideo());
  let renderAbort: AbortController | null = null;
  const vActions = { render: () => (renderAbort ? renderAbort.abort() : void exportVideo()) };
  const renderBtn = fVideo.add(vActions, "render").name("● render video");
  const videoNote = document.createElement("div");
  videoNote.className = "studio-exportnote";
  fVideo.domElement.querySelector(".children")?.appendChild(videoNote);
  function showVideo() {
    const s = BASIC_SHAPES[video.shape];
    videoNote.textContent = `MP4, ${s.w}×${s.h} at ${EXPORT_FPS} fps, ${video.seconds} s${music.style !== "off" ? ", with the music" : ""}. It replays this run from its start in full HD (four times the agents of the live view), so it takes a while: the bar shows how far it has got.`;
  }
  showVideo();

  const actions = {
    save: () => {
      if (!engine) return;
      engine.draw(); // the drawing buffer is only readable in the same task as a draw
      const a = document.createElement("a");
      a.download = `physarium-basic-${state.preset}-seed${seed}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
    },
    advanced: () => { window.location.href = advancedLink(studioHref, basic().preset.id, fullParams(), seed, video.shape, video.seconds, drumState(), music.tempo); },
  };
  const fMore = gui.addFolder("Picture");
  fMore.add(actions, "save").name("⤓ save picture");
  fMore.add(actions, "advanced").name("open this in Advanced →");
  const note = document.createElement("div");
  note.className = "studio-exportnote";
  note.textContent = "Advanced has everything: terrain, camera moves, the full drum machine and every setting. \"Open this in Advanced\" takes this picture's preset, sliders, colours and seed with it.";
  fMore.domElement.querySelector(".children")?.appendChild(note);
  const detachTips = attachTips(gui, root);

  const syncPanel = () => { for (const c of [kSpeed, kSize, kTrails, kGlow, kColour, kTexture, kSpecies, kRandom, kWild]) c.updateDisplay(); };
  const choose = (id: string) => {
    state.preset = id; state.colour = ""; state.texture = ""; state.species = 0;
    Object.assign(knobs, KNOBS_DEFAULT);
    presetSel.value = id;
    syncPanel(); restart();
  };
  presetSel.addEventListener("change", () => choose(presetSel.value));

  // ---- top buttons ----
  const setPlaying = (v: boolean) => {
    playing = v;
    playBtn.textContent = v ? "❚❚ Pause" : "▶ Play";
    playBtn.setAttribute("aria-pressed", String(!v));
    if (v) void startMusic(); else stopMusic();
  };
  playBtn.addEventListener("click", () => setPlaying(!playing));
  $<HTMLButtonElement>("restart").addEventListener("click", () => restart());
  $<HTMLButtonElement>("surprise").addEventListener("click", () => {
    const b = BASIC_PRESETS[Math.floor(Math.random() * BASIC_PRESETS.length)]!;
    const r = (lo: number, hi: number) => +(lo + Math.random() * (hi - lo)).toFixed(2);
    state.preset = b.id; presetSel.value = b.id;
    state.colour = Math.random() < 0.4 ? BASIC_COLOURS[Math.floor(Math.random() * BASIC_COLOURS.length)]!.id : "";
    state.texture = ""; state.species = 0;
    state.randomLife = Math.random() < 0.5;
    Object.assign(knobs, { speed: r(0.8, 1.5), size: r(0.7, 1.4), trails: r(0.7, 1.6), glow: r(0.8, 1.4) });
    syncPanel(); restart();
  });

  // ---- phones: the panel folds away, as in Advanced ----
  const ctrlToggle = $<HTMLButtonElement>("ctrltoggle");
  const setCtrl = (v: boolean) => { gui.domElement.style.display = v ? "" : "none"; };
  ctrlToggle.addEventListener("click", () => setCtrl(gui.domElement.style.display === "none"));
  if (window.innerWidth < 820) setCtrl(false);

  // ---- touch: the cursor or a finger lays a scent the agents follow ----
  // the canvas is letterboxed (object-fit: contain), so map through the box it draws in
  const pointer = (ev: PointerEvent, active: boolean) => {
    if (!engine || !state.draw || exporting) return;
    const { w, h } = liveDims();
    const r = canvas.getBoundingClientRect();
    const s = Math.min(r.width / w, r.height / h);
    const x = (ev.clientX - r.left - (r.width - w * s) / 2) / s;
    const y = h - (ev.clientY - r.top - (r.height - h * s) / 2) / s;
    engine.setMouse(x, y, active && x >= 0 && y >= 0 && x <= w && y <= h);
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
    if (!engine || exporting) return;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (!visible) return;
    if (playing) {
      acc += dt * SIM_HZ;
      let n = Math.min(2, Math.floor(acc));
      acc = Math.min(acc - n, 1);
      if (n === 0 && acc > 0.5) n = 1;
      const { w, h } = liveDims();
      const k = liveKick();
      for (let i = 0; i < n; i++) {
        engine.setParams(paramsAt(tick / SIM_HZ, k, w, h, agents, true));
        engine.setTime(tick / SIM_HZ);
        engine.advance();
        tick++;
      }
    }
    engine.draw();
    frames++;
    if (now - fpsT > 1000) {
      const f = (frames * 1000) / (now - fpsT);
      frames = 0; fpsT = now;
      // three slow seconds in a row while playing: halve the agents, once
      slow = playing && f < 24 ? slow + 1 : 0;
      if (slow >= 3 && !light) { light = true; agents = 181; } // 181² ≈ 32,761
      fpsEl.textContent = `${Math.round(f)} fps · ${light ? "33K agents (light mode)" : "65K agents"}`;
    }
  };
  raf = requestAnimationFrame(loop);

  // ---- video: the run again, from its seed, in HD, with the music ----
  async function exportVideo() {
    if (exporting) return;
    const sh = BASIC_SHAPES[video.shape];
    const W = sh.w, H = sh.h, seconds = video.seconds, runSeed = seed;
    const st = drumState();
    const tempo = music.tempo;
    exporting = true;
    stopMusic();
    engine?.setMouse(0, 0, false);
    renderAbort = new AbortController();
    renderBtn.name("■ cancel render (0%)");
    const out = document.createElement("canvas");
    let ex: Physarium | null = null;
    try {
      ex = new Physarium(out, { w: W, h: H, edge: "wrap", shape: "rect", surround: "#000000", pad: 0, seed: runSeed }, paramsAt(0, 0, W, H, EXPORT_AGENTS, false));
      const e = ex;
      const { blob } = await renderSequence(
        { width: W, height: H, fps: EXPORT_FPS, seconds, quality: 80 },
        {
          source: out,
          restart: () => { e.seed = runSeed; e.reset(); },
          tick: (t) => {
            const k = st ? kickLevel(t, st, runSeed, tempo, BEATS) * st.pump : 0;
            e.setParams(paramsAt(t, k, W, H, EXPORT_AGENTS, false));
            e.setTime(t);
            e.advance();
          },
          present: () => e.draw(),
          // the encoder primes the track with silence (aacDelay.ts): start the sound that much early
          audio: st ? async (secs) => advance(await renderDrumsOffline(st, runSeed, tempo, BEATS, secs), await aacDelay()) : null,
          frameAtStart: true,
          onProgress: (done, total) => {
            renderBtn.name(`■ cancel render (${Math.round((done / total) * 100)}%)`);
            fpsEl.textContent = `rendering frame ${done} / ${total}`;
          },
          signal: renderAbort.signal,
        },
      );
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `physarium-basic-${state.preset}-${video.shape}-${W}x${H}-seed${runSeed}.mp4`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      renderBtn.name("● render video");
    } catch (err) {
      const cancelled = (err as Error).name === "AbortError";
      if (!cancelled) console.error("render failed", err);
      renderBtn.name(cancelled ? "● render cancelled" : `● render failed: ${((err as Error).message || "see console").slice(0, 60)}`);
      setTimeout(() => renderBtn.name("● render video"), cancelled ? 2500 : 6000);
    }
    ex?.dispose();
    renderAbort = null;
    exporting = false;
    fpsEl.textContent = "";
    last = performance.now();
    void startMusic();
  }

  // stop drawing while off screen or in a background tab
  const io = new IntersectionObserver(([en]) => { visible = !!en?.isIntersecting && !document.hidden; });
  io.observe(canvas);
  const onVis = () => { visible = !document.hidden; };
  document.addEventListener("visibilitychange", onVis);

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    renderAbort?.abort();
    stopMusic();
    io.disconnect();
    document.removeEventListener("visibilitychange", onVis);
    detachTips();
    gui.destroy();
    engine?.dispose();
    engine = null;
    root.innerHTML = "";
  };
}

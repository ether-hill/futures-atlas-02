"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Params } from "@/lib/physaria/params";
import { BASIC_COLOURS, BASIC_PRESETS, BASIC_SIDE, BASIC_AGENTS, KNOBS_DEFAULT, applyKnobs, lite, type BasicKnobs } from "@/lib/physaria/basic";
import { PHY_STUDIO } from "@/data/physaria/meta";

type Engine = import("@/lib/physaria/engine").Physaria;

const SIM_HZ = 60;
const newSeed = () => Math.floor(Math.random() * 1_000_000_000);

const KNOBS: { key: keyof BasicKnobs; label: string; lo: string; hi: string; min: number; max: number }[] = [
  { key: "speed", label: "Speed", lo: "slow", hi: "fast", min: 0.5, max: 2 },
  { key: "size", label: "Pattern size", lo: "fine", hi: "wide", min: 0.5, max: 1.8 },
  { key: "trails", label: "Trails", lo: "short", hi: "long", min: 0.4, max: 2.5 },
  { key: "glow", label: "Brightness", lo: "dim", hi: "bright", min: 0.4, max: 2 },
];

/** The settings in the advanced studio's share-link format (#s=…), so Basic can hand a setup over. */
function advancedLink(presetId: string, p: Params, seed: number) {
  const snap = { app: "physaria", ver: 1, v: presetId, p, stage: { shape: "square", aspect: "1:1", width: 1080, height: 1080, detail: 1024, edges: "wrap", surround: "#000000", padding: 0, seed, lockSeed: false } };
  const b = new TextEncoder().encode(JSON.stringify(snap));
  let bin = "";
  for (let i = 0; i < b.length; i += 8192) bin += String.fromCharCode(...b.subarray(i, i + 8192));
  return `${PHY_STUDIO}#s=${encodeURIComponent(btoa(bin))}`;
}

/**
 * Physaria Basic: one canvas, a dozen light presets, four sliders, colour
 * swatches and touch. The engine is the advanced studio's (lib/physaria/engine)
 * driven at a fixed 60 Hz clock; a late frame runs at most two ticks, so a slow
 * machine slows the growth down instead of piling up work. If it still cannot
 * keep 24 fps it halves the agents once ("light mode").
 */
export function PhysariaBasic() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<Engine | null>(null);
  const [presetId, setPresetId] = useState(BASIC_PRESETS[0]!.id);
  const [colour, setColour] = useState<string>("");
  const [knobs, setKnobs] = useState<BasicKnobs>(KNOBS_DEFAULT);
  const [playing, setPlaying] = useState(true);
  const [touch, setTouch] = useState(true);
  const [fps, setFps] = useState(0);
  const [lightMode, setLightMode] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);
  const seedRef = useRef(newSeed());
  const tickRef = useRef(0);
  const playingRef = useRef(true);
  const visibleRef = useRef(true);
  const agentsRef = useRef(BASIC_AGENTS);

  // the preset with your colour and sliders, at full size (what Advanced gets)…
  const fullParams = useCallback((): Params => {
    const bp = BASIC_PRESETS.find((b) => b.id === presetId) ?? BASIC_PRESETS[0]!;
    const style = colour ? BASIC_COLOURS.find((s) => s.id === colour) : null;
    return applyKnobs({ ...bp.preset.params, ...(style ? style.set : {}) } as Params, knobs);
  }, [presetId, colour, knobs]);
  // …and scaled down to Basic's stage (what runs here)
  const params = useCallback((): Params => lite(fullParams(), agentsRef.current), [fullParams]);
  const paramsRef = useRef(params);
  paramsRef.current = params;

  // the engine and the loop, once
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let raf = 0, alive = true;
    let last = performance.now(), acc = 0, frames = 0, fpsT = last, slow = 0;
    import("@/lib/physaria/engine")
      .then(({ Physaria }) => {
        if (!alive) return;
        try {
          engineRef.current = new Physaria(canvas, { w: BASIC_SIDE, h: BASIC_SIDE, edge: "wrap", shape: "rect", surround: "#000000", pad: 0, seed: seedRef.current }, paramsRef.current());
        } catch (e) {
          setFailed((e as Error).message || "WebGL2 is not available");
          return;
        }
        const loop = (now: number) => {
          if (!alive) return;
          raf = requestAnimationFrame(loop);
          const e = engineRef.current;
          if (!e) return;
          const dt = Math.min(0.1, (now - last) / 1000);
          last = now;
          if (!visibleRef.current) return;
          if (playingRef.current) {
            acc += dt * SIM_HZ;
            let n = Math.min(2, Math.floor(acc));
            acc = Math.min(acc - n, 1);
            if (n === 0 && acc > 0.5) n = 1;
            for (let i = 0; i < n; i++) {
              e.setTime(tickRef.current / SIM_HZ);
              e.advance();
              tickRef.current++;
            }
          }
          e.draw();
          frames++;
          if (now - fpsT > 1000) {
            const f = (frames * 1000) / (now - fpsT);
            setFps(Math.round(f));
            frames = 0; fpsT = now;
            // three slow seconds in a row while playing: halve the agents, once
            slow = playingRef.current && f < 24 ? slow + 1 : 0;
            if (slow >= 3 && agentsRef.current === BASIC_AGENTS) {
              agentsRef.current = 181; // 181² ≈ 32,761
              setLightMode(true);
              e.setParams(paramsRef.current());
            }
          }
        };
        raf = requestAnimationFrame(loop);
      })
      .catch((err) => setFailed(String(err)));
    // stop drawing while off screen or in a background tab
    const io = new IntersectionObserver(([en]) => { visibleRef.current = !!en?.isIntersecting && !document.hidden; });
    io.observe(canvas);
    const onVis = () => { visibleRef.current = !document.hidden; };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, []);

  // settings → engine
  useEffect(() => { engineRef.current?.setParams(params()); }, [params]);
  useEffect(() => { playingRef.current = playing; }, [playing]);

  const restart = (reseed = true) => {
    const e = engineRef.current;
    if (!e) return;
    if (reseed) seedRef.current = newSeed();
    e.seed = seedRef.current;
    e.reset();
    tickRef.current = 0;
  };
  const choosePreset = (id: string) => {
    setPresetId(id);
    setColour("");
    setKnobs(KNOBS_DEFAULT);
    // the new settings reach the engine in the effect above; restart after it
    requestAnimationFrame(() => restart());
  };
  const surprise = () => {
    const b = BASIC_PRESETS[Math.floor(Math.random() * BASIC_PRESETS.length)]!;
    const r = (lo: number, hi: number) => +(lo + Math.random() * (hi - lo)).toFixed(2);
    setPresetId(b.id);
    setColour(Math.random() < 0.4 ? BASIC_COLOURS[Math.floor(Math.random() * BASIC_COLOURS.length)]!.id : "");
    setKnobs({ speed: r(0.8, 1.5), size: r(0.7, 1.4), trails: r(0.7, 1.6), glow: r(0.8, 1.4) });
    requestAnimationFrame(() => restart());
  };
  const savePng = () => {
    const c = canvasRef.current, e = engineRef.current;
    if (!c || !e) return;
    e.draw(); // the drawing buffer is only readable in the same task as a draw
    const a = document.createElement("a");
    a.download = `physaria-basic-${presetId}-seed${seedRef.current}.png`;
    a.href = c.toDataURL("image/png");
    a.click();
  };

  // touch: the cursor or a finger lays a scent the agents follow (y = 0 is the bottom)
  const pointer = (ev: React.PointerEvent<HTMLCanvasElement>, active: boolean) => {
    const e = engineRef.current;
    if (!e || !touch) return;
    const r = ev.currentTarget.getBoundingClientRect();
    const x = ((ev.clientX - r.left) / r.width) * BASIC_SIDE;
    const y = (1 - (ev.clientY - r.top) / r.height) * BASIC_SIDE;
    e.setMouse(x, y, active);
  };

  const bp = BASIC_PRESETS.find((b) => b.id === presetId) ?? BASIC_PRESETS[0]!;

  return (
    <div className="phyb">
      <div className="phyb-stage">
        <canvas
          ref={canvasRef}
          className="phyb-canvas"
          width={BASIC_SIDE}
          height={BASIC_SIDE}
          aria-label={`Physaria: ${bp.label}, growing live`}
          role="img"
          onPointerDown={(ev) => { ev.currentTarget.setPointerCapture(ev.pointerId); pointer(ev, true); }}
          onPointerMove={(ev) => { if (ev.buttons || ev.pointerType === "mouse") pointer(ev, ev.buttons > 0); }}
          onPointerUp={(ev) => pointer(ev, false)}
          onPointerLeave={(ev) => pointer(ev, false)}
          style={{ touchAction: touch ? "none" : "auto" }}
        />
        {failed && <p className="phyb-fail">This browser could not start WebGL2, which Physaria needs. ({failed})</p>}
        <div className="phyb-bar">
          <button type="button" className="phyb-btn" onClick={() => setPlaying((v) => !v)} aria-pressed={!playing}>
            {playing ? "❚❚ Pause" : "▶ Play"}
          </button>
          <button type="button" className="phyb-btn" onClick={() => restart()}>↻ Restart</button>
          <button type="button" className="phyb-btn" onClick={surprise}>🎲 Surprise me</button>
          <button type="button" className="phyb-btn" onClick={savePng}>⤓ Save picture</button>
          <span className="phyb-fps" aria-live="off">
            {fps ? `${fps} fps` : ""}{lightMode ? " · light mode" : ""} · {lightMode ? "33K" : "65K"} agents
          </span>
        </div>
      </div>

      <aside className="phyb-side" aria-label="Basic controls">
        <section>
          <h2 className="phyb-h">1. Pick a starting point</h2>
          <ul className="phyb-presets">
            {BASIC_PRESETS.map((b) => {
              const p = b.preset.params;
              return (
                <li key={b.id}>
                  <button type="button" className="phyb-preset" aria-pressed={b.id === presetId} onClick={() => choosePreset(b.id)} title={b.blurb}>
                    <span className="phyb-swatch" aria-hidden="true" style={{ background: `radial-gradient(circle at 35% 40%, ${p.col1} 0 18%, transparent 19%), radial-gradient(circle at 65% 60%, ${p.species > 1 ? p.col2 : p.core} 0 14%, transparent 15%), ${p.bg}` }} />
                    <span className="phyb-preset__label">{b.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="phyb-blurb">{bp.blurb}</p>
        </section>

        <section>
          <h2 className="phyb-h">2. Shape it</h2>
          {KNOBS.map((k) => (
            <label key={k.key} className="phyb-knob">
              <span className="phyb-knob__label">{k.label}</span>
              <input
                type="range"
                min={k.min}
                max={k.max}
                step={0.01}
                value={knobs[k.key]}
                onChange={(ev) => setKnobs((s) => ({ ...s, [k.key]: Number(ev.target.value) }))}
              />
              <span className="phyb-knob__ends" aria-hidden="true"><span>{k.lo}</span><span>{k.hi}</span></span>
            </label>
          ))}
        </section>

        <section>
          <h2 className="phyb-h">3. Colour</h2>
          <div className="phyb-colours" role="radiogroup" aria-label="Colours">
            <button type="button" role="radio" aria-checked={colour === ""} className="phyb-colour" onClick={() => setColour("")} title="The preset's own">
              <span className="phyb-swatch phyb-swatch--own" aria-hidden="true" />
              <span>Own</span>
            </button>
            {BASIC_COLOURS.map((s) => (
              <button key={s.id} type="button" role="radio" aria-checked={colour === s.id} className="phyb-colour" onClick={() => setColour(s.id)} title={s.label}>
                <span className="phyb-swatch" aria-hidden="true" style={{ background: `linear-gradient(135deg, ${s.set.col1} 0 33%, ${s.set.col2} 33% 66%, ${s.set.bg} 66%)` }} />
                <span>{s.label.replace(/ \(.*\)$/, "")}</span>
              </button>
            ))}
          </div>
        </section>

        <section>
          <h2 className="phyb-h">4. Play with it</h2>
          <label className="phyb-toggle">
            <input type="checkbox" checked={touch} onChange={(ev) => { setTouch(ev.target.checked); if (!ev.target.checked) engineRef.current?.setMouse(0, 0, false); }} />
            <span>Draw on it: press and drag on the picture and the slime follows.</span>
          </label>
        </section>

        <div className="phyb-adv">
          <p>Want everything? Sound, video export, terrain, camera moves and 248 controls.</p>
          <a
            className="phy-button phy-button--ghost"
            href={PHY_STUDIO}
            // built on click: the link carries the run's seed, which the server cannot know
            onClick={(ev) => { ev.preventDefault(); window.location.href = advancedLink(bp.preset.id, fullParams(), seedRef.current); }}
          >
            Open this in Advanced →
          </a>
        </div>
      </aside>
    </div>
  );
}

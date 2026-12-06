"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

/**
 * SMA Config — Frond Studio's Jones-agent slime-mould studio. This is its
 * SmaConfig.tsx and the StudioShell master template it renders through, merged
 * into one component: the header, the scaffold (studio classes + the engine's
 * own ids, which the engine reads by id at import) and the About copy are
 * upstream's, verbatim. Styles: app/(atlas)/sma-config/sma-config.css.
 */
const SCAFFOLD = `
<div class="studio-grid">
  <div class="studio-visual">
    <canvas id="gl"></canvas>
    <div id="presetbar" class="studio-presetbar">
      <label id="algolabel" class="studio-hide">Algorithm</label>
      <select id="algorithm" class="studio-hide" aria-label="Algorithm"></select>
      <label id="presetlabel">Preset</label>
      <select id="version" aria-label="Preset"></select>
    </div>
    <div id="topctl" class="studio-topctl"><button id="p3-restart">RESTART</button><button id="p3-rand">RANDOMISE</button></div>
    <div id="fps" class="studio-fps"></div>
    <div id="fatal" class="studio-fatal"></div>
  </div>
  <aside class="studio-side">
    <button id="ctrltoggle" class="studio-ctrltoggle" aria-label="Toggle controls">⚙ Controls</button>
    <div id="guihost" class="studio-controls"></div>
  </aside>
</div>
<section id="insight" class="studio-about" aria-label="About the Jones agent model">
  <button id="paneltoggle" class="studio-paneltoggle"><span>About · The Jones model</span><span class="caret">▾</span></button>
  <div id="panelbody" class="studio-panelbody">
    <p id="blurb" class="studio-hide"></p>
    <div id="p3desc" class="studio-about-body">
      <p class="studio-about-lead">The <b>Jones Agent Model</b> (Jeff Jones, 2010) is a bio-inspired multi-agent algorithm that simulates the foraging and network-forming behaviour of the slime mould <i>Physarum polycephalum</i> through <b>stigmergy</b>: indirect coordination via the environment.</p>
      <div class="studio-about-cols">
        <div>
          <h4>How it works</h4>
          <ul>
            <li><b>Agent layer</b> — thousands of agents move through the grid, each sensing three points ahead (left, centre, right).</li>
            <li><b>Trail map</b> — agents deposit a chemical trail and steer toward the highest concentration.</li>
            <li><b>Diffuse &amp; decay</b> — the trail blurs and fades, so pathways adapt, merge or collapse.</li>
          </ul>
        </div>
        <div>
          <h4>Emergent properties</h4>
          <ul>
            <li><b>Network minimisation</b> — inefficient branches are pruned, leaving efficient transport networks.</li>
            <li><b>Adaptation</b> — blocked paths reroute; decentralised resilience.</li>
            <li><b>Pattern formation</b> — labyrinths, reticulated networks and fanning search fronts.</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>
`;

// V1 is the verbatim Frond engine; V2 is its fork with ten more presets and an
// offline video render; V3 adds the stage, the seed and saved presets.
const LOAD = {
  v1: async () => { const m = await import("@/lib/sma-config/engine/playground3"); return () => m.mount(); },
  v2: async () => { const m = await import("@/lib/sma-config/v2/playground"); return () => m.mount(); },
  v3: async () => { const m = await import("@/lib/sma-config/v3/playground"); return () => m.mount(); },
  v4: async () => { const m = await import("@/lib/sma-config/v4/playground"); return () => m.mount(); },
  v5: async () => { const m = await import("@/lib/sma-config/v5/playground"); return () => m.mount(); },
};

const INTRO = {
  v1: "An advanced real-time GPU studio for the Jones (2010) agent-based Physarum slime-mould model. Sculpt sensing, deposition, diffusion and colour live. RANDOMISE rolls a fresh configuration, RESTART reseeds the field.",
  v2: "The same real-time GPU studio for the Jones (2010) agent-based Physarum slime-mould model, with fifteen presets: the original five and ten bred from them. Sculpt sensing, deposition, diffusion and colour live. RANDOMISE rolls a fresh configuration, RESTART reseeds the field.",
  v3: "The same studio, with a stage: choose the shape the slime mould grows in (square, rectangle, circle or exact pixel dimensions) and whether its edges wrap or wall it in. Every run has a seed, so it can be replayed exactly, and any setup, sound and render settings included, can be saved as a preset.",
  v4: "V3 with a camera: rotate, zoom, dolly, pan, tilt and skew the whole stage, each at its own speed, while the slime mould grows underneath. The motion runs on the same clock as the simulation, so a video export replays it frame for frame.",
  v5: "V4 made self-producing: agents carry energy, feed on the network they build, divide where it is rich and starve where it is not, and the starving ones lay a membrane that walls the colony in. And a sphere: the slime mould grows over a globe with no edge at all.",
};

type Version = "v1" | "v2" | "v3" | "v4" | "v5";
const TITLE: Record<Version, string> = { v1: "SMA Config", v2: "SMA Config V2", v3: "SMA Config V3", v4: "SMA Config V4", v5: "SMA Config V5" };

export function SmaConfig({ version = "v1" }: { version?: Version }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    root.innerHTML = SCAFFOLD;
    let teardown: (() => void) | void;
    let cancelled = false;
    LOAD[version]()
      .then((mount) => { if (!cancelled) teardown = mount(); })
      .catch((err) => console.error("Studio failed to mount:", err));
    return () => { cancelled = true; teardown?.(); };
  }, [version]);

  return (
    <div className="studio-root" data-version={version}>
      <header className="studio-head">
        <nav className="studio-versions" aria-label="Version">
          <Link href="/sma-config" aria-current={version === "v1" ? "page" : undefined}>V1</Link>
          <Link href="/sma-config/v2" aria-current={version === "v2" ? "page" : undefined}>V2</Link>
          <Link href="/sma-config/v3" aria-current={version === "v3" ? "page" : undefined}>V3</Link>
          <Link href="/sma-config/v4" aria-current={version === "v4" ? "page" : undefined}>V4</Link>
          <Link href="/sma-config/v5" aria-current={version === "v5" ? "page" : undefined}>V5</Link>
        </nav>
        <h1 className="studio-title">{TITLE[version]}</h1>
        <p className="studio-intro">{INTRO[version]}</p>
      </header>
      <div className="studio-wrap">
        <div ref={ref} id="root" />
      </div>
    </div>
  );
}

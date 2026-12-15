"use client";

import { useEffect, useRef } from "react";

/**
 * Physarium: a multi-species slime-mould studio, a sibling of SMA Config rather
 * than a version of it. The scaffold is SMA Config's (studio classes plus the
 * ids the playground reads at mount); the engine and the About copy are
 * Physarium's own (src/lib/physarium/). Styles: app/(atlas)/physarium/physarium.css.
 *
 * Credits say only what is checked: Jones (2010) is the agent model the whole
 * SMA family runs on, and the behaviour-map, food, flux and relief ideas come
 * from Enes Altun's physarum shader in the cuneus repository, whose header
 * gives his name, the year and the CC BY-NC-SA 4.0 licence. No code from it is
 * used, so its licence does not attach; it is credited because the ideas are his.
 */
const SCAFFOLD = `
<div class="studio-grid">
  <div class="studio-visual">
    <canvas id="gl"></canvas>
    <div id="presetbar" class="studio-presetbar">
      <label id="presetlabel" for="version">Preset</label>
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
<section id="insight" class="studio-about" aria-label="About Physarium">
  <button id="paneltoggle" class="studio-paneltoggle"><span>About · How Physarium works</span><span class="caret">▾</span></button>
  <div id="panelbody" class="studio-panelbody">
    <div class="studio-about-body">
      <p class="studio-about-lead">Physarium grows up to three slime-mould <b>species</b> on the GPU, about a million agents between them, on a field of <b>food</b> they eat and that grows back. Underneath is the <b>Jones agent model</b> (Jeff Jones, 2010): every agent senses the trail ahead, left and right, turns towards the strongest, steps forward and lays more trail, and the trail spreads and fades. Physarium gives each species its own rule on top of that.</p>
      <div class="studio-about-cols">
        <div>
          <h4>What is new here</h4>
          <ul>
            <li><b>Mutations</b>: each species takes the shared sensing settings and stretches them its own way, rolled from a <b>genome</b> number. Reroll it and the species change while the run carries on.</li>
            <li><b>A behaviour map</b> per species: what it smells of itself and of the others is passed through a small random polynomial rule that sets its speed, turn and drift. Blend it with classic steering and blobs, rafts, rings and runners appear.</li>
            <li><b>Affinities</b>: each pair of species attracts or avoids the other, from braiding together to carving out territories.</li>
            <li><b>Food</b>: the agar is eaten under the trail and grows back; well-fed agents lay more trail; <b>sources</b> fade in, call the colony and move on. Busy veins thicken and idle ones starve (<b>flux</b>).</li>
          </ul>
        </div>
        <div>
          <h4>How it is drawn</h4>
          <ul>
            <li><b>Glow</b>: every species adds its own light on a dark ground.</li>
            <li><b>Wet relief</b>: the trail is a height field, lit, glossy, with a dark lip at its edge and thin-film colour on the thickest veins.</li>
            <li><b>Microscope</b>: light through a stained film, like a brightfield slide.</li>
            <li>Then a <b>lens</b>: bloom, depth of field, vignette and grain. Everything above runs on the run's clock and seed, so a video render replays what you saw, frame for frame.</li>
          </ul>
        </div>
      </div>
      <p class="studio-about-credit">The behaviour map, the food and its sources, flux adaptation and the wet look are ideas from <a href="https://github.com/altunenes/cuneus/blob/main/examples/shaders/physarum.wgsl" target="_blank" rel="noopener">Enes Altun's physarum shader</a> for cuneus, rebuilt here from scratch for the browser. The studio around it (stage, seed, motion, metronome, pulse, soundscape, video render, presets) is SMA Config's.</p>
    </div>
  </div>
</section>
`;

export function Physarium() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    root.innerHTML = SCAFFOLD;
    let teardown: (() => void) | void;
    let cancelled = false;
    import("@/lib/physarium/playground")
      .then((m) => { if (!cancelled) teardown = m.mount(); })
      .catch((err) => console.error("Physarium failed to mount:", err));
    return () => { cancelled = true; teardown?.(); };
  }, []);

  return (
    <div className="studio-root">
      <header className="studio-head">
        <h1 className="studio-title">Physarium</h1>
        <p className="studio-intro">
          A slime-mould studio for several species at once. Each one mutates the shared settings its own way and steers by
          its own rule, they attract or avoid each other, and they eat the ground they grow on. Draw it as glow, wet relief
          or a microscope slide, move a camera over it, set it to a metronome, and render it as video.
        </p>
      </header>
      <div className="studio-wrap">
        <div ref={ref} id="root" />
      </div>
    </div>
  );
}

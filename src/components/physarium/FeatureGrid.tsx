import Link from "next/link";
import { PHY_BASE } from "@/data/physarium/meta";

/**
 * Physarium's key features, each with a small looping sketch of the UI that does
 * it. Pure CSS and SVG (physarium.css, `.phyf-*`): no JavaScript, no video, a
 * few hundred bytes each, and still under prefers-reduced-motion. Used on the
 * overview and at the top of the manual; each card links to its chapter.
 */
const FEATURES = [
  { id: "species", title: "Up to three species", body: "Each mutates the shared rules its own way and attracts or avoids the others.", href: "manual#organism", art: <Species /> },
  { id: "looks", title: "Six looks", body: "Glow, wet relief, microscope, sculpted volume, and SMA Config's classic and ramp.", href: "manual#look", art: <Looks /> },
  { id: "presets", title: "Presets to start from", body: "Physarium's own and the fifteen from SMA Config V4. Save and share your own.", href: "manual#start", art: <Presets /> },
  { id: "sliders", title: "Shape it live", body: "Every setting moves while it grows. 🎲 rolls one folder, or let it drift on its own.", href: "manual#organism", art: <Sliders /> },
  { id: "touch", title: "Draw on it", body: "Press and drag, and the slime follows your finger or cursor.", href: "manual#organism", art: <Touch /> },
  { id: "sound", title: "Drums, synth, soundscape", body: "Three sound sources on one clock. The kick can pump the slime.", href: "manual#sound", art: <Steps /> },
  { id: "life", title: "A life cycle", body: "Set a lifetime: it is born, holds, and dies away, on a curve you draw.", href: "manual#time", art: <Life /> },
  { id: "video", title: "Render to video", body: "Frame by frame from the seed, soundtrack included, up to 4K.", href: "manual#export", art: <Render /> },
];

export function FeatureGrid() {
  return (
    <ul className="phyf-grid">
      {FEATURES.map((f) => (
        <li key={f.id}>
          <Link href={`${PHY_BASE}/${f.href}`} className="phyf-card">
            <span className="phyf-art" aria-hidden="true">{f.art}</span>
            <span className="phyf-title">{f.title}</span>
            <span className="phyf-body">{f.body}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Species() {
  return (
    <svg viewBox="0 0 160 100" className="phyf-svg">
      <path className="phyf-path phyf-c1" d="M8 70 C 40 20, 60 90, 90 50 S 140 30, 152 60" />
      <path className="phyf-path phyf-c2 phyf-d1" d="M10 30 C 50 60, 70 10, 100 40 S 130 90, 150 80" />
      <path className="phyf-path phyf-c3 phyf-d2" d="M20 92 C 40 60, 90 80, 110 20 S 150 20, 156 12" />
    </svg>
  );
}

function Looks() {
  return (
    <span className="phyf-looks">
      <span className="phyf-orb" />
      <span className="phyf-looklabels">
        {["glow", "relief", "microscope", "volume", "classic", "ramp"].map((l) => <span key={l}>{l}</span>)}
      </span>
    </span>
  );
}

function Presets() {
  return (
    <span className="phyf-menu">
      <span className="phyf-menu__hl" />
      {["Neon colonies", "Aurora Veil", "Bubble Gum", "Petri dish"].map((p) => <span key={p} className="phyf-menu__row">{p}</span>)}
    </span>
  );
}

function Sliders() {
  return (
    <span className="phyf-sliders">
      {["speed", "size", "trails"].map((s, i) => (
        <span key={s} className="phyf-slider">
          <span className="phyf-slider__name">{s}</span>
          <span className="phyf-slider__track"><span className={`phyf-slider__thumb phyf-t${i}`} /></span>
        </span>
      ))}
    </span>
  );
}

function Touch() {
  return (
    <svg viewBox="0 0 160 100" className="phyf-svg">
      <path className="phyf-path phyf-c1 phyf-touchpath" d="M20 80 C 50 20, 90 90, 140 24" />
      <g className="phyf-cursor">
        <path d="M0 0 L0 14 L4 10 L7 17 L10 16 L7 9 L12 9 Z" />
      </g>
    </svg>
  );
}

function Steps() {
  const rows = [
    [1, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 1, 0, 0, 0, 1, 0],
    [1, 1, 1, 1, 1, 1, 1, 1],
    [0, 1, 0, 0, 1, 0, 0, 1],
  ];
  return (
    <span className="phyf-steps">
      <span className="phyf-steps__head" />
      {rows.map((r, y) => r.map((on, x) => <span key={`${y}-${x}`} className={on ? "phyf-step phyf-step--on" : "phyf-step"} style={{ animationDelay: `${x * 0.25}s` }} />))}
    </span>
  );
}

function Life() {
  return (
    <svg viewBox="0 0 160 100" className="phyf-svg">
      <path className="phyf-axis" d="M8 88 H152" />
      <path className="phyf-curve" d="M8 88 C 30 88, 34 18, 56 18 L 104 18 C 126 18, 132 88, 152 88" />
      <circle className="phyf-lifedot" r="4" />
    </svg>
  );
}

function Render() {
  return (
    <span className="phyf-render">
      <span className="phyf-render__btn">● render video</span>
      <span className="phyf-render__bar"><span /></span>
      <span className="phyf-render__done">⤓ physarium.mp4</span>
    </span>
  );
}

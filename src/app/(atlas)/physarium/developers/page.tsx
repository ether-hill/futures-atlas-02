import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { FILES, LINEAGE, REPO_LINKS, SETUP, STACK, type DevLink } from "@/data/physarium/developers";
import { REPO_BLOB, REPO_TREE } from "@/data/physarium/meta";

export const metadata: Metadata = {
  title: "Developers. Physarium. Futures Atlas",
  description: "Physarium's source, how it is built, what it is built on, and how to run it yourself.",
  robots: { index: false },
};

function LinkGrid({ items }: { items: DevLink[] }) {
  return (
    <ul className="phy-linkgrid">
      {items.map((d) => (
        <li key={d.href}>
          <a href={d.href} target="_blank" rel="noopener noreferrer" className="phy-card">
            <span className="phy-card__num">{d.kind}{d.licence ? ` · ${d.licence}` : ""}</span>
            <span className="phy-card__title">{d.title} ↗</span>
            <span className="phy-card__body">{d.body}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

const PIPELINE = [
  { t: "Sense, turn, step", b: "Each agent is a pixel in a float texture holding its position and heading. A fragment shader samples the trail at three sensors, turns, moves and writes the agent back." },
  { t: "Deposit", b: "Agents are drawn as points that add their species' colour to the trail texture: red, green and blue are the three species. Alpha is the food." },
  { t: "Spread and fade", b: "A blur pass diffuses the trail and multiplies it by the decay; food is eaten where trail lies and grows back elsewhere." },
  { t: "Compose", b: "One shader turns the trail into the picture: the look, its colours and depth terms, then bloom, depth of field, vignette and grain. The 3D view drapes that picture over the terrain mesh." },
  { t: "Clock", b: "Everything reads the run clock (60 steps a second) and the seed, never Math.random inside a step, so a video render replays the live run exactly." },
  { t: "Sound and export", b: "Drums, synth and soundscape are Web Audio graphs built on any audio context: live on the speakers, or offline into a buffer for the export, which WebCodecs and mediabunny mux into an MP4." },
];

export default function PhysariumDevelopers() {
  return (
    <Container>
      <header className="phy-pagehead">
        <p className="phy-kicker">Developers</p>
        <h1 className="phy-h1">How Physarium is built</h1>
        <p className="phy-lead">
          All of it is open: the simulation, the shaders, the studio and the sound. The code is MIT licensed, built only on web
          standards and two small libraries, and runs entirely in the browser. Read it, run it, take it apart.
        </p>
      </header>

      <section className="phy-section phy-section--tight">
        <h2 className="phy-h2">The code</h2>
        <LinkGrid items={REPO_LINKS} />
      </section>

      <section className="phy-section">
        <h2 className="phy-h2">How a frame is made</h2>
        <ol className="phy-pipeline">
          {PIPELINE.map((p, i) => (
            <li key={p.t}>
              <span className="phy-card__num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="phy-h3">{p.t}</h3>
              <p>{p.b}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="phy-section">
        <h2 className="phy-h2">Where everything is</h2>
        <dl className="phy-controls phy-files">
          {FILES.map((f) => (
            <div key={f.path}>
              <dt>
                <a href={`${f.path.endsWith("/") ? REPO_TREE : REPO_BLOB}/${f.path.replace(/\/$/, "")}`} target="_blank" rel="noopener noreferrer">
                  {f.path}
                </a>
              </dt>
              <dd>{f.role}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="phy-section">
        <h2 className="phy-h2">Run it yourself</h2>
        <ol className="phy-setup">
          {SETUP.map((s) => (
            <li key={s.step}>
              <p>{s.step}</p>
              {s.code && <pre><code>{s.code}</code></pre>}
            </li>
          ))}
        </ol>
      </section>

      <section className="phy-section">
        <h2 className="phy-h2">Built on</h2>
        <p className="phy-lead">Free and open: web standards documented on MDN, and open-source libraries under their own licences.</p>
        <LinkGrid items={STACK} />
      </section>

      <section className="phy-section">
        <h2 className="phy-h2">Where the ideas come from</h2>
        <LinkGrid items={LINEAGE} />
      </section>
    </Container>
  );
}

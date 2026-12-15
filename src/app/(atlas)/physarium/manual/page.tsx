import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { Container } from "@/components/Container";
import { MANUAL, RECIPES, CONTROL_COUNT, chapterControls } from "@/data/physarium/manual";
import { PHY_BASIC, PHY_STUDIO } from "@/data/physarium/meta";
import { SHOTS } from "@/data/physarium/manual-shots";
import { FeatureGrid } from "@/components/physarium/FeatureGrid";

const LOOKS = [["glow", "Glow"], ["relief", "Wet relief"], ["microscope", "Microscope"], ["volume", "Volume"], ["classic", "Classic"], ["ramp", "Ramp"]] as const;

/** A manual screenshot at its own size, lazy. */
function Shot({ name, alt, caption }: { name: string; alt: string; caption?: string }) {
  const wh = SHOTS[name];
  if (!wh) return null;
  return (
    <figure className="phy-shot">
      {/* eslint-disable-next-line @next/next/no-img-element -- static WebP at its own size; no resizing wanted */}
      <img src={`/physarium/manual/${name}.webp`} width={wh[0]} height={wh[1]} alt={alt} loading="lazy" decoding="async" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export const metadata: Metadata = {
  title: "User manual. Physarium. Futures Atlas",
  description: "Every function and control in the Physarium studio, folder by folder.",
  robots: { index: false },
};

/** `**bold**` in the manual's own prose, nothing else. */
function Prose({ text }: { text: string }) {
  return (
    <p>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : <Fragment key={i}>{part}</Fragment>))}
    </p>
  );
}

const anchor = (folder: string) => `f-${folder.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;

export default function PhysariumManual() {
  return (
    <Container>
      <header className="phy-pagehead">
        <p className="phy-kicker">User manual</p>
        <h1 className="phy-h1">How to use Physarium</h1>
        <p className="phy-lead">
          What each part of the studio does, then every one of its {CONTROL_COUNT} controls, folder by folder, in the order
          the panel shows them. A control&apos;s description here is the same text as the ⓘ beside it in the studio.
        </p>
        <div className="phy-hero__ctas">
          <Link href={PHY_BASIC} className="phy-button phy-button--solid">Try Basic →</Link>
          <Link href={PHY_STUDIO} className="phy-button phy-button--ghost">Open Advanced</Link>
        </div>
      </header>

      <section className="phy-section phy-section--tight" aria-label="Key features">
        <p className="phy-kicker">Key features</p>
        <FeatureGrid />
      </section>

      <div className="phy-manual">
        <nav className="phy-toc" aria-label="Manual contents">
          <p className="phy-kicker">Contents</p>
          <ol>
            {MANUAL.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`}>{c.title}</a>
                {c.folders.length > 0 && (
                  <ul>
                    {c.folders.map((f) => (
                      <li key={f}><a href={`#${anchor(f)}`}>{f}</a></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li><a href="#recipes">Recipes</a></li>
          </ol>
        </nav>

        <div className="phy-manual__body">
          {MANUAL.map((c, i) => (
            <section key={c.id} id={c.id} className="phy-chapter">
              <p className="phy-card__num">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="phy-h2">{c.title}</h2>
              <div className="phy-prose">
                {c.intro.map((t) => <Prose key={t.slice(0, 40)} text={t} />)}
              </div>
              {c.id === "start" && (
                <Shot name="studio" alt="The Advanced studio: the picture on the left with the preset menu and buttons over it, the panel of folders on the right" caption="The Advanced studio: the picture, the top bar over it, and the panel." />
              )}
              {c.id === "look" && (
                <ul className="phy-looks">
                  {LOOKS.map(([id, label]) => (
                    <li key={id}>
                      <figure>
                        {/* eslint-disable-next-line @next/next/no-img-element -- static WebP */}
                        <img src={`/physarium/manual/look-${id}.webp`} width={240} height={240} alt={`The same colony drawn with the ${label} look`} loading="lazy" decoding="async" />
                        <figcaption>{label}</figcaption>
                      </figure>
                    </li>
                  ))}
                </ul>
              )}
              {chapterControls(c).map(({ folder, rows }) => (
                <div key={folder} id={anchor(folder)} className="phy-folder">
                  <h3 className="phy-h3">{folder}</h3>
                  <div className="phy-folderrow">
                    <Shot name={anchor(folder).slice(2)} alt={`The ${folder} folder of the panel`} caption={`${folder}, as the panel shows it`} />
                    <dl className="phy-controls">
                      {rows.map((r) => (
                        <div key={`${r.prop}-${r.label}`}>
                          <dt>{r.label}</dt>
                          <dd>{r.text}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              ))}
            </section>
          ))}

          <section id="recipes" className="phy-chapter">
            <p className="phy-card__num">{String(MANUAL.length + 1).padStart(2, "0")}</p>
            <h2 className="phy-h2">Recipes</h2>
            <div className="phy-recipes">
              {RECIPES.map((r) => (
                <div key={r.title} className="phy-recipe">
                  <h3 className="phy-h3">{r.title}</h3>
                  <ol>{r.steps.map((s) => <li key={s}>{s}</li>)}</ol>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </Container>
  );
}

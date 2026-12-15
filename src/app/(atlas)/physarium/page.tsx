import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { CardRail, RailItem } from "@/components/report/CardRail";
import { HeroMontage } from "@/components/physarium/HeroMontage";
import { StudioHashRedirect } from "@/components/physarium/StudioHashRedirect";
import { FeatureGrid } from "@/components/physarium/FeatureGrid";
import { LoopVideo } from "@/components/physarium/LoopVideo";
import { GALLERY, galleryMedia, galleryMeta } from "@/data/physarium/gallery";
import { MANUAL, CONTROL_COUNT } from "@/data/physarium/manual";
import { PANEL } from "@/data/physarium/manual-controls";
import { LINEAGE, REPO_LINKS, STACK } from "@/data/physarium/developers";
import { PHY_BASE, PHY_BASIC, PHY_STUDIO } from "@/data/physarium/meta";

/** Physarium's front door: the montage, what it is, and a rail into each section. */
export const metadata: Metadata = {
  title: "Physarium. Futures Atlas",
  description:
    "A slime-mould studio in the browser: several species that mutate, steer by their own rules and eat the ground they grow on, drawn live, set to a drum machine and synth, and rendered to video.",
  robots: { index: false },
};


function SectionHead({ kicker, title, href, cta }: { kicker: string; title: string; href: string; cta: string }) {
  return (
    <div className="phy-sechead">
      <div>
        <p className="phy-kicker">{kicker}</p>
        <h2 className="phy-h2">{title}</h2>
      </div>
      <Link href={href} className="phy-button phy-button--ghost">{cta} →</Link>
    </div>
  );
}

export default function PhysariumHome() {
  const devCards = [...REPO_LINKS.slice(0, 2), ...STACK.slice(0, 4), ...LINEAGE];
  return (
    <>
      <StudioHashRedirect />
      <section className="phy-hero" aria-label="Physarium">
        <HeroMontage src="/physarium/hero.mp4?v=2" poster="/physarium/hero.jpg?v=2" />
        <div className="phy-hero__scrim" aria-hidden="true" />
        <Container className="phy-hero__content">
          <p className="phy-kicker phy-kicker--on">A slime-mould studio</p>
          <h1 className="phy-hero__title">Physarium</h1>
          <p className="phy-hero__lead">
            Grow living networks on your GPU. Several species mutate, steer by their own rules, fight or braid together and eat
            the ground they grow on. Shape how they look, set them to a beat, and render what you made.
          </p>
          <div className="phy-hero__ctas">
            <Link href={PHY_BASIC} className="phy-button phy-button--solid">Start with Basic →</Link>
            <Link href={PHY_STUDIO} className="phy-button phy-button--on">Open Advanced</Link>
          </div>
        </Container>
        <p className="phy-hero__credit">Montage of renders from the gallery</p>
      </section>

      <Container>
        <section className="phy-section" aria-label="Key features">
          <SectionHead kicker="Key features" title="What it does" href={`${PHY_BASE}/manual`} cta="The full manual" />
          <div className="phy-section--tight"><FeatureGrid /></div>
        </section>

        <section className="phy-section" aria-label="Gallery">
          <SectionHead kicker="Gallery" title="Made with the studio" href={`${PHY_BASE}/gallery`} cta={`All ${GALLERY.length} clips`} />
          <CardRail label="Gallery clips" count={GALLERY.length} noun="clips" showCount={false}>
            {GALLERY.map((g) => {
              const m = galleryMedia(g.id);
              return (
                <RailItem key={g.id} width="five">
                  <Link href={`${PHY_BASE}/gallery#${g.id}`} className="phy-card phy-card--media">
                    <span className="phy-tile__media"><LoopVideo src={m.loop} poster={m.poster} /></span>
                    <span className="phy-tile__body">
                      <span className="phy-tile__title">{g.title}</span>
                      <span className="phy-tile__meta">{galleryMeta(g)}</span>
                    </span>
                  </Link>
                </RailItem>
              );
            })}
          </CardRail>
        </section>

        <section className="phy-section" aria-label="User manual">
          <SectionHead kicker="User manual" title={`Every control, all ${CONTROL_COUNT}`} href={`${PHY_BASE}/manual`} cta="Read the manual" />
          <CardRail label="Manual chapters" count={MANUAL.length} noun="chapters" showCount={false}>
            {MANUAL.map((c, i) => {
              const n = c.folders.reduce((a, f) => a + (PANEL[f]?.length ?? 0), 0);
              return (
                <RailItem key={c.id} width="four">
                  <Link href={`${PHY_BASE}/manual#${c.id}`} className="phy-card">
                    <span className="phy-card__num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="phy-card__title">{c.title}</span>
                    <span className="phy-card__body">{c.summary}</span>
                    <span className="phy-card__meta">{n ? `${n} controls` : "Start here"}</span>
                  </Link>
                </RailItem>
              );
            })}
          </CardRail>
        </section>

        <section className="phy-section" aria-label="Developers">
          <SectionHead kicker="Developers" title="Open source, MIT licensed" href={`${PHY_BASE}/developers`} cta="How it is built" />
          <CardRail label="Developer resources" count={devCards.length} noun="resources" showCount={false}>
            {devCards.map((d) => (
              <RailItem key={d.href} width="four">
                <a href={d.href} target="_blank" rel="noopener noreferrer" className="phy-card">
                  <span className="phy-card__num">{d.kind}{d.licence ? ` · ${d.licence}` : ""}</span>
                  <span className="phy-card__title">{d.title} ↗</span>
                  <span className="phy-card__body">{d.body}</span>
                </a>
              </RailItem>
            ))}
          </CardRail>
        </section>

        <section className="phy-section phy-cta">
          <h2 className="phy-h2">Grow something.</h2>
          <p>Nothing to install, nothing uploaded: every frame and every sound is made on your machine. Basic runs on an older laptop or a phone; Advanced has everything.</p>
          <div className="phy-hero__ctas">
            <Link href={PHY_BASIC} className="phy-button phy-button--solid">Start with Basic →</Link>
            <Link href={PHY_STUDIO} className="phy-button phy-button--ghost">Open Advanced</Link>
          </div>
        </section>
      </Container>
    </>
  );
}

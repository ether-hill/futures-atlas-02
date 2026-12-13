import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { GalleryGrid } from "@/components/physaria/GalleryGrid";
import { GALLERY } from "@/data/physaria/gallery";
import { PHY_STUDIO } from "@/data/physaria/meta";

export const metadata: Metadata = {
  title: "Gallery. Physaria. Futures Atlas",
  description: "Clips rendered with Physaria and its sibling, SMA Config.",
  robots: { index: false },
};

export default function PhysariaGallery() {
  return (
    <Container>
      <header className="phy-pagehead">
        <p className="phy-kicker">Gallery</p>
        <h1 className="phy-h1">Made with the studio</h1>
        <p className="phy-lead">
          {GALLERY.length} clips, each rendered frame by frame from a seed. Most are Physaria; some come from its sibling, SMA
          Config, which runs the same agent model with a single species. Each card says which, with the preset and the seed
          it was grown from. Select a clip to play it larger.
        </p>
        <Link href={PHY_STUDIO} className="phy-button phy-button--solid">Make your own →</Link>
      </header>
      <section className="phy-section phy-section--tight">
        <GalleryGrid items={GALLERY} />
      </section>
    </Container>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { GalleryGrid } from "@/components/physarium/GalleryGrid";
import { GALLERY } from "@/data/physarium/gallery";
import { PHY_STUDIO } from "@/data/physarium/meta";

export const metadata: Metadata = {
  title: "Gallery. Physarium. Futures Atlas",
  description: "Clips rendered with Physarium, with their soundtracks.",
  robots: { index: false },
};

export default function PhysariumGallery() {
  return (
    <Container>
      <header className="phy-pagehead">
        <h1 className="phy-h1 phy-h1--xl">Gallery</h1>
        <Link href={PHY_STUDIO} className="phy-button phy-button--solid">Make your own →</Link>
      </header>
      <section className="phy-section phy-section--tight">
        <GalleryGrid items={GALLERY} />
      </section>
    </Container>
  );
}

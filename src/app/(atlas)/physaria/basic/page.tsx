import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PhysariaBasic } from "@/components/physaria/PhysariaBasic";
import { PHY_BASE } from "@/data/physaria/meta";

export const metadata: Metadata = {
  title: "Basic. Physaria. Futures Atlas",
  description: "Physaria Basic: grow a slime mould in your browser with a few simple controls. Light enough for an older laptop or a phone.",
  robots: { index: false },
};

export default function PhysariaBasicPage() {
  return (
    <Container>
      <header className="phy-pagehead phyb-head">
        <p className="phy-kicker">Physaria Basic</p>
        <h1 className="phy-h1">Grow a slime mould</h1>
        <p className="phy-lead">
          Pick a starting point, shape it with four sliders, and draw on it. This version runs a quarter of the agents of the
          full studio on a smaller stage, so it stays smooth on an older laptop or a phone. New to it? The{" "}
          <Link href={`${PHY_BASE}/manual#start`}>manual</Link> starts at the beginning.
        </p>
      </header>
      <section className="phy-section phy-section--tight">
        <PhysariaBasic />
      </section>
    </Container>
  );
}

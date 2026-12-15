import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PhysariumBasic } from "@/components/physarium/PhysariumBasic";

export const metadata: Metadata = {
  title: "Basic. Physarium. Futures Atlas",
  description: "Physarium Basic: grow a slime mould in your browser with a few simple controls. Light enough for an older laptop or a phone.",
  robots: { index: false },
};

export default function PhysariumBasicPage() {
  return (
    <Container>
      <PhysariumBasic />
    </Container>
  );
}

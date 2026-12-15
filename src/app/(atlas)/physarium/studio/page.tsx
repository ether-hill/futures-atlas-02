import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Physarium } from "@/components/physarium/Physarium";

/** The studio itself (src/lib/physarium/). */
export const metadata: Metadata = {
  title: "Studio. Physarium. Futures Atlas",
  description:
    "A real-time GPU studio for slime-mould species that mutate, steer by their own rules, attract or avoid each other and eat the ground they grow on.",
  robots: { index: false },
};

export default function PhysariumStudioPage() {
  return (
    <Container>
      <Physarium />
    </Container>
  );
}

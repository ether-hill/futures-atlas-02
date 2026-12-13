import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Physaria } from "@/components/physaria/Physaria";

/** The studio itself (src/lib/physaria/). */
export const metadata: Metadata = {
  title: "Studio. Physaria. Futures Atlas",
  description:
    "A real-time GPU studio for slime-mould species that mutate, steer by their own rules, attract or avoid each other and eat the ground they grow on.",
  robots: { index: false },
};

export default function PhysariaStudioPage() {
  return (
    <Container>
      <Physaria />
    </Container>
  );
}

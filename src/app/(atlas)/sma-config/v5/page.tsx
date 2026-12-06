import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { SmaConfig } from "@/components/sma-config/SmaConfig";
import "../sma-config.css";

/**
 * SMA Config V5 — V4 plus AUTOPOIESIS (agents that live, feed, divide and die, and
 * a boundary they lay themselves) and a SPHERE stage.
 * Engine fork: src/lib/sma-config/v5/. Draft with its parent (`/sma-config`).
 */
export const metadata: Metadata = {
  title: "SMA Config V5. Futures Atlas",
  description:
    "A real-time GPU studio for the Jones (2010) agent-based Physarum slime-mould model, with a self-producing (autopoietic) mode and a sphere stage.",
  robots: { index: false },
};

export default function SmaConfigV5Page() {
  return (
    <div className="sma">
      <Container>
        <SmaConfig version="v5" />
      </Container>
    </div>
  );
}

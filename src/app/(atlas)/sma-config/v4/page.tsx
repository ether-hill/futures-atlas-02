import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { SmaConfig } from "@/components/sma-config/SmaConfig";
import "../sma-config.css";

/**
 * SMA Config V4 — V3 plus MOTION: a camera over the stage (rotate, zoom,
 * dolly, pan, tilt, skew, each with its own speed), replayed in exports.
 * Engine fork: src/lib/sma-config/v4/. Draft with its parent (`/sma-config`).
 */
export const metadata: Metadata = {
  title: "SMA Config V4. Futures Atlas",
  description:
    "A real-time GPU studio for the Jones (2010) agent-based Physarum slime-mould model, with a camera that rotates, zooms, dollies, tilts and skews the stage.",
  robots: { index: false },
};

export default function SmaConfigV4Page() {
  return (
    <div className="sma">
      <Container>
        <SmaConfig version="v4" />
      </Container>
    </div>
  );
}

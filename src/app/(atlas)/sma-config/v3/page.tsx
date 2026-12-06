import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { SmaConfig } from "@/components/sma-config/SmaConfig";
import "../sma-config.css";

/**
 * SMA Config V3 — V2 plus a stage (square, rectangle, circle or custom pixel
 * dimensions; wrapping or walled edges), a replayable seed, and saved presets
 * that keep every setting. Engine fork: src/lib/sma-config/v3/. Draft with its
 * parent (`/sma-config`).
 */
export const metadata: Metadata = {
  title: "SMA Config V3. Futures Atlas",
  description:
    "A real-time GPU studio for the Jones (2010) agent-based Physarum slime-mould model, with a configurable stage, replayable seeds and saved presets.",
  robots: { index: false },
};

export default function SmaConfigV3Page() {
  return (
    <div className="sma">
      <Container>
        <SmaConfig version="v3" />
      </Container>
    </div>
  );
}

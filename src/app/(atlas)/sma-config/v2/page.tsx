import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { SmaConfig } from "@/components/sma-config/SmaConfig";
import "../sma-config.css";

/**
 * SMA Config V2 — V1's studio with fifteen presets: Frond's five, plus ten bred
 * from them (src/lib/sma-config/v2/presets.ts). The engine is V1's, unchanged;
 * only the playground is forked (src/lib/sma-config/v2/playground.ts) to
 * register the new presets. Draft with its parent (`/sma-config`).
 */
export const metadata: Metadata = {
  title: "SMA Config V2. Futures Atlas",
  description:
    "A real-time GPU studio for the Jones (2010) agent-based Physarum slime-mould model, with fifteen presets to start from.",
  robots: { index: false },
};

export default function SmaConfigV2Page() {
  return (
    <div className="sma">
      <Container>
        <SmaConfig version="v2" />
      </Container>
    </div>
  );
}

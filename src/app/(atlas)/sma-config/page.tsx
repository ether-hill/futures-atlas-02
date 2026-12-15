import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { SmaConfig } from "@/components/sma-config/SmaConfig";
import "./sma-config.css";
import { projectShare } from "@/lib/og";

/**
 * SMA Config — a replica of Frond Studio's /projects/sma-config: the same
 * engine, the same scaffold, the same copy, on Futures Atlas tokens.
 *
 * The engine lives in src/lib/sma-config/ (verbatim from
 * frond-studio/components/projects/sma-config/engine, only the two instrument
 * import paths changed; the instrument audio files beside it are verbatim
 * too). Fix behaviour upstream in frond-studio and re-copy.
 *
 * Draft (`visibility` in src/data/projects.ts, mirrored in public/atlas-nav.js).
 */
export const metadata: Metadata = {
  ...projectShare("sma-config"),
  title: "SMA Config. Futures Atlas",
  description:
    "An advanced real-time GPU studio for the Jones (2010) agent-based Physarum slime-mould model — sculpt the parameters live.",
  robots: { index: false },
};

export default function SmaConfigPage() {
  return (
    <div className="sma">
      <Container>
        <SmaConfig />
      </Container>
    </div>
  );
}

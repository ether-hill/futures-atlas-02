import type { Metadata } from "next";
import { projectShare } from "@/lib/og";
import { Container } from "@/components/Container";
import { PhySubNav } from "@/components/physarium/PhySubNav";
import "./physarium.css";

/** Share card for every page of the project (pages may override). */
export const metadata: Metadata = projectShare("physarium");

/**
 * Physarium: a multi-species slime-mould studio. Draft: `visibility` in
 * src/data/projects.ts gates /physarium and everything under it, mirrored in
 * public/atlas-nav.js. The overview is the front door; the tool is /studio.
 */
export default function PhysariumLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="physarium">
      <div className="phy-subnav-bar">
        <Container>
          <PhySubNav />
        </Container>
      </div>
      {children}
    </div>
  );
}

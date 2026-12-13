import { Container } from "@/components/Container";
import { PhySubNav } from "@/components/physaria/PhySubNav";
import "./physaria.css";

/**
 * Physaria: a multi-species slime-mould studio. Draft: `visibility` in
 * src/data/projects.ts gates /physaria and everything under it, mirrored in
 * public/atlas-nav.js. The overview is the front door; the tool is /studio.
 */
export default function PhysariaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="physaria">
      <div className="phy-subnav-bar">
        <Container>
          <PhySubNav />
        </Container>
      </div>
      {children}
    </div>
  );
}

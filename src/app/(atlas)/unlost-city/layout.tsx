import type { Metadata } from "next";
import { projectShare } from "@/lib/og";
import { Container } from "@/components/Container";
import { AkSubNav } from "@/components/already-known/AkSubNav";
import { assertIntegrity } from "@/lib/already-known/integrity";
import "./already-known.css";

/** Share card for every page of the project (pages may override). */
export const metadata: Metadata = projectShare("already-known");

/**
 * Unlost City: a register of archaeology "discovery" claims, each checked
 * against who knew the place first.
 *
 * Draft. `visibility: "draft"` in src/data/projects.ts gates this URL and
 * everything under it, mirrored in public/atlas-nav.js.
 *
 * The integrity check runs here, so every page fails loudly (and so does the
 * build) if a record cites a source that is not there or carries no scope.
 */
export default function AlreadyKnownLayout({ children }: { children: React.ReactNode }) {
  assertIntegrity();
  return (
    <div className="ak">
      <div className="ak-subnav-bar">
        <Container>
          <AkSubNav />
        </Container>
      </div>
      {children}
    </div>
  );
}

import Link from "next/link";
import { Container } from "@/components/Container";
import { AkSubNav } from "@/components/already-known/AkSubNav";
import { assertIntegrity } from "@/lib/already-known/integrity";
import "./already-known.css";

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
      <Container>
        <div className="flex justify-end pt-4">
          <Link href="/projects" className="ak-focus inline-flex min-h-[44px] items-center font-mono text-[11px] uppercase tracking-[0.14em] text-graphite hover:text-ink">
            ← All projects
          </Link>
        </div>
        <AkSubNav />
      </Container>
      {children}
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PHY_BASE, PHY_PAGES, PHY_TITLE } from "@/data/physarium/meta";

/** Physarium's own pages, pinned under the site bar (the Unlost City pattern). */
export function PhySubNav() {
  const path = usePathname();
  const current = (href: string) => (href === PHY_BASE ? path === PHY_BASE : path === href || path.startsWith(`${href}/`));
  return (
    <nav aria-label={`${PHY_TITLE} pages`} className="phy-subnav">
      <ul className="phy-subnav__row">
        {PHY_PAGES.map((p) => (
          <li key={p.href}>
            <Link href={p.href} aria-current={current(p.href) ? "page" : undefined}>
              {p.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

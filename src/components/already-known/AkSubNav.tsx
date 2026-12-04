"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AK_BASE, AK_PAGES, AK_TITLE, RESERVED_SLUGS } from "@/data/already-known/meta";

/** The project's own pages, pinned under the site bar. A case page counts as the overview. */
export function AkSubNav() {
  const path = usePathname();
  const current = (href: string) => {
    if (href === AK_BASE) {
      const rest = path.slice(AK_BASE.length + 1).split("/")[0] ?? "";
      return path === AK_BASE || (rest !== "" && !RESERVED_SLUGS.includes(rest));
    }
    return path === href || path.startsWith(`${href}/`);
  };
  return (
    <nav aria-label={`${AK_TITLE} pages`} className="ak-subnav">
      <ul className="ak-subnav__row flex items-center gap-x-5">
        {AK_PAGES.map((p) => (
          <li key={p.href}>
            <Link href={p.href} aria-current={current(p.href) ? "page" : undefined} className="ak-focus">
              {p.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

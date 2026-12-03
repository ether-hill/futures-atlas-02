"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AK_BASE, AK_PAGES, AK_TITLE, RESERVED_SLUGS } from "@/data/already-known/meta";

/** The project's own pages. A case page counts as the register. */
export function AkSubNav() {
  const path = usePathname();
  const current = (href: string) => {
    if (href === AK_BASE) return path === AK_BASE;
    if (href === `${AK_BASE}/register`) {
      const rest = path.slice(AK_BASE.length + 1).split("/")[0] ?? "";
      return rest === "register" || (rest !== "" && !RESERVED_SLUGS.includes(rest));
    }
    return path === href || path.startsWith(`${href}/`);
  };
  return (
    <nav aria-label={`${AK_TITLE} pages`} className="ak-subnav">
      <ul className="flex flex-wrap items-center gap-x-5 gap-y-0">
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

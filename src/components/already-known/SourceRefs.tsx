import Link from "next/link";
import { SOURCES } from "@/data/already-known/sources";
import { AK_BASE } from "@/data/already-known/meta";

/** The sources behind one line, numbered in register order, with their state; each also has a card on /research. */
export function SourceRefs({ ids }: { ids: string[] }) {
  return (
    <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.1em] text-graphite">
      {ids.map((id) => {
        const s = SOURCES.find((x) => x.id === id);
        const n = SOURCES.findIndex((x) => x.id === id) + 1;
        if (!s) return null;
        return (
          <span key={id} className="inline-flex items-center gap-2">
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="ak-focus border-b border-ink/30 hover:border-ink hover:text-ink">
              [{n}] {s.citation.split(",")[0]}
            </a>
            {!s.verified && (
              <Link href={`${AK_BASE}/research#${id}`} className="ak-focus text-accent-deep">
                not yet checked
              </Link>
            )}
            {s.verified && s.tertiary && <span>encyclopedia</span>}
          </span>
        );
      })}
    </p>
  );
}

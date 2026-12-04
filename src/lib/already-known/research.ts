import { CASES } from "@/data/already-known/cases";
import { SOURCES } from "@/data/already-known/sources";
import { RESEARCH } from "@/data/already-known/research";
import type { ResearchEntry } from "@/data/already-known/research-types";

/**
 * Everything the research page lists: the directory entries, then every
 * source the register cites, each tagged with the sites that cite it so the
 * tag rail filters by place. A source keeps its id as its anchor, so the
 * [n] links on a record (`/research#<id>`) land on its card.
 */
export function researchEntries(): ResearchEntry[] {
  const citedBy = new Map<string, Set<string>>();
  for (const c of CASES) {
    const ids = [
      ...c.evidence.flatMap((e) => e.sourceIds),
      ...c.sightings.map((s) => s.sourceId),
      ...c.complications.flatMap((e) => e.sourceIds),
    ];
    for (const id of ids) (citedBy.get(id) ?? citedBy.set(id, new Set()).get(id)!).add(c.site.replace(/ \(.*\)$/, "").replace(/,.*$/, "").toLowerCase());
  }
  const sources: ResearchEntry[] = SOURCES.map((s) => ({
    slug: s.id,
    name: s.citation,
    kind: "source",
    tagline: s.verified ? "Opened and checked against what the register cites it for." : "Not yet checked.",
    description: s.todo ? `To do: ${s.todo}` : "",
    url: s.url,
    quote: s.quote,
    tags: [...(citedBy.get(s.id) ?? [])],
    verified: s.verified,
    verifiedHow: s.verified ? "The quoted line was found on the page by the source checker." : s.todo,
  }));
  return [...RESEARCH, ...sources];
}

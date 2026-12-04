import { CASES } from "@/data/already-known/cases";
import { PHOTOS } from "@/data/already-known/photos";
import { SOURCES } from "@/data/already-known/sources";
import { RESEARCH } from "@/data/already-known/research";
import type { Region, ResearchEntry } from "@/data/already-known/research-types";

/**
 * Words that place an entry in a region, matched against its tags, location
 * and name. Coarse on purpose: it drives a filter, not a claim, and an entry
 * can sit in two (Egypt is Africa and the Middle East). No match is "Global".
 */
const REGION_WORDS: Record<Exclude<Region, "Global">, string[]> = {
  Africa: ["africa", "zimbabwe", "egypt", "sudan", "nubia", "nigeria", "benin", "kenya", "mapungubwe", "ethiopia", "somali", "ghana", "mali", "tanzania", "congo", "senegal", "abu simbel", "botswana", "namibia", "uganda", "cameroon", "morocco"],
  Americas: ["americas", "america", "peru", "mexico", "machu picchu", "maya", "honduras", "united states", "usa", "u.s.", "canada", "mesa verde", "cliff palace", "native american", "amazon", "andes", "inca", "bolivia", "colombia", "guatemala", "belize", "brazil", "chile", "ecuador", "caribbean", "espíritu pampa", "vilcabamba", "mosquitia", "pueblo", "navajo", "ute", "alaska", "first nations", "tribal nations", "nagpra"],
  Asia: ["asia", "india", "cambodia", "angkor", "banteay", "china", "japan", "hokkaido", "ainu", "korea", "indonesia", "nepal", "khajuraho", "ajanta", "edakkal", "loulan", "xinjiang", "silk road", "thailand", "vietnam", "laos", "myanmar", "sri lanka", "pakistan", "bangladesh", "philippines", "malaysia", "taiwan", "mongolia", "tibet"],
  "Middle East": ["middle east", "jordan", "petra", "jerash", "qusayr", "syria", "iraq", "iran", "arabia", "saudi", "yemen", "egypt", "levant", "palestine", "israel", "lebanon", "turkey", "oman", "mesopotamia"],
  Oceania: ["oceania", "australia", "aboriginal", "torres strait", "new zealand", "aotearoa", "māori", "maori", "pacific", "hawai", "polynesia", "melanesia", "micronesia", "fiji", "vanuatu", "papua", "samoa", "tonga", "rapa nui"],
  Europe: ["europe", "france", "britain", "british museum", "united kingdom", " uk", "england", "germany", "netherlands", "belgium", "sámi", "sami", "scandinavia", "norway", "sweden", "finland", "ireland", "scotland", "spain", "portugal", "italy", "greece"],
};

function regionsOf(e: Pick<ResearchEntry, "tags" | "location" | "name">): Region[] {
  const hay = ` ${[...e.tags, e.location ?? "", e.name].join(" | ").toLowerCase()} `;
  const out = (Object.keys(REGION_WORDS) as Exclude<Region, "Global">[]).filter((r) => REGION_WORDS[r].some((w) => hay.includes(w)));
  return out.length ? out : ["Global"];
}

/** The latest four-digit year in `era` ("2019–present" counts as this year). */
function yearOf(era?: string): number | undefined {
  if (!era) return undefined;
  const ys = (era.match(/\b(1[5-9]\d\d|20\d\d)\b/g) ?? []).map(Number);
  if (/present|ongoing|active/i.test(era)) ys.push(new Date().getFullYear());
  return ys.length ? Math.max(...ys) : undefined;
}

/** Year in a register source's citation: the last 4-digit year in it. */
function citationYear(citation: string): number | undefined {
  const ys = (citation.match(/\b(1[5-9]\d\d|20\d\d)\b/g) ?? []).map(Number);
  return ys.length ? ys[ys.length - 1] : undefined;
}

/**
 * Everything the research page lists: the directory entries, then every
 * source the register cites, each tagged with the sites that cite it so the
 * tag rail filters by place. A source keeps its id as its anchor, so a link
 * to `/research#<id>` lands on its card. A source card shows the photograph
 * of the first site that cites it, captioned as that site, never as the
 * source's own image.
 */
export function researchEntries(): ResearchEntry[] {
  const citedBy = new Map<string, string[]>();
  for (const c of CASES) {
    const ids = [...c.evidence.flatMap((e) => e.sourceIds), ...c.sightings.map((s) => s.sourceId), ...c.complications.flatMap((e) => e.sourceIds)];
    for (const id of ids) {
      const list = citedBy.get(id) ?? citedBy.set(id, []).get(id)!;
      if (!list.includes(c.slug)) list.push(c.slug);
    }
  }
  const short = (site: string) => site.replace(/ \(.*\)$/, "").replace(/,.*$/, "");
  const sources: ResearchEntry[] = SOURCES.map((s) => {
    const slugs = citedBy.get(s.id) ?? [];
    const first = CASES.find((c) => c.slug === slugs[0]);
    const photo = first ? PHOTOS[first.slug] : undefined;
    const site = first ? short(first.site) : "";
    return {
      slug: s.id,
      name: s.citation,
      kind: "source",
      tagline: s.verified ? "Opened and checked against what the register cites it for." : "Not yet checked.",
      description: s.todo ? `To do: ${s.todo}` : "",
      url: s.url,
      quote: s.quote,
      tags: slugs.map((x) => short(CASES.find((c) => c.slug === x)!.site).toLowerCase()),
      location: first ? `${site}, ${first.country}` : undefined,
      image: photo?.src,
      imageCredit: photo ? `${photo.credit}, ${photo.license}, Wikimedia Commons` : undefined,
      imageCreditUrl: photo?.sourceUrl,
      imageCaption: photo ? `Cited in the record on ${site}` : undefined,
      verified: s.verified,
      verifiedHow: s.verified ? "The quoted line was found on the page by the source checker." : s.todo,
      year: citationYear(s.citation),
    };
  });
  const entries = RESEARCH.map((e) => ({ ...e, year: yearOf(e.era) }));
  return [...entries, ...sources].map((e) => ({ ...e, regions: regionsOf(e) }));
}

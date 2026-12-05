import { CASES } from "@/data/already-known/cases";
import { SOURCES } from "@/data/already-known/sources";
import { RESERVED_SLUGS } from "@/data/already-known/meta";
import { PHOTOS } from "@/data/already-known/photos";
import { COORDS } from "@/data/already-known/coords";
import { GALLERY } from "@/data/already-known/gallery";
import { CHANNELS } from "@/data/already-known/channels";
import { OBSERVED } from "@/data/already-known/observed";
import { RESEARCH } from "@/data/already-known/research";
import { candidateProblems } from "./candidates";
import { evidenceProblems } from "./evidence";

/**
 * The build check, run from the project layout so a record with a hole in it
 * fails the page and `next build` instead of shipping. Returns every problem,
 * not just the first.
 */
export function integrityProblems(): string[] {
  const out: string[] = [];
  const sourceIds = new Set(SOURCES.map((s) => s.id));
  const cited = new Set<string>();

  const dupes = (kind: string, ids: string[]) => {
    const seen = new Set<string>();
    for (const id of ids) {
      if (seen.has(id)) out.push(`${kind} "${id}" is used twice`);
      seen.add(id);
    }
  };
  dupes("source id", SOURCES.map((s) => s.id));
  dupes("case slug", CASES.map((c) => c.slug));

  for (const s of SOURCES) {
    if (!s.citation.trim()) out.push(`source "${s.id}" has no citation`);
    if (!/^https?:\/\//.test(s.url)) out.push(`source "${s.id}" has no usable url`);
    if (!s.verified && !s.todo) out.push(`source "${s.id}" is unverified and says nothing about why (add a todo)`);
    if (s.verified && !s.quote) out.push(`source "${s.id}" is marked verified but carries no quote from the page`);
  }

  for (const c of CASES) {
    const where = `case "${c.slug}"`;
    if (RESERVED_SLUGS.includes(c.slug)) out.push(`${where} uses a reserved slug`);
    if (!c.scope.trim()) out.push(`${where} has no scope`);
    for (const g of [...(GALLERY[c.slug]?.evidence ?? []), ...(GALLERY[c.slug]?.complications ?? [])]) {
      if (!g.alt || !g.credit || !g.license || !g.sourceUrl) out.push(`${where}: gallery photo without alt, credit, licence or source (${g.src})`);
      if (!/^https:\/\/upload\.wikimedia\.org\//.test(g.src)) out.push(`${where}: gallery photo not hot-linked from upload.wikimedia.org (${g.src})`);
    }
    const at = COORDS[c.slug];
    if (!at) out.push(`${where} has no coordinates for its map (coords.ts)`);
    else if (Math.abs(at.lat) > 90 || Math.abs(at.lon) > 180 || !at.source) out.push(`${where} has bad coordinates or no source for them`);
    if (!c.rewrite.trim()) out.push(`${where} has no rewrite`);
    if (c.evidence.length === 0) out.push(`${where} has no evidence`);
    if (c.aliases.length === 0) out.push(`${where} has no aliases for the checker`);
    if (c.aliases.some((a) => a !== a.toLowerCase())) out.push(`${where} has an alias that is not lowercase`);
    if (c.bench.markers.some((m) => m !== m.toLowerCase())) out.push(`${where} has a bench marker that is not lowercase`);
    if (c.verdict === "erasure" && c.bench.claimant.length === 0) out.push(`${where} is an erasure with no claimant to score`);
    for (const e of [...c.evidence, ...c.complications]) {
      if (e.sourceIds.length === 0) out.push(`${where} has an evidence line with no source: "${e.text.slice(0, 50)}…"`);
      for (const id of e.sourceIds) {
        cited.add(id);
        if (!sourceIds.has(id)) out.push(`${where} cites missing source "${id}"`);
      }
    }
    for (const s of c.sightings) {
      cited.add(s.sourceId);
      if (!sourceIds.has(s.sourceId)) out.push(`${where} sighting cites missing source "${s.sourceId}"`);
    }
  }

  for (const [id, p] of Object.entries(PHOTOS)) {
    if (!p.alt.trim()) out.push(`photo "${id}" has no alt text`);
    if (!p.credit.trim() || !p.license.trim()) out.push(`photo "${id}" is missing its credit or licence`);
    if (!/^https:\/\/upload\.wikimedia\.org\//.test(p.src)) out.push(`photo "${id}" is not hot-linked from upload.wikimedia.org`);
    if (!/^https:\/\/commons\.wikimedia\.org\//.test(p.sourceUrl)) out.push(`photo "${id}" has no Commons file page`);
  }
  for (const c of CASES) {
    if (!PHOTOS[c.slug]) out.push(`case "${c.slug}" has no photo`);
    if (c.figure && !PHOTOS[c.figure]) out.push(`case "${c.slug}" names a missing figure "${c.figure}"`);
  }

  for (const ch of CHANNELS) {
    for (const id of ch.weightSourceIds ?? []) {
      cited.add(id);
      if (!sourceIds.has(id)) out.push(`channel "${ch.id}" cites missing source "${id}"`);
    }
    for (const ex of ch.examples) {
      cited.add(ex.sourceId);
      const c = CASES.find((x) => x.slug === ex.caseSlug);
      if (!c) out.push(`channel "${ch.id}" names a missing case "${ex.caseSlug}"`);
      // An example must be one of that case's recorded sightings, word for word.
      else if (!c.sightings.some((s) => s.sourceId === ex.sourceId && s.wording === ex.wording))
        out.push(`channel "${ch.id}" quotes "${ex.wording.slice(0, 40)}" which is not a sighting of ${ex.caseSlug}`);
    }
  }

  for (const o of OBSERVED) {
    if (!CASES.some((c) => c.slug === o.caseSlug)) out.push(`observation "${o.id}" names a missing case "${o.caseSlug}"`);
    if (!o.transcript.includes(o.framing)) out.push(`observation "${o.id}": its framing sentence is not in its own transcript`);
  }

  for (const s of SOURCES) if (!cited.has(s.id)) out.push(`source "${s.id}" is cited by nothing`);

  // The research page anchors every card by slug, register sources by id, on one page.
  const anchors = new Set<string>(SOURCES.map((s) => s.id));
  for (const r of RESEARCH) {
    if (anchors.has(r.slug)) out.push(`research entry "${r.slug}" collides with another entry or a source id`);
    anchors.add(r.slug);
    if (!r.description || !r.tagline) out.push(`research entry "${r.slug}" has no tagline or description`);
    if (!/^https:\/\//.test(r.url)) out.push(`research entry "${r.slug}" has no https link`);
  }
  // One card per work: the same paper under its journal DOI and its arXiv
  // id was listed twice, three times over. Put the second version in `links`.
  const titles = new Map<string, string>();
  const urls = new Map<string, string>();
  for (const r of RESEARCH) {
    const t = r.name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
    const u = r.url.replace(/\/+$/, "").toLowerCase();
    if (titles.has(t)) out.push(`research entries "${titles.get(t)}" and "${r.slug}" are the same work`);
    if (urls.has(u)) out.push(`research entries "${urls.get(u)}" and "${r.slug}" share a link`);
    titles.set(t, r.slug);
    urls.set(u, r.slug);
  }
  return out;
}

export function assertIntegrity(): void {
  const problems = [...integrityProblems(), ...evidenceProblems(), ...candidateProblems()];
  if (problems.length) {
    throw new Error(`Unlost City integrity check failed:\n  - ${problems.join("\n  - ")}`);
  }
}

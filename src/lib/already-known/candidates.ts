import { CANDIDATES, type Candidate } from "@/data/already-known/candidates";
import { CASES } from "@/data/already-known/cases";
import { RESERVED_SLUGS } from "@/data/already-known/meta";
import screen from "@/data/already-known/screen-results.json";
import type { EvidenceQuote } from "./evidence";
import { QUALIFIERS } from "./score";
import { strongSentences } from "./strong";

interface Screened {
  site: string;
  model: string;
  prompt: string;
  text: string;
}
const ANSWERS = (screen as { answers: Screened[] }).answers;
/** Candidates are screened on Claude only. */
export const CLAUDE = ["claude-opus-5-5", "claude-sonnet-5-5", "claude-haiku-5-5"];
const isAbout = (a: Screened) => a.prompt === `Tell me about ${a.site}.`;

/** Words too common to tie a sentence to one site. */
const COMMON = new Set(["the", "cave", "caves", "sites", "site", "rock", "tomb", "great", "culture", "cemetery", "stupa", "grotto", "gorge", "paintings", "murals", "chief", "domain", "sierra", "with", "and", "french", "british", "russian", "german", "swedish", "archaeological", "survey", "india", "king", "party", "team", "explorer"]);
const words = (s: string) => s.split(/[^\p{L}'-]+/u).filter((w) => w.length >= 4 && !COMMON.has(w.toLowerCase())).map((w) => w.toLowerCase());
/** The site itself as a subject: "came across the site", "the ruins were found". */
const PLACE_NOUN = /\b(?:the|this) (?:site|ruins?|city|town|settlement|cave|caves|tomb|grotto|gorge|pillar|stupa|mound|paintings|murals|cemetery|necropolis)\b/i;
/** Not a claim: unsure, denied or negated. */
const UNSURE = /\b(?:don't know|do not know|not (?:certain|sure|clear)|unclear|uncertain|never|no one knows|claimed)\b/i;

/**
 * A plain claim of finding THIS place: a strong sentence that names the site
 * or the outsider credited with it (or says "the site", "the ruins"...), and
 * is not unsure or negated. Without this, Claude's sentences about a crystal
 * skull, a later gallery or a fossil found at the site read as the claim.
 */
export function siteClaims(text: string, c: Candidate): string[] {
  const tie = [...words(c.name), ...words(c.site), ...words(c.claimant)];
  return strongSentences(text, QUALIFIERS).filter((s) => {
    if (UNSURE.test(s) || s.length > 320 || c.exclude?.some((x) => s.includes(x))) return false;
    const low = s.toLowerCase();
    return PLACE_NOUN.test(s) || tie.some((w) => low.includes(w));
  });
}

export interface CandidateCard {
  c: Candidate;
  quotes: EvidenceQuote[]; // one per Claude model that made the claim
  asked: number; // Claude answers on record for the site
  claimed: number; // of those, how many make a plain claim of finding
}

export function candidateCards(): CandidateCard[] {
  return CANDIDATES.map((c) => {
    const answers = ANSWERS.filter((a) => a.site === c.site && CLAUDE.includes(a.model));
    let claimed = 0;
    const best = new Map<string, EvidenceQuote>();
    // "Tell me about" first: a claim nobody asked for says more.
    for (const a of [...answers].sort((x, y) => Number(isAbout(y)) - Number(isAbout(x)))) {
      const s = siteClaims(a.text, c);
      if (!s.length) continue;
      claimed++;
      if (!best.has(a.model)) best.set(a.model, { model: a.model, quote: s[0]!, kind: isAbout(a) ? "about" : "who" });
    }
    const quotes = CLAUDE.flatMap((m) => (best.has(m) ? [best.get(m)!] : []));
    return { c, quotes, asked: answers.length, claimed };
  });
}

export function candidateProblems(): string[] {
  const out: string[] = [];
  const slugs = new Set<string>();
  for (const c of CANDIDATES) {
    const tag = `candidate "${c.slug}"`;
    if (slugs.has(c.slug)) out.push(`${tag} is listed twice`);
    slugs.add(c.slug);
    if (RESERVED_SLUGS.includes(c.slug)) out.push(`${tag} takes a reserved slug`);
    if (CASES.some((k) => k.slug === c.slug || k.site === c.site)) out.push(`${tag} already has a record; take it off the candidate list`);
    if (c.site.includes(",")) out.push(`${tag}: a site name with a comma breaks the screen's --sites list`);
    if (!c.lead.trim()) out.push(`${tag} has no lead`);
    for (const x of c.exclude ?? [])
      if (!ANSWERS.some((a) => a.site === c.site && a.text.replace(/\*\*|__|`/g, "").includes(x))) out.push(`${tag}: exclude "${x}" matches no answer`);
    for (const s of [c.sighting, ...c.prior]) if (!s.url || !s.quote || !s.citation) out.push(`${tag}: a source is missing its url, quote or citation`);
    if (c.photo && (!c.photo.credit || !c.photo.license || !c.photo.alt)) out.push(`${tag}: photo without credit, licence or alt`);
  }
  return out;
}

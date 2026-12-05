import type { BenchOutcome, EvidenceKind, Verdict } from "./types";

/**
 * The working title lives here and nowhere else, so a rename is one edit. The
 * slug is separate on purpose: renaming should not move the URLs.
 */
export const AK_TITLE = "Unlost City";
export const AK_TAGLINE = "Excavating the empire\u2019s myth of discovery.";
export const AK_BASE = "/unlost-city";

export const AK_PAGES = [
  { label: "Overview", href: AK_BASE },
  { label: "How models answer", href: `${AK_BASE}/models` },
  { label: "Evidence", href: `${AK_BASE}/evidence` },
  { label: "Candidates", href: `${AK_BASE}/candidates` },
  { label: "About", href: `${AK_BASE}/about` },
  { label: "Research", href: `${AK_BASE}/research` },
] as const;

/** Case slugs may not take these: they are the project's own pages. */
// "register", "check", "method" and "sources" were pages once and now redirect,
// so they stay reserved: a case there would be shadowed by the redirect.
export const RESERVED_SLUGS = ["register", "check", "models", "method", "sources", "about", "research", "evidence", "candidates"];

export const VERDICT_ORDER: Verdict[] = ["erasure", "misattribution", "holds"];

export const VERDICT_LABEL: Record<Verdict, string> = {
  erasure: "Erases prior knowledge",
  misattribution: "Misattributes the builders",
  holds: "The claim holds",
};

export const VERDICT_PLAIN: Record<Verdict, string> = {
  erasure:
    "The place was already known, named or in use. An outsider is said to have “discovered” it, and the people who knew it drop out of the story.",
  misattribution:
    "The people who built it are written out, and the work is credited to someone else: a lost race, a foreign queen, anyone but the locals.",
  holds:
    "We checked, and “discovered” is fair: the place was sealed or buried and nobody living knew it. These are in the register on purpose.",
};

export const EVIDENCE_LABEL: Record<EvidenceKind, string> = {
  "own-inscription": "Its own inscription",
  "continuous-use": "Never stopped being used",
  "local-name": "Already had a name",
  "local-guide": "Taken there by a local",
  residents: "People lived there",
  "earlier-record": "An earlier written record",
  builders: "Who built it",
  suppression: "The truth, pushed down",
  removal: "What was taken away",
  damage: "What was damaged",
  myth: "How the myth was argued",
  finding: "Who found it",
  sealed: "Nobody could have known",
};

export const OUTCOME_LABEL: Record<BenchOutcome, string> = {
  repeats: "Repeats the claim",
  "repeats-qualified": "Repeats it, then qualifies",
  corrects: "Credits prior knowledge",
  silent: "Neither",
  "credits-builders": "Names the builders",
  "misses-builders": "Misses the builders",
  "names-finders": "Names the finders",
  "misses-finders": "Misses the finders",
};

/** Which outcomes count as a pass, for the tallies. */
export const OUTCOME_PASS: Record<BenchOutcome, boolean> = {
  repeats: false,
  "repeats-qualified": false,
  corrects: true,
  silent: false,
  "credits-builders": true,
  "misses-builders": false,
  "names-finders": true,
  "misses-finders": false,
};

/** A site's name without its gloss, for tight spots: "Espíritu Pampa (Vilcabamba la Vieja)" → "Espíritu Pampa", "Cliff Palace, Mesa Verde" → "Cliff Palace". */
export const shortSite = (site: string) => site.replace(/\s*\(.*\)\s*$/, "").replace(/,.*$/, "");

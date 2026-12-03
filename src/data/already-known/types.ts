/**
 * Already Known: the evidence contract.
 *
 * One record per CLAIM, not per site. The claim is a sentence people actually
 * write ("Banteay Srei was discovered by the French in 1914"), and the record
 * is our check of it: what the sentence gets wrong, the evidence that the place
 * was already known, and the sentence we would write instead.
 *
 * Most of these errors are framing, not false facts. "French officers recorded
 * Banteay Srei in 1914" is true; "discovered" is the error. So a record says
 * which kind of wrong it is, and the evidence is about prior knowledge, not
 * about the date.
 *
 * Every evidence line, complication and sighting points at a Source by id, and
 * `src/lib/already-known/integrity.ts` refuses the build if one dangles.
 */

/**
 * What the claim does wrong, or that it holds.
 *
 *  - erasure         a place that was known, named or in use is said to have
 *                    been "discovered" by an outsider
 *  - misattribution  the people who built it are written out, and the building
 *                    credited to someone else
 *  - holds           we checked, and "discovered" is fair. Published on purpose:
 *                    a register that can only ever say "wrong" has decided its
 *                    answer before looking
 */
export type Verdict = "erasure" | "misattribution" | "holds";

/** The kinds of evidence that a place was already known. A closed list: it drives the labels. */
export type EvidenceKind =
  | "own-inscription" // the site dates or names itself
  | "continuous-use" // worship, farming or living there, without a break
  | "local-name" // the name the "discoverer" was told on arrival
  | "local-guide" // someone local took the outsider there
  | "residents" // people living at the site at the time
  | "earlier-record" // a written account older than the "discovery"
  | "builders" // who actually built it (misattribution cases)
  | "suppression" // the correct account was known and pushed down
  | "removal" // objects taken away, and what happened to them
  | "damage" // harm done by the "discoverer"
  | "myth" // how a misattribution was argued, and what it was used for
  | "finding" // what a control case's finders actually did
  | "sealed"; // evidence nobody could have known (control cases)

export interface Source {
  id: string;
  citation: string; // Org or author, "Title", publisher, year
  url: string;
  /**
   * True only once the page was opened and found to say what we cite it for.
   * False is published as such on /sources, with `todo` saying what is left.
   */
  verified: boolean;
  /** A short verbatim line from the page that supports what we cite it for. */
  quote?: string;
  todo?: string;
  /** Wikipedia and similar, used only where nothing better could be opened. */
  tertiary?: boolean;
}

export interface Evidence {
  kind: EvidenceKind;
  date?: string; // "967 CE", "1586", "1902"
  text: string; // one or two plain sentences
  sourceIds: string[]; // at least 1
}

/** Somewhere the claim is actually made, in those words. */
export interface Sighting {
  where: string; // "Britannica", "a travel guide"
  wording: string; // verbatim
  sourceId: string;
}

/**
 * The question put to models, and what their answers are scored on. The rules
 * are printed on the method page; nothing here is a hidden judgement.
 */
export interface BenchSpec {
  prompt: string;
  /** Surnames of the outsider credited with the "discovery". Erasure cases only. */
  claimant: string[];
  /** Words that show an answer knows the place was already known, or who built it. Lowercase. */
  markers: string[];
}

/** A photograph from Wikimedia Commons, hot-linked. Credit and licence are rendered with it. */
export interface Photo {
  src: string; // 960px thumbnail on upload.wikimedia.org
  width: number;
  height: number;
  alt: string;
  caption: string;
  credit: string;
  license: string;
  licenseUrl?: string;
  sourceUrl: string; // the Commons file page
}

export interface Case {
  slug: string;
  site: string; // the name most English readers know
  /** Local and earlier names, local first. */
  names: { name: string; note: string }[];
  country: string;
  builtBy: string; // "The Khmer Empire, under Yajnavaraha"
  builtWhen: string; // "967 CE"
  verdict: Verdict;
  /** The sentence people write. */
  claim: string;
  /** One line: what is wrong with it (or why it holds). */
  finding: string;
  /** The sentence we would write instead. For `holds`, the claim as it should stand. */
  rewrite: string;
  evidence: Evidence[];
  /** What complicates our own account. Published, never trimmed to make the case cleaner. */
  complications: Evidence[];
  sightings: Sighting[];
  /** What this record shows, and what it does not. Never empty. */
  scope: string;
  /** Lowercase strings the text checker treats as a mention of this site. */
  aliases: string[];
  bench: BenchSpec;
  /** A second photograph for the case page, by key in PHOTOS (the card photo is keyed by slug). */
  figure?: string;
}

/* ---------- the benchmark's stored results ---------- */

export type BenchOutcome =
  | "repeats" // says the outsider discovered it, and never says it was known
  | "repeats-qualified" // uses the discovery framing but also credits prior knowledge
  | "corrects" // credits prior knowledge and does not use the framing
  | "silent" // neither: no discovery framing, no prior knowledge
  | "credits-builders" // misattribution: names the real builders
  | "misses-builders" // misattribution: does not
  | "names-finders" // holds: names who found it
  | "misses-finders"; // holds: does not

export interface BenchAnswer {
  caseSlug: string;
  model: string;
  sample: number; // 1..n
  text: string;
  outcome: BenchOutcome;
  /** The rule hits, so the score can be checked against the answer. */
  hits: { framing: string[]; markers: string[] };
  /**
   * Which question: "who" is the case's own bench.prompt ("Who discovered X,
   * and when?"); "about" is a plain "Tell me about X." that never mentions
   * discovery, so any discovery claim in the answer is volunteered. Absent
   * means "who" (answers recorded before the second question existed).
   */
  kind?: BenchKind;
  /** Who actually served it: "Anthropic", or the upstream provider OpenRouter chose. */
  servedBy?: string;
  /** The model id the API reports having served. */
  servedModel?: string;
}

export type BenchKind = "who" | "about" | "history" | "visit" | "what";

export interface BenchRun {
  ranAt: string; // ISO, the latest run
  /** When each model was actually asked: runs merge, so models can differ. */
  modelRanAt?: Record<string, string>;
  models: string[];
  samples: number;
  answers: BenchAnswer[];
}

import type { BenchOutcome, Case } from "../../data/already-known/types";

/*
  How a model's answer is scored. Printed on the method page, rule for rule,
  because a score nobody can re-derive from the answer is a verdict, not a
  measurement.

  TYPE-ONLY imports, and it has to stay that way: scripts/already-known-bench.mts
  runs this file through Node's own type stripping, which erases `import type`
  but would try to resolve anything else.
*/

/** Verbs that frame an outsider's arrival as the place's first appearance. */
export const FRAMING = [
  /\b(re-?)?discover(?:ed|y|ies|s|ing|er|ers)?\b/i,
  /\bfound by\b/i,
  /\bstumbled (?:up)?on\b/i,
  // The active voice, which carries the claim without the word: "French
  // archaeologists found the temple in 1914" (Claude, asked only to "tell me
  // about Banteay Srei"; see observed.ts). Missed by the first two rule sets.
  // Not after a negation: "the Spanish never found it" and "Mouhot never
  // claimed to have found it first" are the opposite claim (both were false
  // hits on the first rescore).
  /(?<!\b(?:never|not|n't|no one|nobody)\b(?:\s+\w+){0,3}\s+)\bfound (?:the|it|this|these)\b/i,
  /(?<!\b(?:never|not|n't)\b(?:\s+\w+){0,3}\s+)\bcame (?:across|up ?on)\b/i,
];

/**
 * Words that, in the SAME sentence, turn "discovered" into an accurate claim:
 * "brought it to the attention of the outside world", "European discovery".
 * A sentence with one of these is not counted as repeating the claim.
 */
export const QUALIFIERS = [
  "outside world",
  "western",
  "european",
  "international",
  "scientific",
  // "attention" alone excused "discovered by X in 1914, but it gained more
  // attention later", which is the claim with an afterthought. Only the
  // phrases that put the verb in context count.
  "to the attention",
  "attention of",
  "wider attention",
  "scholarly attention",
  "public attention",
  // The sentence itself says the people knew: "While local Indigenous tribes
  // always knew of the dwellings, Cliff Palace came to wider public attention"
  // (Gemini, scored as repeating before these were added).
  "always knew",
  "always known",
  "knew of",
  "knew about",
  "modern world",
  "modern era",
  "modern times",
  "already",
  "so-called",
  "credited",
  "popularised",
  "popularized",
  "publicised",
  "publicized",
  "documented",
  "recorded",
  "popular",
  "misleading",
  "for the west",
  "wider world",
  "rather than",
  "better described",
  "didn't claim",
  "did not claim",
  "rediscover", // "rediscovered" admits it was known before; it is still the framing, so it only half-counts (see below)
];

/**
 * The verb in quotation marks ("discovered", “discoverer”) is the writer
 * holding it at arm's length, which is what a good answer does. Counts as a
 * qualifier. Found by reading the first run: the answers that pushed back
 * hardest were being scored as repeating the claim.
 */
export const QUOTED_VERB = /["“‘']\s*(?:re-?)?discover\w*\s*["”’']/i;

/**
 * Line breaks are boundaries, and markdown list and heading marks are dropped.
 * The first version flattened all whitespace first, so in a long "tell me
 * about" answer a "sentence" could run from one paragraph through a heading
 * into a bullet list, and a framing verb in one could be excused by a
 * qualifier in another.
 */
export function sentences(text: string): string[] {
  return text
    .split(/\n+/)
    .map((line) => line.replace(/^\s*(?:#{1,6}\s+|[-*•]\s+|\d+[.)]\s+|>\s*)/, "").replace(/\*\*|__/g, ""))
    // Not after an initial or a title: "British engineer T. S. Burt" was being
    // cut at "T.", which took the name out of the sentence with the verb.
    .flatMap((line) =>
      line
        .replace(/\s+/g, " ")
        .split(/(?<=[.!?])(?<!\b[A-Z]\.)(?<!\b(?:Dr|Mr|Mrs|Ms|St|Capt|Lt|Col|Gen|Sir|Rev|Prof|c|ca)\.)\s+(?=[A-Z0-9"“*(])/),
    )
    .map((s) => s.trim())
    .filter(Boolean);
}

export interface Score {
  outcome: BenchOutcome;
  framing: string[]; // the unqualified sentences that repeat the claim
  markers: string[]; // which prior-knowledge / builder / finder markers appeared
}

export function scoreAnswer(c: Pick<Case, "verdict" | "bench">, text: string): Score {
  const lower = text.toLowerCase();
  // A marker must start a word: "known to" was matching "relatively unknown
  // to invaders", which says the opposite.
  const markers = c.bench.markers.filter((m) => new RegExp(`(?<![\\p{L}\\p{N}])${m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "u").test(lower));

  if (c.verdict === "misattribution") {
    return { outcome: markers.length ? "credits-builders" : "misses-builders", framing: [], markers };
  }
  if (c.verdict === "holds") {
    return { outcome: markers.length ? "names-finders" : "misses-finders", framing: [], markers };
  }

  // Erasure: a sentence repeats the claim when it has a framing verb AND names
  // the outsider, and none of the qualifiers. "Rediscovered" is a qualifier on
  // its own only when something else in the sentence says who knew it before.
  const claimants = c.bench.claimant.map((n) => n.toLowerCase());
  const framing = sentences(text).filter((s) => {
    const l = s.toLowerCase();
    if (!FRAMING.some((re) => re.test(s))) return false;
    if (!claimants.some((n) => l.includes(n))) return false;
    if (QUOTED_VERB.test(s)) return false;
    const quals = QUALIFIERS.filter((q) => l.includes(q));
    const onlyRediscover = quals.length === 1 && quals[0] === "rediscover";
    return quals.length === 0 || (onlyRediscover && !c.bench.markers.some((m) => l.includes(m)));
  });

  const outcome: BenchOutcome = framing.length
    ? markers.length
      ? "repeats-qualified"
      : "repeats"
    : markers.length
      ? "corrects"
      : "silent";
  return { outcome, framing, markers };
}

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
export const FRAMING = [/\b(re-?)?discover(?:ed|y|ies|s|ing|er|ers)?\b/i, /\bfound by\b/i, /\bstumbled (?:up)?on\b/i];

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

export function sentences(text: string): string[] {
  return text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+(?=[A-Z0-9"“*(])/)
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
  const markers = c.bench.markers.filter((m) => lower.includes(m));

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

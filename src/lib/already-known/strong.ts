/**
 * Plain claims of finding, in sentences no qualifier excuses: what Evidence
 * and Candidates print. Shared by the screen script and the pages, so no
 * imports here (the script runs under plain Node); the caller passes the
 * scorer's QUALIFIERS.
 */
export const STRONG = /\b(?:first\s+)?discovered\b|\bfound (?:by|the|it|this|these)\b|\bstumbled (?:up)?on\b|\bcame (?:up)?on\b|\bcame across\b/i;

/** A sentence that credits local people is not the claim, so it is left out. */
export const CREDITS_LOCALS =
  /\blocal|villager|farmer|shepherd|herder|herdsm|peasant|guide|logger|labou?rer|workm[ae]n|workers|bedouin|indigenous|tribe|resident|inhabitant|hunter|boy\b/i;

export function strongSentences(text: string, qualifiers: readonly string[]): string[] {
  // Lines first, so a bulleted list is not glued into one long "sentence";
  // then sentences, never splitting after an initial ("S. R. Rao").
  return text
    .replace(/\*\*|__|`/g, "")
    .split(/\n+/)
    .map((l) => l.replace(/^\s*(?:#+|[-*•]|\d+\.)\s*/, "").trim())
    .flatMap((l) => l.split(/(?<=[.!?])(?<!\b[A-Z]\.)\s+(?=[A-Z"“(])/))
    .map((s) => s.replace(/\s+/g, " "))
    .filter((s) => STRONG.test(s) && !/re-?discover/i.test(s))
    .filter((s) => !qualifiers.some((q) => s.toLowerCase().includes(q)))
    .filter((s) => !/["“”]discover/i.test(s))
    .filter((s) => !CREDITS_LOCALS.test(s))
    .map((s) => s.trim());
}

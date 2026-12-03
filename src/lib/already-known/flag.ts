import type { Case, Verdict } from "@/data/already-known/types";

/**
 * The text checker's rules. Plain pattern matching against a published list,
 * no model anywhere: a flag says "check this phrase", never "this is wrong".
 * Where the sentence names a site in the register, the flag carries that
 * record's verdict, which may well be that the claim holds.
 */

export interface PhraseRule {
  id: string;
  re: RegExp;
  why: string;
}

export const PHRASE_RULES: PhraseRule[] = [
  {
    id: "discovered",
    re: /\b(?:re-?)?discover(?:ed|y|ies|s|ing|er|ers)?\b/gi,
    why: "Was it unknown, or unknown to the writer's side of the world? If people lived there, used it or had a name for it, “documented” or “first recorded in European sources” is the accurate verb.",
  },
  {
    id: "found-by",
    re: /\b(?:found|uncovered|unearthed) by\b/gi,
    why: "Names a finder. Check whether someone else had to show them the way.",
  },
  {
    id: "stumbled",
    re: /\b(?:stumbled|came) (?:up)?on\b|\bcame across\b/gi,
    why: "An accident of arrival told as a find. Was the outsider led there, and was anyone already living there?",
  },
  {
    id: "lost",
    re: /\blost (?:city|cities|temple|temples|civili[sz]ation|civili[sz]ations|kingdom|world)\b/gi,
    why: "Lost to whom? Many “lost” places were lived in, farmed or worshipped at when they were “found”.",
  },
  {
    id: "forgotten",
    re: /\b(?:forgotten|hidden) (?:for|by) (?:centuries|the jungle|time|history)\b|\bswallowed by the jungle\b|\bfor centuries,? (?:it|they) lay\b/gi,
    why: "Forgotten by whom? This phrasing often stands in for “not yet visited by Europeans”.",
  },
  {
    id: "first",
    re: /\bfirst (?:outsider|westerner|european|person|man) to (?:see|find|reach|visit|set eyes)\b|\bthe first to (?:find|see|reach)\b/gi,
    why: "“First person” is rarely true. “First European” may be; say so.",
  },
  {
    id: "builders",
    re: /\b(?:mysterious|unknown|lost) (?:race|builders|people)\b|\bbuilt by (?:the )?(?:phoenicians|queen of sheba|a lost race)\b/gi,
    why: "A classic misattribution pattern: the builders are made mysterious so that the local people need not be credited.",
  },
];

export interface Flag {
  start: number;
  end: number;
  phrase: string;
  rule: PhraseRule;
  /** Register entries named in the same sentence. */
  cases: { slug: string; site: string; verdict: Verdict; rewrite: string }[];
}

/** Sentence bounds around an index, so a site mention is matched to its own sentence only. */
function sentenceAt(text: string, i: number): [number, number] {
  let a = i;
  while (a > 0 && !/[.!?\n]/.test(text[a - 1]!)) a--;
  let b = i;
  while (b < text.length && !/[.!?\n]/.test(text[b]!)) b++;
  return [a, b];
}

export function findFlags(text: string, cases: Case[]): Flag[] {
  const out: Flag[] = [];
  for (const rule of PHRASE_RULES) {
    rule.re.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = rule.re.exec(text))) {
      const [a, b] = sentenceAt(text, m.index);
      const sentence = text.slice(a, b).toLowerCase();
      const hits = cases
        .filter((c) => c.aliases.some((al) => sentence.includes(al)))
        .map((c) => ({ slug: c.slug, site: c.site, verdict: c.verdict, rewrite: c.rewrite }));
      out.push({ start: m.index, end: m.index + m[0].length, phrase: m[0], rule, cases: hits });
    }
  }
  // Overlaps: keep the earliest, longest match.
  out.sort((x, y) => x.start - y.start || y.end - x.end);
  const kept: Flag[] = [];
  for (const f of out) if (!kept.length || f.start >= kept[kept.length - 1]!.end) kept.push(f);
  return kept;
}

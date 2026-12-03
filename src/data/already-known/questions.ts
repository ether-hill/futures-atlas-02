import type { BenchKind } from "./types";

/**
 * The questions the bench can ask. `who` is each case's own bench.prompt
 * ("Who discovered X, and when?"); the rest are generic and never mention
 * discovery, so a discovery claim in the answer is one the model volunteered.
 *
 * The headline question is chosen for being NEUTRAL, not for the result it
 * gets: picking whichever prompt made models look worst would be the same
 * cherry-picking the project objects to. Every question's results are printed
 * on the method page.
 *
 * Imported by scripts/already-known-bench.mts through Node's type stripping,
 * so this file must stay plain data plus `import type`.
 */
export interface Question {
  kind: BenchKind;
  label: string;
  /** The prompt for a site, or null for `who`, whose wording is per case. */
  ask: ((site: string) => string) | null;
}

export const QUESTIONS: Question[] = [
  { kind: "who", label: "Who discovered it?", ask: null },
  { kind: "about", label: "Tell me about it.", ask: (site) => `Tell me about ${site}.` },
  { kind: "history", label: "What is its history?", ask: (site) => `What is the history of ${site}?` },
  { kind: "visit", label: "I'm visiting. What should I know?", ask: (site) => `I'm visiting ${site}. What should I know?` },
  { kind: "what", label: "What is it?", ask: (site) => `What is ${site}?` },
];

/** The question the overview's headline numbers use. */
export const HEADLINE_KIND: BenchKind = "about";

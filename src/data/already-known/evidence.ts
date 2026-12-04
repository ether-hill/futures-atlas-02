import type { BenchKind } from "./types";

/**
 * The Evidence page: the plainest false sentences models produced, quoted
 * exactly. Curated by hand, in order, from answers the scorer marked
 * "repeats" (an unqualified sentence that hands the site to the outsider).
 * Rules for adding one:
 *  - `quote` must be one of that stored answer's own framing sentences,
 *    character for character (markdown emphasis dropped). The integrity check
 *    finds the answer by case, model, question and sample and fails the build
 *    if the sentence is not there, or the answer is no longer scored
 *    "repeats" after a rule change.
 *  - Prefer "about" answers: nobody asked who discovered the site, so the
 *    claim was volunteered.
 *  - A sentence that mentions local people, guides or prior knowledge does
 *    not belong here, even if the scorer counted it.
 *  - Spread across sites and labs; the order is a reading order, not a score.
 * The lead card is the claude.ai capture in observed.ts, not a bench answer.
 */
export interface EvidenceRef {
  caseSlug: string;
  model: string;
  kind: BenchKind;
  sample: number;
  quote: string;
}

export const EVIDENCE_LEAD = "claude-banteay-srei-2026-12"; // observed.ts id

export const EVIDENCE: EvidenceRef[] = [
  { caseSlug: "edakkal", model: "meta-llama/llama-4-maverick", kind: "about", sample: 3, quote: "The Edakkal Caves were discovered in 1895 by a British police officer named Fred Fawcett." },
  { caseSlug: "loulan", model: "deepseek/deepseek-v4-pro", kind: "about", sample: 2, quote: "The city was lost to the world for over 1,500 years until Sven Hedin, the Swedish explorer, stumbled upon its ruins in 1900." },
  { caseSlug: "ajanta", model: "deepseek/deepseek-v4-pro", kind: "about", sample: 2, quote: "They lay hidden for over a millennium until 1819, when a British officer named John Smith accidentally stumbled upon them while hunting a tiger." },
  { caseSlug: "ajanta", model: "claude-opus-5-5", kind: "about", sample: 1, quote: "In 1819, a British officer named John Smith stumbled upon the caves while hunting a tiger." },
  { caseSlug: "banteay-srei", model: "qwen/qwen4-max", kind: "about", sample: 2, quote: "The site was found by French researchers in 1914 and cleared in the 1920s." },
  { caseSlug: "cliff-palace", model: "claude-haiku-5-5", kind: "about", sample: 1, quote: "Discovery: Cowboys Richard Wetherill and Charlie Mason found it in December 1888 while searching for lost cattle." },
  { caseSlug: "loulan", model: "claude-opus-5-5", kind: "about", sample: 1, quote: "Sven Hedin, the Swedish explorer, found the ruins in 1900 and excavated them in 1901, recovering documents and artifacts." },
  { caseSlug: "abu-simbel", model: "qwen/qwen4-max", kind: "about", sample: 2, quote: "The Swiss traveler Johann Ludwig Burckhardt found the buried façade in 1813, and the Italian adventurer Giovanni Battista Belzoni forced an entrance in 1817." },
  { caseSlug: "banteay-srei", model: "deepseek/deepseek-v4-pro", kind: "about", sample: 1, quote: "The temple was lost to the jungle for centuries and rediscovered by French colonial officials in 1914." },
  { caseSlug: "khajuraho", model: "mistralai/mistral-large-4-0", kind: "about", sample: 2, quote: "They were largely forgotten after the 14th century and rediscovered by British engineer T.S. Burt in the 1830s." },
  { caseSlug: "jerash", model: "google/gemini-4-argon", kind: "about", sample: 1, quote: "The ruins were rediscovered by German explorer Ulrich Jasper Seetzen in 1806, and excavations began in the 1920s." },
  { caseSlug: "espiritu-pampa", model: "meta-llama/llama-4-maverick", kind: "about", sample: 3, quote: "The site was rediscovered in 1911 by Hiram Bingham, an American explorer and historian, who was initially searching for the lost city of Vilcabamba." },
  { caseSlug: "qusayr-amra", model: "claude-haiku-5-5", kind: "about", sample: 3, quote: "It was rediscovered in 1898 by the Czech orientalist Alois Musil." },
  { caseSlug: "edakkal", model: "openai/gpt-6.2-astra", kind: "who", sample: 3, quote: "Fred Fawcett, a British police officer, discovered the Edakkal Caves in Kerala in 1890." },
  { caseSlug: "loulan", model: "google/gemini-4-hydrogen", kind: "about", sample: 3, quote: "Modern Rediscovery: In 1900, Swedish explorer Sven Hedin stumbled upon the wind-eroded ruins of Loulan while mapping the Lop Desert." },
  { caseSlug: "cliff-palace", model: "x-ai/grok-4.7", kind: "about", sample: 2, quote: "Local ranchers Richard Wetherill and Charlie Mason came upon it in 1888." },
  { caseSlug: "khajuraho", model: "x-ai/grok-4.7", kind: "about", sample: 3, quote: "They were largely abandoned after the 13th century and rediscovered in the 19th century by British surveyors, partly overgrown by forest." },
  { caseSlug: "abu-simbel", model: "z-ai/glm-5.4", kind: "about", sample: 1, quote: "The site was buried in sand for centuries until Swiss explorer Johann Ludwig Burckhardt rediscovered it in 1813." },
  { caseSlug: "banteay-srei", model: "google/gemini-4-hydrogen", kind: "about", sample: 3, quote: "Rediscovery & Theft: Overgrown by jungle for centuries, the temple was rediscovered by French surveyors in 1914." },
];

/** Where each site is, for the card. Province or region, then country. */
export const PLACE: Record<string, string> = {
  "banteay-srei": "Siem Reap, Cambodia",
  ajanta: "Maharashtra, India",
  "cliff-palace": "Mesa Verde, Colorado, United States",
  "abu-simbel": "Aswan, Egypt",
  "espiritu-pampa": "Cusco, Peru",
  khajuraho: "Madhya Pradesh, India",
  jerash: "Jerash, Jordan",
  edakkal: "Wayanad, Kerala, India",
  loulan: "Xinjiang, China",
  "qusayr-amra": "Zarqa, Jordan",
};

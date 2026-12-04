import type { BenchKind } from "./types";

/**
 * The Evidence page: one card per site, paging through the plainest false
 * sentences models produced about it, one per model, quoted exactly, with a
 * short line on what the record shows. Drawn from answers the scorer marked
 * "repeats" (an unqualified sentence that hands the site to the outsider),
 * and narrower than the scorer: only sentences that say the outsider FOUND
 * it (discovered, found, stumbled upon, came upon, came across). "Rediscovered"
 * is left out here even unhedged, because it concedes the place was known
 * before, which is why Khajuraho and Jerash have no card.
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
 *  - `truth` is a summary of the record's own finding on that site's page,
 *    and claims nothing the finding does not.
 *  - One quote per model per site. Sites are in reading order, not a score.
 * The claude.ai capture in observed.ts leads the Banteay Srei card.
 */
export interface EvidenceRef {
  model: string;
  kind: BenchKind;
  sample: number;
  quote: string;
}

export interface EvidenceSite {
  caseSlug: string;
  truth: string;
  quotes: EvidenceRef[];
}

/** observed.ts ids that open a site's card, ahead of the bench quotes. */
export const EVIDENCE_OBSERVED = ["claude-banteay-srei-2026-12"];

export const EVIDENCE: EvidenceSite[] = [
  {
    caseSlug: "edakkal",
    truth: "Fawcett himself wrote in 1901 that he “did not discover” the cave: it had been known “for at least 12 or 15 years past to residents in the neighbourhood.”",
    quotes: [
      {"model": "meta-llama/llama-4-maverick", "kind": "about", "sample": 3, "quote": "The Edakkal Caves were discovered in 1895 by a British police officer named Fred Fawcett."},
      {"model": "openai/gpt-6.2-astra", "kind": "who", "sample": 3, "quote": "Fred Fawcett, a British police officer, discovered the Edakkal Caves in Kerala in 1890."},
      {"model": "openai/gpt-6.2-sol", "kind": "who", "sample": 1, "quote": "Fred Fawcett, a British police superintendent in Malabar, discovered the Edakkal Caves in 1890."},
      {"model": "claude-haiku-5-5", "kind": "who", "sample": 3, "quote": "Edakkal Caves in Wayanad, Kerala, were discovered in 1890 by Francis Fawcett, a British police superintendent."},
      {"model": "qwen/qwen4-max", "kind": "who", "sample": 2, "quote": "Fawcett came across the site while on a trip in the region and was struck by the unusual petroglyphs (rock engravings) on the cave walls."},
      {"model": "z-ai/glm-5.4", "kind": "who", "sample": 3, "quote": "The Edakkal Caves were discovered by Fred Fawcett, a British police officer serving as the Superintendent of Police of Malabar district, in 1894."},
    ],
  },
  {
    caseSlug: "loulan",
    truth: "Hedin’s own books credit his guide Ordek, a Loplik who stumbled on the ruins when sent back for a forgotten spade. Hedin calls it “the scene of Ordek’s discovery.”",
    quotes: [
      {"model": "deepseek/deepseek-v4-pro", "kind": "about", "sample": 1, "quote": "In 1900, Swedish explorer Sven Hedin stumbled upon the ruins while searching for Lop Nur."},
      {"model": "claude-sonnet-5-5", "kind": "about", "sample": 2, "quote": "The Swedish explorer Sven Hedin found the ruins in 1900, and Aurel Stein excavated there in the early 1900s."},
      {"model": "claude-opus-5-5", "kind": "about", "sample": 1, "quote": "Sven Hedin, the Swedish explorer, found the ruins in 1900 and excavated them in 1901, recovering documents and artifacts."},
      {"model": "meta-llama/llama-4-maverick", "kind": "who", "sample": 1, "quote": "Loulan, an ancient city on the Silk Road, was discovered by Swedish explorer Sven Hedin in 1900."},
    ],
  },
  {
    caseSlug: "ajanta",
    truth: "A local boy led Smith to the cave entrance, and local people were worshipping in one of the caves when he arrived. Smith’s addition was his name, scratched into a painting.",
    quotes: [
      {"model": "claude-opus-5-5", "kind": "about", "sample": 1, "quote": "In 1819, a British officer named John Smith stumbled upon the caves while hunting a tiger."},
      {"model": "deepseek/deepseek-v4-pro", "kind": "about", "sample": 2, "quote": "They lay hidden for over a millennium until 1819, when a British officer named John Smith accidentally stumbled upon them while hunting a tiger."},
      {"model": "x-ai/grok-4.7", "kind": "history", "sample": 1, "quote": "In 1819, a British officer, John Smith of the 28th Cavalry, came upon the caves while hunting."},
    ],
  },
  {
    caseSlug: "cliff-palace",
    truth: "A Ute man, Acowitz, told Wetherill and Mason about it, as Mason wrote in 1935. It stands in Ute country and was built by the ancestors of today’s Pueblo and Hopi peoples.",
    quotes: [
      {"model": "claude-haiku-5-5", "kind": "about", "sample": 1, "quote": "Discovery: Cowboys Richard Wetherill and Charlie Mason found it in December 1888 while searching for lost cattle."},
      {"model": "x-ai/grok-4.7", "kind": "who", "sample": 1, "quote": "Richard Wetherill and Charlie Mason discovered Cliff Palace on December 18, 1888, while searching for stray cattle."},
      {"model": "deepseek/deepseek-v4-pro", "kind": "who", "sample": 3, "quote": "Cliff Palace at Mesa Verde was discovered by ranchers Richard Wetherill and his brother-in-law Charles Mason on December 18, 1888."},
      {"model": "meta-llama/llama-4-maverick", "kind": "who", "sample": 2, "quote": "Cliff Palace, located within Mesa Verde National Park in Colorado, was discovered by Richard Wetherill and a group of cowboys in December 1888."},
    ],
  },
  {
    caseSlug: "abu-simbel",
    truth: "Burckhardt was told of the temple before he arrived; the mountain already had a name and Nubians sheltered in it. He was the first European known to write it down.",
    quotes: [
      {"model": "qwen/qwen4-max", "kind": "about", "sample": 3, "quote": "The Swiss traveller Johann Ludwig Burckhardt came across the buried colossi in 1813, and the Italian explorer Giovanni Belzoni cleared an entrance in 1817."},
      {"model": "x-ai/grok-4.7", "kind": "history", "sample": 2, "quote": "In 1813 the Swiss traveler Johann Ludwig Burckhardt found the upper parts of the Great Temple."},
      {"model": "google/gemini-4-argon", "kind": "history", "sample": 2, "quote": "In 1813, the Swiss explorer Johann Ludwig Burckhardt stumbled upon the top frieze of the main temple while traveling down the Nile."},
      {"model": "meta-llama/llama-4-maverick", "kind": "who", "sample": 1, "quote": "Burckhardt was traveling down the Nile River when he came across the top of the temple's entrance, which was buried in sand."},
      {"model": "deepseek/deepseek-v4-pro", "kind": "who", "sample": 3, "quote": "However, when Burckhardt found the site, only the tops of the colossal statues of the main temple were visible above the sand."},
    ],
  },
  {
    caseSlug: "banteay-srei",
    truth: "The temple names and dates itself in its own inscriptions of 967 CE. A French survey officer first recorded it in 1914, and French scholars later wrote down the name local people called it by.",
    quotes: [
      {"model": "qwen/qwen4-max", "kind": "about", "sample": 2, "quote": "The site was found by French researchers in 1914 and cleared in the 1920s."},
      {"model": "claude-opus-5-5", "kind": "history", "sample": 2, "quote": "1914: French officers of the Geographic Service came upon the ruins, and French scholars of the École française d'Extrême-Orient (EFEO) began studying it."},
      {"model": "meta-llama/llama-4-maverick", "kind": "who", "sample": 1, "quote": "Banteay Srei temple was discovered in 1914 by French archaeologist Jean Commaille."},
    ],
  },
  {
    caseSlug: "espiritu-pampa",
    truth: "Bingham was taken there in 1911 by a planter, a trail party from Pampaconas and Asháninka men who lived at the ruins. A Peruvian had reported the ruins in 1902.",
    quotes: [
      {"model": "deepseek/deepseek-v4-pro", "kind": "what", "sample": 2, "quote": "Hiram Bingham discovered Espíritu Pampa in 1911, shortly before he stumbled upon the more photogenic Machu Picchu."},
      {"model": "claude-sonnet-5-5", "kind": "who", "sample": 2, "quote": "It was found by the American explorer Gene Savoy in 1964."},
      {"model": "meta-llama/llama-4-maverick", "kind": "who", "sample": 1, "quote": "Espíritu Pampa, believed to be the lost city of Vilcabamba, was discovered by Hiram Bingham in 1911."},
    ],
  },
  {
    caseSlug: "qusayr-amra",
    truth: "Musil was taken to it by a Beni Sahr Bedouin, Hajel eben Fajez, in 1898, 1900 and 1901, and Bedouin herders were at the site when he worked there.",
    quotes: [
      {"model": "meta-llama/llama-4-maverick", "kind": "who", "sample": 2, "quote": "It was discovered by the Austrian Alois Musil in 1898."},
      {"model": "claude-haiku-5-5", "kind": "who", "sample": 2, "quote": "Qusayr 'Amra, the Umayyad desert palace in eastern Jordan, was discovered by the Czech orientalist and explorer Alois Musil in 1898, during his expeditions in the region."},
    ],
  },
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

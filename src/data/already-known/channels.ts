/**
 * Where the wrong version lives: four KINDS of source the register caught
 * repeating a claim, each with its real sightings.
 *
 * This is not a measurement of any model's training data. No frontier lab
 * publishes its mix today, so nobody outside can rank what a model learned
 * the phrasing from. What can be said, and is: these are the four kinds of
 * page the claims turned up on, and each kind is the sort of text training
 * sets are built from. The only weights printed are from labs that DID
 * publish theirs (`gpt3-mix`, `llama-mix`), and they are labelled as such.
 *
 * `crawl` is a Common Crawl collection that holds a 200 capture of that exact
 * URL, looked up in index.commoncrawl.org on `crawlChecked`. Common Crawl is
 * the public web archive most published training sets start from. Absent
 * means "not looked up, or not found in the crawls we checked", never "not in
 * any training set".
 *
 * Every sourceId must exist in sources.ts (the integrity check enforces it).
 */

export interface ChannelExample {
  caseSlug: string;
  wording: string; // verbatim, as in the case's sightings
  sourceId: string;
  crawl?: string;
}

export interface Channel {
  id: string;
  name: string;
  why: string; // why this kind of source carries weight with a model
  weightSourceIds?: string[];
  examples: ChannelExample[];
}

export const CRAWL_CHECKED = "2026-12-03";

export const CHANNELS: Channel[] = [
  {
    id: "encyclopedia",
    name: "Wikipedia",
    why: "In the two training mixes we could check, Wikipedia is read more than once: GPT-3 went through its copy 3.4 times, sampling sources it saw as higher quality more often, and LLaMA 2.45 times. LLaMA also kept only the web pages a classifier judged to look like the pages Wikipedia cites.",
    weightSourceIds: ["gpt3-mix", "llama-mix"],
    examples: [{ caseSlug: "banteay-srei", wording: "rediscovered in 1914", sourceId: "wiki-banteay-srei" }],
  },
  {
    id: "heritage",
    name: "Heritage authorities and state media",
    why: "National archaeology services and state news agencies are the sources a careful writer, or a quality filter, trusts most. When they repeat the frame, it arrives with their authority attached.",
    examples: [
      { caseSlug: "ajanta", wording: "stumbled upon one of the caves", sourceId: "gac-ajanta-claim" },
      {
        caseSlug: "espiritu-pampa",
        wording: "Savoy es considerado el descubridor de cuatro de los sitios arqueológicos más importantes de Perú",
        sourceId: "andina-savoy-2007",
      },
    ],
  },
  {
    id: "popular",
    name: "Libraries and popular history",
    why: "Explainers written to be read widely, then quoted, summarised and linked to. The headline is the line that travels, and it is the line that says “discovered”.",
    examples: [
      { caseSlug: "abu-simbel", wording: "Burckhardt had discovered the temple of Ramesses II at Abu Simbel", sourceId: "lindahall-burckhardt" },
      { caseSlug: "cliff-palace", wording: "was discovered by rancher Richard Wetherill", sourceId: "ancientpages-cp" },
    ],
  },
  {
    id: "colonial",
    name: "Guidebooks and the news",
    why: "Where the phrasing started, and where it is renewed. Colonial-era guides are out of copyright, so they are freely republished and crawled; wire stories and obituaries are syndicated to hundreds of sites in a day, each copy one more page that says it.",
    examples: [
      { caseSlug: "banteay-srei", wording: "its discovery by lieutenant Marec", sourceId: "angkor-guide-bs" },
      {
        caseSlug: "espiritu-pampa",
        wording: "Savoy was credited with finding four of Peru's most important archaeological sites, including Vilcabamba",
        sourceId: "hnn-ap-obit",
      },
    ],
  },
];

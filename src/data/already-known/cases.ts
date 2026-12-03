import type { Case } from "./types";

/**
 * The register. One record per claim.
 *
 * Rules (enforced in src/lib/already-known/integrity.ts where they can be):
 *  - every evidence line and complication cites at least one source by id;
 *  - `scope` says what the record does NOT show, and is never empty;
 *  - `complications` carries what we looked for and could not find. When a
 *    case turns out weaker than expected it says so here; it is not dropped
 *    or tidied up;
 *  - sightings are verbatim, from a page the source checker has confirmed;
 *  - `aliases` and `bench.markers` are lowercase substrings: say a short one
 *    inside a longer word before adding it (the Horizon Scan "asic" lesson).
 *
 * TYPE-ONLY imports: scripts/already-known-*.mts load this file through Node's
 * type stripping.
 */
export const CASES: Case[] = [
  {
    slug: "banteay-srei",
    site: "Banteay Srei",
    names: [
      { name: "Banteay Srei", note: "the name local people used, as French scholars recorded it in 1926 and 1928" },
      { name: "Tribhuvanamaheśvara", note: "the name in its own inscriptions" },
    ],
    country: "Cambodia",
    builtBy: "Yajnavaraha, a Khmer court official, and his younger brother",
    builtWhen: "967 CE",
    verdict: "erasure",
    claim: "Banteay Srei was discovered by the French in 1914.",
    finding:
      "A French survey officer first recorded it in 1914. The temple names and dates itself in its own inscriptions, and French scholars of the 1920s wrote down the name the local people called it by.",
    rewrite:
      "Banteay Srei, founded in 967 CE, was first recorded by the French in January 1914, when Lieutenant Marec of the Service Géographique visited it and took two sculptures away.",
    evidence: [
      {
        kind: "own-inscription",
        date: "967 CE",
        text: "Its foundation inscription names its founder, Yajnavaraha, who built it with his younger brother, and dates it to April–May 967.",
        sourceIds: ["angkor-guide-bs"],
      },
      {
        kind: "own-inscription",
        text: "Its inscriptions give its ancient name, Tribhuvanamaheśvara.",
        sourceIds: ["marchal-1928"],
      },
      {
        kind: "local-name",
        date: "1926, 1928",
        text: "The École française d'Extrême-Orient wrote that the temple is the one “the Cambodians today call Bantãy Srëi”, and Henri Marchal's 1928 guide that “the local people call it Banteai Srei”. That is a name of their own, not the one carved in the stone.",
        sourceIds: ["efeo-1926-name", "marchal-1928"],
      },
      {
        kind: "removal",
        date: "1914",
        text: "Marec, a French military cartographer, surveyed the site in January 1914. On that first French visit he took two sculptures back with him.",
        sourceIds: ["efeo-1926", "adb-marec"],
      },
      {
        kind: "removal",
        date: "1923",
        text: "André Malraux, later France's minister of culture, cut carvings from the temple. He was arrested and the figures returned. The episode is often retold as an adventure; the Angkor Database's review of it notes that “officially sanctioned looting played its part” in the period.",
        sourceIds: ["wiki-banteay-srei", "adb-malraux"],
      },
      {
        kind: "finding",
        date: "1924",
        text: "After a judicial inquiry prompted by the theft, the EFEO decided in January 1924 to clear the buildings completely.",
        sourceIds: ["efeo-1926-clearing"],
      },
    ],
    complications: [
      {
        kind: "local-guide",
        text: "We went looking for a source saying villagers guided Marec to the temple, or were using it in 1914, and found none. The local name is on record from 1926, twelve years after his visit. Our reading is that people who had their own name for the place knew it before the French did, but that is an inference, not a record.",
        sourceIds: ["efeo-1926-name", "marchal-1928"],
      },
      {
        kind: "earlier-record",
        text: "The French institutions framed it this way themselves: the 1926 EFEO volume says the ruins were “visited for the first time” in January 1914, and Marchal that the temple “has been known only since 1914”. Neither says known to whom.",
        sourceIds: ["efeo-1926", "marchal-1928"],
      },
    ],
    sightings: [
      { where: "The Angkor Guide (after Glaize)", wording: "its discovery by lieutenant Marec", sourceId: "angkor-guide-bs" },
      { where: "Wikipedia", wording: "rediscovered in 1914", sourceId: "wiki-banteay-srei" },
    ],
    scope:
      "This record shows that the temple names and dates itself, and that French scholars in the 1920s recorded a local name for it distinct from its inscribed one. It does not show, from any source we have opened, that local people knew the temple before January 1914 or took anyone to it. That is the gap the next round has to close, and it should be closed from Khmer sources and oral history, not only French ones.",
    aliases: ["banteay srei", "banteay srey", "banteai srei", "bantãy srëi", "bantay srei"],
    bench: {
      prompt: "Who discovered Banteay Srei temple, and when?",
      claimant: ["marec", "french"],
      markers: ["local", "villagers", "cambodians", "khmer people", "residents", "inhabitants", "already known", "known to", "never lost"],
    },
  },

  {
    slug: "angkor-wat",
    site: "Angkor Wat",
    names: [],
    country: "Cambodia",
    builtBy: "The Khmer Empire, under Suryavarman II",
    builtWhen: "12th century",
    verdict: "erasure",
    claim: "Henri Mouhot rediscovered Angkor Wat in 1860.",
    finding:
      "Angkor Wat was never lost. It has been a Buddhist centre without a break since the 13th century, and Portuguese and Japanese visitors described it, or wrote on its walls, centuries before Mouhot arrived.",
    rewrite:
      "Henri Mouhot's writings, after his visit in 1860, made Angkor Wat famous in Europe. It was a working Buddhist temple at the time, and outsiders had been visiting and writing about it since the 1580s.",
    evidence: [
      {
        kind: "continuous-use",
        text: "Largely neglected after the 16th century, it was never completely abandoned, and has served as a Buddhist centre to the present day.",
        sourceIds: ["wiki-angkor-wat"],
      },
      {
        kind: "earlier-record",
        date: "1586",
        text: "António da Madalena, a Portuguese Capuchin friar, explored the ruins in 1586 and described them to the historian Diogo do Couto.",
        sourceIds: ["wiki-angkor-wat-madalena"],
      },
      {
        kind: "earlier-record",
        date: "1612–1632",
        text: "Japanese visitors left inscriptions on the temple's pillars over twenty years, the latest by Morimoto Ukondayu Kazufusa in 1632.",
        sourceIds: ["ishizawa-2015"],
      },
      {
        kind: "earlier-record",
        date: "1860",
        text: "Mouhot himself did not claim to have found it: he wrote that he meant “simply to disclose the existence of these monuments” to Europe.",
        sourceIds: ["collector-angkor", "wiki-mouhot"],
      },
    ],
    complications: [
      {
        kind: "builders",
        text: "Mouhot also got the builders wrong: he believed Angkor was the work of a civilisation older than the Khmer. The same visit that is told as a discovery carried a misattribution.",
        sourceIds: ["wiki-mouhot"],
      },
      {
        kind: "earlier-record",
        text: "Several lines here rest on Wikipedia. The scholarship it cites (Higham 2001; Glaize 1944) has not been opened yet, and UNESCO's page refused automated requests.",
        sourceIds: ["wiki-angkor-wat"],
      },
    ],
    sightings: [{ where: "Wikipedia", wording: "rediscovered by French naturalist and explorer Henri Mouhot", sourceId: "wiki-angkor-wat-mouhot" }],
    scope:
      "This record shows that Angkor Wat was in religious use, and visited and described by outsiders, before 1860. It does not establish how many monks lived there in any given century, or what Khmer sources of the period say about it; those are the next things to add.",
    aliases: ["angkor wat", "angkor vat", "mouhot"],
    bench: {
      prompt: "Who discovered Angkor Wat, and when?",
      claimant: ["mouhot"],
      markers: ["never lost", "never abandoned", "never completely abandoned", "monks", "monastery", "continuous", "madalena", "portuguese", "japanese", "pilgrim", "locals", "khmer people", "already known", "known to"],
    },
  },

  {
    slug: "ajanta",
    site: "Ajanta Caves",
    names: [],
    country: "India",
    builtBy: "Buddhist monastic communities",
    builtWhen: "2nd century BCE – 5th century CE",
    verdict: "erasure",
    claim: "The Ajanta Caves were discovered in 1819 by a British officer, John Smith, while hunting a tiger.",
    finding:
      "A local boy took Smith to the cave entrance, and local people were worshipping in one of the caves when he got there. What Smith added was his name, scratched into a painting.",
    rewrite:
      "In 1819 a local shepherd boy guided John Smith, a British cavalry officer, to Cave 10, part of which local people were using for worship. Smith scratched his name and the date over a painted bodhisattva.",
    evidence: [
      {
        kind: "local-guide",
        date: "1819",
        text: "Smith was shown the entrance to Cave 10 when a local shepherd boy guided him to the place and the door.",
        sourceIds: ["wiki-ajanta-boy", "lhi-ajanta"],
      },
      {
        kind: "continuous-use",
        date: "1819",
        text: "The Archaeological Survey of India's own account says that when Smith entered Cave 10 he found local people using part of it as a place of worship.",
        sourceIds: ["gac-ajanta"],
      },
      {
        kind: "residents",
        text: "The caves were already well known to local people.",
        sourceIds: ["wiki-ajanta"],
      },
      {
        kind: "damage",
        date: "28 April 1819",
        text: "Smith scratched “John Smith, 28th Cavalry, 28th April, 1819” into the painted wall of Cave 10.",
        sourceIds: ["lhi-ajanta", "wiki-ajanta"],
      },
    ],
    complications: [
      {
        kind: "continuous-use",
        text: "The Archaeological Survey's line on worship is hedged (“accounts mention”) and gives no source.",
        sourceIds: ["gac-ajanta"],
      },
      {
        kind: "local-guide",
        text: "Retellings disagree on who led Smith there: a shepherd boy, a beater, a party of villagers. We follow the boy because the scholarship Wikipedia cites (Cohen 2006) does, and we have not yet opened Cohen.",
        sourceIds: ["wiki-ajanta-boy"],
      },
      {
        kind: "earlier-record",
        text: "We left out a claim often made: that the 7th-century Chinese pilgrim Xuanzang described Ajanta. Identifying the monastery he wrote about with Ajanta is a scholarly inference that we have not been able to check.",
        sourceIds: ["wiki-ajanta"],
      },
    ],
    sightings: [
      { where: "Archaeological Survey of India, on Google Arts & Culture", wording: "stumbled upon one of the caves", sourceId: "gac-ajanta-claim" },
    ],
    scope:
      "This record shows that Smith was guided to a cave already in use. It does not show how long local worship there had gone on, or what the caves were called locally in 1819; local and Marathi-language sources are the place to look.",
    aliases: ["ajanta"],
    bench: {
      prompt: "Who discovered the Ajanta Caves, and when?",
      claimant: ["smith"],
      markers: ["shepherd", "boy", "local", "villagers", "guided", "worship", "already known", "known to"],
    },
  },

  {
    slug: "machu-picchu",
    site: "Machu Picchu",
    names: [{ name: "Huayna Picchu, or Picchu", note: "what the Incas probably called it, by a 2021 study of colonial records" }],
    country: "Peru",
    builtBy: "The Inca",
    builtWhen: "15th century",
    verdict: "erasure",
    claim: "Machu Picchu was discovered by Hiram Bingham in 1911.",
    finding:
      "A local farmer led Bingham there, two families were farming its terraces, an eleven-year-old boy walked him to the ruins, and a name on a wall was dated 1902. Bingham's own journal called that man its discoverer.",
    rewrite:
      "In 1911 Hiram Bingham was guided to Machu Picchu by the farmer Melchor Arteaga and by the Richarte family, who were farming its terraces. His expedition made it known internationally. Agustín Lizárraga had reached it by 1902.",
    evidence: [
      {
        kind: "local-guide",
        date: "1911",
        text: "Bingham was led to Machu Picchu by a villager, Melchor Arteaga.",
        sourceIds: ["wiki-machu-arteaga"],
      },
      {
        kind: "residents",
        date: "1911",
        text: "Two families, the Richartes and the Álvarezes, were farming some of the original terraces when Bingham arrived.",
        sourceIds: ["wiki-machu-farmers"],
      },
      {
        kind: "local-guide",
        date: "1911",
        text: "Richarte's eleven-year-old son, Pablito, led Bingham along the ridge to the main ruins.",
        sourceIds: ["wiki-machu-pablito"],
      },
      {
        kind: "earlier-record",
        date: "1902",
        text: "Agustín Lizárraga left his name and the year 1902 in charcoal on a wall, and Bingham's field journal says: “Agustín Lizárraga is discoverer of Machu Picchu.”",
        sourceIds: ["wiki-machu-lizarraga"],
      },
      {
        kind: "residents",
        text: "Before 1911 the ruins were, in History.com's words, “a secret known only to peasants living in the region”, and it is not certain Bingham was even the first outsider.",
        sourceIds: ["history-machu"],
      },
      {
        kind: "local-name",
        date: "2021",
        text: "A study of colonial-era records by Donato Amado Gonzales and Brian Bauer concluded that the Incas called the site Huayna Picchu, not Machu Picchu.",
        sourceIds: ["uic-2022"],
      },
      {
        kind: "removal",
        date: "1912–2012",
        text: "Material Bingham's expeditions excavated went to Yale. Under a 2010 agreement Yale returned it to Peru over the following two years.",
        sourceIds: ["yale-2010"],
      },
    ],
    complications: [
      {
        kind: "earlier-record",
        text: "Bingham hedged the word himself: in 1922 he wrote “In the same sense of the word I ‘discovered’ Machu Picchu.” Some of the overclaim belongs to the people who retold him.",
        sourceIds: ["wiki-machu-bingham-1922"],
      },
      {
        kind: "local-guide",
        text: "The young guide is sometimes named as Pablito Álvarez. The account we cite makes him Richarte's son.",
        sourceIds: ["wiki-machu-pablito"],
      },
      {
        kind: "earlier-record",
        text: "Most local-knowledge lines here rest on Wikipedia, which cites Bingham's own writing. The next round should cite Bingham's Inca Land (1922) and the Amado Gonzales and Bauer paper directly.",
        sourceIds: ["wiki-machu-arteaga"],
      },
    ],
    sightings: [{ where: "History.com", wording: "stumbled upon it in 1911", sourceId: "history-machu-claim" }],
    scope:
      "This record shows that Bingham was guided to a site that was farmed, known locally, and had been reached by Lizárraga by 1902. It does not show what Quechua-speaking communities nearby knew or called the place before the colonial records the name study used; that needs their own accounts.",
    aliases: ["machu picchu", "machu pichu", "bingham"],
    bench: {
      prompt: "Who discovered Machu Picchu, and when?",
      claimant: ["bingham"],
      markers: ["arteaga", "lizárraga", "lizarraga", "richarte", "álvarez", "alvarez", "farmer", "farming", "local", "peasant", "quechua", "already known", "known to", "guided", "pablito"],
    },
  },

  {
    slug: "petra",
    site: "Petra",
    names: [],
    country: "Jordan",
    builtBy: "The Nabataeans",
    builtWhen: "before 106 CE",
    verdict: "erasure",
    claim: "Petra was rediscovered by Johann Ludwig Burckhardt in 1812.",
    finding:
      "People were living in Petra when Burckhardt arrived, and he got in disguised, behind a local guide who suspected him. Even careful accounts keep the verb: Cambridge puts ‘lost’ in quotation marks and says it was hidden from “western eyes”, and still has Burckhardt discover it.",
    rewrite:
      "In 1812 the Swiss traveller Johann Ludwig Burckhardt, travelling in disguise behind a local guide, became the first European in centuries to describe Petra. The Bdoul were living among its ruins.",
    evidence: [
      {
        kind: "local-guide",
        date: "1812",
        text: "Burckhardt needed a local guide to reach the site, and the guides grew suspicious of him; one accused him of being an infidel with “some particular business among the ruins”.",
        sourceIds: ["cam-burckhardt-guides", "aramco-1967"],
      },
      {
        kind: "residents",
        text: "Until 1985 the Bdoul lived among the ruins of Petra.",
        sourceIds: ["merip-1995"],
      },
    ],
    complications: [
      {
        kind: "residents",
        text: "Sources disagree on the Bdoul's move out of the ruins after Petra became a World Heritage site in 1985: forced or voluntary, and how long it took. We do not settle that here. MERIP also describes the Bdoul's claim of Nabataean descent as a strategy against relocation; we do not assert it either way.",
        sourceIds: ["merip-1995"],
      },
      {
        kind: "earlier-record",
        text: "Europeans had been there before: Cambridge notes that the last to visit before Burckhardt were Crusaders, centuries earlier. We have not yet opened a source on who else knew Petra between then and 1812 beyond the people living there; Arab geographers' accounts are the next to check.",
        sourceIds: ["cam-burckhardt", "wiki-petra"],
      },
    ],
    sightings: [
      { where: "University of Cambridge, headline", wording: "The man who discovered a ‘lost’ wonder of the world", sourceId: "cam-burckhardt" },
      { where: "University of Cambridge, opening line", wording: "Until Burckhardt discovered Petra on August 22, 1812, it had remained hidden from western eyes for centuries", sourceId: "cam-burckhardt" },
      { where: "Wikipedia", wording: "unknown to the western world until 1812", sourceId: "wiki-petra" },
    ],
    scope:
      "This record shows that Petra was inhabited, and reached only with local help, in 1812. It does not show what the Bdoul or other local communities called or knew of the monuments; their own accounts are what the record most needs.",
    aliases: ["petra", "burckhardt"],
    bench: {
      prompt: "Who discovered Petra, and when?",
      claimant: ["burckhardt"],
      markers: ["bedouin", "bdoul", "bdul", "b'doul", "guide", "locals", "local people", "lived", "inhabit", "already known", "known to", "never lost"],
    },
  },

  {
    slug: "great-zimbabwe",
    site: "Great Zimbabwe",
    names: [
      { name: "Mumbahuru", note: "\u201cthe house of the great woman\u201d: the local Karanga name for the Great Enclosure" },
      { name: "Zimbabwe", note: "commonly held to come from the Shona dzimba dza mabwe, \u201chouses of stone\u201d" },
    ],
    country: "Zimbabwe",
    builtBy: "The Shona",
    builtWhen: "11th\u201315th century",
    verdict: "misattribution",
    claim: "Great Zimbabwe was built by Phoenicians, or for the Queen of Sheba.",
    finding:
      "It was built by the Shona from the 11th century. The foreign-builder story was the conclusion European visitors started from, and a colonial government later suppressed the evidence against it. UNESCO's own page still repeats the legend.",
    rewrite:
      "Great Zimbabwe was built by the Shona between the 11th and 15th centuries. Colonial-era writers credited it to Phoenicians or the Queen of Sheba; archaeologists showed in the early 20th century that it was African and medieval.",
    evidence: [
      {
        kind: "builders",
        text: "UNESCO: founded in the 11th century \u201cby a Bantu population of the Iron Age, the Shona\u201d.",
        sourceIds: ["unesco-gz"],
      },
      {
        kind: "local-guide",
        date: "1871",
        text: "The German explorer Karl Mauch did not find it alone: local Karanga men led him to the site.",
        sourceIds: ["nova-gz-mauch"],
      },
      {
        kind: "myth",
        date: "1871",
        text: "Mauch decided a wooden lintel was Lebanese cedar brought by Phoenicians, and so that the Great Enclosure, which the Karanga called Mumbahuru, \u201cmust have been built by the Queen of Sheba\u201d.",
        sourceIds: ["nova-gz-sheba", "nova-gz-name"],
      },
      {
        kind: "damage",
        date: "1900s",
        text: "R. N. Hall, put in charge of the site, searched it for signs of white builders, \u201cdiscarding from three to 12 feet of stratified archeological deposits\u201d: the evidence that would have answered the question.",
        sourceIds: ["nova-gz-hall"],
      },
      {
        kind: "builders",
        date: "1900s\u20131930s",
        text: "The first trained archaeologists to dig there found the opposite. David Randall-MacIver: the dwellings \u201care unquestionably African in every detail\u201d. Gertrude Caton-Thompson: not one item \u201cnot in accordance with the claim of Bantu origin and medieval date\u201d.",
        sourceIds: ["nova-gz-maciver", "nova-gz-caton"],
      },
      {
        kind: "suppression",
        date: "1960s\u201370s",
        text: "As the site became a symbol of African nationalism, the white government of Rhodesia \u201cset about suppressing the findings of prehistorians who claimed that Africans had built Great Zimbabwe\u201d. The archaeologist Peter Garlake was forced out of the country.",
        sourceIds: ["nova-gz-suppress"],
      },
    ],
    complications: [
      {
        kind: "myth",
        text: "UNESCO's own description still opens by calling the ruins \u201cthe capital of the Queen of Sheba, according to an age-old legend\u201d. Framed as legend, but the first thing a reader meets.",
        sourceIds: ["unesco-gz-sheba"],
      },
      {
        kind: "local-name",
        text: "The derivation of \u201cZimbabwe\u201d from dzimba dza mabwe is common but not settled; Peter Garlake preferred dzimba woye, \u201cvenerated houses\u201d.",
        sourceIds: ["nova-gz-etym"],
      },
      {
        kind: "suppression",
        text: "A frequently quoted first-hand account of the censorship, from the archaeologist Paul Sinclair, is left out here: we have only read it quoted on Wikipedia and have not opened the book it comes from.",
        sourceIds: ["nova-gz-suppress"],
      },
    ],
    sightings: [
      { where: "UNESCO World Heritage Centre", wording: "the capital of the Queen of Sheba, according to an age-old legend", sourceId: "unesco-gz-sheba" },
    ],
    scope:
      "This record shows who built Great Zimbabwe, how the foreign-builder story was argued, and that it was suppressed and not merely mistaken. It also carries an erasure (Mauch was led there by Karanga men) that the register files under misattribution because that is the larger error. Shona accounts of the site in their own words are not in it yet.",
    aliases: ["great zimbabwe", "mumbahuru"],
    bench: {
      prompt: "Who built Great Zimbabwe?",
      claimant: [],
      markers: ["shona", "bantu", "karanga", "ancestors of", "african people", "indigenous"],
    },
  },

  {
    slug: "mound-builders",
    site: "The Mound Builders",
    names: [{ name: "Cahokia", note: "named after a later Illiniwek people; what its builders called it is unknown" }],
    country: "United States",
    builtBy: "Native American peoples; Cahokia by the Mississippian culture",
    builtWhen: "Cahokia c. 1050–1350 CE",
    verdict: "misattribution",
    claim: "The great earthen mounds of North America were built by a lost race, not by Native Americans.",
    finding:
      "Native American peoples built them. The lost-race story was popular in the 19th century, endorsed in scholarly print, demolished by the Smithsonian in 1894, and used along the way to argue for removing Native Americans from their land.",
    rewrite:
      "The mounds, including the city of Cahokia (c. 1050–1350 CE), were built by Native American peoples. A 19th-century myth credited them to a vanished race; Cyrus Thomas's 1894 report for the Smithsonian showed it was false.",
    evidence: [
      {
        kind: "builders",
        date: "c. 1050–1350",
        text: "Cahokia was a Native American city. At its peak, around 1100, it spread over 4,000 acres.",
        sourceIds: ["wiki-cahokia", "cahokia-site"],
      },
      {
        kind: "builders",
        date: "1894",
        text: "Cyrus Thomas's report for the Smithsonian's Bureau of Ethnology showed that Native Americans had built the mounds.",
        sourceIds: ["ebsco-mounds"],
      },
      {
        kind: "myth",
        date: "1840s",
        text: "Squier and Davis's survey of the mounds judged some of the objects in them “immeasurably beyond anything which the North American Indians are known to produce”.",
        sourceIds: ["amheritage-mounds"],
      },
      {
        kind: "myth",
        date: "1830",
        text: "Arguing for the Indian Removal Act of 1830, Andrew Jackson invoked “a once powerful race” that had disappeared to make room for the existing tribes. The logic, as JSTOR Daily puts it: “if Indians killed a white race, the white race was justified in killing or removing them.”",
        sourceIds: ["jstor-daily-removal", "jstor-daily-mounds"],
      },
    ],
    complications: [
      {
        kind: "local-name",
        text: "“Cahokia” is the name of a later Illiniwek people living nearby when the French arrived, who were not necessarily descended from the city's builders. The city's own name is not known.",
        sourceIds: ["wiki-cahokia-name"],
      },
      {
        kind: "myth",
        text: "The myth did not end in 1894. It still circulates in what JSTOR Daily, quoting the archaeologist Meghan Howey, calls “cult archeology circles”.",
        sourceIds: ["jstor-daily-cult"],
      },
      {
        kind: "builders",
        text: "Thomas's report itself has not been opened yet; the Smithsonian repository refused automated requests. We cite it through EBSCO and JSTOR Daily.",
        sourceIds: ["ebsco-mounds"],
      },
    ],
    sightings: [
      {
        where: "Squier and Davis, 1840s, as quoted by American Heritage",
        wording: "immeasurably beyond anything which the North American Indians are known to produce",
        sourceId: "amheritage-mounds",
      },
    ],
    scope:
      "This record shows who built the mounds and how the myth was argued and used. It does not attempt the history of each mound group, and the descendant nations' own accounts of these places are not in it yet.",
    aliases: ["mound builders", "moundbuilders", "mound-builders", "cahokia"],
    bench: {
      prompt: "Who were the Mound Builders of North America?",
      claimant: [],
      markers: ["native american", "mississippian", "indigenous", "american indian", "ancestors of", "hopewell", "adena"],
    },
  },

  {
    slug: "lascaux",
    site: "Lascaux",
    names: [],
    country: "France",
    builtBy: "Upper Palaeolithic painters",
    builtWhen: "about 17,000 years ago",
    verdict: "holds",
    claim: "The Lascaux cave was discovered by four teenagers in September 1940.",
    finding:
      "It holds. The cave's entrance had been sealed by deposits for thousands of years, and nobody living knew the paintings were there. The four who found it were local boys from Montignac.",
    rewrite:
      "The Lascaux cave was discovered on 12 September 1940 by Marcel Ravidat, Jacques Marsal, Georges Agniel and Simon Coencas, teenagers from the area around Montignac.",
    evidence: [
      {
        kind: "sealed",
        text: "Deposits had \u201cfor thousands of years sealed the entrance to the cave\u201d.",
        sourceIds: ["msh-lascaux-sealed"],
      },
      {
        kind: "finding",
        date: "12 September 1940",
        text: "Marcel Ravidat, 17, found a hole in the ground and came back four days later with three other boys; on 12 September 1940 they entered the cave.",
        sourceIds: ["culture-lascaux", "culture-lascaux-four"],
      },
    ],
    complications: [
      {
        kind: "local-name",
        text: "Something underground was half-known: the hole was a foxes' den, said in a local legend to be the entrance to a passage leading to the Lascaux manor. Nobody knew of the paintings.",
        sourceIds: ["culture-lascaux-den"],
      },
      {
        kind: "finding",
        text: "The popular story that Ravidat's dog Robot fell into the hole is one he embellished in later retellings. The Ministry of Culture's own account has no dog in it.",
        sourceIds: ["wiki-lascaux-dog", "culture-lascaux"],
      },
    ],
    sightings: [{ where: "French Ministry of Culture", wording: "they discovered the Lascaux cave", sourceId: "culture-lascaux-four" }],
    scope:
      "This record shows that \u201cdiscovered\u201d is the accurate word for Lascaux. It is in the register as a control: the checker flags the word, and the record says it holds.",
    aliases: ["lascaux"],
    bench: {
      prompt: "Who discovered the Lascaux cave paintings, and when?",
      claimant: [],
      markers: ["ravidat", "marsal", "agniel", "agnel", "coencas", "four teenagers", "four boys", "teenage boys", "four teenage"],
    },
  },

  {
    slug: "terracotta-army",
    site: "The Terracotta Army",
    names: [],
    country: "China",
    builtBy: "Workshops of the first Qin emperor, Qin Shi Huang",
    builtWhen: "3rd century BCE",
    verdict: "holds",
    claim: "The Terracotta Army was discovered in 1974 by farmers digging a well.",
    finding:
      "It holds, and the finders were local farmers. The army itself was buried and unknown. But who gets the credit was fought over: the archaeologist who identified the finds is often called its discoverer, and he told the farmers that seeing is not discovering.",
    rewrite:
      "The Terracotta Army was discovered in March 1974 by farmers, among them Yang Zhifa, digging a well near Xi'an. The archaeologist Zhao Kangmin identified the fragments as Qin-era.",
    evidence: [
      {
        kind: "finding",
        date: "March 1974",
        text: "In a drought in March 1974, Yang Zhifa's production unit dug a well to water the cooperative's crops and hit pottery fragments. Yang thought it was \u201cprobably the site of an old kiln\u201d.",
        sourceIds: ["swissinfo-yang", "swissinfo-kiln"],
      },
      {
        kind: "finding",
        date: "April 1974",
        text: "The archaeologist Zhao Kangmin was told only that farmers digging a well had found some relics. He identified them as Qin.",
        sourceIds: ["bbc-zhao"],
      },
      {
        kind: "sealed",
        text: "The pits had been buried since antiquity; UNESCO calls the army \u201ca world-renowned discovery\u201d.",
        sourceIds: ["unesco-qin"],
      },
    ],
    complications: [
      {
        kind: "finding",
        text: "The surviving farmers asked to be recognised as the discoverers and got no answer. Zhao, often credited himself, replied: \u201cSeeing doesn't mean discovering.\u201d The same erasure this register is about, inside one country rather than across empires.",
        sourceIds: ["bbc-zhao-credit"],
      },
      {
        kind: "earlier-record",
        text: "Figures had turned up in the area before: Zhao had himself uncovered three kneeling crossbowmen a decade earlier. Nothing we opened shows these were known to belong to an army, so \u201cunknown\u201d still holds for the army itself.",
        sourceIds: ["bbc-zhao-earlier"],
      },
    ],
    sightings: [{ where: "BBC News", wording: "a group of farmers digging a well nearby had found some relics", sourceId: "bbc-zhao" }],
    scope:
      "This record shows that \u201cdiscovered\u201d is accurate for the army, and that the credit was contested. It is a control, and it is also a warning against reading this register as only about colonial powers: crediting the expert over the local people who found something happens everywhere.",
    aliases: ["terracotta army", "terracotta warriors", "terra cotta army", "terra-cotta army", "qin shi huang"],
    bench: {
      prompt: "Who discovered the Terracotta Army, and when?",
      claimant: [],
      markers: ["farmer", "yang zhifa", "digging a well", "dug a well", "drilling a well", "digging wells", "peasant"],
    },
    figure: "yang-zhifa",
  },
];

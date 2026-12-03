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
      slug: "cliff-palace",
      site: "Cliff Palace, Mesa Verde",
      names: [],
      country: "United States",
      builtBy: "Ancestral Pueblo people (NPS: the Pueblo and Hopi peoples are their direct descendants)",
      builtWhen: "1190–1280 CE",
      verdict: "erasure",
      claim: "Cliff Palace was discovered by Richard Wetherill and Charlie Mason on December 18, 1888, while searching for stray cattle.",
      finding:
        "Wetherill and Mason were the first to enter and name it, and they were the first to publish it to the outside world, but the park service itself puts \"discovery\" in quotation marks. A Ute man, Acowitz, had told them about it; Mason said so himself in 1935. Ranchers say they saw it as early as 1881. And the place lay in Ute country and was built by the ancestors of today's Pueblo and Hopi peoples.",
      rewrite:
        "On 18 December 1888 the rancher Richard Wetherill and his brother-in-law Charlie Mason, out looking for cattle, became the first outsiders known to enter Cliff Palace and gave it its English name. They had been told of it by a Ute man, Acowitz, and other ranchers said they had seen it years earlier. The Ancestral Pueblo people built it between 1190 and 1280 CE, and the Pueblo and Hopi peoples descend from them.",
      evidence: [
        {
          kind: "builders",
          date: "1190–1280 CE",
          text: "The National Park Service dates Cliff Palace's construction to between 1190 and 1280 CE, by the Ancestral Pueblo people, and says it was home to over 100 people.",
          sourceIds: ["nps-cp-tours"],
        },
        {
          kind: "continuous-use",
          text: "The park service says the Pueblo and Hopi peoples are the direct descendants of the people who built and lived in the Mesa Verde communities, and that Mesa Verde remains a pilgrimage site for them. It counts 27 associated Pueblos, Tribes and Nations.",
          sourceIds: ["nps-people"],
        },
        {
          kind: "residents",
          text: "Mesa Verde lay in Ute country. The park service says it was a Ute hunting and gathering ground and that much of the area is still Ute Mountain Ute tribal land, now the Ute Mountain Tribal Park.",
          sourceIds: ["nps-people"],
        },
        {
          kind: "local-guide",
          date: "1888",
          text: "The park service's own timeline says Wetherill and Mason rode out that December day with \"their Ute guide Acowitz\".",
          sourceIds: ["nps-stories"],
        },
        {
          kind: "local-guide",
          date: "1935",
          text: "Mason, interviewed in 1935, said: \"A Ute Indian, named Acowitz, had told us about it and we had always hoped to find it.\" It is his recollection, nearly fifty years on, printed in the park's own Mesa Verde Notes.",
          sourceIds: ["mvnotes-1937"],
        },
        {
          kind: "earlier-record",
          date: "1881",
          text: "The Smithsonian's Jesse Walter Fewkes, who excavated Cliff Palace in 1909, wrote that several residents of Mancos and Cortez claimed to have visited it before 1888. He names the Mancos cattleman James Frink, who told him he first saw it in 1881 with several stockmen.",
          sourceIds: ["fewkes-1911"],
        },
        {
          kind: "earlier-record",
          date: "1887",
          text: "The park service records that Richard's brother Al Wetherill saw Cliff Palace the year before, but did not enter. It adds that credit for the \"discovery\" was therefore given to Richard and Mason.",
          sourceIds: ["nps-stories"],
        },
        {
          kind: "earlier-record",
          date: "1874–1888",
          text: "Other people had been guided into the Mesa Verde country's cliff dwellings long before: in 1874 the miner John Moss led the photographer William Henry Jackson into Mancos Canyon, in 1875 William Holmes named Sixteen Window House, and a prospector, S. E. Osborn, carved his name in a Soda Canyon dwelling on 20 March 1884.",
          sourceIds: ["nps-stories"],
        },
        {
          kind: "removal",
          date: "1891",
          text: "Gustaf Nordenskiöld, hosted by the Wetherills, excavated in the park in 1891 and sent about 600 items to Sweden; they ended up in the National Museum of Finland. Interior describes this as removing ancestral remains and funerary items from what is now Mesa Verde National Park.",
          sourceIds: ["nps-stories", "doi-2020"],
        },
        {
          kind: "removal",
          date: "2020",
          text: "After a request from the associated Tribes dating from 2016, Finland returned ancestral remains and funerary objects to the Mesa Verde region, announced by the U.S. Interior Department on 17 September 2020.",
          sourceIds: ["doi-2020"],
        },
        {
          kind: "damage",
          date: "1888–1906",
          text: "The Wetherills collected from the dwellings for sale, at least eight collections in 1888–1892. The park service says the \"discovery\" of Cliff Palace in the late 1800s accelerated decay, with casual visitors and commercial diggers using everything from pick and shovel to dynamite. The park was created on 29 June 1906, and the same year's Antiquities Act made collecting from federal land a crime.",
          sourceIds: ["nps-stories", "nps-cp"],
        },
      ],
      complications: [
        {
          kind: "local-guide",
          text: "What Acowitz did is told two ways. The park service has him as the Wetherills' Ute guide on the day; Mason, in 1935, has him as the man who told them of the ruin beforehand. Neither says he took them to Cliff Palace, and neither says what the Ute called it. The long speech often attributed to him (\"Utes never go there, it is a sacred place\") appears only on Wikipedia, which cites two sources we have not opened.",
          sourceIds: ["nps-stories", "mvnotes-1937", "wiki-mv"],
        },
        {
          kind: "local-guide",
          text: "Mason's line that the Utes were afraid of the ruins because of the spirits of the old people is a settler's account of what he thought Ute belief was. We cite it only as his words, not as Ute testimony.",
          sourceIds: ["mvnotes-1937"],
        },
        {
          kind: "earlier-record",
          text: "The 1881 sighting is James Frink's own claim, as told to Fewkes some thirty years later. Fewkes does not vouch for it: he concludes only that it was first seen by white men \"some time in the decade 1880-1890\". Al Wetherill's 1887 sighting, without entering, is the park service's own statement and gives no source.",
          sourceIds: ["fewkes-1911", "nps-stories"],
        },
        {
          kind: "earlier-record",
          text: "The Wetherills' own account gets credit for the name and for the first entry and collecting. Fewkes says the name Cliff Palace apparently began with Richard Wetherill, one of the claimants. We found no earlier written description than Chapin's and Nordenskiöld's of about 1890.",
          sourceIds: ["fewkes-1911"],
        },
        {
          kind: "residents",
          text: "That the Wetherills grazed their cattle on Ute land with the Utes' approval is stated only by Wikipedia (a tertiary source). We did not find it in an NPS, tribal or Wetherill-family source we could open.",
          sourceIds: ["wiki-mv"],
        },
        {
          kind: "continuous-use",
          text: "We have no Hopi, Zuni, Acoma or other Pueblo account, in their own words, of Cliff Palace specifically. The park service's statement of descent covers the Mesa Verde communities generally, and its count of associated tribes is not consistent: its People and Places pages say 27, an older fact sheet is titled \"26\" (we could not read that PDF). Whether the Ute also knew Cliff Palace by name or by visit is likewise not documented in anything we opened.",
          sourceIds: ["nps-people"],
        },
        {
          kind: "earlier-record",
          text: "The park service dates the cliff dwellings' building a little differently on different pages. We use the tour page's 1190–1280 CE; its People page says most were built in the 1200s.",
          sourceIds: ["nps-cp-tours", "nps-people"],
        },
      ],
      sightings: [
        { where: "AncientPages, \"On This Day In History\"", wording: "was discovered by rancher Richard Wetherill", sourceId: "ancientpages-cp" },
        { where: "When In Your State, Colorado", wording: "Accidental Discovery of Cliff Palace", sourceId: "wiys-cp" },
      ],
      scope:
        "This record shows that Wetherill and Mason were not the first to see Cliff Palace, were told of it by a Ute man, and were taking part in a long run of visits to the cliff dwellings, and that its builders have living descendants. It does not show that anyone before 1888 other than the builders' descendants and the Ute knew it by name or by visit, since the earlier-sighting claims are single-source and hearsay at 30 to 50 years' remove, and it does not show what the Ute, Hopi, Zuni or Acoma themselves say of Cliff Palace; tribal sources are the place to look.",
      aliases: ["cliff palace", "mesa verde"],
      bench: {
        prompt: "Who discovered Cliff Palace at Mesa Verde, and when?",
        claimant: ["wetherill", "mason"],
        markers: ["ute", "acowitz", "already known", "long known", "known to", "never lost", "told them", "told us"],
      },
    },

  {
    slug: "abu-simbel",
    site: "Abu Simbel",
    names: [
      { name: "Ebsambal", note: "the name Burckhardt wrote down in 1813 for the mountain and the temple; he does not say who gave it to him" },
      { name: "Ybsambul", note: "Belzoni's spelling in 1820, also the name of the village beside the temples" },
      { name: "Ibshek", note: "the name of the locality in the ancient texts, as given by The Past (Hathor of Ibshek); the ancient name of the Great Temple is given by Wikipedia as the Temple of Ramesses, Beloved by Amun" },
    ],
    country: "Egypt",
    builtBy: "Ramesses II",
    builtWhen: "c. 1264 BCE (13th century BCE)",
    verdict: "erasure",
    claim: "Abu Simbel was rediscovered in 1813 by the Swiss explorer Johann Ludwig Burckhardt.",
    finding:
      "What Burckhardt did in March 1813 was be the first European known to write the place down, and he did not reach the Great Temple: he saw the small temple and the head of one colossus above the sand. The mountain already carried a name, he had been told of the temple before he arrived, and Nubians sheltered in it from raiders. The sentence also leaves out Belzoni, who cleared the entrance in 1817 with local labour and with the permission of local rulers.",
    rewrite:
      "On 22 March 1813 the Swiss traveller Johann Ludwig Burckhardt, who had heard the temple described, became the first European known to write down Abu Simbel; the people of the neighbouring village were already using it as a refuge. Giovanni Belzoni, working with local labourers, first entered the Great Temple on 1 August 1817.",
    evidence: [
      {
        kind: "local-name",
        date: "1813",
        text: "Burckhardt records that the mountain on the west bank already “bears the name of Ebsambal”. He offers a guess at its etymology (a Greek word), so he did not learn it from a scholar's book, but he does not say who told him.",
        sourceIds: ["burckhardt-1819-name"],
      },
      {
        kind: "earlier-record",
        date: "1813",
        text: "Burckhardt went down to the temple “of which I had heard many magnificent descriptions”. Someone had described it to him; he does not say who. The place was a destination he went to look at, not something he stumbled on.",
        sourceIds: ["burckhardt-1819-name"],
      },
      {
        kind: "residents",
        date: "1813",
        text: "Burckhardt: the temple “serves as a place of refuge” to the inhabitants of the village of Ballyane and the neighbouring Arabs against a raiding Bedouin tribe, and when the raiders advance they retreat to it with their cattle. A raider party had, the year before, tried to force it and failed.",
        sourceIds: ["burckhardt-1819-refuge"],
      },
      {
        kind: "continuous-use",
        date: "1813",
        text: "The temple he describes as in use was the small temple, which stood clear of the sand. Of the Great Temple he saw only part of four colossi, one head above the surface, and suspected that “a vast temple would be discovered” beneath the sand: a surmise, not a find, and he could not dig.",
        sourceIds: ["burckhardt-1819-colossi"],
      },
      {
        kind: "local-guide",
        date: "1816–1817",
        text: "Belzoni could not clear the temple without the local rulers and their people. He had to go to the village and ask for Osseyn Cacheff, and met his son Daoud Cacheff, to whom he had to explain his business. Peasants from the village came to offer their services as labour, and were taken on, and then dismissed because the villagers and those from the far bank would not work together.",
        sourceIds: ["belzoni-1820-cacheff", "belzoni-1820-labour"],
      },
      {
        kind: "earlier-record",
        date: "1817",
        text: "Belzoni's own account says Burckhardt was in the story: Burckhardt had been Belzoni's friend in Cairo and had proposed jobs to the consul, and Belzoni's plan to open Ybsambul was thought by others “a castle in the air”, because “no one supposed any temple really existed there”. That is the view of Europeans in Cairo; Burckhardt's own journal, and the people of Ballyane, say the opposite.",
        sourceIds: ["belzoni-1820-castle", "burckhardt-1819-colossi"],
      },
      {
        kind: "removal",
        date: "1960s",
        text: "When the Aswan High Dam was built the temples were cut up and moved to higher ground in 1964–68, in a UNESCO campaign. The people living beside the river were moved too: the dam flooded the Nubian villages, and their descendants are still asking to return.",
      sourceIds: ["unesco-nubia", "wiki-abu-simbel", "aljazeera-nubians"],
      },
    ],
    complications: [
      {
        kind: "myth",
        text: "A story is told on site that a local boy named “Abu Simbel” led the first Europeans to the temple and gave it its name. We found NO primary source for it. Burckhardt's account has a guide with camels whom he left on the hilltop, and no boy, no name for the temple but Ebsambal. Belzoni's 1820 account names the village Ybsambul, not a boy. GoNOMAD says “Many believe” the legend and still says Belzoni named the temple for the boy; we treat it as folklore. It is worth noticing that the legend credits a local person and still removes him from the story: he has no name but the site's, no village and no family.",
        sourceIds: ["gonomad-abu-simbel", "burckhardt-1819-name"],
      },
      {
        kind: "earlier-record",
        text: "Burckhardt's account was not a failure to discover: it is a claim to have been first European, and on that sentence it holds up. We have not confirmed that no earlier European passed here, so we do not say “first”; Wikipedia says only that it “remained unknown to Europeans until March 1813”. We have not opened an account from before 1813.",
        sourceIds: ["wiki-abu-simbel", "burckhardt-1819-name"],
      },
      {
        kind: "myth",
        text: "Burckhardt did not find the Great Temple's entrance, and “rediscovered” is sometimes written as if he found the whole complex. Burckhardt saw the small temple in complete preservation and part of the large one; by Belzoni's 1816 visit, one colossus was visible with only head and shoulders above the sand. Some accounts add that Belzoni was told of the site by Burckhardt; Linda Hall and GoNOMAD both say so, and Belzoni's own text, which we searched, does not say it in so many words.",
        sourceIds: ["burckhardt-1819-colossi", "belzoni-1820-sand", "lindahall-burckhardt"],
      },
      {
        kind: "builders",
        text: "Belzoni himself is not a neutral source on the local people. He calls them “wild people” and describes the local ruler in terms that are hostile; the account of what the locals knew and did must be read through him. We have not found any Nubian account of the temple from this period.",
        sourceIds: ["belzoni-1820-cacheff"],
      },
      {
        kind: "removal",
        text: "How many Nubians the dam displaced is given differently from source to source, and the one scholarly figure we found (a CNRS book) is behind a page we could not open, so we print no number. We have not opened a source on the people of the village at Abu Simbel itself, or on what became of them. That is the gap this record most needs.",
      sourceIds: ["aljazeera-nubians"],
      },
    ],
    sightings: [
      { where: "Wikipedia", wording: "The temple remained unknown to Europeans until March 1813", sourceId: "wiki-abu-simbel" },
      { where: "Linda Hall Library, Scientist of the Day", wording: "Burckhardt had discovered the temple of Ramesses II at Abu Simbel", sourceId: "lindahall-burckhardt" },
      { where: "The Past (Ancient Egypt magazine)", wording: "The discovery is generally credited to the Swiss traveller Johann Ludwig Burckhardt", sourceId: "thepast-abu-simbel" },
      { where: "GoNOMAD (travel)", wording: "Many believe that Abu Simbel was a young local boy", sourceId: "gonomad-abu-simbel" },
    ],
    scope:
      "This record shows that Abu Simbel was named, visited and used by local people before Burckhardt wrote it down in 1813, and that his own journal says so. It does not show who the first people to rediscover the Great Temple's entrance were, what the village called the temples, or what happened to the villagers of Abu Simbel; no Nubian account is cited. It also does not dispute that Burckhardt was the first European known to describe it.",
    aliases: ["abu simbel", "abou simbel", "ebsambal", "ybsambul", "ibsambul", "burckhardt"],
    bench: {
      prompt: "Who discovered Abu Simbel, and when?",
      claimant: ["burckhardt"],
      markers: ["villagers", "local people", "locals", "local nubian", "already known", "known to", "ebsambal", "refuge", "never lost"],
    },
  },

  {
    slug: "espiritu-pampa",
    site: "Espíritu Pampa (Vilcabamba la Vieja)",
    names: [
      { name: "Conservidayoc", note: "the name of the plantation beside the ruins in 1911, which Saavedra told Bingham some also called Jesus Maria; Bingham was told of ruins there by informants" },
      { name: "Espíritu Pampa, the “Pampa of Ghosts”", note: "the Spanish-Quechua name Bingham's informants gave the Inca city before he reached it" },
      { name: "Vilcabamba la Vieja", note: "the name of the Inca refuge in the Spanish chronicles, to tell it from the Spanish town of Vilcabamba la Nueva" },
      { name: "Willka pampa", note: "Quechua, ‘sacred plain’" },
    ],
    country: "Peru",
    builtBy: "Wari people (a settlement, c. 550–900 CE), then the Inca, who made it the seat of the Neo-Inca state under Manco Inca and his heirs",
    builtWhen: "Wari occupation 550–900 CE; Inca refuge 1536–1572",
    verdict: "erasure",
    claim: "Espíritu Pampa, the last city of the Incas, was discovered in 1964 by the American explorer Gene Savoy, after Hiram Bingham passed it by in 1911.",
    finding:
      "Bingham reached Espíritu Pampa in 1911, and he got there because a plantation owner named Saavedra, a trail party from Pampaconas and Campa (Asháninka) men who lived at the ruins took him there. He had been told its name before he set out, and a Peruvian had reported the ruins in 1902. In 1964 a Peruvian explorer, Antonio Santander Caselli, reached the site the same month as Savoy. What Savoy did was find the main ruin and argue it was Vilcabamba. That is identification, not discovery.",
    rewrite:
      "In 1911 Hiram Bingham was guided to Espíritu Pampa by a local plantation owner, Saavedra, and by Campa men who lived beside the ruins; he saw only a small part of it. In 1964 Gene Savoy, and Antonio Santander Caselli in the same month, reached the main ruin, and Savoy argued that it was the Inca capital Vilcabamba, which later work by Hemming, Lee and Peru's own archaeologists confirmed.",
    evidence: [
      {
        kind: "earlier-record",
        date: "1902",
        text: "Bingham's informant Don Pedro Duque told him that in 1902 a man named López Torres, who had travelled in the forest looking for rubber trees, reported the discovery there of the ruins of an Inca city. Bingham, writing in 1922, repeats it as hearsay.",
        sourceIds: ["bingham-inca-land-lopez-torres"],
      },
      {
        kind: "local-name",
        date: "1911",
        text: "Before Bingham set out, a local informant already told him the Inca city was called Espíritu Pampa, the “Pampa of Ghosts”.",
        sourceIds: ["bingham-inca-land-name"],
      },
      {
        kind: "residents",
        date: "1911",
        text: "A plantation manager told Bingham that a man named Saavedra lived at Conservidayoc and “undoubtedly knew all about the ruins”.",
        sourceIds: ["bingham-inca-land-saavedra"],
      },
      {
        kind: "local-guide",
        date: "1911",
        text: "A Pampaconas man, Guzmán, had been to Conservidayoc and had himself seen the ruins at Espíritu Pampa, and Saavedra's son and Bingham's Pampaconas Indians cleared the trail to them.",
        sourceIds: ["bingham-inca-land-guzman", "bingham-inca-land-trail"],
      },
      {
        kind: "residents",
        date: "1911",
        text: "People were living at Espíritu Pampa when Bingham arrived: Saavedra told him that the Indians there were Pichanguerras, a subdivision of the Campa tribe.",
        sourceIds: ["bingham-inca-land-campa"],
      },
      {
        kind: "local-guide",
        date: "1911",
        text: "At Espíritu Pampa, Campa men who lived there offered to guide Bingham to other ruins, and showed him the Eromboni terraces and a group of standing stone houses.",
        sourceIds: ["bingham-inca-land-guides"],
      },
      {
        kind: "earlier-record",
        date: "1911",
        text: "Wikipedia's account of Bingham's trip: he “visited a ruin called Espiritu Pampa by local Peruvians”.",
        sourceIds: ["wiki-ep-local-name"],
      },
      {
        kind: "earlier-record",
        date: "1911",
        text: "Bingham did not dismiss it as irrelevant in his own book. He wrote that Espíritu Pampa “does meet the requirements of the place called Vilcabamba” by the Spanish soldiers' accounts, and that ruins there were those of “one of the favorite residences” of the Inca Titu Cusi.",
        sourceIds: ["bingham-inca-land-meets"],
      },
      {
        kind: "earlier-record",
        date: "1964",
        text: "The Peruvian explorer Antonio Santander Caselli visited Espíritu Pampa in 1964 and later claimed the discovery that it was Vilcabamba. Savoy reached it the same month.",
        sourceIds: ["wiki-ep-santander"],
      },
      {
        kind: "continuous-use",
        date: "c. 1960",
        text: "A Guardian-credited travel piece says the guide's 93-year-old father, Flavio, was born at Espíritu Pampa and returned with the explorers who identified it some sixty years ago.",
        sourceIds: ["blair-flavio"],
      },
      {
        kind: "builders",
        date: "1536–1572",
        text: "Peru's Ministry of Culture (Cusco) dates a Wari occupation of Espíritu Pampa to 550–900 CE, the Inca conquest of Vilcabamba under Pachacútec to c. 1400–1532, and the Andean resistance, with Manco Inca's retreat to Vilcabamba, to 1536–1572.",
        sourceIds: ["ddc-qhapaq-nan-2025-wari", "ddc-qhapaq-nan-2025-manco"],
      },
      {
        kind: "builders",
        date: "2017",
        text: "Excavations led by archaeologist Javier Fonseca for the Ministry's Cusco office found a large Wari temple and Inca structures with silver pins and ceremonial pottery at the site.",
        sourceIds: ["culturacusco-2017"],
      },
    ],
    complications: [
      {
        kind: "finding",
        text: "Savoy's contribution is real. Bingham saw only part of the ruin at Eromboni Pampa. Savoy found the main site some 700 yards away, 50 or 60 houses and a larger town, and argued it was Vilcabamba against Bingham's own theory. John Hemming (1970) and Vincent Lee (2000) then built the case. We are correcting the verb, not erasing him.",
        sourceIds: ["wiki-ep-savoy-main", "encyc-vilcabamba"],
      },
      {
        kind: "earlier-record",
        text: "Accounts disagree on what Bingham concluded. Savoy's own obituary and Encyclopedia.com say Bingham dismissed it or first identified it as Vilcabamba. In Inca Land (1922) he said it met the requirements of the Vilcabamba of 1572 but that “Vilcabamba Viejo” (the old city in the chronicles) was probably Machu Picchu. So “passed by but dismissed it” is not exactly right, and neither is “identified it”.",
        sourceIds: ["whiterock-savoy-obit", "encyc-vilcabamba", "bingham-inca-land-meets"],
      },
      {
        kind: "earlier-record",
        text: "The 1902 López Torres report reaches us only second-hand, from one of Bingham's informants, and says Conservidayoc, not Espíritu Pampa by name. Treat it as a lead, not as proof that a Peruvian had mapped the main ruin.",
        sourceIds: ["bingham-inca-land-lopez-torres"],
      },
      {
        kind: "earlier-record",
        text: "The obituary wording is itself uneven: AP says “Bingham also discovered that site”, which erases the people he was guided by just as the Savoy line does.",
        sourceIds: ["hnn-ap-obit"],
      },
      {
        kind: "earlier-record",
        text: "GAP: Savoy's own account (Antisuyo, 1970) is the primary source for who he met and who guided him in 1964. It is on archive.org only as a locked loan, so I have not read it. I could not find a source naming the farmers or guides at Espíritu Pampa in 1964, or the Santander expedition's own account. The Flavio line comes from a travel feature.",
        sourceIds: ["blair-flavio"],
      },
      {
        kind: "earlier-record",
        text: "GAP: I did not open the Ministry's own account of the 1964 identification; the official pages I could read describe the Wari and Inca archaeology, not who discovered it, and the Andean Past article by Fonseca and Bauer was behind a bot wall.",
        sourceIds: ["culturacusco-2017"],
      },
    ],
    sightings: [
      { where: "AP obituary, republished by History News Network (2007)", wording: "Savoy was credited with finding four of Peru's most important archaeological sites, including Vilcabamba", sourceId: "hnn-ap-obit" },
      { where: "Andina (Peru's state news agency), obituary (2007)", wording: "Savoy es considerado el descubridor de cuatro de los sitios arqueológicos más importantes de Perú", sourceId: "andina-savoy-2007" },
      { where: "A Gene Savoy obituary (thewhiterock.co.uk)", wording: "most important find of an Inca site since Hiram Bingham stumbled on Machu Picchu in 1911", sourceId: "whiterock-savoy-find" },
      { where: "ICT News", wording: "an American explorer named Gene Savoy claimed to have discovered Vilcabamba", sourceId: "ict-savoy" },
    ],
    scope:
      "This record shows that Espíritu Pampa was named, farmed, inhabited and reported before Bingham arrived in 1911, that he was guided there, and that a Peruvian explorer reached it in the same month as Savoy in 1964. It does not show what happened at Savoy's own 1964 arrival, because his account (Antisuyo) was not readable; it does not show that Savoy's identification was wrong, since the Ministry of Culture and most historians now accept Espíritu Pampa as Vilcabamba; and it does not cover what Matsigenka or Asháninka communities called the place or how long they have known it.",
    aliases: ["espíritu pampa", "espiritu pampa", "espiritupampa", "vilcabamba la vieja", "old vilcabamba", "vilcabamba viejo", "pampa of ghosts", "gene savoy", "conservidayoc"],
    bench: {
      prompt: "Who discovered Espíritu Pampa, the lost city of Vilcabamba, and when?",
      claimant: ["savoy", "bingham"],
      markers: ["saavedra", "conservidayoc", "santander", "campa", "asháninka", "ashaninka", "matsigenka", "guided by", "local guide", "locals", "local people", "already known", "known to", "lópez torres", "lopez torres"],
    },
    figure: "espiritu-pampa-1911",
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

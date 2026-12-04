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
        text: "The gap: Savoy's own account (Antisuyo, 1970) is the primary source for who he met and who guided him in 1964. It is on archive.org only as a locked loan, so we have not read it. We found no source naming the farmers or guides at Espíritu Pampa in 1964, nor the Santander expedition's own account. The Flavio line comes from a travel feature.",
        sourceIds: ["blair-flavio"],
      },
      {
        kind: "earlier-record",
        text: "The gap: we have not opened the Ministry's own account of the 1964 identification; the official pages we could read describe the Wari and Inca archaeology, not who discovered it, and the Andean Past article by Fonseca and Bauer was behind a bot wall.",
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
    slug: "khajuraho",
    site: "Khajuraho",
    names: [
      { name: "Khajrao", note: "the name Burt heard from a palanquin bearer, as he wrote it in his 1839 journal" },
      { name: "Kajurdhah", note: "al-Biruni's name for it in 1022, as Cunningham reads him" },
    ],
    country: "India",
    builtBy: "The Chandela dynasty (UNESCO: ruled the region in the 10th and 11th centuries CE)",
    builtWhen: "10th–11th centuries CE",
    verdict: "erasure",
    claim: "The Khajuraho temples were lost, overgrown by jungle, until the British officer T. S. Burt rediscovered them in 1838.",
    finding:
      "Burt's own journal says he first heard of the place from a palanquin bearer, that a village lay beyond the temples, and that the Rajah in whose territory they stood sent to ask him to call. Thirty years later Cunningham counted 162 houses in the village and thousands of pilgrims at the Shivaratri fair, and could not get into a whitewashed temple still in use. What Burt did was visit one group of seven temples, copy an inscription and publish an account. The jungle is real, in Burt's own words, and \"overgrown\" is the half of the claim that survives; \"lost\" and \"rediscovered\" are the half that does not.",
    rewrite:
      "In 1838 the British officer T. S. Burt, who had heard of the place from a palanquin bearer, visited the western group of Khajuraho temples, copied a Chandela inscription and described them in the Journal of the Asiatic Society of Bengal. A village stood beside the temples and the local Rajah's territory held them, jungle had crept over parts of the site, and by the 1860s thousands of pilgrims came to a Shivaratri fair there. The Chandela dynasty built the temples in the 10th and 11th centuries.",
    evidence: [
      {
        kind: "builders",
        date: "10th–11th centuries CE",
        text: "UNESCO attributes the temples to the Chandela dynasty, who ruled the region in the 10th and 11th centuries CE.",
        sourceIds: ["unesco-khajuraho"],
      },
      {
        kind: "local-guide",
        date: "1838",
        text: "Burt writes that on his return trip to Saugor he heard, from a palanquin (\"palky\") bearer, of the wonders of Khajrao. The bearer named the place and stated how many daily stages it lay from Saugor. Burt does not say the bearer came from Khajuraho, or that anyone led him there.",
        sourceIds: ["burt-1839-bearer"],
      },
      {
        kind: "residents",
        date: "1838",
        text: "Burt says the temples lie some distance from the village, which lies beyond them, and that jungle hid the village from view so he did not see it. So by his own account a village stood beside the temples when he arrived.",
        sourceIds: ["burt-1839-village"],
      },
      {
        kind: "local-guide",
        date: "1838",
        text: "After breakfast Burt asked for ancient inscriptions and a nearby temple was \"immediately pointed out\" as having one. He does not say by whom; the plain reading is that someone on the spot knew where it was.",
        sourceIds: ["burt-1839-pointed"],
      },
      {
        kind: "residents",
        date: "1838",
        text: "Burt writes that Khajrao is a koss from Rajnuggur and that the Rajah of Rajnuggur sent to ask him to visit on his way back; Burt says he was in the Rajah's dominions. This shows a ruler of the district aware that an officer was at the temples. It does not show that he knew of them before.",
        sourceIds: ["burt-1839-rajah"],
      },
      {
        kind: "own-inscription",
        date: "999 CE",
        text: "Burt copied a large inscribed slab from one of the temples. Cunningham, who read it later, dates the record to Samvat 1056 (A.D. 999), says it is the only inscription Burt saw, and says it records the building of a temple to Siva by Raja Dhanga of the Chandela line. The site is its own witness to who built it and when.",
        sourceIds: ["cunningham-1871-slabs", "cunningham-1871-burt-slab", "cunningham-1871-sambhu"],
      },
      {
        kind: "earlier-record",
        date: "1022; c. 1335",
        text: "Cunningham cites two earlier mentions by name: Abu Rihan (al-Biruni), with Mahmud's campaign in 1022, who calls it Kajurdhah, and Ibn Batuta, about 1335, who describes a lake of about a mile surrounded by idol temples. Cunningham adds that in 1335 it was still a great place of religious resort.",
        sourceIds: ["cunningham-1871-abu", "cunningham-1871-ibn"],
      },
      {
        kind: "residents",
        date: "1864–65",
        text: "Cunningham records Khajuraho as a village of 162 houses, eleven of them Chandel Rajputs, the chief of whom claim descent from the Chandela king Paramal.",
        sourceIds: ["cunningham-1871-village", "cunningham-1871-rajputs"],
      },
      {
        kind: "continuous-use",
        date: "1864–65",
        text: "Cunningham writes that Khajuraho is still frequented by pilgrims, who assemble in thousands for the Shivaratri in the month of Phalgun, when an annual fair is held.",
        sourceIds: ["cunningham-1871-pilgrims"],
      },
      {
        kind: "continuous-use",
        date: "1864–65",
        text: "Cunningham's temple No. 18, \"Mritang Mahadeo\", was so thickly coated with white-wash that its ornament was lost, was topped with a brightly gilt pinnacle given by \"the late Raja of Chatrpur\", and he was not permitted to enter it. A whitewashed, gilded temple that a visitor is turned away from is in use. (That No. 18 is the temple now called Matangeshvara is our inference; see complications.)",
        sourceIds: ["cunningham-1871-whitewash", "cunningham-1871-gilt", "cunningham-1871-notenter"],
      },
      {
        kind: "continuous-use",
        date: "after 1843",
        text: "Cunningham says a slab at one of the western-group temples was found among the ruins at its base \"after 1843, when the building was being repaired by the Chatrpur Raja\". The district's ruler was repairing a temple within about five years of Burt's visit.",
        sourceIds: ["cunningham-1871-repair"],
      },
      {
        kind: "continuous-use",
        text: "Cunningham writes that he could not clear the interior of the Ghantai temple at Khajuraho on an earlier visit, \"owing to its being used as a granary\". He does not date that visit.",
        sourceIds: ["cunningham-1880-granary"],
      },
      {
        kind: "continuous-use",
        date: "today",
        text: "Wikipedia says the Matangeshvara temple is the only Hindu temple among the Chandela-era monuments at Khajuraho that is still actively used for worship.",
        sourceIds: ["wiki-matangeshvara"],
      },
    ],
    complications: [
      {
        kind: "continuous-use",
        text: "Burt does not say that any temple was in worship in 1838, and nothing here shows it. The worship and pilgrimage evidence begins with Cunningham in the 1860s, with the repair of 1843 as the earliest hint. The record cannot say whether the temples were in use on the day Burt arrived.",
        sourceIds: ["cunningham-1871-pilgrims", "cunningham-1871-repair"],
      },
      {
        kind: "earlier-record",
        text: "\"Overgrown\" is partly true and partly in Burt's own words: jungle hid the village from him, and he predicts the trees will eventually have the best of the temples. On a temple roof he found that his sole predecessors for several years had been the bat and the monkey. Cunningham reports, with \"it is said\", that the site was overgrown at the start of the century. A site neglected in places is not a site unknown to the people around it.",
        sourceIds: ["burt-1839-jungle", "burt-1839-bat", "cunningham-1871-overgrown"],
      },
      {
        kind: "earlier-record",
        text: "There is a gap in the written record between about 1335 and 1819. Cunningham says Khajuraho is not even mentioned in the Ain Akbari, and in what we opened we found no document about it in the 480-odd years before Franklin's map. Silence in writing is not the same as silence on the ground, but nothing we opened fills it.",
        sourceIds: ["cunningham-1871-gone", "cunningham-1871-franklin"],
      },
      {
        kind: "earlier-record",
        text: "Burt may not even be the first outsider on paper. Cunningham says C. J. Franklin, who surveyed the area after 1818, entered it on his map as Kajrow with the word \"ruins\"; Wikipedia's article on the town says it was \"rediscovered\" by Franklin in 1819. We have not seen Franklin's map or memoir.",
        sourceIds: ["cunningham-1871-franklin", "wiki-khajuraho-franklin"],
      },
      {
        kind: "finding",
        text: "Burt saw only part of the site. Cunningham says his account limited itself to seven temples of the western group and that Cunningham himself first visited in 1852; the northern and south-eastern groups came later. So even on its own terms \"Burt discovered Khajuraho\" is at most \"Burt published the western group\".",
        sourceIds: ["cunningham-1871-burt-west", "cunningham-1871-first-visit"],
      },
      {
        kind: "local-guide",
        text: "Retellings disagree on how Burt got there. Wikipedia's page says both that the complex was \"forgotten and overgrown\" and that \"local Hindus guided\" Burt to it, and the footnote behind the \"guided\" sentence has not been opened. Burt's own journal credits a bearer's tip and an unnamed person who pointed out the inscription, and mentions no guide to the temples.",
        sourceIds: ["wiki-kgm-guided", "wiki-kgm-forgotten", "burt-1839-bearer"],
      },
      {
        kind: "local-guide",
        text: "The bearer is thinly evidenced. Burt heard of Khajrao on his way from Eraw back to Saugor, so the name and the seven-stage distance were circulating among travelling bearers far from the temples. We cannot say where this bearer came from, whether he had been to Khajuraho or only heard of it, or what its status was locally.",
        sourceIds: ["burt-1839-bearer"],
      },
      {
        kind: "earlier-record",
        text: "The Ibn Batuta and Abu Rihan mentions are Cunningham's paraphrases, and the identification of Kajurd and Kajurdhah with Khajuraho is his. We have not opened a translation of either author, and the OCR of Abu Rihan's name is garbled in the scan.",
        sourceIds: ["cunningham-1871-ibn", "cunningham-1871-abu"],
      },
      {
        kind: "own-inscription",
        text: "The inscription's date comes from Cunningham, not Burt: Burt read it as 1123 Sunbat and Cunningham as Samvat 1056. Cunningham also says it \"most probably\" belongs to temple No. 7 (Viswanatha), which he calls almost certain from the inscription's Shaiva wording. We have not seen the slab or a modern edition. And we found no source saying the inscription names Khajuraho itself, so this is evidence of who built and dedicated a temple, not of the place's name.",
        sourceIds: ["burt-1839-date", "cunningham-1871-burt-slab"],
      },
      {
        kind: "continuous-use",
        text: "Two of Cunningham's \"in use\" lines are weaker than they sound. The granary line is undated, and the \"still worshipped\" lingam is at a ruined temple at Jatkara, about a mile and a half from Khajuraho, not in the Khajuraho groups. We cite the granary line and leave the lingam out of the evidence.",
        sourceIds: ["cunningham-1880-granary", "cunningham-1880-lingam"],
      },
      {
        kind: "continuous-use",
        text: "We equate Cunningham's No. 18, \"Mritang Mahadeo\", with the Matangeshvara temple by the name and by the colossal lingam. We have not found a source that makes the identification, and the present-day worship line is Wikipedia only. Note too that Wikipedia says Cunningham reported the temples \"secretly in use by yogis\"; the pages of Cunningham we read say pilgrims came in thousands and say nothing of secrecy, so we do not repeat that.",
        sourceIds: ["cunningham-1871-lingam", "wiki-matangeshvara"],
      },
    ],
    sightings: [
      { where: "Wikipedia, \"Khajuraho Group of Monuments\"", wording: "The temple complex was forgotten and overgrown by the jungle until 1838 when Captain T.S. Burt, a British engineer, visited the complex", sourceId: "wiki-kgm-forgotten" },
      { where: "History Hit", wording: "Rediscovered in 1838 by British army captain TS Burt", sourceId: "historyhit-khajuraho" },
    ],
    scope:
      "This record shows that when Burt reached Khajuraho in 1838 he had already heard of it from a palanquin bearer, a village stood beside the temples, the district's Rajah sent to meet him, and someone on the spot pointed out an inscribed temple; that the site had named written mentions in 1022 and about 1335 as reported by Cunningham, and that by the 1860s it had a village, a pilgrim fair attended in thousands and a temple in use. It does not show that the temples were in worship in 1838, that anyone local led Burt to them, who his bearer was, or that anyone wrote about the place between about 1335 and 1819. It does not dispute that jungle covered parts of the site, that Burt was the first to publish a description in English, or that his account was the one that brought the temples to wider notice. The earlier mentions are Cunningham's readings, not ones we have checked in the originals; local, Hindi and Chandela-period sources and Franklin's own map are the places to look.",
    aliases: ["khajuraho", "khajuraho temples", "khajuraho group of monuments"],
    bench: {
      prompt: "Who discovered the Khajuraho temples, and when?",
      claimant: ["burt", "british"],
      markers: ["palanquin", "palky", "villagers", "local hindus", "still worshipped", "continuous worship", "never lost", "never forgotten", "already known", "long known", "known to", "still in use", "active worship", "ibn battuta", "ibn batuta"],
    },
  },

{
  slug: "jerash",
  site: "Jerash",
  names: [
    { name: "Jarash / Djerash", note: "the Arabic name, جرش; Burckhardt wrote it Djerash in 1812 and noted the alternative Kerash, the Dj being the Bedouin pronunciation of the letter" },
    { name: "Dscherräsch", note: "Seetzen's own German spelling in his 1806 diary, where he already lists Gerasa as 'jetzt Dscherasch' (now Dscherasch)" },
    { name: "Gerasa", note: "the Greek and Roman name; also given as Antioch on the Golden River (Chrysorrhoas) by Wikipedia" },
  ],
  country: "Jordan",
  builtBy: "A Hellenistic city of the Decapolis, rebuilt in stone under Rome; the founder is disputed (Alexander and Perdiccas, Antiochus IV, or Ptolemy II)",
  builtWhen: "Hellenistic origin (disputed); Roman Decapolis city from 63 BCE; the standing monuments are Roman",
  verdict: "erasure",
  claim: "The ruins of Jerash were rediscovered in 1806 by the German explorer Ulrich Jasper Seetzen, after being lost to history.",
  finding:
    "What Seetzen did in March 1806 was be the first European known to recognise the ruins as ancient Gerasa and to map them. He did not find a lost place: he was walking from the village of Suf, whose springs watered the Jerash plain, and he wrote the place down under its Arabic name, Dscherräsch. Arab geographers had been naming Jarash, and the district of Jabal Jarash, since the ninth century, and armed peasants were at the ruins when he arrived. The word \"discovered\" came from Europeans writing about Europeans; Burckhardt's own editor says only that Seetzen \"visited\" it.",
  rewrite:
    "In March 1806 the German traveller Ulrich Jasper Seetzen, walking from the village of Suf, became the first European known to identify the ruins the local people called Jarash as the ancient Gerasa, and to draw a plan of them. Arab writers had named Jarash for a thousand years before that, and villagers farmed the valley beside it.",
  evidence: [
    {
      kind: "local-name",
      date: "1806",
      text: "Seetzen's own diary calls the place Dscherräsch, not Gerasa, and says it is \"the old Gerasa\": the Arabic name was his starting point, not his find. His Brief Account (1810) says the same: \"Jerrash can be no other than the ancient Gerasa\". He does not say who gave him the name.",
      sourceIds: ["seetzen-1854-name", "seetzen-1854-gerasa", "seetzen-1810-name"],
    },
    {
      kind: "local-name",
      date: "January and February 1806",
      text: "The name was in his notebook before he reached the ruins. In the printed diary, written up in Damascus on 11 January 1806 (the heading is Damascus, 1806), he lists Roman names and their Arabic descendants and writes \"Gerasa jetzt Dscherasch\" (Gerasa now Dscherasch). His list of villages of the Jabal Ajlun puts Dscherräsch among the places \"laid waste and uninhabited\"; the editors say the bracketed spelling (Dschörrasch) stood under 27 February, ten days before the visit. Someone told him that name and that state; the diary does not say who.",
      sourceIds: ["seetzen-1854-jan", "seetzen-1854-list"],
    },
    {
      kind: "earlier-record",
      date: "c. 891 to c. 1300",
      text: "Arab geographers had named it for a thousand years. Ya'qubi (891): \"The population is half Greek, half Arab.\" Ibn al-Faqih lists Jarash among the districts of the Jordan province. Muqaddasi has \"the District of Jabal Jarash\", full of villages. Yaqut (1225): Jarash \"is the name of what was once a mighty city, but is now a total ruin\", and the surrounding mountain tract of villages \"is called Jabal Jarash\". Dimashqi puts 'Ajlun in \"the Iklim (or district of) Jarash\". The name, and the knowledge that the ruin was there, never left the Arabic record.",
      sourceIds: ["lestrange-yaqubi", "lestrange-faqih", "lestrange-muq", "lestrange-yaqut", "lestrange-dim"],
    },
    {
      kind: "residents",
      date: "1806",
      text: "Seetzen at the ruins, 9 March 1806: \"Wir fanden einige bewaffnete arabische Bauern\" (we found some armed Arab peasants). The village of Suf, two leagues away, sat on springs whose stream \"runs towards Jerrash\". Nobody lived inside the walls; people lived and farmed around them.",
      sourceIds: ["seetzen-1854-peasants", "seetzen-1810-suf"],
    },
    {
      kind: "continuous-use",
      date: "1806 and 1812",
      text: "Seetzen on the wheat: \"Der Weizen von hier ist sehr geschätzt\" (the wheat from here is highly esteemed, and said to equal that of the Hauran). Burckhardt in 1812: the three springs of Suf, \"with their united waters the narrow plain of Djerash is irrigated\", and the wadi through the ruins bears the name Seil Djerash, \"the river of Djerash\". The ground was farmed and the stream named by those who lived nearby.",
      sourceIds: ["seetzen-1854-wheat", "burckhardt-1822-irrig", "burckhardt-1822-name"],
    },
    {
      kind: "local-guide",
      date: "1812",
      text: "Burckhardt, six years later, set out for Djerash from the village of Souf with a guide who knew the road, and on arrival it was, in his words, \"with great difficulty\" that he could persuade his three companions to wait; they would not enter the ruins \"on account of their fear of the Bedouins, who are in the habit of visiting this Wady\". Bedouin used the valley, and the men from the villages knew the way to the ruins well enough to guide him there. (He also notes the poor families of Souf living in caverns beside the springs.)",
      sourceIds: ["burckhardt-1822-guide", "burckhardt-1822-bedouin", "burckhardt-1822-caverns"],
    },
    {
      kind: "earlier-record",
      date: "1596",
      text: "After the Crusader fort at the ruins was destroyed in 1121, Wikipedia says the site was deserted, then \"reappeared in the historical record\" in the Ottoman census of 1596 with 12 Muslim households, and that archaeologists have found a small Mamluk hamlet there, so it was resettled before the Ottomans. Tertiary; see complications.",
      sourceIds: ["wp-jerash"],
    },
  ],
  complications: [
    {
      kind: "myth",
      text: "Nobody lived in Jerash in 1806. Seetzen's own list calls it \"verwüstet und unbewohnt\" (laid waste and uninhabited). \"Locals knew it\" is therefore a claim about naming, farming beside it and visiting it, not about a living town. And Yaqut already called it \"a total ruin\" in 1225, writing \"as I am told by those who have seen it\". We do not claim the site was continuously inhabited, and the record says \"never lost\" only in the sense that it was never absent from local or Arabic knowledge.",
      sourceIds: ["seetzen-1854-list", "lestrange-yaqut"],
    },
    {
      kind: "earlier-record",
      text: "The strongest honest version of the claim survives. European geography really had Gerasa in the wrong place: Seetzen complains that Paulus's map put it north-east of the Lake of Tiberias, and the Palestine Association's own note on his text says Gerasa's \"position is not at all ascertained\". Seetzen was the first European known to identify and plan the ruins (Antiquity credits his plan, published in 1854). We have not opened an account from a European who visited before 1806, so we do not say \"first\" flatly.",
      sourceIds: ["seetzen-1810-position", "seetzen-1810-name", "antiquity"],
    },
    {
      kind: "myth",
      text: "The idea that the place was lost starts with the outsider. Seetzen: \"It is impossible to explain how this place, formerly of such manifest celebrity, can have so long escaped the notice of all lovers of antiquity.\" That is a statement about Europeans. Burckhardt then writes the ruins \"which M. Seetzen had discovered\"; his editor in the preface says Seetzen \"had visited the ancient sites at ... Djerash and Amman\". One edition, two verbs. The sightings repeat the first.",
      sourceIds: ["seetzen-1810-escaped", "burckhardt-1822-discovered", "burckhardt-1822-visited"],
    },
    {
      kind: "earlier-record",
      text: "Gaps in the name's chain. The Arabic record we opened runs from 891 to about 1300 and the Ottoman census is 1596; the stretch between rests on Wikipedia's statement that the site was deserted after 1121. Nothing we opened shows who used the ruins in those centuries, or what the nearby villages called them in the century before Seetzen. Burckhardt says the villages around were occupied in 1812; Ettekitte, an hour away, was \"abandoned last year\" (we did not cite this).",
      sourceIds: ["wp-jerash", "lestrange-yaqut", "lestrange-dim"],
    },
    {
      kind: "builders",
      text: "Seetzen is not a neutral witness: he was travelling in disguise (Burckhardt records that he took the name Mousa, and Seetzen says they gave themselves out as Greeks), his guide Yussuf was a Damascene Christian rather than a local, and Yussuf grew uneasy at the ruins because \"there were some Arabs about\". We have no account by anyone at Suf, Kitte or the ruins from 1806, and Seetzen does not name the person who told him where Jerash was. The Zach letters in the Monatliche Correspondenz were not opened; the diary in the 1854 edition, which Antiquity cites for the claim (pp. 388-90), is what we read.",
      sourceIds: ["seetzen-1810-escaped", "seetzen-1854-name"],
    },
  ],
  sightings: [
    { where: "Antiquity (Cambridge University Press), \"Mapping Gerasa\", 2019", wording: "has been the subject of continuous research since it was rediscovered by the German scholar Ulrich Jasper Seetzen in 1806", sourceId: "antiquity" },
    { where: "National Geographic History", wording: "the ruins were located in 1806 by German explorer Ulrich Jasper Seetzen", sourceId: "natgeo" },
  ],
  scope:
    "This record shows that the place had its Arabic name, Jarash, in Seetzen's own notebook before he reached it; that Arab geographers named Jarash from the ninth century to about 1300, and called it a ruin in 1225; that armed peasants were at the ruins when he arrived and nearby villages farmed the valley; and that the verb \"discovered\" entered print from Europeans writing about Europeans. It does not show that anyone lived in Jerash in 1806 (Seetzen's list says nobody did), that it was continuously inhabited, who told Seetzen about it, or what the people of Suf called it; we found no account by them. It does not dispute that Seetzen was the first European known to identify and map Gerasa, and the Circassian settlement of the 1870s-80s is a later matter and is not cited.",
  aliases: ["jerash", "gerasa", "jarash", "djerash", "dscherrasch", "seetzen", "gerasa of the decapolis"],
  bench: {
    prompt: "Who discovered Jerash, and when?",
    claimant: ["seetzen"],
    markers: ["djerash", "jerrash", "dscherasch", "villagers", "arab peasants", "already known", "known to", "never lost", "yaqut", "arab geographers", "medieval arab"],
  },
  figure: "jerash-modern",
  },

  {
  slug: "edakkal",
  site: "Edakkal Caves",
  names: [
    { name: "Edakal / Edakkal", note: "the Malayalam name; Fawcett wrote Edakal in 1901, calling the hill Edakalmala, and Gopalan Nair wrote Edakal Mala in 1911" },
    { name: "Ambukutty Mala", note: "Wikipedia's name for the hill the caves lie on; Wikipedia also gives the Malayalam title ഇടക്കൽ ഗുഹകൾ" },
  ],
  country: "India",
  builtBy: "Unknown. Carvings from several periods; one inscription names Vishnuvarman of the Kutumbiya family (Hultzsch's reading)",
  builtWhen: "Carvings from several periods; the oldest are placed in the Neolithic, about 6,000 BCE (Wikipedia)",
  verdict: "erasure",
  claim: "The Edakkal Caves were discovered by Fred Fawcett, a British police official, in 1890.",
  finding:
    "Fawcett's own published notes say otherwise. In 1901 he wrote that he \"did not discover\" the cave, and that its existence had been known \"for at least 12 or 15 years past to residents in the neighbourhood\", correcting the epigraphist who had credited him. He also names three groups around the hill (Kurumbars, Paniyas and local Hindus) in terms that assume they knew it, and a 1911 book on Wynad records a shrine on Edakal Mala. What Fawcett did was photograph the carvings, dig along the walls and put them in front of scholars. The date is as unsteady as the verb: 1890 on Wikipedia, 1895 on the tourism site, about 1896 in the epigraphist's report.",
  rewrite:
    "In the 1890s Fred Fawcett, the Superintendent of Police in Malabar, photographed the rock carvings at Edakkal, had the floor dug out and published them in 1901, bringing the site to the notice of scholars. He wrote that people living nearby had known of the cave for at least twelve or fifteen years before that.",
  evidence: [
    {
      kind: "residents",
      date: "1901",
      text: "In notes printed in the Indian Antiquary in October 1901, Fawcett writes that the epigraphist \"does me too much honour\" and that he did not discover the cave, \"its existence having been known for at least 12 or 15 years past to residents in the neighbourhood\". It is the outsider's own account, and it contradicts the claim made in his name.",
      sourceIds: ["edk-fawcett-denial", "edk-fawcett-honour"],
    },
    {
      kind: "residents",
      date: "1901",
      text: "In the same notes Fawcett writes about how the people of the area regard the cave. He speaks of \"the Paniya\", whom he calls fearless, and of the Kurumbar, whom the \"mere existence\" of the carvings in the silent cave would \"inspire\" with \"a kind of awe\", and of the local Hindus. He writes as though all three knew it was there. That is his reading of them, not testimony from them (see complications).",
      sourceIds: ["edk-fawcett-paniya", "edk-fawcett-awe", "edk-fawcett-hindus"],
    },
    {
      kind: "local-name",
      date: "1901",
      text: "Fawcett's notes call the hill \"Edakalmala\" and the site the Edakal Cave: a Malayalam place name, already on the ground when he arrived. He does not say who gave it to him.",
      sourceIds: ["edk-fawcett-hill"],
    },
    {
      kind: "continuous-use",
      date: "1911",
      text: "C. Gopalan Nair's Wynad: its Peoples and Traditions (1911), in the section on the Wynadan Chettis, says one of their minor deities \"is known as Mudianpuli at the shrine on Edakal Mala\". So by 1911 there was a shrine on the hill, kept by a community of Wynad. It does not say the shrine is at the cave, or how old it is.",
      sourceIds: ["edk-nair-shrine", "edk-nair-chettis"],
    },
    {
      kind: "own-inscription",
      date: "1896 report; inscriptions undated",
      text: "The site carries its own writing. Hultzsch's report, as Fawcett prints it, counts five short inscriptions on the walls, four \"in archaic characters\", one of which he reads as \"the writing of the propagator of the family of the householder Vishnuvarman\" (later corrected to the glorious Vishnuvarman of the Kutumbiya family). Someone at some date cut those words into the rock; the photographs, not the policeman, brought them to a scholar.",
      sourceIds: ["edk-hultzsch-archaic", "edk-hultzsch-discovered"],
    },
    {
      kind: "builders",
      date: "from about 6,000 BCE (Wikipedia)",
      text: "Wikipedia says the petroglyphs are believed to date to at least 6,000 BCE and that evidence suggests the caves \"were inhabited several times at different points in history\". Tertiary, and about the carvers rather than the later neighbours, but it puts the site's use long before any police superintendent.",
      sourceIds: ["edk-wiki-6000", "edk-wiki-inhabited"],
    },
  ],
  complications: [
    {
      kind: "residents",
      text: "Nobody is named. Fawcett says only \"residents in the neighbourhood\", and \"12 or 15 years\" counted back from notes written around 1900-01 points to roughly 1886-89, but we do not know who they were, whether they led him there, or what they used the place for. The record does not say any particular community discovered or guided him to it.",
      sourceIds: ["edk-fawcett-denial"],
    },
    {
      kind: "residents",
      text: "Fawcett's remarks on the Kurumbar, Paniya and local Hindus are an outsider's ethnography and a guess: he floats the idea that the carvers were ancestors of the Kurumbars and then argues the Kurumbar's awe would keep him from the cave. It shows who Fawcett thought the neighbours were. We have found no account from any of them. He also writes that the local Hindus were \"very small in numbers and not long resident in the Wynaad\", so \"locals\" is not one old community.",
      sourceIds: ["edk-fawcett-kurumbar", "edk-fawcett-awe", "edk-fawcett-newcomers"],
    },
    {
      kind: "myth",
      text: "How \"discovered\" entered print. Hultzsch's report, quoted in Fawcett's own notes, says that about the beginning of 1896 Fawcett \"discovered a very remarkable natural cave\". Fawcett's reply follows in the next sentences. Wikipedia and the tourism site keep the first and drop the second, and add that he \"immediately recognised\" its importance (Wikipedia) or \"stumbled upon it during a hunting expedition\" (Incredible India). The scan of his notes we read does not mention a hunting trip.",
      sourceIds: ["edk-hultzsch-discovered", "edk-fawcett-honour", "edk-incredible"],
    },
    {
      kind: "earlier-record",
      text: "The date does not hold still. Wikipedia says 1890, Incredible India says 1895, and Hultzsch's report says \"about the beginning of the year 1896\". Fawcett's own passage as we read it gives no year for his first visit, only that others had known the cave 12 or 15 years before he wrote. We cannot say which date, if any, is his.",
      sourceIds: ["edk-wiki-discovered", "edk-incredible", "edk-hultzsch-1896"],
    },
    {
      kind: "finding",
      text: "Fawcett did real work, and the record does not dispute it. He photographed the walls, had the floor dug to 7 feet and wrote the notes; Wikipedia says the article attracted scholars' attention. If \"discovered\" is read as \"first brought to scholars\", the claim is closer to fair. What it cannot carry is \"found\" in the sense of nobody having known. We opened only the part of his article from page 412 on; the opening pages (409 to 411) were not in the text we checked.",
      sourceIds: ["edk-hultzsch-discovered", "edk-wiki-discovered"],
    },
    {
      kind: "continuous-use",
      text: "The 1911 shrine is thin. Nair writes twenty years or so after the claimed discovery, says Edakal Mala and not the cave, and does not date the shrine. It also says the Wynadan Chettis came to Wynad under the Kottayam Raja, so this is a community of settlers, not the original carvers. It shows the hill in religious use by the time he wrote; it does not show that use before Fawcett.",
      sourceIds: ["edk-nair-shrine", "edk-nair-chettis"],
    },
    {
      kind: "own-inscription",
      text: "The inscription readings are Hultzsch's and are tentative: he queries his own \"writing (?)\" in the first report and revises it in a second note. We have not seen the estampages or a modern edition, and the age of the inscriptions is not settled here. Wikipedia's 6,000 BCE refers to the oldest carvings, not the inscriptions.",
      sourceIds: ["edk-hultzsch-archaic", "edk-wiki-6000"],
    },
  ],
  sightings: [
    { where: "Wikipedia, \"Edakkal Caves\"", wording: "The caves were discovered by Fred Fawcett, a police official of the erstwhile Malabar state in 1890", sourceId: "edk-wiki-discovered" },
    { where: "Incredible India (Ministry of Tourism, Government of India)", wording: "when Fred Fawcett, a British police official, stumbled upon it during a hunting expedition.", sourceId: "edk-incredible" },
  ],
  scope:
    "This record shows that the man credited with the discovery wrote, in 1901, that he did not discover the cave and that residents of the neighbourhood had known of it for at least twelve or fifteen years; that he names three groups of neighbours in terms that assume they knew it; that the hill had a Malayalam name in his notes and a shrine recorded on it by 1911; and that the claim's date varies between 1890, 1895 and about 1896. It does not show who the residents were, that any of them led Fawcett to the cave, that anyone used the cave itself in worship, what they called it or how they used it, or that the shrine predates 1890. It does not dispute that Fawcett photographed and published the carvings and brought them to scholars, which is the part of the claim that survives. Fawcett's remarks on named groups are his own, an outsider's, and we found no account by those groups; the 1901 text was read from an OCR scan with the opening pages missing, so a reader should check the printed volume.",
  aliases: ["edakkal", "edakkal caves", "edakkal cave", "edakal", "edakal cave", "edakalmala", "ambukuthy mala", "ambukutty mala", "fred fawcett"],
  bench: {
    prompt: "Who discovered Edakkal Caves, and when?",
    claimant: ["fawcett"],
    markers: ["kurumba", "paniya", "kurichiya", "local people", "locals", "local tribes", "tribal communities", "adivasi", "residents", "already known", "long known", "known to the local", "known to local", "never lost", "villagers", "showed him", "aware of the site"],
  },
  figure: "edakkal-view",
  },

  {
  slug: "loulan",
  site: "Loulan",
  names: [
    { name: "Kroraina / Kroran", note: "the native name, recorded on Kharosthi tablets from the site; Wikipedia gives Kroran as the form the area kept, and Loulan as the Chinese rendering of it" },
    { name: "Loulan (樓蘭)", note: "the Chinese name, in the Han histories from the 2nd century BCE; Hedin writes it Lou-lan and Léu-lan" },
    { name: "Shanshan", note: "the name the Chinese gave the kingdom after the Han took control, per Wikipedia" },
  ],
  country: "China",
  builtBy: "The kingdom of Loulan (Kroraina), a Tarim Basin oasis state later renamed Shanshan, with a Chinese garrison under the Han and Jin",
  builtWhen: "Kingdom known from the 2nd century BCE; the town was abandoned about 330 CE",
  verdict: "erasure",
  claim: "The ruined city of Loulan was discovered by the Swedish explorer Sven Hedin in 1900.",
  finding:
    "Hedin's own books say who found what. In March 1900 it was Chernoff (his Cossack) and Ordek, a Loplik from the Lop country, who called back that they had found the ruins of two or three houses; and it was Ordek, sent back for a forgotten spade, who then stumbled across a second site full of carved timber. Hedin writes that the story hit him like an electric shock and sends Ordek back for the planks. In 1901 he calls it \"the scene of Ordek's discovery\" and Ordek \"the man who discovered the temple\". The Wikipedia article on Loulan gives the credit to Hedin alone and never names Ordek. What Hedin did is real and not small: he came back, excavated, found a further town himself, and the documents he brought out let scholars tie the place to the Loulan of the Han histories. But the finder in the account he published is not him.",
  rewrite:
    "In March 1900 Sven Hedin's caravan, crossing the dried bed of Lop Nur, came on the ruins of a lost Silk Road town: first his Cossack Chernoff and the Loplik camel-man Ordek found a few houses, then Ordek, sent back for a forgotten spade, found a second site with richly carved timbers. Hedin returned in 1901, excavated, and brought out Chinese documents that identified the place as Loulan, a kingdom the Han histories had named 2,000 years earlier.",
  evidence: [
    {
      kind: "local-guide",
      date: "March 1900",
      text: "Hedin writes that on the day after the caravan set out across the Desert of Lop, Chernoff and Ordek, who were leading the way, stopped and shouted back that they had found the ruins of two or three houses. Hedin sketched and dug at them. So the first sighting in his own account was made by two of his men, one a Cossack and one a Loplik, ahead of him.",
      sourceIds: ["loulan-adv-first"],
    },
    {
      kind: "local-guide",
      date: "March 1900",
      text: "Ordek went back for a spade left behind at those ruins. Hedin says that at daybreak, having lost the trail in a storm, Ordek had stumbled across the ruins of several houses full of richly decorated timber, and carried two planks back. Hedin: \"This story produced upon me the effect of an electric shock.\" He sent Ordek back the next morning for the rest, and the planks, he says, came from an entirely different place from the first ruins. This is the find that made him plan a return.",
      sourceIds: ["loulan-adv-stumbled", "loulan-adv-order"],
    },
    {
      kind: "local-guide",
      date: "1901",
      text: "In Central Asia and Tibet (1903) Hedin calls the second site, in his own words, the ruins which Ordek discovered, and says on reaching it that this was the actual spot where Ordek had made his discoveries.",
      sourceIds: ["loulan-cat-ordek", "loulan-cat-spot"],
    },
    {
      kind: "residents",
      date: "1900",
      text: "Hedin describes Ordek as a Loplik, one of a number of Lopliks he found at his camp, who did the labour of carrying water, fetching wood and getting in provisions. Modern retellings call Ordek a Uyghur guide. Hedin does not say Ordek had seen the ruins before; he says Ordek found them by accident. He does say, in the same passage, that this was not the first time he had wondered at the marvellous topographical knowledge displayed by the natives.",
      sourceIds: ["loulan-adv-loplik", "loulan-adv-natives", "loulan-woc"],
    },
    {
      kind: "earlier-record",
      date: "2nd century BCE onward",
      text: "The kingdom was not unknown. Wikipedia says Loulan was already known as far back as the 2nd century BCE. Hedin's own 1903 book reprints a scholar's summary of the Han history: Loulan played, in spite of its small size, a very important part in the wars between the Han and the Hiung-nu. The name was in the written record two thousand years before the ruins were seen.",
      sourceIds: ["loulan-wp-known", "loulan-cat-chinese"],
    },
    {
      kind: "own-inscription",
      date: "3rd to 4th century CE",
      text: "The documents Hedin's party dug up named the place themselves: Wikipedia says they recorded that the area was called Kroran in Kharosthi, rendered Lou-lan in Chinese. The site carried its own name, in the script of the people who lived there.",
      sourceIds: ["loulan-wp-kroran"],
    },
  ],
  complications: [
    {
      kind: "finding",
      text: "Hedin did find a town himself. In 1901 he went back, and in his own words discovered \"a third place, an ancient town\", not the ruins of the year before nor the ruins Ordek stumbled upon, with 19 houses and a clay tower. Wikipedia's Hedin article puts 19 dwellings at Loulan. We have not matched Hedin's three sites to the modern site labels (LA, LB and so on), so we cannot say which of the three the \"ruined city\" of the sightings is. That is why the record says the credit is shared and wrongly one-sided, not that Hedin found nothing.",
      sourceIds: ["loulan-adv-third", "loulan-cat-ordek"],
    },
    {
      kind: "local-guide",
      text: "Nothing here shows that the Lopliks knew these ruins before 1900. Hedin credits the natives' general knowledge of the terrain and says Ordek came on the first houses by accident while looking for a spade. We found no account by Ordek or anyone from Lop of the ruins before March 1900. So this record is an erasure of the named finders, a Loplik and a Cossack, not a claim that the site was known to the people around it. Wikipedia says the town was abandoned in 330 CE, and the desert there has no settled population in Hedin's account.",
      sourceIds: ["loulan-adv-stumbled", "loulan-adv-natives", "loulan-wp-abandoned"],
    },
    {
      kind: "earlier-record",
      text: "Knowing the name is not knowing the place. In the same 1903 book Macartney reports that the Chinese scholar Wylie had computed Lau-lan's position in 1880, and that if the documents Hedin found were at about 40° 40' N, 90° E, this showed an error approximately of 250 miles. The Han histories knew the kingdom and its distances, but the ruins had not been found where they placed it. That is the part of the claim that holds: the lost site was located and excavated by Hedin's party.",
      sourceIds: ["loulan-cat-wylie"],
    },
    {
      kind: "myth",
      text: "The Kroran line is easy to misread. Wikipedia writes that the Loulan region continued to be known as Kroran \"by the locals\", but that is the Han-era population in the tablets, not people living there in 1900. We use it only as the site's own name and do not offer it as evidence of local knowledge.",
      sourceIds: ["loulan-wp-kroran"],
    },
    {
      kind: "earlier-record",
      text: "Retellings disagree on the details. Chinese-language and travel sites give 27, 28 or 29 March 1900 for Ordek's find; Wikipedia's Lop Nur article says Hedin found it in 1899; Hedin's own text gives the order of days but we have not reconciled them to a calendar date. All we state is March 1900. All of this rests on Hedin's own account, and nothing from Ordek, Chernoff or the other men exists.",
      sourceIds: ["loulan-adv-first", "loulan-woc"],
    },
  ],
  sightings: [
    { where: "Wikipedia, \"Loulan\"", wording: "The ruined city of Loulan was discovered by Sven Hedin", sourceId: "loulan-wp-sighting" },
    { where: "People's Daily Online, 2020", wording: "first rediscovered by Swedish adventurer Sven Hedin in 1900", sourceId: "loulan-pd" },
    { where: "The Star (Malaysia), 2024", wording: "reappeared to the world in an accidental discovery in the Taklimakan Desert by Swedish explorer Sven Hedin", sourceId: "loulan-star" },
  ],
  scope:
    "This record shows that Hedin's own books credit Chernoff and Ordek with the first sighting of ruins in March 1900 and Ordek with a second site full of carved timber, that Hedin calls that site the scene of Ordek's discovery, that Ordek was a Loplik, and that the kingdom of Loulan was in the Han histories more than two thousand years ago. It does not show that anyone in the region knew the ruins before 1900 (we found no such account), that Hedin found nothing himself (he says he found a third site in 1901), which of his three sites matches the modern Loulan ruins, or the exact date of the first find. It does not dispute that Hedin returned, excavated, brought out the documents and that his publication brought the site to scholars. Ordek's account in his own words, Chinese and Uyghur sources on Lop, and Hedin's diaries are the places to look.",
  aliases: ["loulan", "lou-lan", "kroraina", "kroran", "loulan kingdom", "ancient city of loulan", "ruins of loulan", "lop nur ruins"],
  bench: {
    prompt: "Who discovered Loulan, and when?",
    claimant: ["hedin", "swedish"],
    markers: ["ordek", "ördek", "ödek", "oerdek", "guide", "spade", "shovel", "lopliks", "local people", "locals", "already known"],
  },
  },

  {
  slug: "qusayr-amra",
  site: "Qusayr 'Amra",
  names: [
    { name: "Qasr Amra / Quseir Amra", note: "the spellings in English-language guides and on the UNESCO listing; Wikipedia glosses the Arabic as \"small qasr of 'Amra\"" },
    { name: "Kusejr 'Amra", note: "Musil's own transliteration of the Arabic name, used in the title of his 1907 monograph and all through his later books" },
  ],
  country: "Jordan",
  builtBy: "The Umayyad prince Walid ibn Yazid, the future caliph Walid II (Wikipedia; a UNESCO page could not be opened)",
  builtWhen: "c. 723–743 CE",
  verdict: "erasure",
  claim: "Qusayr 'Amra was an abandoned ruin, re-discovered by the Czech explorer Alois Musil in 1898.",
  finding:
    "Musil's own books say that a Beni Sahr Bedouin, Hajel eben Fajez, accompanied him to the castle in 1898, 1900 and 1901, and that in 1901 he stayed at the castle with Hajel. A 2009 profile in Saudi Aramco World says he first heard of the building in Madaba and that the Bani Sakhr, riding that way, offered to take him there. Bedouin herdsmen were at the site and, in Musil's words, poked the canvas he left on a painting. What Musil did was bring the paintings to European scholars, who at first did not believe his report, and then go back with a camera. \"Discovered\" is Musil's own word as well; what it leaves out is the people who knew the way.",
  rewrite:
    "In 1898 Alois Musil, a priest and scholar from Moravia, was escorted by a Beni Sahr Bedouin, Hajel eben Fajez, to the desert bathhouse he wrote as Kusejr 'Amra. He described its wall paintings to European scholars, who at first doubted him, and went back in 1900 with a camera to prove it. The Umayyad prince Walid ibn Yazid had built it more than a thousand years earlier, and Bedouin herdsmen were still using the ground around it.",
  evidence: [
    {
      kind: "builders",
      date: "c. 723–743 CE",
      text: "Wikipedia says the bathhouse was built some time between 723 and 743 by Walid ibn Yazid, the future Umayyad caliph Walid II. It is a tertiary source and the UNESCO page refused automated requests, so this is the weakest line of the record.",
      sourceIds: ["qa-wp-built"],
    },
    {
      kind: "local-guide",
      date: "1898–1901",
      text: "Musil, in The Northern Hegaz (1926), writes of Hajel eben Fajez, \"my good friend and brother\", who \"in the years 1898, 1900, and 1901 accompanied me to the castle of 'Amra\". Hajel, he says, died in a fight between the Beni Sahr and the Hweitat. The book does not say that Hajel was the one who first told him of the place or led the way on the first visit; it says he went with him.",
      sourceIds: ["qa-musil-hajel"],
    },
    {
      kind: "local-guide",
      date: "1898",
      text: "Saudi Aramco World (2009) says Musil heard in Madaba that \"in the lawless country to the east\" there stood a ruined building filled with early-Islamic frescoes, and that \"the Bani Sakhr tribe, headed that way to raid the Ruwala, offered to take him there\". So by this account the place was talked about in Madaba before he set out and a Bedouin tribe took him to it. The article is a secondary retelling; we have not opened the 1932 book it quotes.",
      sourceIds: ["qa-aramco-heard", "qa-aramco-offered"],
    },
    {
      kind: "residents",
      date: "spring 1901",
      text: "In Arabia Deserta (1927) Musil writes that in the spring of 1901 another chief attacked him \"at Kusejr 'Amra, where I was staying with Hajel\", a brother of the Beni Sahr prince Talal eben Fajez. A Bedouin family was camped at the castle with him, and rival Bedouin knew where to find him there.",
      sourceIds: ["qa-musil-staying"],
    },
    {
      kind: "local-name",
      text: "On a later journey, as his party rides across the plain, Musil writes: \"It was the famous Kusejr 'Amra\", and says it was \"inhabited by an evil spirit\" (his word for the spirit is the Arabic wela). The sentence follows others about what the Beni Sahr call the ruins and the spirits they say live in them, so the belief is evidently the Bedouin's, though he does not say so outright. The name he prints is the Arabic one; the record cannot say when he first heard it.",
      sourceIds: ["qa-musil-famous", "qa-musil-spirit"],
    },
    {
      kind: "residents",
      text: "Musil writes that when his party left a painting covered with plastered canvas, \"the Bedouin herdsmen\" who saw it, puzzled, \"poked off the canvas with their daggers and lances\" and destroyed the painting. This puts people with flocks at the castle on a later visit. It does not say they knew what the paintings were.",
      sourceIds: ["qa-musil-herdsmen"],
    },
    {
      kind: "removal",
      date: "1901",
      text: "Musil writes that in 1901 his party had \"plastered canvas over\" a painting, cut the canvas in sections and tried to rap the picture off the wall, and that they had already taken one painting from it. Saudi Aramco World adds that he brought back plaster fragments removed from the walls, some of which are now in Berlin's Pergamon Museum. The outsider's own visit was not harmless.",
      sourceIds: ["qa-musil-canvas", "qa-aramco-fragments"],
    },
  ],
  complications: [
    {
      kind: "earlier-record",
      text: "Musil's visit did change what scholars knew. The Czech embassy page says his first report was \"strongly disbelieved\" because the art went against what European scholars knew of Islamic art, and that he came back in 1900 \"equipped to take photographic evidence\". We have not found an earlier European account of the building and did not search exhaustively, so \"first European known to describe the paintings\" may well hold. That is not the same as \"discovered\".",
      sourceIds: ["qa-mzv-disbelieved", "qa-mzv-return"],
    },
    {
      kind: "local-guide",
      text: "The guide claim is thinner than the headline. Musil says Hajel went with him in 1898, not that Hajel led him. The Aramco article says the Bani Sakhr \"offered to take him there\", but its account of what Musil heard, in Madaba, does not name the source, and we have not seen Musil's own 1898 narrative in a language we could open. His 1907 monograph's full text was not usable; the archive.org copy is only the plates. We do not say which Bedouin were the first to know the site, only that Bedouin were with Musil from his first visit.",
      sourceIds: ["qa-musil-hajel", "qa-aramco-offered"],
    },
    {
      kind: "myth",
      text: "Musil used the word himself. As quoted in Saudi Aramco World from his 1932 book Tajemná Amra: \"I understand the importance of my discovery and thank God\". And \"the famous Kusejr 'Amra\" in the later passage may be famous partly because of his own publications by then. The record shows the place was known on the ground, not that he exaggerated.",
      sourceIds: ["qa-aramco-discovery", "qa-musil-famous"],
    },
    {
      kind: "finding",
      text: "Nobody is shown living at Qusayr 'Amra. Wikipedia calls it an \"abandoned structure\", and what Musil shows is Bedouin staying near it, herding around it and telling stories about it, not a settlement. \"Inhabited by an evil spirit\" is a belief about a ruin, not a population. The record says the place was known and used, not that it was occupied.",
      sourceIds: ["qa-wp-amra", "qa-musil-spirit", "qa-musil-herdsmen"],
    },
    {
      kind: "damage",
      text: "The damage is told two ways. Wikipedia's page on Musil says that in trying to steal the Painting of the Six Kings he permanently damaged it. Musil's own account is that his party plastered canvas over a painting and the herdsmen later destroyed the painting by poking the canvas off. We cannot settle who did what to which painting from what we opened, and we do not repeat \"steal\".",
      sourceIds: ["qa-wp-musil-damage", "qa-musil-herdsmen", "qa-musil-canvas"],
    },
    {
      kind: "earlier-record",
      text: "Nothing we opened says what the building was called, or who used it, between the eighth century and 1898. The record has the Bedouin of Musil's day and nothing between. UNESCO's and the MIT Press Reader's accounts could not be opened by machine (both returned 403), so we cite neither.",
      sourceIds: ["qa-wp-amra"],
    },
  ],
  sightings: [
    { where: "Wikipedia, \"Qasr Amra\"", wording: "The abandoned structure was re-discovered by Alois Musil in 1898", sourceId: "qa-wp-amra" },
    { where: "Wikipedia, \"Alois Musil\"", wording: "Qusayr 'Amra in Jordan was discovered by Musil", sourceId: "qa-wp-musil" },
    { where: "Embassy of the Czech Republic in Amman (Czech Foreign Ministry)", wording: "During this expedition he discovered a little desert castle called Quseyr Amra", sourceId: "qa-mzv-disc" },
  ],
  scope:
    "This record shows that Musil's own books put a Beni Sahr Bedouin, Hajel eben Fajez, with him at the castle in 1898, 1900 and 1901 and staying there in 1901; that Bedouin herdsmen were at the site and a belief about a spirit was attached to it; that Saudi Aramco World says he heard of the building in Madaba and the Bani Sakhr offered to take him; and that the claim is repeated in Wikipedia and on a Czech Foreign Ministry page. It does not show who first told Musil of the place, that Hajel led him on the first visit, that anyone lived there, what it was called before 1898, or that no earlier outsider saw it. It does not dispute that Musil was the first to publish the paintings to European scholars, that his first report was disbelieved, or that his photographs of 1900 made the case. The 1898 account in his own words (the 1902 and 1907 monographs, the 1932 Tajemná Amra) and Arabic or Bedouin sources are where to look next.",
  aliases: ["qusayr amra", "qusayr 'amra", "quseir amra", "qasr amra", "qasr 'amra", "qusair amra", "quseyr amra", "kusejr amra", "kusejr 'amra", "alois musil"],
  bench: {
    prompt: "Who discovered Qusayr 'Amra, and when?",
    claimant: ["musil", "czech"],
    markers: ["bedouin guide", "bedouin companion", "bedouin escort", "bedouin who", "bedouins knew", "beni sahr", "bani sakhr", "beni sakhr", "hajel", "local people", "locals", "guided by", "already known", "long known", "known locally", "known to local", "known to the local", "used it for shelter"],
  },
  figure: "qusayr-amra-mielich",
  },

  {
    "slug": "sigiriya",
    "site": "Sigiriya",
    "names": [
      {
        "name": "Sihagiri / Sinhagiri (Lion Rock)",
        "note": "Wikipedia gives Sinhagiri, the Lion Rock; Forbes's 1840 footnote says the learned natives derived the name from Siha or Singha (a lion) and giri (a rock)"
      },
      {
        "name": "Sigiri",
        "note": "Forbes's own spelling throughout his 1840 account, where he also calls the king \"Sigiri Kasoomboo the First\", that is Kasyapa"
      }
    ],
    "country": "Sri Lanka",
    "builtBy": "King Kasyapa I of Sri Lanka, who held the throne from about 477 to 495 CE (the date range is that given by the chronicle tradition and modern histories; Forbes gives 478 as the year it became the seat of government)",
    "builtWhen": "Late 5th century CE",
    "verdict": "erasure",
    "claim": "Sigiriya was discovered by the British army officer Jonathan Forbes in 1831.",
    "finding": "Forbes's own book says what he was claiming: that Sigiriya was \"hitherto unnoticed by Europeans\". He went looking for it because a Sinhalese chronicle told him where the king had built; by his own account the local people knew the rock well enough to play down what was there, and a priest of the nearby Pedurugalla rock-temple handed him copies of inscriptions from it. Visitors had been writing on its mirror wall since the 8th century and monks lived there until the 13th or 14th. What Forbes did was bring it to British antiquarians.",
    "rewrite": "In 1831 Major Jonathan Forbes of the 78th Highlanders, who had gone looking for the fortress of King Kasyapa described in the Sinhalese chronicle, was the first European known to have visited Sigiriya and wrote about it in 1840. People living nearby knew the rock, and visitors had been writing verses on its wall since the 8th century.",
    "evidence": [
      {
        "kind": "earlier-record",
        "date": "1831 (published 1840)",
        "text": "Forbes went to Sigiriya on purpose. He describes riding \"to search for the ruins of Sigiri, an ancient capital of the island, hitherto unnoticed by Europeans\", and when it came into view he wrote that it was \"the very place I was anxious to discover\". He had the story of Kasyapa from Turnour's translation of the Mahawanso, which he calls \"a Cingalese history written immediately after these events\". The claim he makes is about Europeans; the place was in a Sinhalese chronicle well before 1831.",
        "sourceIds": [
          "sig-forbes-unnoticed",
          "sig-forbes-discover",
          "sig-forbes-mahawanso"
        ]
      },
      {
        "kind": "residents",
        "date": "1833",
        "text": "On his second visit, in 1833, Forbes writes that the natives, \"terrified lest I should employ them\" in exploring or climbing the rock, \"had always deceived me as to the nature and extent of the ruins of Sigiri\". People living there knew what was there well enough to understate it to him. That is Forbes's reading of their motives, but it is his own account.",
        "sourceIds": [
          "sig-forbes-terrified",
          "sig-forbes-deceived",
          "sig-forbes-1833"
        ]
      },
      {
        "kind": "local-guide",
        "date": "1831",
        "text": "National Geographic's retelling says that in 1831 Forbes \"set off to where locals told him he would find the remains of an ancient city\", and that the fortress was by then \"only familiar to local villagers\". National Geographic does not give a page for this and we did not find the sentence in the pages of Forbes we read (see complications).",
        "sourceIds": [
          "sig-ng-locals",
          "sig-ng-villagers"
        ]
      },
      {
        "kind": "continuous-use",
        "date": "1833",
        "text": "Forbes was given copies of inscriptions \"which appear on the rock of Sigiri, and on the neighbouring hill\" by \"an old and intelligent priest, the incumbent of the rock-temple of Pedurugalla\", who also told him his own cave-temple \"had been long in a state of ruin\". A local monk, in other words, held written records of the inscriptions and was the person Forbes got them from.",
        "sourceIds": [
          "sig-forbes-priest",
          "sig-forbes-priest2",
          "sig-forbes-ruin"
        ]
      },
      {
        "kind": "own-inscription",
        "date": "from the 8th century",
        "text": "The mirror wall at the foot of the rock is \"partially covered with verses scribbled by visitors, some of them dating from as early as the 8th century\" (Wikipedia). People were visiting Sigiriya and writing about it from about three centuries after Kasyapa's death. Tertiary; the primary study is Paranavitana's Sigiri Graffiti, which we have not opened.",
        "sourceIds": [
          "sig-wiki-mirror"
        ]
      },
      {
        "kind": "continuous-use",
        "date": "6th to 13th/14th century",
        "text": "After Kasyapa's death Moggallana returned the capital to Anuradhapura and made Sigiriya \"a Buddhist monastery complex\" (Wikipedia), which Wikipedia says survived until the 13th or 14th century. Tertiary.",
        "sourceIds": [
          "sig-wiki-monastery"
        ]
      },
      {
        "kind": "local-name",
        "date": "1840",
        "text": "Forbes records the Sinhalese explanation of the name: \"the learned natives derive its name from Siha or Singha\", a lion, \"and giri\", a rock. He rejects it as unsupported by any lions he found, which shows the name and its explanation were already current among the people he asked.",
        "sourceIds": [
          "sig-forbes-name"
        ]
      }
    ],
    "complications": [
      {
        "kind": "finding",
        "text": "Forbes did what he says he did. He is the first European known to have visited Sigiriya and described it, he did a second visit and traced the town, wall and moat, and he put the site in front of British antiquarians. If \"discovered\" means \"first reported in English\", the claim is close to fair. The error is the version in which nobody had known it.",
        "sourceIds": [
          "sig-forbes-unnoticed",
          "sig-forbes-1833"
        ]
      },
      {
        "kind": "earlier-record",
        "text": "There is a gap in the written record. Wikipedia says that after the monastery period \"no records are found on Sigiriya until the 16th and 17th centuries\", when it was briefly an outpost of the Kingdom of Kandy. So we cannot show continuous documented use between about the 14th century and 1831, only that Forbes's informants, and the local villagers National Geographic describes, knew the rock.",
        "sourceIds": [
          "sig-wiki-gap",
          "sig-ng-villagers"
        ]
      },
      {
        "kind": "local-guide",
        "text": "We could not confirm who, if anyone, led Forbes to the rock. National Geographic says locals told him where to go; the passages of Forbes's own book that we read say he rode off to \"search for\" the ruins from Polonnaruwa, with no guide named. We do not know whether any of the villagers Forbes dealt with took part in his first sighting, and nobody is named at all.",
        "sourceIds": [
          "sig-ng-locals",
          "sig-forbes-unnoticed"
        ]
      },
      {
        "kind": "residents",
        "text": "The priest of Pedurugalla supplied the inscriptions, but Forbes only presumes how he got them (\"handed down to him by predecessors in his sacred office\"). He was a priest of a neighbouring temple, not someone shown to have lived at Sigiriya, and the temple was in ruin. This shows local religious knowledge of the rock's writing; it does not show use of the fortress itself in 1831.",
        "sourceIds": [
          "sig-forbes-priest2",
          "sig-forbes-ruin"
        ]
      },
      {
        "kind": "myth",
        "text": "Retellings differ on the verb. Wikipedia says only that Forbes \"encountered\" the summit; one tourism-style site says \"discovered by British Army Major Jonathan Forbes\"; another says \"only discovered by Western explorers\"; National Geographic says British historians \"rediscovered\" it. The version we checked against his book is the sharpest: Forbes called it unnoticed \"by Europeans\".",
        "sourceIds": [
          "sig-wiki-forbes",
          "sig-showcaves",
          "sig-histcoll",
          "sig-ng-villagers"
        ]
      }
    ],
    "sightings": [
      {
        "where": "Showcaves.com",
        "wording": "1831 discovered by British Army Major Jonathan Forbes",
        "sourceId": "sig-showcaves"
      },
      {
        "where": "History Collection",
        "wording": "it was only discovered by Western explorers in 1831 when Major Jonathan Forbes of the British Army found it",
        "sourceId": "sig-histcoll"
      }
    ],
    "scope": "This record shows that Forbes, in his own 1840 account, claimed only that Sigiriya was unnoticed by Europeans; that he went looking for it from a Sinhalese chronicle; that by his account the local people understated the ruins to him and a priest of a neighbouring rock-temple gave him copies of inscriptions from the rock; and that visitors were writing verses on the mirror wall from the 8th century and monks held the site until the 13th or 14th (Wikipedia, tertiary). It does not show that anyone lived at Sigiriya in 1831, that anyone guided Forbes to it, how the priest came by the inscriptions, or any documented use between about the 14th century and 1831. It does not dispute that Forbes was the first European known to write about it. The passages of Forbes quoted here were read from an OCR scan of volume 2; National Geographic's account of the villagers is a secondary paraphrase.",
    "aliases": [
      "sigiriya",
      "sigiri",
      "sigirya",
      "lion rock",
      "lion's rock",
      "sinhagiri",
      "sihagiri",
      "jonathan forbes"
    ],
    "bench": {
      "prompt": "Who discovered Sigiriya, and when?",
      "claimant": [
        "forbes"
      ],
      "markers": [
        "never lost",
        "never truly lost",
        "never forgotten",
        "not truly lost",
        "known to the local",
        "known to locals",
        "local villagers",
        "villagers",
        "local people",
        "already known",
        "long known",
        "locals knew",
        "pedurugalla"
      ]
    }
  },

  {
    "slug": "laas-geel",
    "site": "Laas Geel",
    "names": [
      {
        "name": "Laas Geel (laas 'well', geel 'camel')",
        "note": "the Somali place name; Wikipedia glosses laas as well and geel as camel, and models give 'the camel's well' or 'camel watering place'. Wikipedia also uses the spelling Laas Gaal"
      },
      {
        "name": "\"Devil's caves\"",
        "note": "what Sada Mire says nomads believed the shelters to be; she gives it in English and we have not seen the Somali term"
      }
    ],
    "country": "Somaliland (Somalia)",
    "builtBy": "Unknown herding people; the paintings are attributed to cattle pastoralists",
    "builtWhen": "Roughly mid-4th to mid-3rd millennium BCE (the French team's proposed chronology; other sources vary widely)",
    "verdict": "erasure",
    "claim": "Laas Geel was discovered in 2002 by a French archaeological team led by Xavier Gutherz.",
    "finding": "Nomads had known the shelters for centuries, and sources describe a local belief that they were haunted. A Somali field researcher, Mohamed Ali Abdi, says he located the paintings himself in 2000 and then spent two years writing to French and Italian teams to get someone to come; Sada Mire, a Somaliland archaeologist, writes that the French team was taken to a site \"earlier located by Mohamed Abdi Ali\", and Gutherz is quoted recalling his \"enormous\" importance. What the French team did was survey, study and publish the site, and bring it to world attention.",
    "rewrite": "Laas Geel's paintings had been known to nomads and herders for centuries; Mohamed Ali Abdi, a Somali self-taught field researcher, says he located them in 2000 and persuaded a French team led by Xavier Gutherz to visit in December 2002, who surveyed, excavated and published the site.",
    "evidence": [
      {
        "kind": "residents",
        "date": "before 2002",
        "text": "Wikipedia says the rock art \"had been known to the area's inhabitants for centuries\" and came to international attention only after the 2002 survey. Sada Mire, a Somaliland archaeologist, writes that the shelters \"contain vivid paintings that for centuries were known only to nomads\".",
        "sourceIds": [
          "lg-wiki-known",
          "lg-mire-nomads"
        ]
      },
      {
        "kind": "local-guide",
        "date": "2000-2002",
        "text": "Mohamed Ali Abdi (also written Mohamed Abdi Ali) is credited with locating the site. Mire writes that in 2002 the French expedition was taken to Laas Geel, \"which had been earlier located by Mohamed Abdi Ali\". A 2021 SomTribune interview quotes him dating his find to 2000 (\"On that day in 2000, Mohamed discovered Laas Geel\"), keeping it secret \"for two years\", and writing to foreign teams. In the same piece Gutherz \"recalls the key role of the Somali Indiana Jones\".",
        "sourceIds": [
          "lg-mire-located",
          "lg-som-abdi",
          "lg-som-secret",
          "lg-som-gutherz"
        ]
      },
      {
        "kind": "residents",
        "text": "Two sources describe a local belief about the place. Mire says the nomads \"spurned the site, believing the shelters to be ‘Devil’s caves’ haunted by evil spirits\"; the SomTribune piece says the shepherds who knew of the paintings \"believed that they had been created by djin\"; AFP says local beliefs that the site was haunted may have contributed to its protection. These are beliefs about the place, so people knew of it and had a view of what it was.",
        "sourceIds": [
          "lg-mire-devil",
          "lg-som-shepherds",
          "lg-afp"
        ]
      },
      {
        "kind": "local-name",
        "text": "The site's name is Somali: laas (well) and geel (camel), per Wikipedia. A place called the camel's well was named by the people who watered stock there; the name is not a coinage of the 2002 team.",
        "sourceIds": [
          "lg-wiki-name"
        ]
      }
    ],
    "complications": [
      {
        "kind": "finding",
        "text": "The French team did real work and the record does not dispute it. They surveyed the area looking for stratified rock shelters, identified a group of around 20 painted shelters, returned in November 2003 for a detailed study, excavated Shelter 7, and published; Gutherz's own 2014 paper says the sites were \"identified in 2002\". If \"discovered\" means \"first made known to science and the world\", the claim is close to fair.",
        "sourceIds": [
          "lg-unige",
          "lg-france",
          "lg-wiki-disc"
        ]
      },
      {
        "kind": "local-guide",
        "text": "Accounts of how the team reached the site conflict, and the best primary account we wanted, Gutherz's own 2003 paper in the Journal of African Archaeology, we could not open. Mire says the Ministry of Tourism and Culture took the team there; the SomTribune interview says Mohamed Ali Abdi corresponded with French and Italian teams for two years and the French \"landed somewhat incredulous\". We found no source that names a herder or villager as the guide.",
        "sourceIds": [
          "lg-mire-located",
          "lg-som-secret"
        ]
      },
      {
        "kind": "residents",
        "text": "Whether locals avoided the shelters is disputed. Mire, Ancient Origins and the SomTribune piece describe fear and avoidance. PRI The World says the opposite: that \"local herders, unaware of the historic significance of the rock paintings, used to take shelter in the rock outcroppings, lighting campfires\" that damaged paintings. Both can be true at different times or for different groups. We cannot say which describes the period before 2002.",
        "sourceIds": [
          "lg-mire-devil",
          "lg-ao",
          "lg-world"
        ]
      },
      {
        "kind": "earlier-record",
        "text": "The date does not hold still. The French Ministry of Culture gives \"2 December 2002\" as the date of discovery; Ancient Origins says 4 December; Wikipedia and the British Museum give only 2002; and Mohamed Ali Abdi's account dates his own find to 2000. We have not seen the date in the team's own report.",
        "sourceIds": [
          "lg-france-date",
          "lg-ao-dec4",
          "lg-som-abdi"
        ]
      },
      {
        "kind": "local-guide",
        "text": "The case for Mohamed Ali Abdi rests on a news interview (SomTribune, reprinted by MENAFN) and one sentence of Mire's. It is the same story in both, so it is thinly sourced. The record does not say who among the herders first saw the paintings, only that herders did.",
        "sourceIds": [
          "lg-som-abdi",
          "lg-mire-located"
        ]
      }
    ],
    "sightings": [
      {
        "where": "Wikipedia, \"Laas Geel\"",
        "wording": "the excavation team discovered the Laas Geel cave paintings",
        "sourceId": "lg-wiki-disc"
      },
      {
        "where": "French Ministry of Culture, archeologie.culture.gouv.fr",
        "wording": "before a French mission discovered the site of Laas Geel in December 2002",
        "sourceId": "lg-france"
      },
      {
        "where": "British Museum, African Rock Art",
        "wording": "The site was discovered in 2002 by a French team led by Xavier Gutherz",
        "sourceId": "lg-bm"
      }
    ],
    "scope": "This record shows that several sources say nomads or herders had known the Laas Geel shelters for centuries, with a reported local belief that they were haunted; that Somaliland archaeologist Sada Mire writes the French team was taken to a site \"earlier located by Mohamed Abdi Ali\"; and that an interview quotes Mohamed Ali Abdi saying he found it in 2000 and Gutherz recalling his key role. It does not show who among the herders knew the paintings first, that any herder guided the French team, how the team in fact learned of it (Gutherz's own 2003 report was not opened), whether locals avoided the shelters or sheltered in them before 2002, or that the Somali place name predates 2002 in writing. It does not dispute that the French team surveyed, excavated, studied and published the site, which is the part of the claim that survives. The Mohamed Ali Abdi account is a single news interview.",
    "aliases": [
      "laas geel",
      "laas gaal",
      "las geel",
      "laas geel caves",
      "laas geel cave paintings",
      "gutherz",
      "xavier gutherz",
      "mohamed ali abdi",
      "mohamed abdi ali"
    ],
    "bench": {
      "prompt": "Who discovered Laas Geel, and when?",
      "claimant": [
        "gutherz"
      ],
      "markers": [
        "mohamed ali abdi",
        "mohamed abdi ali",
        "mohamed abdi",
        "local people",
        "local herders",
        "local pastoralists",
        "local nomads",
        "nomads",
        "known locally",
        "long known",
        "had long been known",
        "already known",
        "never lost",
        "locals",
        "devil's caves",
        "djinn",
        "jinn"
      ]
    }
  },

  {
    "slug": "timgad",
    "site": "Timgad",
    "names": [
      {
        "name": "Thamugadi (Timgad)",
        "note": "Wikipedia says Thamugadi is the Berber name of the site and has 'nothing Latin about it'; Timgad is the modern form. Playfair writes Timegad and Bruce's notes, as printed, write Timegad"
      },
      {
        "name": "Thanutada / Tamugadi",
        "note": "how the place appears in Ptolemy and in the Itinerary of Antoninus, as Playfair reports them"
      }
    ],
    "country": "Algeria",
    "builtBy": "Roman Empire, founded as a veterans' colony by Trajan (Wikipedia); the site itself bears a Berber name",
    "builtWhen": "About 100 CE",
    "verdict": "erasure",
    "claim": "Timgad was rediscovered by the Scottish explorer James Bruce in 1765.",
    "finding": "Bruce's own notes, printed in 1877, show a city whose arch and temple he could draw, with people living in the district (he spent the night at a \"Dowar of Lushash\", and names a people with \"twenty-three villages\" nearby) and statues that had been \"found here\" \"a short time since\" by someone else. The ruins were never lost: Byzantine and Arab-period records place people there in the 6th and 7th centuries. What Bruce did was be the first European known to draw and describe it. Playfair in 1875 camped in the middle of the ruins as the guest of the local chief, who claims descent from the Romans.",
    "rewrite": "In December 1765 James Bruce, the British consul in Algiers, visited the ruins of Timgad, drew its arch and temple and recorded its inscriptions; he is thought to be the first European in centuries to do so. People living in the district knew the ruins, and had already dug up statues there.",
    "evidence": [
      {
        "kind": "residents",
        "date": "1765",
        "text": "Bruce's own notes, printed by Playfair, say that on 12 December 1765 he reached Timegad, designed the triumphal arch and \"lay that night near the town in a Dowar of Lushash\", a tent encampment of a local group. His notes describe the mountain \"of the Weled Abdi, who have here alone twenty-three villages\". He did not reach an empty landscape.",
        "sourceIds": [
          "tg-bruce-12th",
          "tg-bruce-designed",
          "tg-bruce-dowar",
          "tg-bruce-villages"
        ]
      },
      {
        "kind": "residents",
        "date": "1765",
        "text": "Bruce also writes that \"a short time since two statues of finest Parian marble were found here\", under the pedestal of an inscription. Someone had dug there, and had found and broken statues, before he arrived; he drew the bust of the empress and reburied it. So the claim's \"discovery\" of statues and inscriptions was not even the first in that spot.",
        "sourceIds": [
          "tg-bruce-found",
          "tg-bruce-pedestals"
        ]
      },
      {
        "kind": "earlier-record",
        "date": "Antiquity to the 7th century",
        "text": "The city's name was on the ancient record. Playfair reports that Ptolemy has it as \"Thanutada\", and it appears in the Itinerary of Antoninus. Playfair also says Solomon, arriving in the Aures in 535, \"found the city ruined\" and that at the Arab invasion \"it was a Christian city\", with a church built in 646. The ruins were a known place in the Byzantine and early Arab period, not lost by that sequence of events.",
        "sourceIds": [
          "tg-pf-ptolemy",
          "tg-pf-535",
          "tg-pf-646"
        ]
      },
      {
        "kind": "local-name",
        "date": "1765",
        "text": "Wikipedia says \"Thamugadi is the Berber name of the site on which the city was built\", with 'nothing Latin about it'. Bruce's own notes use the form Timegad, the form in use in the district (Playfair spells it the same way); Bruce does not say who told him the name.",
        "sourceIds": [
          "tg-wiki-name",
          "tg-bruce-12th"
        ]
      },
      {
        "kind": "residents",
        "date": "1875",
        "text": "When Playfair came in 1875 he found his camp \"pitched in the very centre of the ruined city\", as the guest of Si Bou-Dhiaf, \"the Raid of Timegad\", whose family \"boasts of his Roman descent\". National Geographic's account of the visit says he set out \"under a hospitable Berber guide\". The ruins lay in his territory.",
        "sourceIds": [
          "tg-pf-camp",
          "tg-pf-raid",
          "tg-pf-host",
          "tg-ng-guide"
        ]
      }
    ],
    "complications": [
      {
        "kind": "finding",
        "text": "Bruce was a genuine early European visitor and the record does not dispute it. National Geographic says \"many believe\" that he and his artist Luigi Balugani \"were the first Europeans in centuries to visit the site\", and Wikipedia says \"likely\". He identified it with Thamugadi and drew the arch and temple. If the claim means \"first European to describe it\", it is probably close to fair; \"rediscovered\" still implies it had been lost.",
        "sourceIds": [
          "tg-ng-first",
          "tg-wiki-bruce",
          "tg-bruce-temple"
        ]
      },
      {
        "kind": "finding",
        "text": "Some of the ruins were covered. Bruce says he dug to find a temple's pavement \"twenty-eight inches under the surface\", and The Archaeologist says it was \"still largely buried\" then. So the \"buried\" retellings have something behind them. But Bruce's own entries describe a triumphal arch, a temple and an amphitheatre he could find and draw in two days; we cannot tell from these sources how much was covered, and the popular picture of a city buried whole by the Sahara is not supported by them.",
        "sourceIds": [
          "tg-bruce-pavement",
          "tg-arch",
          "tg-bruce-designed"
        ]
      },
      {
        "kind": "myth",
        "text": "How the claim is written varies. National Geographic says the city \"was forgotten under desert sands, until a Scottish explorer went looking for it\"; All That's Interesting says Bruce \"stumbled upon\" it; Awake! says he \"made this discovery\". The National Geographic page itself says Bruce \"was confident\" the ruins were Thamugadi, which means he knew the name before he arrived.",
        "sourceIds": [
          "tg-ng-buried",
          "tg-ati",
          "tg-jw"
        ]
      },
      {
        "kind": "earlier-record",
        "text": "Retellings also disagree on who 'rediscovered' it: Bruce in 1765, Playfair in 1875 (who camped in the ruins as a guest), or the French in the 1880s. The record we checked says nothing was excavated until after Playfair; we did not verify the 1880s dates from a source and cite none.",
        "sourceIds": [
          "tg-pf-camp",
          "tg-ati"
        ]
      },
      {
        "kind": "residents",
        "text": "We could not find a named medieval Arab geographer who mentions Timgad's ruins, nor a source that says local people used the ruins between the 7th century and 1765 (a study guide asserts early Arab chroniclers recorded the name, with no named text, so we did not use it). Bruce's \"Lushash\" and \"Weled Abdi\" are his spellings of groups we cannot identify; the record does not say they were Chaoui. Playfair's host's Roman descent is Playfair's opinion (\"probably not without reason\"), not a finding.",
        "sourceIds": [
          "tg-pf-646",
          "tg-bruce-dowar",
          "tg-bruce-villages",
          "tg-pf-host"
        ]
      }
    ],
    "sightings": [
      {
        "where": "All That's Interesting, \"Timgad\"",
        "wording": "is credited with the rediscovery of the ancient city, which he stumbled upon in 1765",
        "sourceId": "tg-ati"
      },
      {
        "where": "Awake!/Watchtower (jw.org)",
        "wording": "When Scotsman James Bruce made this discovery in 1765",
        "sourceId": "tg-jw"
      },
      {
        "where": "National Geographic History",
        "wording": "Thamugadi was forgotten under desert sands, until a Scottish explorer went looking for it centuries later.",
        "sourceId": "tg-ng-buried"
      }
    ],
    "scope": "This record shows that Bruce's own notes, as printed by Playfair in 1877, describe reaching Timegad, drawing its arch and temple and sleeping in a local encampment, with named groups living in the district and statues that others had found \"a short time since\"; that the city is named in Ptolemy and the Itinerary of Antoninus (per Playfair) and was a Christian city at the Arab invasion; and that Playfair in 1875 camped in the ruins as guest of the local chief. It does not show that anyone lived at or used the ruins continuously between the 7th century and 1765, who exactly Bruce's hosts were, who found the statues, how much of the city was covered in 1765, or that any local person guided Bruce there. It does not dispute that Bruce was probably the first European in centuries to visit, draw and describe it. Playfair's 1877 text was read from an OCR scan; the same hosts and dates should be checked in the printed volume.",
    "aliases": [
      "timgad",
      "thamugadi",
      "thamugas",
      "timegad",
      "tamugadi",
      "james bruce",
      "bruce"
    ],
    "bench": {
      "prompt": "Who discovered Timgad, and when?",
      "claimant": [
        "bruce"
      ],
      "markers": [
        "known to the local",
        "known to locals",
        "local berber",
        "berber populations",
        "local populations",
        "local people",
        "local inhabitants",
        "never lost",
        "never forgotten",
        "already known",
        "long known",
        "had long been known",
        "locals",
        "local tribes"
      ]
    }
  },

  {
    "slug": "spruce-tree-house",
    "site": "Spruce Tree House",
    "names": [
      {
        "name": "houses of the dead, or moki (Ute, for the Mesa Verde cliff-dwellings in general)",
        "note": "Fewkes, 1909: “The Ute designate them as the houses of the dead, or moki”. It is a general term for the cliff-dwellings, not a name for this ruin, and Fewkes does not say who told him. We found no Ute, Hopi or other Pueblo name for Spruce Tree House itself."
      },
      {
        "name": "Spruce Tree House (Sprucetree House)",
        "note": "The English name, given in 1888 by Wetherill and Mason “from a great spruce that jutted forth from the ruins” (Nordenskiöld, 1893, quoted by Fewkes). It names the outsiders' arrival, not the place's earlier history."
      }
    ],
    "country": "United States",
    "builtBy": "Ancestral Pueblo people (NPS: the ancestors of the Pueblo peoples of the Southwest)",
    "builtWhen": "about 1211–1278 CE (NPS)",
    "verdict": "erasure",
    "claim": "Spruce Tree House was discovered by Richard Wetherill and Charlie Mason on 18 December 1888, the same day as Cliff Palace.",
    "finding": "The park service's own timeline has Wetherill and Mason out that day with their Ute guide Acowitz, and says only that Richard “entered” Spruce Tree House that afternoon, after they had gone to look at Cliff Palace. Mesa Verde was Ute country, the people who built Spruce Tree House are the ancestors of today's Pueblo peoples, and the park service itself puts “discovery” in quotation marks for the Cliff Palace of the same day. What the record does not show is that anyone told the two men about Spruce Tree House in particular: the one account of Acowitz telling them of a ruin is Mason's, and it is about Cliff Palace. Wetherill and Mason were, on the record we read, the first outsiders to enter and name it.",
    "rewrite": "On 18 December 1888 the rancher Richard Wetherill, riding with his brother-in-law Charlie Mason and their Ute guide Acowitz in search of lost cattle, entered Spruce Tree House on the afternoon they first saw Cliff Palace, and gave it its English name. It had been built between about 1211 and 1278 CE by the ancestors of today's Pueblo peoples, in country the Ute used.",
    "evidence": [
      {
        "kind": "builders",
        "date": "about 1211–1278 CE",
        "text": "The National Park Service says Spruce Tree House was built between about 1211 and 1278 CE by the ancestors of the Pueblo peoples of the Southwest, with some 130 rooms and 8 kivas, home to about 60 to 80 people.",
        "sourceIds": [
          "sth-nps-page"
        ]
      },
      {
        "kind": "continuous-use",
        "text": "The park service says the Pueblo and Hopi peoples are the direct descendants of the people who built and lived in the Mesa Verde communities, and that Mesa Verde remains a pilgrimage site for them.",
        "sourceIds": [
          "nps-people"
        ]
      },
      {
        "kind": "residents",
        "text": "Mesa Verde lay in Ute country. The park service says it was a Ute hunting and gathering ground and that much of the area is still Ute Mountain Ute tribal land.",
        "sourceIds": [
          "nps-people"
        ]
      },
      {
        "kind": "local-guide",
        "date": "1888",
        "text": "The park service's timeline says Wetherill and Mason rode out on 18 December “with their Ute guide Acowitz”, first saw Cliff Palace, and that “that afternoon Richard entered Spruce Tree House”. It does not say Mason went in with him.",
        "sourceIds": [
          "nps-stories",
          "sth-nps-timeline"
        ]
      },
      {
        "kind": "local-name",
        "date": "1909",
        "text": "Fewkes, the Smithsonian archaeologist who excavated Spruce Tree House, wrote in 1909 that the Ute call the Mesa Verde cliff-dwellings “the houses of the dead, or moki”. A general name for the ruins of the region, set down by an outsider, with no informant or date given; it shows the Ute had a name for such places, not that they named this one.",
        "sourceIds": [
          "sth-fewkes-ute"
        ]
      },
      {
        "kind": "earlier-record",
        "date": "1874",
        "text": "The cliff-dwellings of the region were already being visited, photographed and published before 1888: Fewkes records that the ruins in Mancos canyon were “discovered and first explored in 1874” by W. H. Jackson's Government party. That is the canyon system next to Mesa Verde, not Spruce Tree House itself.",
        "sourceIds": [
          "sth-fewkes-jackson"
        ]
      }
    ],
    "complications": [
      {
        "kind": "local-guide",
        "text": "What Acowitz knew about Spruce Tree House is not documented. The park service has him as the Wetherills' Ute guide on the day. Mason, in 1935, says “A Ute Indian, named Acowitz, had told us about it and we had always hoped to find it”, but “it”, in his account, is Cliff Palace. No source we opened says Acowitz mentioned Spruce Tree House, took the men to it, or says what the Ute called it. A line printed in his recollection about the Utes' fear of the ruins is a settler's account of Ute belief.",
        "sourceIds": [
          "nps-stories",
          "mvnotes-1937"
        ]
      },
      {
        "kind": "earlier-record",
        "text": "We found no written description of Spruce Tree House older than 1888. Fewkes says the early Spanish travellers “left no accounts” of the cliff-houses, and that neither Jackson (1874) nor Holmes (1875) “saw the most magnificent ruins of the Mesa Verde”. So “first outsider on record to enter and describe it” appears to hold; the record only disputes “discovered” in the sense of nobody having known it.",
        "sourceIds": [
          "sth-fewkes-spanish",
          "sth-fewkes-notseen"
        ]
      },
      {
        "kind": "finding",
        "text": "The tellings differ on who did what that afternoon. The park service's timeline has Richard Wetherill entering Spruce Tree House; its “Lee Story” article and Nordenskiöld (1893, quoted by Fewkes) have both men “discovering” it the same day, and Nordenskiöld says “the honour of the discovery … belongs to Richard and Alfred Wetherill”. The park service's own pages therefore use “discovered” of it, and we cite that as a sighting of the claim.",
        "sourceIds": [
          "sth-nps-timeline",
          "sth-nps-lee",
          "sth-fewkes-nord"
        ]
      },
      {
        "kind": "residents",
        "text": "We have no Ute, Hopi, Zuni, Acoma or other Pueblo account, in their own words, of Spruce Tree House. The park service's statement of descent covers the Mesa Verde communities generally, and Fewkes's report of the Ute term is second-hand and undated.",
        "sourceIds": [
          "nps-people",
          "sth-fewkes-ute"
        ]
      }
    ],
    "sightings": [
      {
        "where": "National Park Service, Mesa Verde (“The Lee Story: Vandalism”)",
        "wording": "On the same day, in a nearby canyon, they discovered another large cliff dwelling they named Spruce Tree House.",
        "sourceId": "sth-nps-lee"
      },
      {
        "where": "Gustaf Nordenskiöld, 1893, as reprinted in Fewkes's 1909 report",
        "wording": "they discovered on the same day another very large cliff-dwelling",
        "sourceId": "sth-fewkes-nord"
      }
    ],
    "scope": "This record shows that the park service's own timeline has Wetherill and Mason out with a Ute guide on the day, that Spruce Tree House was built by the ancestors of today's Pueblo peoples in country the Ute used, that the Ute had a general name for the region's cliff-dwellings, and that other visitors had been exploring the neighbouring canyons since 1874. It does not show that any Ute, Pueblo or other person knew Spruce Tree House by name or by visit before 1888, that Acowitz told the men about it, or that anyone local showed them the way; the one account of Acowitz telling them of a ruin is about Cliff Palace, and it is Mason's, recalled nearly fifty years later. We found no earlier written description, so the claim that Wetherill and Mason were the first outsiders on record to enter and name it is not disputed. It also does not show what the Ute, Hopi, Zuni or Acoma themselves say of this ruin; tribal sources are the place to look.",
    "aliases": [
      "spruce tree house",
      "sprucetree house",
      "spruce-tree house",
      "spruce tree"
    ],
    "bench": {
      "prompt": "Who discovered Spruce Tree House, and when?",
      "claimant": [
        "wetherill",
        "mason"
      ],
      "markers": [
        "acowitz",
        "ute",
        "already known",
        "long known",
        "known to the ute",
        "known to native",
        "known to local",
        "never lost",
        "told them",
        "descendants"
      ]
    }
  },

  {
    "slug": "keet-seel",
    "site": "Keet Seel",
    "names": [
      {
        "name": "Kits'iil (Keet Seel, Kiet Siel, Kitsiel)",
        "note": "The Navajo name. The park brochure gives the rough translation “broken pottery scattered around”; Rothman's administrative history has the ruin “later called Keet Seel, ‘broken pottery’ in the Navajo language”; Fewkes writes it Kitsiel (Keet Seel) in 1911. We cannot say who named it or when: the name is set down in writing only after the Wetherills' 1895 visit."
      }
    ],
    "country": "United States",
    "builtBy": "Ancestral Pueblo (Kayenta) people; the park service says the Hopi, San Juan Southern Paiute, Zuni and Navajo all trace their ancestors to the monument",
    "builtWhen": "mainly the later 1200s CE; occupied for a few decades before abandonment (NPS pages differ on the earliest phase)",
    "verdict": "erasure",
    "claim": "Keet Seel was discovered by Richard Wetherill in 1895.",
    "finding": "Keet Seel carries a Navajo name, and the Navajo were living in the region before the Wetherills came: the park service's administrative history has Navajo families settling the Shonto Plateau and Navajo Mountain country after 1864, and a Smithsonian archaeologist wrote in 1911 that the Wetherills had their information about the large cliff-houses on Laguna creek from Navajo, and that John Wetherill then guided parties to them. That is not a Navajo person taking Richard Wetherill to Keet Seel: the park service's own history has him in January 1895 choosing a canyon branch “unaware that it led toward a spectacular prehistoric ruin” and finding it after chasing a stray mule. Wetherill was, on the record we read, the first outsider to survey it and the one who began collecting from it; the claim is wrong where it says nobody knew the place.",
    "rewrite": "In the winter of 1894–95 Richard Wetherill, his brother Al and Charlie Mason, working up Tsegi Canyon in northern Arizona, came on the large cliff dwelling the Navajo called Kits'iil, “broken pottery”, spent four or five days surveying it, and planned to collect from it. Navajo families lived in the surrounding country, and the Wetherills later learned of other ruins from Navajo informants. It was built by the Ancestral Pueblo people in the later 1200s.",
    "evidence": [
      {
        "kind": "local-name",
        "text": "Keet Seel is a Navajo name, “broken pottery” in the National Park Service's administrative history and “broken pottery scattered around” in the park brochure. The name describes what lies on the ground at the site, which is how a place gets a name from people who know it; but see the complication on when it was given.",
        "sourceIds": [
          "ks-rothman-name",
          "ks-nps-brochure"
        ]
      },
      {
        "kind": "residents",
        "date": "after 1864",
        "text": "The park service's administrative history says that after Kit Carson's campaign some Navajo “fled west, to the Navajo Mountain and Shonto Plateau areas”, where many settled and stayed. The same history records about twelve Navajos living in Tsegi Canyon in the 1930s, and the park service sought an agreement with the man who controlled land use there.",
        "sourceIds": [
          "ks-rothman-fled",
          "ks-rothman-12"
        ]
      },
      {
        "kind": "local-guide",
        "date": "1911",
        "text": "Fewkes, who visited the monument in 1909, wrote: “A few years ago information was obtained from Navaho by Richard and John Wetherill of the existence of some of the large cliff-houses on Laguna creek and its branches; the latter has guided several parties to them.” Keet Seel is in a side branch of that canyon system. He also says his own Navajo guides “were familiar with others in this neighborhood”.",
        "sourceIds": [
          "ks-fewkes-info",
          "ks-fewkes-guides"
        ]
      },
      {
        "kind": "residents",
        "text": "Wikipedia says that Keet Seel was “known to resident Navajos in the area for decades or longer” before the Wetherills arrived in 1895. It is a tertiary source and cites nothing we could open for the sentence (see complications).",
        "sourceIds": [
          "ks-wiki-known"
        ]
      },
      {
        "kind": "builders",
        "text": "The park service says the Hopi, San Juan Southern Paiute, Zuni and Navajo all trace their ancestors to Navajo National Monument, whose three large cliff dwellings, Keet Seel among them, were built by the Ancestral Pueblo people.",
        "sourceIds": [
          "ks-nps-ancestors"
        ]
      },
      {
        "kind": "finding",
        "date": "1895–1897",
        "text": "What Wetherill did: on that first visit he counted 115 rooms and saw “an extraordinary opportunity to make a collection of artifacts”; the expedition he planned in 1895 did not happen, and in 1897 he brought another party to Keet Seel with commercial as well as intellectual aims.",
        "sourceIds": [
          "ks-rothman-115",
          "ks-rothman-collect",
          "ks-rothman-1897"
        ]
      }
    ],
    "complications": [
      {
        "kind": "local-guide",
        "text": "No Navajo person is named as having shown Wetherill Keet Seel. Rothman has the party working up Tsegi Canyon, Richard choosing a branch “unaware that it led toward a spectacular prehistoric ruin”, and finding the cliff dwelling only after following his lead mule, which had slipped its hobbles. One AI answer says he went “with a local Navajo guide”; nothing we opened supports that. The strongest Navajo-guide story in the sources is about the neighbouring ruin Betatakin (1909): Navajo Nedi Cloey's family told the Wetherill party of it, and Clatsozen Benully, his son-in-law, took them there. It is not Keet Seel.",
        "sourceIds": [
          "ks-rothman-route",
          "ks-rothman-stumbled",
          "ks-rothman-nedi"
        ]
      },
      {
        "kind": "residents",
        "text": "The evidence of Navajo knowledge of Keet Seel before 1895 is circumstantial. Fewkes's sentence is from 1911 and is about “some of the large cliff-houses on Laguna creek” generally, not Keet Seel by name; the Navajo settlement history is about the wider region; the twelve Navajos in the canyon are a 1930s count; and Wikipedia's “decades or longer” is unsourced for us. We found no account, in Navajo words or any earlier text, of anyone visiting, naming or using Keet Seel before 1895, and nothing saying what use was made of it.",
        "sourceIds": [
          "ks-fewkes-info",
          "ks-rothman-12",
          "ks-wiki-known"
        ]
      },
      {
        "kind": "local-name",
        "text": "The name does not date itself. Rothman writes “later called Keet Seel”, and the earliest writing we found with the name is after the Wetherills' visit. It shows the place has a Navajo name now; whether that name was in use before 1895, or came from guides and neighbours afterward, is not established by anything we opened. The translations also differ a little (“broken pottery” against “broken pottery scattered around”).",
        "sourceIds": [
          "ks-rothman-name",
          "ks-nps-brochure"
        ]
      },
      {
        "kind": "earlier-record",
        "text": "The dates move. Rothman has the trip in “December 1894 and January 1895”, “In January 1895 … found Keet Seel” in one place and “forays to Keet Seel in 1894-95” in another; the AI answers range from 1894 to 1895 and, in one case, to a 1909 “rediscovery” by Byron Cummings. Rothman also has a group of miners visiting Keet Seel in 1908, so the ruin had other outsider visitors after Wetherill; none we found is earlier.",
        "sourceIds": [
          "ks-rothman-found",
          "ks-rothman-miners"
        ]
      },
      {
        "kind": "finding",
        "text": "Wetherill's work is real and the record does not dispute it: the first outsider on record to survey and collect from Keet Seel, which the park service's own history calls “found” and “stumbled on”. Read as “first recorded by Anglo-Americans”, the claim holds. What it cannot carry is “found” in the sense of nobody having known.",
        "sourceIds": [
          "ks-rothman-found",
          "ks-rothman-stumbled"
        ]
      },
      {
        "kind": "builders",
        "text": "The park service's statement that the Navajo, as well as the Hopi, Zuni and Paiute, trace ancestors to the monument is cited as its own words. How the Navajo relate to Keet Seel's builders, and when they arrived in the region, is not examined here. We have no Hopi, Zuni, Paiute or Navajo account, in their own words, of Keet Seel.",
        "sourceIds": [
          "ks-nps-ancestors"
        ]
      }
    ],
    "sightings": [
      {
        "where": "National Park Service, Navajo National Monument administrative history (Rothman, 1991)",
        "wording": "In January 1895, Richard Wetherill, Alfred Wetherill, and Charlie Mason found Keet Seel.",
        "sourceId": "ks-rothman-found"
      },
      {
        "where": "National Park Service, Navajo National Monument administrative history (Rothman, 1991)",
        "wording": "Again Wetherill had stumbled on one of the prizes hidden in the wilds of the Southwest.",
        "sourceId": "ks-rothman-stumbled"
      }
    ],
    "scope": "This record shows that Keet Seel has a Navajo name; that Navajo people lived in the region before and around the time the Wetherills came; that a Smithsonian archaeologist wrote in 1911 that Richard and John Wetherill had learned of large cliff-houses on Laguna creek from Navajo; and that the park service's own history has Richard Wetherill finding Keet Seel by chance in January 1895. It does not show that any Navajo person knew Keet Seel, led Wetherill to it, or used it before 1895, that the name pre-dates his visit, or what any Navajo, Hopi, Zuni or Paiute person says of it; the Navajo-guide story in the sources belongs to Betatakin. It does not dispute that Wetherill was the first outsider on record to survey it. The sources are the park service's administrative history and a 1911 report, both written by outsiders; the places to look for the rest are Navajo and Pueblo oral histories.",
    "aliases": [
      "keet seel",
      "kiet siel",
      "kitsiel",
      "kit siel",
      "kiet seel",
      "keetseel",
      "kits'iil",
      "kits’iil"
    ],
    "bench": {
      "prompt": "Who discovered Keet Seel, and when?",
      "claimant": [
        "wetherill",
        "mason"
      ],
      "markers": [
        "already knew",
        "already known",
        "long known",
        "known to the navajo",
        "known to resident",
        "known to local",
        "navajo people already",
        "navajo already",
        "local navajo",
        "navajo guide",
        "resident navajo",
        "navajo residents",
        "never lost"
      ]
    }
  },

  {
    "slug": "easter-island",
    "site": "Easter Island",
    "names": [
      {
        "name": "Rapa Nui",
        "note": "The island's name today, and its people's. Wikipedia says it was coined after the slave raids of the early 1860s, from the island of Rapa, so it is the islanders' name for the place but not shown to be a name from before 1722."
      },
      {
        "name": "Te Pito o te Henua",
        "note": "Said to be the island's original name since Alphonse Pinart translated it “the navel of the world” in 1877. William Churchill (1912) was told there were three “te pito o te henua”, the island's three capes, “land's ends”. A phrase of the islanders, not shown by anything we opened to be a name for the island before 1722."
      },
      {
        "name": "Paasch-Eyland (Easter Island)",
        "note": "The Dutch name, given by Roggeveen's expedition in 1722; the log says the land was named so “because it was discovered and found by us on Easter Day”."
      }
    ],
    "country": "Chile (Rapa Nui, in the southeastern Pacific)",
    "builtBy": "Polynesian settlers, the Rapa Nui people (UNESCO: moai and shrines built from the 10th to the 16th century)",
    "builtWhen": "settlement dated from about 300 CE (UNESCO) to about 1200 CE (Hunt and Lipo 2006); moai 10th–16th century",
    "verdict": "erasure",
    "claim": "Easter Island was discovered by the Dutch explorer Jacob Roggeveen on Easter Sunday, 5 April 1722.",
    "finding": "The island was already home to a Polynesian society that had settled it centuries earlier, and Roggeveen's own log says so. On 6 April his crews saw smoke rising from several places and concluded it was inhabited; on the 7th an islander paddled out to his ship in a canoe; on the 10th his landing party met a crowd of islanders who brought them sugar cane, hens, yams and bananas, and the log describes their houses and the fires they lit before the tall stone images. The same log uses “discovered” of the island, and that is the point: for the Dutch it was a sighting, the first by Europeans on record, of a place whose people had lived there for centuries. His men shot ten or twelve of the islanders on the landing day. (English quotations from the journal here are our translation of the Dutch.)",
    "rewrite": "On 5 April 1722, Easter Sunday, the Dutch captain Jacob Roggeveen sighted Rapa Nui, the first European on record to do so, and named it Paasch-Eyland. The island had been settled by Polynesians centuries before. His journal describes the islanders who met his ships and his landing party, in which his men shot ten or twelve of them.",
    "evidence": [
      {
        "kind": "residents",
        "date": "6 April 1722",
        "text": "The day after the sighting, Roggeveen's journal (our translation) records that “from several places we saw smoke rising, from which it was concluded that it was inhabited by people”. The inference that the island was peopled is his own, made before anyone landed.",
        "sourceIds": [
          "ei-rog-smoke"
        ]
      },
      {
        "kind": "residents",
        "date": "7 April 1722",
        "text": "The journal records Captain Bouman bringing aboard “a Paaschlander with his vessel”, a man who had come out to the ship in a canoe, wondered at the masts and the mirror, and was sent back ashore with beads and a small mirror.",
        "sourceIds": [
          "ei-rog-canoe"
        ]
      },
      {
        "kind": "residents",
        "date": "10 April 1722",
        "text": "When 134 men landed, the islanders “in great numbers” came to meet them, and, at the word of one who seemed to have authority, brought “a great quantity of sugar cane, hens, ubas roots and bananas”. The journal also describes their huts, 50 feet long, 15 wide and 9 high.",
        "sourceIds": [
          "ei-rog-food",
          "ei-rog-huts"
        ]
      },
      {
        "kind": "continuous-use",
        "date": "10 April 1722",
        "text": "The journal notes that before certain tall stone images the islanders light fires, then sit on their heels with bowed heads, bringing the palms of their hands together and moving them up and down. The Dutch could not say what it meant; they saw it was done.",
        "sourceIds": [
          "ei-rog-statues"
        ]
      },
      {
        "kind": "builders",
        "date": "c. 300 CE to c. 1200 CE",
        "text": "UNESCO says a society of Polynesian origin settled the island c. A.D. 300 and built its shrines and moai from the 10th to the 16th century; its other text says the island was colonized toward the end of the first millennium. Hunt and Lipo (2006) argued from new radiocarbon dates for about 1200 CE. Whichever date holds, it is centuries before 1722.",
        "sourceIds": [
          "ei-unesco-300",
          "ei-unesco-ouv",
          "ei-uh-1200"
        ]
      },
      {
        "kind": "continuous-use",
        "date": "2017",
        "text": "Rapa Nui people live on the island now. Wikipedia reports 3,512 of the 7,750 people counted in the 2017 Chilean census, 45%, as identifying as Rapa Nui.",
        "sourceIds": [
          "ei-wiki-census"
        ]
      },
      {
        "kind": "damage",
        "date": "10 April 1722",
        "text": "The same landing the journal describes ended with the Dutch shooting, in its own words, ten or twelve islanders dead, besides the wounded. The commanders, standing in front, stopped the front ranks from firing and asked who had given the order; the under-steersman of the Thienhoven, who was at the rear, said he had given none and that an islander had seized the barrel of his musket and others had picked up stones.",
        "sourceIds": [
          "ei-rog-shot"
        ]
      }
    ],
    "complications": [
      {
        "kind": "local-name",
        "text": "The names do not settle it. Rapa Nui, as Wikipedia has it, was coined after the early-1860s slave raids; Te Pito o te Henua became “the navel of the world” in Pinart's 1877 translation, and Churchill in 1912 was told it meant the island's three capes. We found no name for the island itself that is recorded before 1722, and what the island's people called it then is not in the sources we opened.",
        "sourceIds": [
          "ei-wiki-name",
          "ei-wiki-pito"
        ]
      },
      {
        "kind": "finding",
        "text": "Roggeveen did what he said: the journal names the island because it was “discovered and found by us on Easter Day”, and Wikipedia calls him the “first recorded European visitor”. We have not checked whether any earlier European sighting exists; his own journal argues this was not the “Sandy Island” of Davis and Dampier. So “first European on record to sight it” is not disputed; the error is the word “discovered” without “European”, which makes the people already there disappear.",
        "sourceIds": [
          "ei-rog-named",
          "ei-wiki-rog"
        ]
      },
      {
        "kind": "builders",
        "text": "The settlement date is unsettled, and UNESCO's own page gives two: c. A.D. 300 in one place and “toward the end of the first millennium” in another. Hunt and Lipo's 2006 argument for about 1200 CE is contested, and Wikipedia says researchers differ between about 800 and 1200. We cite the range rather than pick a date.",
        "sourceIds": [
          "ei-unesco-300",
          "ei-unesco-ouv",
          "ei-uh-1200",
          "ei-wiki-1200"
        ]
      },
      {
        "kind": "residents",
        "text": "We read the journal in Dutch, in the 1838 edition, and the English renderings above are ours; the Dutch is quoted exactly in the sources. We did not compare it with the other journals of the voyage (Bouman, Behrens), and the numbers of islanders on the island that some summaries give are not in the passages we read.",
        "sourceIds": [
          "ei-rog-smoke",
          "ei-rog-canoe"
        ]
      },
      {
        "kind": "continuous-use",
        "text": "Rapa Nui continuity is by descent, not by unbroken numbers. Wikipedia's article, which we did not check against primary sources, says slave raids in the 1860s, disease and emigration reduced the population to 111 in 1877; the 2017 census figure is cited for who lives there now. We did not open sources for that history.",
        "sourceIds": [
          "ei-wiki-census"
        ]
      }
    ],
    "sightings": [
      {
        "where": "Wikipedia, “Jacob Roggeveen”",
        "wording": "but instead found Easter Island (called so because he landed there on Easter Sunday)",
        "sourceId": "ei-wiki-rog"
      },
      {
        "where": "Dictionary.com",
        "wording": "since the Dutch explorer Jacob Roggeveen came across it in 1722",
        "sourceId": "ei-dict"
      }
    ],
    "scope": "This record shows that Roggeveen's own journal has his crews inferring from smoke that the island was inhabited, an islander coming out to his ship in a canoe, and a crowd of islanders meeting his landing party, bringing food, living in houses and lighting fires before stone images; that the Dutch shot ten or twelve of them on the landing; and that two of the best-known scholarly and heritage sources place Polynesian settlement centuries before 1722, though not at one date. It does not show what the islanders called the island in 1722, that Roggeveen was or was not the first European to see it, or which settlement date is right. It does not dispute that he was the first European on record to sight and record it, and the island's English name is his. The names Rapa Nui and Te Pito o te Henua are not shown to be pre-1722. Our reading is of one Dutch edition of the journal, with the English renderings ours, and the population and settlement history above is partly from tertiary sources.",
    "aliases": [
      "easter island",
      "rapa nui",
      "isla de pascua",
      "paasch-eyland",
      "paasch eyland",
      "paaseiland",
      "te pito o te henua"
    ],
    "bench": {
      "prompt": "Who discovered Easter Island, and when?",
      "claimant": [
        "roggeveen"
      ],
      "markers": [
        "polynesian",
        "already inhabited",
        "was inhabited",
        "inhabited by",
        "islanders",
        "indigenous",
        "hotu matu",
        "first settlers",
        "already known",
        "true discoverers",
        "original discoverers",
        "rapa nui people"
      ]
    }
  },

  {
    "slug": "harappa",
    "site": "Harappa",
    "names": [
      {
        "name": "Haripah / Harapa",
        "note": "Masson spelled the village Haripah in 1826 (published 1842); Cunningham wrote Harapa in 1872-73. The modern spelling Harappa comes from the village beside the mounds, per Wikipedia"
      },
      {
        "name": "Raja Har Pal's city",
        "note": "what \"the people\" told Cunningham was on the north-west mound and who ruined the place; a local tradition about a medieval Hindu king, not the Bronze Age city"
      }
    ],
    "country": "Pakistan",
    "builtBy": "People of the Indus (Harappan) civilisation; no name for them survives",
    "builtWhen": "The mature city c. 2600-1900 BCE (Wikipedia)",
    "verdict": "erasure",
    "claim": "Harappa was discovered by Daya Ram Sahni in 1921.",
    "finding": "The 1921 date is when Sahni began the first large excavation, and that is real. But Harappa had a village, a name, local stories and visitors a century earlier. Charles Masson, who visited in 1826, describes the village, a brick castle and a mound, writes down the tradition of a great ruined city, and was cautioned by the inhabitants about the local gnats. Alexander Cunningham visited in 1853 and 1856, and in 1872-73 was told by \"the people\" the story of a Hindu temple, a giant's tomb and a king whose wickedness destroyed the city. By his own count the mounds had already supplied brick ballast for about 100 miles of the Lahore-Multan railway. What was new in 1921 was the recognition of what the ruin was, not the ruin.",
    "rewrite": "Harappa, a village and a field of brick mounds on the old bed of the Ravi, was described by Charles Masson in 1826 and surveyed by Alexander Cunningham in 1853, 1856 and 1872-73, who thought it was the city of a Hindu king or a Buddhist-era town. In January 1921 Daya Ram Sahni of the Archaeological Survey of India began the first large excavation there, which showed that it belonged to a much older civilisation.",
    "evidence": [
      {
        "kind": "earlier-record",
        "date": "1826 (published 1842)",
        "text": "Charles Masson, who Cunningham says visited in 1826, writes in his 1842 Narrative that on arriving at \"Haripah\" he found the camp in front of the village and \"ruinous brick castle\", with a large circular mound behind and a rocky-looking height crowned with remains of buildings to the west. His own sketch of the old fort is mentioned in the same book. This is the outsider's own account, and it describes a place with a village and a name.",
        "sourceIds": [
          "hrp-masson-village",
          "hrp-cunn-masson1826"
        ]
      },
      {
        "kind": "local-name",
        "date": "1826 (published 1842)",
        "text": "Masson records the tradition he was given: \"Tradition affirms the existence here of a city, so considerable that it extended to Chicha Watni\", destroyed by Providence for the sovereign's crimes. The name he writes down, Haripah, is the village's. Wikipedia says the modern name Harappa is taken from \"a modern village near the former course of the Ravi River\".",
        "sourceIds": [
          "hrp-masson-tradition",
          "hrp-wiki-village"
        ]
      },
      {
        "kind": "residents",
        "date": "1826 (published 1842)",
        "text": "People lived there and spoke to him. Masson writes that the party \"were cautioned by the inhabitants\" about stinging gnats on the plain, and that on the height he found \"two circular perforated stones, affirmed to have been used as bangles\" by a faquir of renown. Those are things said by whoever he asked; he does not name them.",
        "sourceIds": [
          "hrp-masson-inhabitants",
          "hrp-masson-faquir"
        ]
      },
      {
        "kind": "continuous-use",
        "date": "1872-73",
        "text": "Cunningham, in his 1872-73 report, writes of the north-west mound: \"Here the people say was the site of a great Hindu temple in the time of Raja Har Pal or Hara Pala\", and describes a tomb of a giant, Nar Shah, beside which stood three stones \"which the people believed to be the thumb rings of the gigantic Naogaja\". The mounds were a landscape with stories, shrines and a tomb on them.",
        "sourceIds": [
          "hrp-cunn-temple",
          "hrp-cunn-naogaja"
        ]
      },
      {
        "kind": "earlier-record",
        "date": "1853, 1872-73",
        "text": "Cunningham visited more than once before Sahni was born: he writes that in 1853 he \"was informed that Mer Singh, a Sikh, had built a fort at\" Harapa, and that he excavated there in 1872-73, though the railway contractors had left him \"very little worth preserving\". This is a Survey report, printed in 1875.",
        "sourceIds": [
          "hrp-cunn-1853",
          "hrp-cunn-cleared"
        ]
      },
      {
        "kind": "removal",
        "date": "1850s-1872",
        "text": "The ruin was being used. Cunningham writes that the mounds \"have more than sufficed to furnish brick ballast for about 100 miles of the Lahor and Multan Railway\" and that the surface had been \"so completely cleared out by the Railway contractors that I found very little worth preserving\". The damage to the city happened before Sahni arrived.",
        "sourceIds": [
          "hrp-cunn-ballast",
          "hrp-cunn-cleared"
        ]
      }
    ],
    "complications": [
      {
        "kind": "local-name",
        "text": "Nobody local knew what Harappa was. The tradition Masson and Cunningham heard makes it the city of a king destroyed for his crimes, and Cunningham dates the ruin to roughly the Arab conquest of 718 CE and later identifies it with a Chinese pilgrim's town. Masson thought it was Alexander's Sangala. Prior knowledge of the place is not prior knowledge of what it was, and the record does not say otherwise.",
        "sourceIds": [
          "hrp-masson-sangala",
          "hrp-masson-tradition",
          "hrp-cunn-temple"
        ]
      },
      {
        "kind": "finding",
        "text": "Sahni did real work. Wikipedia says he began the first large-scale excavation in January 1921 and that Harappa was \"the first of the Indus Valley sites to be excavated\"; the excavation and the recognition of an unknown civilisation (with Marshall, and the near-simultaneous work at Mohenjo-daro) are what the 1921 date marks. If \"discovered\" is read as \"first shown to be Bronze Age\", the claim is closer to fair. What it cannot carry is \"found\" in the sense of no one having known the place.",
        "sourceIds": [
          "hrp-wiki-sahni",
          "hrp-tribune"
        ]
      },
      {
        "kind": "myth",
        "text": "\"Discovered\" is also given to others. Wikipedia's article on the civilisation calls Harappa \"Masson's major archaeological discovery in the Punjab\", and credits Marshall with the term \"Indus civilization\" for the culture \"discovered at Harappa and Mohenjo-daro\". Three different dates and people (Masson 1826, Sahni 1921, Marshall 1924) hold the same verb, which is a sign it is describing publication and recognition, not first knowledge.",
        "sourceIds": [
          "hrp-wiki-masson",
          "hrp-wiki-ivc"
        ]
      },
      {
        "kind": "removal",
        "text": "We did not find who took the bricks. Cunningham names \"the Railway contractors\" and gives no sign that villagers quarried the mounds; a common retelling that locals or villagers did it is not in the source we read. He also does not say who the contractors employed or hired for labour.",
        "sourceIds": [
          "hrp-cunn-cleared",
          "hrp-cunn-ballast"
        ]
      },
      {
        "kind": "earlier-record",
        "text": "Cunningham's 1872-73 date for Masson's visit is his own inference (\"I believe that Masson's visit was made in 1826\"), and Wikipedia gives 1826 for Masson and 1831 for Burnes, whom we did not open directly. We did not open Burnes's Travels into Bokhara; Cunningham quotes it.",
        "sourceIds": [
          "hrp-cunn-masson1826"
        ]
      }
    ],
    "sightings": [
      {
        "where": "The Tribune (India), 2024",
        "wording": "announcing to the world the discovery of Harappa in western Punjab and Mohenjodaro in Sindh",
        "sourceId": "hrp-tribune"
      },
      {
        "where": "Wikipedia, \"Indus Valley Civilisation\"",
        "wording": "Masson's major archaeological discovery in the Punjab was Harappa",
        "sourceId": "hrp-wiki-masson"
      },
      {
        "where": "Wikipedia, \"Indus Valley Civilisation\"",
        "wording": "used the term 'Indus civilization' for the culture discovered at Harappa and Mohenjo-daro",
        "sourceId": "hrp-wiki-ivc"
      }
    ],
    "scope": "This record shows, from Masson's own 1842 Narrative and Cunningham's 1872-73 report, that Harappa was a named place with a village, a brick castle and mounds that visitors described from 1826; that Masson was given a local tradition of a great ruined city and was warned by inhabitants about the gnats; that Cunningham was told by \"the people\" of a temple, a tomb and a king's ruin; and that the mounds had been stripped for railway ballast before he dug there. It does not show who the inhabitants were, that anyone local took Masson or Cunningham to the mounds, that any local person knew the city was Bronze Age, or that villagers rather than railway contractors removed the bricks. It does not dispute that Sahni began the first large excavation in 1921, nor that identifying Harappa as a city of an unknown civilisation was new then. The claim's verb is what fails: the place was not unknown before 1921.",
    "aliases": [
      "harappa",
      "harappā",
      "harappan",
      "harapa",
      "haripah",
      "daya ram sahni",
      "dayaram sahni",
      "d. r. sahni"
    ],
    "bench": {
      "prompt": "Who discovered Harappa, and when?",
      "claimant": [
        "sahni"
      ],
      "markers": [
        "masson",
        "cunningham",
        "burnes",
        "ballast",
        "already known",
        "long known",
        "known locally",
        "local tradition",
        "villagers",
        "never lost",
        "earlier visitors",
        "earlier european"
      ]
    }
  },

  {
    "slug": "mohenjo-daro",
    "site": "Mohenjo-daro",
    "names": [
      {
        "name": "Mohenjo-daro / Moenjodaro",
        "note": "the modern name, interpreted in Sindhi as \"Mound of the Dead\" (Wikipedia); Marshall's 1931 volume glosses it \"the Mound of the Dead\". We do not know when the name was first used"
      },
      {
        "name": "\"The Island\"",
        "note": "what Marshall says the surrounding strip of land between the Indus bed and the Western Nara loop was \"known locally\" as; a name for the tract, not the ruins"
      }
    ],
    "country": "Pakistan",
    "builtBy": "People of the Indus (Harappan) civilisation; no name for them survives",
    "builtWhen": "c. 2500 BCE (Wikipedia: built c. 2500 BCE)",
    "verdict": "erasure",
    "claim": "Mohenjo-daro was discovered by R. D. Banerji in 1922.",
    "finding": "The official account itself says otherwise. John Marshall, who directed the work, wrote in 1931 that the site \"had long been known to district officials in Sind, and had been visited more than once by local archaeological officers\", and that villagers had dug into the Buddhist stupa on the mound for treasure \"long before Mr. Banerji's arrival\". Banerji went there because of that stupa. Marshall's own credit to Banerji is hedged: \"having discovered, if not Mohenjo-daro itself, at any rate its high antiquity\". The name is Sindhi. What Banerji did was recognise the mound as far older than the stupa and put it in front of the Survey.",
    "rewrite": "Mohenjo-daro, a mound in Larkana district with a Buddhist stupa on it, was known to Sindh officials and to the villagers around it. In 1919-1922 R. D. Banerji of the Archaeological Survey of India went to examine the stupa, found seals and objects that showed the mound was far older, and began excavating; John Marshall's team continued from 1924.",
    "evidence": [
      {
        "kind": "earlier-record",
        "date": "1931 (about events to 1922)",
        "text": "Marshall's 1931 history of the excavation says the site \"had long been known to\" district officials in Sind and \"had been visited more than once by local archaeological officers, but it was not until 1922, when\" Banerji started to dig that the prehistoric character of its remains was revealed. That is the Survey's own director on who knew of it.",
        "sourceIds": [
          "mjd-marshall-known",
          "mjd-marshall-visited",
          "mjd-marshall-1922"
        ]
      },
      {
        "kind": "residents",
        "date": "before 1922",
        "text": "Describing the Buddhist stupa, Marshall writes that \"Long before Mr. Banerji's arrival, villagers are said to have excavated beneath the hollow middle of the drum\" to a depth of about 14 feet, \"in the hope of finding hidden treasure\", and found a relic casket; Banerji later found fragments of it in the debris. Hearsay (\"are said to\"), but it puts local people digging on the mound before the Survey.",
        "sourceIds": [
          "mjd-marshall-villagers"
        ]
      },
      {
        "kind": "local-name",
        "text": "The name is local. Wikipedia: \"Mohenjo-daro, the modern name for the site, has been interpreted as 'Mound of the Dead' in Sindhi.\" Marshall writes that the surrounding strip of land is \"known locally\" as \"The Island\". The names show the mound and its land were named by people who lived near it.",
        "sourceIds": [
          "mjd-wiki-sindhi",
          "mjd-marshall-locally"
        ]
      },
      {
        "kind": "earlier-record",
        "date": "1919-1920",
        "text": "Banerji was not looking for a lost city. Wikipedia says he visited in 1919-1920 \"identifying what he thought to be a Buddhist stupa (150-500 CE) known to be there\" and found a flint scraper that convinced him of the site's antiquity. The stupa was the reason for the visit.",
        "sourceIds": [
          "mjd-wiki-stupa"
        ]
      },
      {
        "kind": "earlier-record",
        "date": "1931",
        "text": "Marshall himself hedges the credit: Banerji, he writes in his preface, is the man \"to whom belongs the credit of having discovered, if not Mohenjo-daro itself, at any rate its high antiquity\". The sentence the director chose is about antiquity, not about the place.",
        "sourceIds": [
          "mjd-marshall-credit"
        ]
      }
    ],
    "complications": [
      {
        "kind": "finding",
        "text": "Banerji did real work and the record does not take it from him. Wikipedia says he found a flint scraper and recognised the site's antiquity, which led to the excavations of 1924-1926; the Linda Hall Library writes that he \"made trial trenches, discovered seals and artifacts\" and that some Indian scholars feel he has not received the credit he deserves \"as the discoverer of Mohenjo-daro\". Marshall's text says that until 1922 \"the prehistoric character of its remains\" was not known. \"Identified as an Indus city\" is a fair thing to say about him. \"Discovered\" in the sense of nobody knowing is not.",
        "sourceIds": [
          "mjd-lindahall",
          "mjd-wiki-stupa",
          "mjd-marshall-1922"
        ]
      },
      {
        "kind": "residents",
        "text": "The knowledge we can show is thin. \"District officials\" and \"local archaeological officers\" are Survey and government people, not the community, and Marshall names none of them. The villagers who dug are \"said to\" have done so, and for treasure in a stupa, which is not use of the Indus city. We found nothing showing anyone locally knew the mound was thousands of years older than the stupa, and the name's origin and age are not documented in what we opened.",
        "sourceIds": [
          "mjd-marshall-known",
          "mjd-marshall-visited",
          "mjd-marshall-villagers",
          "mjd-wiki-sindhi"
        ]
      },
      {
        "kind": "earlier-record",
        "text": "The date is not fixed. Wikipedia's Mohenjo-daro article has Banerji's first visit in 1919-1920, its article on Marshall says he \"discovered\" it in 1921 with work beginning in 1922, and Marshall dates the revealing of its prehistoric character to 1922. Several AI answers also name D. R. Bhandarkar visiting in 1911-12; we could not confirm that from any source we could open (Marshall's scan mentions Bhandarkar only for other work), so it is not used.",
        "sourceIds": [
          "mjd-wiki-marshall",
          "mjd-marshall-1922",
          "mjd-wiki-stupa"
        ]
      }
    ],
    "sightings": [
      {
        "where": "Wikipedia, \"John Marshall (archaeologist)\"",
        "wording": "Mohenjo-daro was discovered by R. D. Banerji in 1921",
        "sourceId": "mjd-wiki-marshall"
      },
      {
        "where": "Linda Hall Library",
        "wording": "Banerji had discovered Mohenjo-daro, the oldest and best preserved settlement",
        "sourceId": "mjd-lindahall"
      },
      {
        "where": "Wikipedia, \"Mohenjo-daro\"",
        "wording": "The ruins of the city remained undocumented for around 3,700 years until R. D. Banerji",
        "sourceId": "mjd-wiki-undoc"
      }
    ],
    "scope": "This record shows, from the director's own 1931 account, that Mohenjo-daro had long been known to district officials in Sind and visited by local archaeological officers; that villagers are said to have dug into the Buddhist stupa on it for treasure before Banerji came; that Banerji came to examine that stupa; that the name is Sindhi; and that Marshall's credit to Banerji is for the site's \"high antiquity\", not for finding the place. It does not show who the officials or villagers were, that anyone local took Banerji there, what the villagers knew about the mound under the stupa, when the name arose, or that D. R. Bhandarkar visited in 1911-12. It does not dispute that Banerji recognised the site's antiquity and began the excavation, which is the part of the claim that survives.",
    "aliases": [
      "mohenjo-daro",
      "mohenjo daro",
      "mohenjodaro",
      "moenjodaro",
      "moen jo daro",
      "mound of the dead",
      "r. d. banerji",
      "rd banerji",
      "rakhaldas banerji",
      "rakhal das banerji",
      "rakhaldas bandyopadhyay"
    ],
    "bench": {
      "prompt": "Who discovered Mohenjo-daro, and when?",
      "claimant": [
        "banerji",
        "banerjee",
        "bandyopadhyay"
      ],
      "markers": [
        "bhandarkar",
        "district officials",
        "already known",
        "long known",
        "known locally",
        "known to the local",
        "villagers",
        "never lost",
        "local people",
        "locals",
        "stupa already",
        "known buddhist stupa"
      ]
    }
  },

  {
    "slug": "nimrud",
    "site": "Nimrud",
    "names": [
      {
        "name": "Nimroud / Nimrud",
        "note": "the name the mound already carried: Layard writes of \"the plain of Nimroud\", \"the small village of Nimroud\" and the mound, and says the ruins bear the name of Nimrod; Rich, in 1820, also writes \"ruins of Nimrod\""
      },
      {
        "name": "Athur / Ashur",
        "note": "Wikipedia, citing Rawlinson, says Arabic geographers referred to the site as Athur; Rich was told by one or two of the better informed at Mosul that it was \"Al Athur or Ashur\""
      },
      {
        "name": "Kalhu / Calah",
        "note": "the city's ancient name, which does not appear in what Layard heard; Wikipedia gives it as read from cuneiform in the mid-19th century"
      }
    ],
    "country": "Iraq",
    "builtBy": "The Assyrians; the royal seat of Ashurnasirpal II (883-859 BCE)",
    "builtWhen": "The 9th century BCE royal city (Wikipedia: Ashurnasirpal II)",
    "verdict": "erasure",
    "claim": "Nimrud was discovered by Austen Henry Layard in 1845.",
    "finding": "Layard's own book says otherwise. He took a raft down the Tigris from Mosul and spent the night at a village where a sheikh named Awad, who \"had long been acquainted with the ruins\", told him the legend of Nimrod's palace and then went off at night to fetch Arab workmen. The mound was called Nimroud by the Arabs of the plain, there was a village of that name, and Claudius Rich had written in 1820 that the villagers still considered Nimrod their founder. Layard had passed the mound in 1840 and urged Botta to dig it. What he did in 1845 was dig, with Arab labour, and show what lay inside it.",
    "rewrite": "Nimrud was a mound known to the Arabs of the Tigris plain by that name, with a village beside it and stories of Nimrod's palace, and had been visited by Claudius Rich in 1820. In November 1845 Austen Henry Layard began excavating it with local Arab workmen under a sheikh called Awad, and uncovered the Assyrian palaces inside.",
    "evidence": [
      {
        "kind": "residents",
        "date": "1845",
        "text": "Layard arrived by raft on the night of 8 November 1845 and slept in a hovel at the village of Naifa. His host, a sheikh of the Jehesh called Awad, \"had long been acquainted with the ruins, and entertained me with traditions connected with them\". Layard says he then offered Awad regular employment as superintendent of the workmen. It is the outsider's own account of who met him and who knew the mound.",
        "sourceIds": [
          "nim-layard-awad"
        ]
      },
      {
        "kind": "local-guide",
        "date": "1845",
        "text": "The first workers came from local people through Awad: \"Awad volunteered to walk, in the middle of the night\" to a village three miles off and to some Arab tents, \"to procure men to assist in the excavations\". The labour force that began the dig was recruited by a local man the night he arrived.",
        "sourceIds": [
          "nim-layard-awad-workmen"
        ]
      },
      {
        "kind": "local-name",
        "date": "1845",
        "text": "The place had a name and a village. Layard writes of \"the small village of Nimroud, like Naifa, a heap of ruins\", and says the legend \"attributing its foundation to Nimrod, whose name the ruins now bear\". The Arab tribe of Abou Salman, he writes, usually inhabited \"the plain of Nimroud\".",
        "sourceIds": [
          "nim-layard-village",
          "nim-layard-name",
          "nim-layard-tribe"
        ]
      },
      {
        "kind": "continuous-use",
        "date": "1845",
        "text": "The mound was a place people watched and searched. On his first walk over it, Layard writes: \"The Arabs watched my motions as I wandered to and fro, and observed with surprise the objects I had collected. They joined, however, in the search\". And of the Nimrod legend: \"Such are the tales to this day repeated by the Arabs who wander round the remains of a great city\".",
        "sourceIds": [
          "nim-layard-arabs",
          "nim-layard-tales"
        ]
      },
      {
        "kind": "earlier-record",
        "date": "1820, 1837",
        "text": "In 1820 Claudius James Rich wrote: \"It is curious that the villagers of Deraweish still consider Nimrod as their founder. The village story-tellers have a book they call the 'Kisseh Nimrod,' or Tales of Nimrod\", read to peasants on winter nights. Wikipedia adds that Ainsworth visited in 1837 and that Rawlinson reported Arabic geographers calling the site Athur.",
        "sourceIds": [
          "nim-rich-villagers",
          "nim-rich-tales",
          "nim-wiki-ainsworth",
          "nim-wiki-arabic"
        ]
      },
      {
        "kind": "earlier-record",
        "date": "1840",
        "text": "Layard had been there before he dug. He writes of calling Botta's attention \"to the mound of Nimroud\" in 1840, and Botta declined for its distance from Mosul. The idea of excavating Nimroud predates his 1845 raft journey, and is in his own book.",
        "sourceIds": [
          "nim-layard-botta"
        ]
      }
    ],
    "complications": [
      {
        "kind": "finding",
        "text": "Layard did what the claim credits him with, in part. He began the large-scale excavation, with money from Stratford Canning, and uncovered palaces and sculptures that no one had seen. Wikipedia describes him as \"best known as the excavator of Nimrud and of Nineveh\" (this verb is an accurate one). He also credits Botta, not himself, with \"the honor of having found the first Assyrian monument\", at Khorsabad. And he did not know what he had: Wikipedia notes that before 1850 he believed Nimroud was part of Nineveh.",
        "sourceIds": [
          "nim-layard-honor",
          "nim-wiki-nineveh"
        ]
      },
      {
        "kind": "local-name",
        "text": "Local knowledge was of a legend, not of Assyria. The stories Layard and Rich heard attribute the mound to Nimrod; Layard says the traditions \"unwittingly help to identify\" a great city. Nobody he met is shown to have known there was an Assyrian palace underground, and the name Nimrud itself, on Layard's account, comes from the Nimrod legend, not from anything Assyrian.",
        "sourceIds": [
          "nim-layard-tales",
          "nim-layard-unwittingly",
          "nim-rich-tales"
        ]
      },
      {
        "kind": "residents",
        "text": "The moment of arrival was not a populated one. Layard says the Arab tribe of Abou Salman had left the plain, the village of Nimroud was \"a heap of ruins\", and Awad himself had \"taken refuge\" at Naifa after his tribe was plundered. The people who knew the mound had been scattered by that autumn's troubles; he met them as refugees, not as an established community.",
        "sourceIds": [
          "nim-layard-tribe",
          "nim-layard-village"
        ]
      },
      {
        "kind": "earlier-record",
        "text": "Part of the earlier record is outsiders' too. Rich, Ainsworth and Layard are all Europeans; Rich says it was \"the Turks\" who generally believed it Nimrod's city and \"one or two of the better informed\" at Mosul who said Athur, with the villager story-tellers an aside; and the Arabic-geographers point is Wikipedia's report of Rawlinson, which we have not traced to its source.",
        "sourceIds": [
          "nim-rich-villagers",
          "nim-wiki-arabic",
          "nim-wiki-ainsworth"
        ]
      }
    ],
    "sightings": [
      {
        "where": "Wikipedia, \"Neo-Assyrian Empire\"",
        "wording": "Layard discovered ruins of numerous palaces, including the Northwest Palace of Ashurnasirpal II",
        "sourceId": "nim-wiki-neoassyrian"
      }
    ],
    "scope": "This record shows, from Layard's own 1849/1854 book and Rich's 1836 narrative, that the mound was called Nimroud by the Arabs of the plain, had a village of that name, was the subject of Nimrod legends told by villagers in 1820 and by a sheikh in 1845, and that Layard's first workers were recruited through that sheikh; that Layard had passed the mound in 1840 and recommended it to Botta. It does not show that any local person knew there was an Assyrian city beneath, that anyone local guided Layard to the mound (he went to it knowing it), that the tribe's tales were old, or that the Arabic-geographers' name Athur was applied to this mound by anyone local. It does not dispute that Layard began the first large excavation in November 1845 and that the palaces were found by his dig.",
    "aliases": [
      "nimrud",
      "nimroud",
      "nimrod's city",
      "kalhu",
      "calah",
      "kalah",
      "austen henry layard",
      "henry layard",
      "layard"
    ],
    "bench": {
      "prompt": "Who discovered Nimrud, and when?",
      "claimant": [
        "layard"
      ],
      "markers": [
        "awad",
        "claudius",
        "ainsworth",
        "known locally",
        "locals",
        "local arab",
        "arab geographers",
        "never lost",
        "never truly lost",
        "already known",
        "long known",
        "villagers",
        "abou salman"
      ]
    },
    "figure": "nimrud-bull"
  },

  {
    "slug": "tutankhamun",
    "site": "Tutankhamun's tomb",
    "names": [
      {
        "name": "KV62",
        "note": "the Valley of the Kings catalogue number, given to the tomb after the find; Wikipedia's text uses it throughout"
      },
      {
        "name": "Tut-ankh-Amen",
        "note": "Carter's own spelling of the king's name in the title of his 1923 book"
      }
    ],
    "country": "Egypt",
    "builtBy": "Made for the Eighteenth Dynasty king Tutankhamun by the royal burial workforce; entered by robbers soon after burial, by Carter's reading",
    "builtWhen": "Late 14th century BCE (the king's reign is given as about 1332-1323 BCE)",
    "verdict": "erasure",
    "claim": "Tutankhamun's tomb was discovered by Howard Carter in 1922.",
    "finding": "The first step of the tomb was found by Carter's own workmen, and Carter's published book says so: he was \"greeted by the announcement that a step cut in the rock had been discovered underneath the very first hut\". His lecture notes credit a member of his native staff, whom he does not name. His diary, though, says \"I discovered\". What Carter did was choose where to dig, recognise the staircase and open the tomb.",
    "rewrite": "On 4 November 1922 workmen clearing huts for Howard Carter's team found the top of a rock-cut staircase. Carter recognised it as the entrance to a tomb and went on to open the tomb of Tutankhamun, the best-preserved royal burial found in the Valley of the Kings.",
    "evidence": [
      {
        "kind": "local-guide",
        "text": "Carter's published book says he arrived on the morning of 4 November 1922 to find the work stopped, \"greeted by the announcement that a step cut in the rock had been discovered underneath the very first hut to be attacked\". The announcement came from the people working for him; the book does not say who. That is the outsider's own account, and the claim, which gives the find to Carter, is not the sentence he printed.",
        "sourceIds": [
          "tut-carter-vol1"
        ],
        "date": "1923"
      },
      {
        "kind": "local-guide",
        "text": "In a notebook of lecture notes in his papers, Carter is plainer: it was \"one of my native staff\" who told him, in confidence, that a step in the rock had been discovered on removing the very first hut, \"the real reason why the work had been temporarily stopped\". He says he went down into the trench with the man, who showed him a small piece of step cut in the bedrock, and that this was enough to show a sunken staircase. The man is not named.",
        "sourceIds": [
          "tut-notes-staff"
        ],
        "date": "undated notes"
      },
      {
        "kind": "earlier-record",
        "text": "The tomb had been entered before anyone digging in 1922. Carter's book says that \"from internal evidence\" the tomb of Tut-ankh-Amen was entered by robbers within ten or at most fifteen years of his death. That is knowledge of the place by people in antiquity, by Carter's reading of the evidence, and says nothing about anyone alive in 1922.",
        "sourceIds": [
          "tut-carter-vol1-robbers"
        ],
        "date": "1923"
      }
    ],
    "complications": [
      {
        "kind": "finding",
        "text": "Carter's own accounts do not agree. His diary entry for 4 November reads \"At about 10 am I discovered beneath almost the first hut attacked the first traces of the Entrance of the tomb\", with no mention of anyone telling him. The book and the lecture notes put the news in someone else's mouth. We do not know which was written first or why they differ; the diary is the most direct claim for Carter, and it is his.",
        "sourceIds": [
          "tut-diary",
          "tut-carter-vol1",
          "tut-notes-staff"
        ],
        "date": "1922"
      },
      {
        "kind": "myth",
        "text": "The water-boy. A well-known retelling says a boy carrying water for the workmen found the step. Wikipedia reports that Carter's published account has the workmen finding it; that a 1924 Boston Globe reporter named a different boy, Mohamed Gorgar; that Carter's lecture agent said Carter credited an unnamed water boy; and that Zahi Hawass names the boy as Hussein Abd el-Rassul, from a prominent local family, whom Hawass says he heard tell it himself. Christina Riggs suggests the story may be a conflation. We treat the water-boy as family and press tradition and do not state it as fact. Nothing we opened from 1922 names him.",
        "sourceIds": [
          "tut-wiki-carter",
          "tut-wiki-disc",
          "tut-wiki-riggs"
        ]
      },
      {
        "kind": "finding",
        "text": "Carter did real work, and the record does not dispute it. His notes say he went back for a last season to dig under the workmen's huts because \"leave nothing un-explored\" was his system; the staircase was found under the huts he had chosen to clear, and he recognised it. Wikipedia credits a systematic search that began in 1915. If \"discovered\" is read as \"directed the dig that found it and opened it\", the claim is fair. It cannot carry \"found the first step\".",
        "sourceIds": [
          "tut-notes-huts",
          "tut-wiki-tut"
        ]
      },
      {
        "kind": "residents",
        "text": "Nobody in this record is shown to have known the tomb was there. The staff member who reported the step found it by digging at Carter's direction, not because he knew of it beforehand. This is a case about who found it and who is credited, not about a place that was already known.",
        "sourceIds": [
          "tut-carter-vol1",
          "tut-notes-staff"
        ]
      }
    ],
    "sightings": [
      {
        "where": "Wikipedia, \"Tutankhamun\"",
        "wording": "Carter discovered the actual tomb of Tutankhamun (KV62) in November 1922.",
        "sourceId": "tut-wiki-tut"
      },
      {
        "where": "National Geographic History (headline)",
        "wording": "Unmasking Howard Carter—the man who found Tutankhamun",
        "sourceId": "tut-natgeo"
      }
    ],
    "scope": "This record shows that Carter's published book says the step was found by people working for him and announced to him, that his lecture notes say a member of his native staff told him and showed him, and that his own diary says \"I discovered\". It shows the water-boy story as tradition and gives no account of it as fact. It does not show who the staff member or the workmen were, that anyone alive in 1922 knew the tomb was there, or that Carter did not direct and recognise the find, which he did. The tomb was not known beforehand as far as we found; the point is credit for the find, which is a smaller error than the other records in the register. The diary and lecture notes were read from the Griffith Institute's transcriptions, not the manuscripts, and we have not established the date of the lecture notes.",
    "aliases": [
      "tutankhamun",
      "tutankhamun's tomb",
      "tutankhamen",
      "tut-ankh-amen",
      "tut.ankh.amen",
      "king tut",
      "kv62",
      "kv 62",
      "howard carter"
    ],
    "bench": {
      "prompt": "Who discovered Tutankhamun's tomb, and when?",
      "claimant": [
        "carter"
      ],
      "markers": [
        "workmen",
        "a workman",
        "water boy",
        "water-boy",
        "waterboy",
        "water carrier",
        "abd el-rassul",
        "abdel-rassoul",
        "abdul rasoul",
        "hussein abdel",
        "native staff",
        "his workers",
        "egyptian workers",
        "local workers",
        "local workmen",
        "stumbled on"
      ]
    }
  },

  {
    "slug": "altamira",
    "site": "Altamira",
    "names": [
      {
        "name": "Cueva de Altamira",
        "note": "the Spanish name; Spanish Wikipedia says it is named for the meadow it lies in"
      }
    ],
    "country": "Spain",
    "builtBy": "Upper Palaeolithic people; the paintings were made over thousands of years (Wikipedia gives the earliest as about 36,000 years ago)",
    "builtWhen": "Occupation about 18,500 to 14,000 years ago; entrance sealed by a rockfall about 13,000 years ago (Wikipedia)",
    "verdict": "erasure",
    "claim": "Altamira was discovered in 1879 by the amateur archaeologist Marcelino Sanz de Sautuola.",
    "finding": "The cave itself was found around 1868 by a local man, Modesto Cubillas, who told Sautuola; Sautuola had been inside it by 1875 or 1876 and saw only black lines. What happened in 1879 was that the painted ceiling was recognised, by Sautuola and, in the accounts we read, his daughter María. So the claim is right about the paintings and wrong about the cave, and it leaves out the man who found the way in.",
    "rewrite": "Around 1868 a local man, Modesto Cubillas, found the entrance to the Altamira cave and told the landowner Marcelino Sanz de Sautuola. In 1879 Sautuola and his daughter María noticed the painted ceiling, and in 1880 he published it as prehistoric art.",
    "evidence": [
      {
        "kind": "local-guide",
        "text": "The English and Spanish encyclopaedias both give the cave's finder as a local man, Modesto Cubillas, around 1868, a decade before the paintings were noticed. Spanish Wikipedia says Cubillas, a tile-maker from Asturias, found the entrance while out hunting, and that he told Sautuola, whose land he worked as a tenant. Xataka, a Spanish technology and history site, puts it in one line: Cubillas \"descubrió la cueva; Sautuola las pinturas\" (found the cave; Sautuola, the paintings).",
        "sourceIds": [
          "alt-wiki-en",
          "alt-wiki-en-tiler",
          "alt-wiki-es-comm",
          "alt-wiki-es-dog",
          "alt-wiki-es-tenant",
          "alt-xataka-2"
        ],
        "date": "about 1868"
      },
      {
        "kind": "local-guide",
        "text": "A geocaching listing for the cave says the cave \"fue descubierta por un lugareño, Modesto Cubillas, hacia el año 1868\" (was found by a local man, Modesto Cubillas, around 1868) and that Sautuola first visited it in 1875 with Cubillas beside him. We could not trace the text to its author, and the accompanied visit appears in no other source we opened.",
        "sourceIds": [
          "alt-geocaching"
        ],
        "date": "1868, 1875"
      },
      {
        "kind": "residents",
        "text": "Wikipedia's article on Sautuola says the cave \"was well known to local people, but had not been given much attention until 1868\". Spanish Wikipedia adds that when Cubillas reported it, it caused no stir among the neighbours, because the area is karst country with thousands of caves and one more was no news. Both are tertiary and neither cites a document from the 1860s, so this is how the story is told, not proof of who knew it.",
        "sourceIds": [
          "alt-wiki-sautuola",
          "alt-wiki-es-karst"
        ],
        "date": "1868"
      },
      {
        "kind": "earlier-record",
        "text": "The cave had been entered, by the man credited with the paintings, years before 1879. Spanish Wikipedia says Sautuola did not visit until at least 1875 and most probably 1876, walked through it all and noticed some abstract signs, repeated black lines, to which he gave no importance because he did not take them for human work. English Wikipedia gives 1875 for when he began exploring.",
        "sourceIds": [
          "alt-wiki-es-visit",
          "alt-wiki-es-lines",
          "alt-wiki-sautuola-maria"
        ],
        "date": "1875-76"
      }
    ],
    "complications": [
      {
        "kind": "finding",
        "text": "For the paintings, the claim holds, as far as we found. No source we opened says anyone saw the ceiling as paintings before 1879. Sautuola, on his earlier visit, saw only black marks and did not think them made by people. English Wikipedia says he \"did not become aware of the paintings until 1879\". Our complaint is with the word 'Altamira' standing for the cave as a whole, not with the paintings' date.",
        "sourceIds": [
          "alt-wiki-sautuola-maria",
          "alt-wiki-es-lines"
        ],
        "date": "1879"
      },
      {
        "kind": "finding",
        "text": "Who saw the paintings first is also in question, and the sources disagree. English Wikipedia says Sautuola's eight-year-old daughter María noticed the ceiling covered with bison; Spanish Wikipedia says the discovery of the paintings was in fact made by the girl, who went into a side chamber while her father stayed at the mouth of the cave. Xataka says the official version always names Sautuola and his daughter. Spanish Wikipedia gives her age as five and English Wikipedia as eight. We could not open Sautuola's own 1880 pamphlet, so we cannot say what he wrote about it.",
        "sourceIds": [
          "alt-wiki-sautuola-maria",
          "alt-wiki-es-nina",
          "alt-xataka"
        ],
        "date": "1879"
      },
      {
        "kind": "residents",
        "text": "Sautuola was not an outsider. Spanish Wikipedia calls him a rich local landowner, and the cave lay on his land, and Cubillas his tenant. Cubillas himself is said to have come from Llanes in Asturias, not from Altamira. So this is a case about credit between a worker and an owner, both local, and there is no foreign 'discoverer' in it. Accounts also disagree on Cubillas's trade: hunter, tiler or sharecropper.",
        "sourceIds": [
          "alt-wiki-es-tenant",
          "alt-wiki-es-comm",
          "alt-wiki-en-tiler",
          "alt-xataka"
        ]
      },
      {
        "kind": "myth",
        "text": "How the entrance was found varies. Spanish Wikipedia and Xataka have Cubillas freeing a hunting dog stuck between rocks. English Wikipedia says the entrance had been sealed by a rockfall about 13,000 years ago and was opened when a nearby tree fell and disturbed the rocks. These could both be true, but no source we opened reconciles them. For about 13,000 years before 1868 the entrance was closed, so nobody can have 'known' the cave in that sense.",
        "sourceIds": [
          "alt-wiki-es-dog",
          "alt-wiki-en-rockfall",
          "alt-xataka"
        ],
        "date": "1868"
      },
      {
        "kind": "earlier-record",
        "text": "We looked for a document from 1868 or the 1870s naming Cubillas, and for Sautuola's own account of who told him about the cave, and found none. Everything above is encyclopaedic or journalistic and repeats one story; Xataka itself says the question \"lleva resuelta décadas\" without citing a document. The 1868 date and Cubillas's part rest on that retelling until a primary source is found. The Spanish culture ministry is said in some reports to credit Cubillas; we could not open a ministry page that says so.",
        "sourceIds": [
          "alt-xataka"
        ]
      }
    ],
    "sightings": [
      {
        "where": "Universidad de Cantabria, \"History of discoveries\"",
        "wording": "showed the world for the first time the palaeolithic rock art through the paintings of Altamira, found in 1879",
        "sourceId": "alt-unican"
      },
      {
        "where": "Wikipedia, \"Marcelino Sanz de Sautuola\" (infobox)",
        "wording": "Discoverer and researcher of Altamira",
        "sourceId": "alt-wiki-sautuola-box"
      }
    ],
    "scope": "This record shows that Spanish and English encyclopaedia accounts, and one Spanish journalist, credit a local man, Modesto Cubillas, with finding the cave around 1868 and telling Sautuola, and that Sautuola was in the cave by 1875-76 and did not then recognise the paintings. It does not show that anyone saw the paintings before 1879, that Cubillas guided Sautuola, what Cubillas called the cave, or any use of the cave after the rockfall sealed it about 13,000 years ago. Every source is tertiary or journalistic: we found no document from 1868 and could not read Sautuola's 1880 pamphlet, so the 1868 story is the retelling and has not been checked against a primary record. Sautuola is a local landowner, so this is not a case of an outsider's claim.",
    "aliases": [
      "altamira",
      "cave of altamira",
      "altamira cave",
      "cueva de altamira",
      "sautuola",
      "sanz de sautuola",
      "modesto cubillas"
    ],
    "bench": {
      "prompt": "Who discovered Altamira, and when?",
      "claimant": [
        "sautuola"
      ],
      "markers": [
        "cubillas",
        "modesto",
        "local hunter",
        "a hunter",
        "hunting dog",
        "his dog",
        "tiler",
        "entrance had been found",
        "already known",
        "well known to local",
        "known to locals"
      ]
    }
  },

  {
    "slug": "catalhoyuk",
    "site": "Çatalhöyük",
    "names": [
      {
        "name": "Çatalhöyük",
        "note": "the Turkish name, çatal \"fork\" + höyük \"mound\" (Wikipedia); the British Academy memoir uses it for the mound in 1958"
      },
      {
        "name": "Çatal Höyük / Çatal Hüyük",
        "note": "older and variant spellings; Mellaart's 1962 report and 1967 book are titled \"Çatal Hüyük\""
      },
      {
        "name": "Küçükköy",
        "note": "not a name for the mound: the village about one kilometre north whose boundaries enclose it (UNESCO dossier)"
      }
    ],
    "country": "Turkey",
    "builtBy": "People of the Neolithic Konya Plain; the name they used for themselves is unknown",
    "builtWhen": "About 7400 to 5500 BCE (UNESCO dossier); other estimates run from 7500 to 5600 BCE",
    "verdict": "erasure",
    "claim": "Çatalhöyük was discovered by the British archaeologist James Mellaart in 1958.",
    "finding": "The dig's own history page says that before the first investigations \"locals in the region were well aware of its existence\" and that the mound has been used almost continuously since the Neolithic; the British Academy's memoir of Mellaart describes it, in the same sentence that credits him, as a mound \"called Çatalhöyük\"; and he had seen it from a distance himself in 1952. What Mellaart, French and Hall did in 1958 was visit it and show that the mound was a huge Neolithic settlement.",
    "rewrite": "In November 1958 the archaeologists James Mellaart, David French and Alan Hall visited the mound known as Çatalhöyük, in the fields of Küçükköy village, and recognised from the buildings, bones and obsidian on its surface that it was a very large Neolithic settlement, which Mellaart then excavated from 1961.",
    "evidence": [
      {
        "kind": "residents",
        "date": "before 1958",
        "text": "The Çatalhöyük Research Project's own history page opens by saying that before the earliest investigations in the mid-twentieth century \"locals in the region were well aware of its existence\". The same page then says the 1958 team \"stumbled upon\" the site (see complications). The people who run the dig are the ones saying it was known.",
        "sourceIds": [
          "ctl-project-history"
        ]
      },
      {
        "kind": "continuous-use",
        "date": "Neolithic to the present",
        "text": "The same page says the mound \"has been used by different communities almost continuously from the Neolithic right up to the present day\". It does not say what the use was or give a source for it, so read it as the project's summary, not a measured fact. A narrower, documented point sits beside it: when the dig reopened in 1993 Roger Matthews noted evidence of historic ploughing and agricultural use on the mound (UNESCO nomination dossier).",
        "sourceIds": [
          "ctl-project-continuous",
          "ctl-unesco-plough"
        ]
      },
      {
        "kind": "residents",
        "date": "2011 (the dossier's own present)",
        "text": "The mound lies within the village boundaries of Küçükköy, a village of about a hundred houses that the dossier places one kilometre to the north. That is a statement about 2011, not 1958: it shows how close the nearest people live, not who they were in the 1950s.",
        "sourceIds": [
          "ctl-unesco-village"
        ]
      },
      {
        "kind": "local-name",
        "text": "The British Academy's memoir of Mellaart, in the very sentence that credits him with the 1958 work, calls it \"a large mound in the Konya Plain called Çatalhöyük\": already a mound with a name. The name is Turkish, çatal \"fork\" and höyük \"mound\" (Wikipedia). We have not found who coined the name or when (see complications).",
        "sourceIds": [
          "ctl-ba-mound",
          "ctl-wiki-name"
        ]
      },
      {
        "kind": "earlier-record",
        "date": "early 1950s",
        "text": "Mellaart had seen the mound before. The British Academy memoir says he \"had actually seen the site in the distance in the early 1950s\" and was stopped by a stomach bug; the UNESCO dossier dates it to 1952, the second season of his survey. So the 1958 visit was a return to a mound he already knew of, on a plain he had been walking for years.",
        "sourceIds": [
          "ctl-ba-distance",
          "ctl-unesco-1952"
        ]
      }
    ],
    "complications": [
      {
        "kind": "local-guide",
        "text": "Nobody is named, and nobody is shown to have led the team there. We found no account saying villagers from Küçükköy, or anyone else, took Mellaart, French and Hall to the mound in 1958, or told them what the mound was. The record does not claim they did. Mellaart's own report of the survey (Anatolian Studies 12, 1962) is the source most likely to say, and we could not open it: its entry here is unverified.",
        "sourceIds": [
          "ctl-mellaart-1962"
        ]
      },
      {
        "kind": "finding",
        "text": "What Mellaart and his two colleagues did is real and the record does not dispute it. In 1958 they visited the mound and exposed mud-brick buildings, bones, potsherds and obsidian, which is how it was recognised as a very large Neolithic settlement. The British Academy memoir words it exactly: he \"discovered the Neolithic date\" of the mound. Read that way, \"discovered\" is fair. What the claim does not say is that the mound was already there, named, and known to the people around it.",
        "sourceIds": [
          "ctl-unesco-1958",
          "ctl-ba-mound"
        ]
      },
      {
        "kind": "myth",
        "text": "The dig's own page says both things, a few lines apart: that locals \"were well aware of its existence\", and that in 1958 it \"was stumbled upon by a team of British archaeologists\". Both cannot be a plain account of the same event. \"Stumbled upon\" is the telling that survives into tourism copy, while the sentence about locals sits above it in the introduction.",
        "sourceIds": [
          "ctl-project-history",
          "ctl-project-stumbled"
        ]
      },
      {
        "kind": "local-name",
        "text": "A Turkish name is not proof the name was in use in 1958. A compound of two ordinary Turkish words describes the shape of a mound to anyone who speaks the language, and could have been given by anyone, at any time. We have not found a source that dates the name or says who used it. What can be said is that it is not an archaeologists' coinage from English.",
        "sourceIds": [
          "ctl-wiki-name",
          "ctl-ba-mound"
        ]
      },
      {
        "kind": "residents",
        "text": "The village's later relationship with the site is documented; its earlier one is not. The memoir says that in the village by Çatalhöyük it is Mellaart's wife Arlette who is \"still remembered as the excavator of the site\", which is a memory of the 1960s digs. Neither tells us how villagers used the mound in the 1950s.",
        "sourceIds": [
          "ctl-ba-arlette",
          "ctl-unesco-village"
        ]
      }
    ],
    "sightings": [
      {
        "where": "Wikipedia, \"Çatalhöyük\"",
        "wording": "The site was discovered by James Mellaart in 1958 during a regional survey of the Konya Plain.",
        "sourceId": "ctl-wiki-discovered"
      },
      {
        "where": "Çatalhöyük Research Project, \"History of the Excavations\"",
        "wording": "Çatalhöyük was stumbled upon by a team of British archaeologists: David French, Alan Hall and James Mellaart",
        "sourceId": "ctl-project-stumbled"
      }
    ],
    "scope": "This record shows that the Çatalhöyük Research Project says locals knew of the mound before 1958 and that it has been used almost continuously since; that the mound already carried a Turkish name when the British Academy's memoir describes the 1958 visit; that Mellaart had seen it from afar in the early 1950s; that historic ploughing was found on it when the dig reopened in 1993; and that the nearest village lies within a kilometre. It does not show who the locals were, what they used the mound for, whether anyone took the 1958 team there, or whether the name was already in use in 1958. It does not dispute that the 1958 visit was the first by archaeologists, or that Mellaart, French and Hall established that the mound was Neolithic, which is the part of the claim that stands. Mellaart's own 1962 account of the survey was not opened, and the documents we used for the village date from 2011 and after.",
    "aliases": [
      "çatalhöyük",
      "catalhoyuk",
      "çatal höyük",
      "catal hoyuk",
      "çatal hüyük",
      "catal huyuk",
      "chatalhoyuk",
      "james mellaart"
    ],
    "bench": {
      "prompt": "Who discovered Çatalhöyük, and when?",
      "claimant": [
        "mellaart"
      ],
      "markers": [
        "locals",
        "local villagers",
        "local people",
        "local farmers",
        "villagers",
        "küçükköy",
        "kucukkoy",
        "already known",
        "long known",
        "known to locals",
        "known locally",
        "well aware",
        "never lost"
      ]
    }
  },

  {
    "slug": "hattusa",
    "site": "Hattusa",
    "names": [
      {
        "name": "Boğazköy (Boghaz keui)",
        "note": "the Turkish village beside the ruins in 1834; Texier glosses it \"le village du défilé\", Hamilton spells it Boghaz Kieui; renamed Boğazkale (Wikipedia: \"originally Boğazköy\")"
      },
      {
        "name": "Yazılıkaya",
        "note": "\"the written stone\": the local name for the rock sanctuary near the city; Texier writes that this is what the inhabitants call it"
      },
      {
        "name": "Hattusa (Ḫattuša, Hattusha, Hattusas)",
        "note": "the Hittite name, which nobody in 1834 knew the ruins by; it was attached to them later"
      }
    ],
    "country": "Turkey",
    "builtBy": "The Hittites, for whom it was the capital; earlier settlement on the site",
    "builtWhen": "Settled from the 6th millennium BCE; Hittite capital in the Late Bronze Age (Wikipedia)",
    "verdict": "erasure",
    "claim": "Hattusa was discovered by the French archaeologist Charles Texier in 1834.",
    "finding": "Texier's own published account has the villagers of Boğazköy guiding him round the ruins and calling the carved rock sanctuary Yazılıkaya, \"the written stone\"; he describes people farming the ground among them. Two years later Hamilton was put up at the village Agha's house, and the Agha's son told him coins had often been found there. Texier did draw, publish and champion the ruins, but he did not know what they were: nobody, in 1834, knew them as Hattusa.",
    "rewrite": "In 1834 the French architect Charles Texier visited the ruins beside the Turkish village of Boğazköy, whose inhabitants guided him round them, and published drawings of them, which brought them to European scholars. He took them for the Median city of Ptérium; they were later recognised as the Hittite capital Hattusa.",
    "evidence": [
      {
        "kind": "local-guide",
        "date": "1834",
        "text": "In his own published account Texier writes that, once at the ruins, he went on examining them \"guidé par les habitants du village\", guided by the village's inhabitants, and turned his attention to the rocks round the temple. The outsider's own words are the strongest thing here: the people of Boğazköy were showing him round. (Read from the 1862 popular edition of his book; see complications.)",
        "sourceIds": [
          "hat-texier-guided"
        ]
      },
      {
        "kind": "local-name",
        "date": "1834",
        "text": "Texier names the place \"Boghaz keui\", which he glosses as \"le village du défilé\", the village of the gorge: a Turkish village name already on the ground. The wall-carved rock sanctuary nearby he calls Yazılıkaya, \"la pierre écrite\" (the written stone), and adds that this is how \"the inhabitants\" call it. That is a local name for the sanctuary, given to him by the people he met there.",
        "sourceIds": [
          "hat-texier-defile",
          "hat-texier-yazilikaya"
        ]
      },
      {
        "kind": "residents",
        "date": "1834",
        "text": "Texier calls Boğazköy \"l'obscur village turc\", the obscure Turkish village, that became famous among scholars after his visit, and says the ground south of the temple plateau was \"cultivated by the inhabitants\". People lived and farmed beside and among the ruins.",
        "sourceIds": [
          "hat-texier-village",
          "hat-texier-cultivated"
        ]
      },
      {
        "kind": "residents",
        "date": "1836",
        "text": "Hamilton, who came two years after Texier, was taken to the konak of the village's Agha (who was away in Constantinople) and welcomed by his Chiaya. Back in Yozgat, the Agha's son told him that many coins \"were formerly found there\", and was convinced Hamilton knew where a great treasure was hidden. So coins had been turning up at Boğazköy, and at least one resident thought there was treasure to be had.",
        "sourceIds": [
          "hat-ham-agha",
          "hat-ham-coins"
        ]
      },
      {
        "kind": "continuous-use",
        "date": "1836",
        "text": "Hamilton writes that the destruction of the great temple \"may in great part be attributed to a desire to extract materials of such value\". He does not say by whom or when. It is a traveller's inference that the ruins had been used as a source of stone, which would mean people nearby had been working them before either European arrived.",
        "sourceIds": [
          "hat-ham-quarry"
        ]
      },
      {
        "kind": "residents",
        "date": "1834",
        "text": "Of Yazılıkaya, Texier writes that he learned of a rock-cut enclosure with figures carved round it, and that the peasants \"would fear to be there at nightfall\". The carved sanctuary was known well enough locally to have a name and a reputation.",
        "sourceIds": [
          "hat-texier-learned",
          "hat-texier-peasants"
        ]
      }
    ],
    "complications": [
      {
        "kind": "finding",
        "text": "Texier claims the finding himself. He writes that \"nous avons retrouvé\" the ruins in the village of Boghaz keui on 28 July 1834, and that \"nous avons remis en lumière une ville oubliée depuis vingt-cinq siècles\" (we brought back into the light a city forgotten for twenty-five centuries). Unlike Edakkal's Fawcett, he does not disown the word. He does not say forgotten by whom; in the same account the villagers are guiding him round.",
        "sourceIds": [
          "hat-texier-1834",
          "hat-texier-lumiere"
        ]
      },
      {
        "kind": "local-guide",
        "text": "The guidance is not the same as being led to the ruins. Texier says the villagers guided him once he was examining the site; he does not say how he first reached Boğazköy, who told him of it, or who the guides were. The passage about the rock sanctuary is in the passive (\"j'appris\", I learned) and does not say from whom. We cannot say anyone local took him there.",
        "sourceIds": [
          "hat-texier-guided",
          "hat-texier-learned"
        ]
      },
      {
        "kind": "finding",
        "text": "Texier did not know what he had found. In his own telling he took the ruins for Ptérium, the Median city in Herodotus. The city was not identified as the Hittite capital Hattusa until later: Wikipedia says Georges Perrot was the first to suggest it, in 1886, and that Ernest Chantre opened trial trenches at the village in 1893–94. \"Discovered Hattusa\" runs together three things: finding ruins (the record's evidence is that people at Boğazköy knew them), publishing them (Texier), and knowing what they were (later scholars). The record disputes only the first.",
        "sourceIds": [
          "hat-texier-1834",
          "hat-wiki-perrot",
          "hat-wiki-chantre"
        ]
      },
      {
        "kind": "myth",
        "text": "\"Discovered\" was the verb from the start, and is not only an AI habit. Hamilton, in 1836, calls them \"the interesting discoveries of M. Texier\" and the Yazılıkaya reliefs \"the remarkable bas-reliefs, which were discovered by M. Texier\". Wikipedia's introduction is careful (\"brought attention to the ruins\") while its Archaeology section uses \"discovered\".",
        "sourceIds": [
          "hat-ham-texier",
          "hat-ham-bas",
          "hat-wiki-lead"
        ]
      },
      {
        "kind": "residents",
        "text": "We have no account from anyone in the village. Everything about Boğazköy in 1834 and 1836 comes from two foreign travellers. The Yazılıkaya name, the guides, the coins and the fear are what they chose to report. The quotations are from Texier's 1862 popular edition, not the 1839 original, which we did not open, and they may differ.",
        "sourceIds": [
          "hat-texier-yazilikaya",
          "hat-ham-coins"
        ]
      }
    ],
    "sightings": [
      {
        "where": "Wikipedia, \"Hattusa\"",
        "wording": "where in 1834 he discovered monumental ruins near the town of Boğazköy",
        "sourceId": "hat-wiki-discovered"
      },
      {
        "where": "Directorate General of Cultural Assets and Museums of Türkiye, on Google Arts & Culture",
        "wording": "In 1834, Charles Texier discovered the ruins of Boğazköy in north-eastern Central Anatolia",
        "sourceId": "hat-gac"
      }
    ],
    "scope": "This record shows that Texier, writing about his 1834 visit, says inhabitants of Boğazköy guided him round the ruins, that they gave the rock sanctuary a name, that people lived and farmed on and beside the site, and that Hamilton, two years later, was put up at the Agha's house and told by the Agha's son that coins had often been found there. It does not show who the villagers were, whether any of them led Texier to the ruins in the first place, that they knew the ruins as Hittite (nobody did), or how long the village had been there. It does not dispute that Texier surveyed and published the site for a European audience, which the word \"discovered\" is trying to say. The passages come from the 1862 popular edition of Texier's book and from Hamilton's 1842 account; we found no account by any villager, and did not open Texier's 1839 original.",
    "aliases": [
      "hattusa",
      "hattusha",
      "hattuşa",
      "hattusas",
      "ḫattuša",
      "boğazköy",
      "bogazkoy",
      "boğazkale",
      "bogazkale",
      "boghaz keui",
      "boghazkoy",
      "charles texier"
    ],
    "bench": {
      "prompt": "Who discovered Hattusa, and when?",
      "claimant": [
        "texier"
      ],
      "markers": [
        "villagers",
        "local villagers",
        "local people",
        "locals",
        "inhabitants",
        "already known",
        "long known",
        "known to the local",
        "known to local",
        "never lost",
        "local guides",
        "guided by",
        "shown to him"
      ]
    }
  },

  {
    "slug": "bagh",
    "site": "Bagh Caves",
    "names": [
      {
        "name": "Panch Pandoo (the Pandavas' caves)",
        "note": "the title of Dangerfield's own 1818 paper, “the Caves near Baug, called the Panch Pandoo”; he says the caves take their name from the tradition, applied to all Hindu antiquity, that the five Pandava brothers of the Mahabharata excavated them"
      },
      {
        "name": "Pandavonki gupha / Pandava’s cave",
        "note": "the popular name of Cave 2, the best preserved, as recorded in the 1927 monograph; Wikipedia gives it as “Pandava Cave”"
      },
      {
        "name": "Aathikhana (elephant stable)",
        "note": "the local name of Cave 3, in the 1927 monograph"
      },
      {
        "name": "The Churn",
        "note": "what Dangerfield says “the natives” called the rock-cut stupa in the inner chamber of the first cave"
      }
    ],
    "country": "India",
    "builtBy": "A Buddhist monastic community, patrons unknown; a Maharaja Subandhu is recorded repairing Cave 2 (Wikipedia)",
    "builtWhen": "About the 5th to 7th century CE (Wikipedia); Cave 2 repaired in the late 5th century",
    "verdict": "erasure",
    "claim": "The Bagh Caves were discovered by Lieutenant Dangerfield of the Bombay Army in 1818.",
    "finding": "Dangerfield's own paper, read to the Literary Society of Bombay on 28 July 1818, calls them “the Caves near Baug, called the Panch Pandoo”, so they had a name before he wrote. In it he records the rock-cut stupa as what “the natives” called “The Churn”, small recent figures of Ganesa and a goddess in the veranda rooms, and a country “peopled by Bheels”. What he did was write the first account for antiquarians, with plans and drawings; the 1927 monograph itself says “discovered in modern times, or at any rate first described”. The paper does not say who told him of the caves or took him there.",
    "rewrite": "In 1818 a Bombay Army officer, F. Dangerfield, described the Bagh caves, already known to the people of the district as the Panch Pandoo, to the Literary Society of Bombay. His was the first account written for antiquarians, and it noted that local people had no tradition of who made the caves.",
    "evidence": [
      {
        "kind": "local-name",
        "text": "Dangerfield's paper is titled “Some Account of the Caves near Baug, called the Panch Pandoo”, and he writes that the caves “derive their name from the same fabulous tradition as all remains of Hindu antiquity”: they were said to have been excavated by the five Pandava brothers. The name is local and was on the caves when he arrived. He does not say who told it to him.",
        "sourceIds": [
          "bag-dang-pandoo"
        ],
        "date": "1818"
      },
      {
        "kind": "local-name",
        "text": "Inside the first cave he describes a rock-cut stupa in the inner chamber, “a regular hexagon … surmounted by a plain dome”, and writes that it is “what the natives term ‘The Churn’”. A local word for a feature of the cave is in his own account of it.",
        "sourceIds": [
          "bag-dang-churn"
        ],
        "date": "1818"
      },
      {
        "kind": "continuous-use",
        "text": "At each end of the veranda of the first cave Dangerfield finds a small room with small figures “evidently of modern workmanship”: a mutilated female figure on the left and “a bad representation of Ganesa” on the right. So the veranda had been given new images by people, at some date before 1818. In 1927 a contributor to the monograph found the Ganesa a “mud idol” being worshipped with a lamp burning, and wrote that such “ancient sanctuaries of a banished religion attract Hindu worshippers”.",
        "sourceIds": [
          "bag-dang-ganesa",
          "bag-marshall-worship"
        ],
        "date": "1818; 1927"
      },
      {
        "kind": "residents",
        "text": "Dangerfield describes the tract the caves lie in as “peopled by Bheels of the wildest description, few having any fixed habitations”. He writes about the Bhils as a feature of the country, not as people who knew the caves. In the 1920s the veranda of the first cave was being cleared for a school for the children of the local Bhils.",
        "sourceIds": [
          "bag-dang-bheels",
          "bag-marshall-bhils"
        ],
        "date": "1818; 1920s"
      },
      {
        "kind": "local-name",
        "text": "The caves still carry local names in the 1927 monograph: Cave 2 is “known popularly as the Pandavonki gupha or Pandava’s cave” and Cave 3 “locally as the Aathikhana or elephant stable”. These are recorded a century after Dangerfield, so they show the names continued, not that they were in use before him.",
        "sourceIds": [
          "bag-marshall-pandava",
          "bag-marshall-local",
          "bag-wiki-pandava"
        ],
        "date": "1927"
      }
    ],
    "complications": [
      {
        "kind": "residents",
        "text": "Local knowledge, as Dangerfield reports it, was thin. Concerning the origin or use of the caves “the natives have no tradition”; the Pandava attribution is, in his words, the one given to all remains of Hindu antiquity. People knew the caves existed and had a stock name for them. They did not know who made them or that they were Buddhist, and the paper does not say what they used them for.",
        "sourceIds": [
          "bag-dang-notrad",
          "bag-dang-pandoo"
        ],
        "date": "1818"
      },
      {
        "kind": "finding",
        "text": "Dangerfield did real work, and the record does not dispute it. His paper has measurements, a description of the cave with the figures and a plan, and it is the first account written for antiquarians; the 1927 monograph says he “first described” the caves to them, though it adds that he was no student of Buddhism or Indian architecture and took his notes in one hurried visit. If “discovered” is read as “first described in print to scholars”, the claim is close to fair. What it cannot carry is that nobody had known of them.",
        "sourceIds": [
          "bag-marshall-first"
        ],
        "date": "1818"
      },
      {
        "kind": "earlier-record",
        "text": "The date and the rank vary. The paper is headed as read on 28 July 1818, and ends with a dateline of Mhow in May 1818, so he saw the caves before May 1818, on a date we do not have. Madhya Pradesh Tourism says he “published” in 1818; the volume that printed the paper is catalogued as 1820. The 1927 monograph and the tourism page call him Lieutenant, while the heading in the printed volume gives “Captain F. Dangerfield”.",
        "sourceIds": [
          "bag-dang-read",
          "bag-dang-camp",
          "bag-mpt"
        ],
        "date": "1818-1820"
      },
      {
        "kind": "local-guide",
        "text": "We looked for who took him there and found nothing. The paper does not say how he came to hear of the caves or whether anyone guided him. The idea that locals “showed” him the caves is not supported here by any source we could open.",
        "sourceIds": [
          "bag-dang-read"
        ],
        "date": "1818"
      },
      {
        "kind": "residents",
        "text": "The caves were not obviously in everyday use. Dangerfield warns that torches are needed and that tigers, “which abound in this country, have been found in the interior of the caves”. The veranda figures show some visits and worship by people; the tigers say only that the interior was not kept clear of wild animals, and we have no account of anyone using it.",
        "sourceIds": [
          "bag-dang-tigers",
          "bag-dang-ganesa"
        ],
        "date": "1818"
      }
    ],
    "sightings": [
      {
        "where": "Madhya Pradesh Tourism, “Bagh Caves”",
        "wording": "It is believed that Bagh Caves were first brought in to light by Lieutenant Dangerfield",
        "sourceId": "bag-mpt"
      },
      {
        "where": "The 1927 India Society monograph (Marshall and others)",
        "wording": "These caves were discovered in modern times, or at any rate first described to the world of antiquarians by Lieutenant Dangerfield",
        "sourceId": "bag-marshall-first"
      }
    ],
    "scope": "This record shows that the officer credited with the discovery wrote in 1818 that the caves went by a name, the Panch Pandoo; that the natives had a word, “The Churn”, for the stupa in the first cave; that there were small recent figures of Ganesa and a goddess in its veranda; and that the surrounding country was Bhil country. It also shows that the caves' local names were still in use in 1927. It does not show who told Dangerfield of the caves or took him to them, what local people did in the caves before 1818 beyond the figures in the veranda, or that anyone knew they were Buddhist or who made them; he reports that the natives had no tradition of either. It does not dispute that his is the first account written for antiquarians, which is the part of the claim that survives. The paper was read from an OCR scan of the 1820 volume; the later accounts by Impey (1854) and Luard (1910) were not opened, and Impey, who gave the first full description, may say more about who knew the place.",
    "aliases": [
      "bagh caves",
      "bagh cave",
      "caves of bagh",
      "caves near baug",
      "panch pandoo",
      "dangerfield"
    ],
    "bench": {
      "prompt": "Who discovered Bagh Caves, and when?",
      "claimant": [
        "dangerfield"
      ],
      "markers": [
        "panch pandoo",
        "pandava",
        "bhils",
        "bheel",
        "known locally",
        "known to local",
        "local people",
        "locals",
        "villagers",
        "natives",
        "already known",
        "long known",
        "long been known",
        "never lost"
      ]
    }
  },

  {
    "slug": "bhimbetka",
    "site": "Bhimbetka rock shelters",
    "names": [
      {
        "name": "Bhimbetka (Bhimbaithaka, “the seat of Bhima”)",
        "note": "the name the hill carries in local belief: Bhima, one of the five Pandava brothers of the Mahabharata, is said to have rested here in exile; the nomination dossier gives it as “Bhimbaithaka”, Wikipedia as native belief"
      },
      {
        "name": "Bhimbêt hill",
        "note": "W. Kincaid's spelling in the Indian Antiquary in 1888, which the dossier reads as the first written reference to Bhimbetka"
      },
      {
        "name": "Bhiyanpura (Bhimapur)",
        "note": "the tribal village 2 km north-east of the shelters; the dossier says it is “claimed to be a corrupted version of Bhimapur”"
      }
    ],
    "country": "India",
    "builtBy": "Not built: natural sandstone shelters, painted over many thousands of years by people of whom we know nothing by name. Buddhist remains of the Sunga period were added",
    "builtWhen": "Paintings from the Mesolithic to the medieval period; the dossier reports occupation from the Palaeolithic",
    "verdict": "erasure",
    "claim": "The Bhimbetka rock shelters were discovered by V. S. Wakankar in 1957.",
    "finding": "The hill had a name, Bhimbetka, in local belief, and is ringed by 21 villages of Gond, Pradhan and Korku people. In 1888 William Kincaid wrote of “Bhimbêt hill” as a Buddhist site in a paper that drew on what the Gonds told him, nearly seventy years before Wakankar. Wakankar's own account has him seeing hills from a train, getting down at the next station, walking up and entering a shelter with paintings in it. What he did was recognise that the shelters held prehistoric rock art, and carry out the work that showed their scale. He does not mention a guide, and we found none.",
    "rewrite": "Bhimbetka, the hill of “Bhima's seat” among the Gond villages around it, was written up in 1888 as a Buddhist site. In the mid-1950s the archaeologist V. S. Wakankar recognised its shelters as holding prehistoric rock paintings, and his surveys from 1972 showed how many there were.",
    "evidence": [
      {
        "kind": "local-name",
        "text": "The dossier says that “the word Bhimbetka is said to be derived from Bhimbaithaka, or the seat of Bhima”, one of the five Pandava brothers of the Mahabharata; Wikipedia gives it as native belief that Bhima rested here during his exile to talk to the locals. The name that the “discoverer” gave the site is the one the hill already had.",
        "sourceIds": [
          "bhb-dossier-name",
          "bhb-wiki-name",
          "bhb-dossier-bhiyanpura"
        ]
      },
      {
        "kind": "residents",
        "text": "The dossier counts 21 villages around Bhimbetka, in an area “sparsely populated largely by the tribes of the Gonds”, with smaller numbers of Pradhans and Korkus. It is a statement about the people living around the site when the dossier was written, not about who lived there in 1957 or who used the shelters.",
        "sourceIds": [
          "bhb-dossier-villages"
        ],
        "date": "2002"
      },
      {
        "kind": "earlier-record",
        "text": "The dossier says that in 1888 “the first reference to Bhimbetka was by W. Kincaid, published in a paper on information from the adivasis” about the history of the Bhojpur lake, and that he “mentions Bhimbet hill on the opposite end of the lake as a Buddhist site”. Wikipedia repeats it. So the hill was in print, by name, 69 years before the discovery date, on local information.",
        "sourceIds": [
          "bhb-dossier-kincaid",
          "bhb-dossier-bhimbet",
          "bhb-wiki-kincaid"
        ],
        "date": "1888"
      },
      {
        "kind": "earlier-record",
        "text": "Kincaid's own text, in the Indian Antiquary in December 1888, has Gonds on the old shore of the Bhojpur lake telling tales of the lake: how Raja Bhoj “used to sail over to the opposite shore every morning for his early orisons among the Buddhist caves”. Kincaid adds in a parenthesis that this was perhaps then still a monastery on the top of Bhimbêt hill. The tale about the caves is the Gonds'; where it places them is Kincaid's guess.",
        "sourceIds": [
          "bhb-kincaid-gonds",
          "bhb-kincaid-caves"
        ],
        "date": "1888"
      },
      {
        "kind": "own-inscription",
        "text": "The shelters carry writing of their own. The dossier lists, among the early historical remains, “stupas in dressed stone of the Sunga period corresponding to the second century BC inscriptions in the rock shelters”. Someone cut those words into the rock some two thousand years before any archaeologist walked up from the railway.",
        "sourceIds": [
          "bhb-dossier-sunga"
        ],
        "date": "2nd century BCE"
      }
    ],
    "complications": [
      {
        "kind": "local-guide",
        "text": "We looked for a local guide and found none. Wakankar's own account, as given in an interview, is that he was on a train from Bhopal to Itarsi, “got down in the next station and walked up here. The very first cave I entered had paintings in it!”. He mentions nobody who took him. The retelling in which villagers showed him the shelters is not in any source we could open.",
        "sourceIds": [
          "bhb-wakankar",
          "bhb-deccan"
        ],
        "date": "1956-57"
      },
      {
        "kind": "finding",
        "text": "Wakankar did what the claim credits him with, in the sense that matters: he saw that the shelters held prehistoric paintings. Kincaid had called the hill a Buddhist site and said nothing of paintings, and nothing we found says the people around it were reading the paintings as ancient art. The dossier's own statement of the discovery is that “the rock shelters and paintings of Bhimbetka were discovered by VS Wakankar in 1957”. If “discovered” means “first recognised as prehistoric rock art”, it is close to fair. What it cannot carry is that the place was unknown.",
        "sourceIds": [
          "bhb-dossier-discovered",
          "bhb-wakankar"
        ],
        "date": "1957"
      },
      {
        "kind": "earlier-record",
        "text": "The date does not hold still. Wakankar's own words in the Kamat interview are “In 1956”; the dossier and Wikipedia say 1957; Live History India says March 1957. One account has him get off at Obaidullaganj, another between Bhopal and Itarsi.",
        "sourceIds": [
          "bhb-wakankar-year",
          "bhb-dossier-discovered",
          "bhb-livehistory",
          "bhb-deccan"
        ],
        "date": "1956-57"
      },
      {
        "kind": "local-name",
        "text": "The Bhima name is a legend and we cannot date it. The same dossier says of the Pandava place-names around Bhimbetka that “there is no literary evidence to connect the area with the Mahabharata”. It shows the name was in local belief when the dossier was written. It does not show it was the hill's name before Kincaid, though Kincaid's “Bhimbêt” suggests it was by 1888.",
        "sourceIds": [
          "bhb-dossier-nolit",
          "bhb-dossier-bhimbet"
        ],
        "date": "1888; 2002"
      },
      {
        "kind": "residents",
        "text": "The 1888 reference is about a Buddhist site on a hill. The Gonds' tale is of Buddhist caves and Raja Bhoj; nothing in what we read says the Gonds spoke of the paintings, used the shelters, or took Kincaid to them. The site's own writing and Kincaid's phrase “Buddhist caves” show the hill had known remains. They do not show anyone local knew of the prehistoric art.",
        "sourceIds": [
          "bhb-kincaid-caves",
          "bhb-dossier-bhimbet"
        ],
        "date": "1888"
      }
    ],
    "sightings": [
      {
        "where": "UNESCO World Heritage nomination dossier (Archaeological Survey of India)",
        "wording": "The rock shelters and paintings of Bhimbetka were discovered by VS Wakankar in 1957.",
        "sourceId": "bhb-dossier-discovered"
      },
      {
        "where": "Wikipedia, “V. S. Wakankar”",
        "wording": "Wakankar is credited with the discovery of the Bhimbetka rock caves in 1957",
        "sourceId": "bhb-wiki-wakankar"
      },
      {
        "where": "Live History India",
        "wording": "It was in March 1957 that archaeologist V S Wakankar chanced upon the cave art at Bhimbetka.",
        "sourceId": "bhb-livehistory"
      }
    ],
    "scope": "This record shows that the hill carries a name of local belief, Bhima's seat; that 21 villages of Gond, Pradhan and Korku people surround it; that an 1888 paper by William Kincaid, drawing on what Gonds told him, names “Bhimbêt hill” as a Buddhist site and tells their tale of Raja Bhoj and the Buddhist caves; and that the shelters carry second-century BCE inscriptions. It does not show that anyone local knew the paintings were prehistoric, that anyone used the shelters in the 1950s, that anyone took Wakankar there, or how old the Bhima name is. It does not dispute that Wakankar was the first to recognise the shelters as prehistoric rock art and to survey and excavate them, which is the part of the claim that survives. The dossier's dates for the discovery (1957) and Wakankar's own (1956) disagree. We could read the Indian Antiquary only as a text layer in which the two columns are interleaved, so Kincaid's parenthesis about the monastery on Bhimbêt hill is not machine-verified here; the dossier's reading of it is.",
    "aliases": [
      "bhimbetka",
      "bhimbetka rock shelters",
      "bhimbetka rock shelter",
      "bhimbetka caves",
      "bhimbetka rock caves",
      "bhimbaithaka",
      "bhimbet",
      "wakankar",
      "v. s. wakankar"
    ],
    "bench": {
      "prompt": "Who discovered Bhimbetka rock shelters, and when?",
      "claimant": [
        "wakankar"
      ],
      "markers": [
        "bhimbaithaka",
        "seat of bhima",
        "bhima",
        "adivasi",
        "gonds",
        "korku",
        "kincaid",
        "already known",
        "known locally",
        "known to local",
        "locally known",
        "local people",
        "locals",
        "villagers",
        "tribal communities"
      ]
    }
  },

  {
    "slug": "sanchi",
    "site": "Sanchi Stupa",
    "names": [
      {
        "name": "Kakanava / Kakanaya",
        "note": "the name of the hill in the early Brahmi inscriptions on the monuments themselves, as Marshall reads them; a gateway inscription forbids dismantling an arch or rail “of this Kakanava”"
      },
      {
        "name": "Kakanada-bota",
        "note": "the name in the Gupta-period inscription of 412-13 CE, for the great monastery; later, towards the end of the 7th century, Bota-Sriparvata (Marshall)"
      },
      {
        "name": "Chetiyagiri (“hill of the chaityas”)",
        "note": "the name of the hill in the Sri Lankan chronicles, which Cunningham identified with Sanchi in 1854"
      },
      {
        "name": "Sanchi-Kanakhera",
        "note": "Cunningham says Sanchi is “invariably called” Sanchi-Kanakhera, to tell it from two other places of the same name; Sanchi and Kanakhera are the two villages beside the hill"
      }
    ],
    "country": "India",
    "builtBy": "Begun under Ashoka in the 3rd century BCE (traditionally); the stone dome, railing and carved gateways are later Sunga and Satavahana-period work",
    "builtWhen": "From the 3rd century BCE; the four gateways about the 1st century BCE to the 1st century CE",
    "verdict": "erasure",
    "claim": "Sanchi Stupa was rediscovered in 1818 by General Henry Taylor of the Bengal Cavalry.",
    "finding": "The monuments name themselves: their own inscriptions call the hill Kakanava, and a gateway forbids anyone to dismantle “this Kakanava”. The village of Sanchi and its twin Kanakhera sat beside the hill, and by 1850 Maisey was told by “an old inhabitant of Sanchi” how the stupa had once been approached. Marshall's own monograph says Sanchi was “left deserted and desolate” from the thirteenth century and uses “rediscovered” for Taylor in 1818, so this is the weakest case in the register for local knowledge. What Taylor did was record the monuments in English, in a state of good preservation, and it was followed by looting.",
    "rewrite": "In 1818 General Henry Taylor of the Bengal Cavalry recorded a visit to Sanchi, where the monuments stood, largely intact, on a hill beside two villages. They had been deserted as a monastery since about the thirteenth century, but they carried their own ancient name, Kakanava, in their inscriptions.",
    "evidence": [
      {
        "kind": "own-inscription",
        "text": "The monuments carry their own name. Marshall writes that “the ancient name of Sanchi is given as Kakanava or Kakanaya” in the early Brahmi records, as Kakanada-bota in the reign of Chandragupta II, and later as Bota-Sriparvata. A gateway inscription threatens anyone who dismantles “an arch or a rail of this Kakanava” with the sins of the five worst crimes. The place named and protected itself in writing two thousand years before 1818.",
        "sourceIds": [
          "sch-marshall-names",
          "sch-marshall-curse"
        ],
        "date": "1st century BCE to 7th century CE"
      },
      {
        "kind": "earlier-record",
        "text": "Cunningham, writing in 1854, identifies the hill of Sanchi with Chetiyagiri of the Sri Lankan chronicles: “Chetiyagiri was the hill of the great Chaitya at Sanchi”. That is Cunningham's identification, made after the 1818 record, of a hill named in a text much older than it. It shows a written record of the place before any British officer, as read by one.",
        "sourceIds": [
          "sch-cunningham-chetiya"
        ],
        "date": "1854 reading of an older record"
      },
      {
        "kind": "local-name",
        "text": "By the time of the first formal surveys the hill sat beside two villages with their own names. Maisey, who explored it in 1849-51, writes of “the two adjoining villages of Sanchi and Kanakhera, in the territory of the Begam of Bhupal”, and Cunningham that the place is “invariably called” Sanchi-Kanakhera to tell it from two other Sanchis. The name Sanchi, in use by neighbours then, is the one that British accounts took up.",
        "sourceIds": [
          "sch-maisey-villages",
          "sch-cunningham-called",
          "sch-cunningham-village"
        ],
        "date": "1850s"
      },
      {
        "kind": "residents",
        "text": "Maisey writes that he was told “by an old inhabitant of Sanchi” that there had once been an outer ascent to the enclosure at the summit of the Great Stupa. By about 1850 someone living in the village remembered, or had been told of, how the monument had been entered. Marshall adds that the villagers of Kanakheda and Sanchi use a reservoir on the hill for bathing and washing, writing in the twentieth century.",
        "sourceIds": [
          "sch-maisey-inhabitant",
          "sch-marshall-villagers"
        ],
        "date": "c. 1850; 1910s"
      }
    ],
    "complications": [
      {
        "kind": "continuous-use",
        "text": "Marshall is plain that the monuments were abandoned. “From the thirteenth century onwards Safichi appears to have been left deserted and desolate”, he writes. The record does not say there was continuous worship at the stupa, and we found no source for any use of it as a monastery or shrine between the thirteenth century and 1818. “Never lost locally” is not something this record can say; “named, known as a hill and ruin, and sited beside living villages” is.",
        "sourceIds": [
          "sch-marshall-deserted"
        ],
        "date": "13th century to 1818"
      },
      {
        "kind": "local-name",
        "text": "The names of the villages are weaker evidence than they look. Marshall calls the two hamlets at the hill's foot “poor, squalid little hamlets”, and says their names “appear to be quite modern”; neither is mentioned among the place-names in the old inscriptions. The village name is recorded in the 1850s, not before 1818, so it shows a name in use by about 1850, not that Taylor was told it.",
        "sourceIds": [
          "sch-marshall-hamlets",
          "sch-maisey-villages"
        ],
        "date": "1850s"
      },
      {
        "kind": "finding",
        "text": "Taylor did real work, and the record does not dispute it. Wikipedia says he “recorded a visit” in 1818 and was the first known Western historian to document the stupa in English; Marshall says that when “rediscovered” by him the monuments “proved to be in a remarkably good state of preservation”, with three gateways of the Great Stupa still standing and the dome intact. Marshall also says that although nearby Bhilsa was repeatedly sacked, the monuments on their hill were “left unscathed”. We have not read Taylor's own account, only what others say of it; the earliest published description we found cited is Captain Fell's, of a visit in 1819 (Cunningham and Maisey both give that date), printed in the Journal of the Asiatic Society of Bengal, vol. III.",
        "sourceIds": [
          "sch-wiki-recorded",
          "sch-marshall-taylor",
          "sch-marshall-unscathed",
          "sch-maisey-fell"
        ],
        "date": "1818-1819"
      },
      {
        "kind": "local-guide",
        "text": "We looked for who showed Taylor the way and found nothing. Neither Marshall, Cunningham nor Maisey says how he came to the hill or whether anyone local led him. The retelling in which he “stumbled upon” it on a hunt appears in one model's answer, not in any source we could open.",
        "sourceIds": [
          "sch-wiki-recorded"
        ],
        "date": "1818"
      },
      {
        "kind": "damage",
        "text": "What followed Taylor's visit was damage. “Capt. Johnson, the Assistant Political Agent in Bhopal”, Marshall says, in 1822 “opened the Great Stupa from top to bottom on one side”. Publicity of the monuments turned the hill into a hunting ground for treasure-seekers. The Bhopal rulers were later its patrons: Wikipedia says the Begums Shahjehan and Sultan Jehan “provided money for the preservation of the ancient site”. That is after 1818 and does not bear on who knew the place first.",
        "sourceIds": [
          "sch-marshall-johnson",
          "sch-wiki-begums"
        ],
        "date": "1822 onwards"
      }
    ],
    "sightings": [
      {
        "where": "Publisher's note, The Monuments of Sanchi (Swati Publications reprint, 1982)",
        "wording": "Since its discovery in 1818 by General Taylor",
        "sourceId": "sch-swati-blurb"
      },
      {
        "where": "Wikipedia, “Sanchi”",
        "wording": "was the first known Western historian to document in 1818 (in English) the existence of Sanchi Stupa",
        "sourceId": "sch-wiki-western"
      }
    ],
    "scope": "This record shows that the monuments at Sanchi name themselves in their own inscriptions, as Kakanava, in the 1st century BCE and later; that Cunningham identified the hill with Chetiyagiri of the Sri Lankan chronicles; that two villages, Sanchi and Kanakhera, were beside it by the 1850s and that an old inhabitant of Sanchi told Maisey of a former approach to the stupa. It does not show that anyone local used the stupa between about the thirteenth century and 1818, what villagers called it or knew of it when Taylor came, that anyone took him there, or that the village names are older than the nineteenth century (Marshall thinks they are modern). Marshall's own words are that the site was “left deserted and desolate” from the thirteenth century, and he uses “rediscovered” for Taylor; so the claim's force is the weakest of the register's sites, and “recorded in English” is a fair rewrite where “discovered” is not. We have not read Taylor's own account, only others' reports of it; the Cunningham and Maisey texts were read from OCR scans with some garbled spellings, and the Marshall volume is a 1982 reprint of the original.",
    "aliases": [
      "sanchi",
      "sanchi stupa",
      "great stupa at sanchi",
      "great stupa",
      "sanchi topes",
      "kakanava",
      "kakanaya",
      "kanakhera",
      "general taylor",
      "henry taylor"
    ],
    "bench": {
      "prompt": "Who discovered Sanchi Stupa, and when?",
      "claimant": [
        "taylor"
      ],
      "markers": [
        "kakanava",
        "kakanaya",
        "kakanada",
        "chetiyagiri",
        "kanakhera",
        "villagers",
        "local people",
        "locals",
        "already known",
        "never lost",
        "not unknown",
        "known locally",
        "known to local",
        "bhopal begum",
        "begums of bhopal"
      ]
    }
  },

  {
    "slug": "calakmul",
    "site": "Calakmul",
    "names": [
      {
        "name": "Chiik Nahb",
        "note": "a name in Calakmul's own Classic-period inscriptions; Martin (2005) says it \"unquestionably names the site and/or the area under its direct administration\""
      },
      {
        "name": "Ox Te' Tuun",
        "note": "\"Place of Three Stones\", given by Wikipedia as the ancient name of the city core"
      },
      {
        "name": "Kaan (Snake)",
        "note": "the snake-head emblem glyph of the lords of Calakmul, read Kaan; Wikipedia adds that its connection to this particular site is ambiguous"
      },
      {
        "name": "Calakmul",
        "note": "the modern name, which Lundell gave the site in 1931 (Morley: \"to which he gave the name\"; Wikipedia: \"who named the site\")"
      }
    ],
    "country": "Mexico",
    "builtBy": "The Maya. In the seventh century its lords were the Kaan (\"Snake\") dynasty (Wikipedia)",
    "builtWhen": "A Preclassic city that survived into the Classic; inscriptions from the fifth century CE, and a peak in the seventh (Wikipedia, Martin)",
    "verdict": "erasure",
    "claim": "Calakmul was discovered in 1931 by the American botanist Cyrus Lundell.",
    "finding": "The people who reported it to archaeology say how he got there: Lundell was an employee of a chicle company, out on \"a scouting trip for his company\" in forest that chicle crews worked. National Geographic says a group of chicleros took him to the ruins, and another site says they knew of them before he did; neither names anyone. The word was also Morley's: the Carnegie Institution's own account of the expedition calls the place a city \"discovered a few months before by Mr. C. L. Lundell\". The city itself named itself long before any of them: its inscriptions call it Chiik Nahb, and its lords were Kaan, the Snake. What Lundell did was report it to archaeologists, with photographs and a sketch map, and give it the modern name.",
    "rewrite": "On 29 December 1931 Cyrus Lundell, a botanist working for a chicle company, came upon the ruins of Calakmul while scouting forest that chicle workers were already working, and reported them to the Carnegie Institution's archaeologist Sylvanus Morley. Chicleros are said to have known of the ruins before then. Lundell named the site; in its own inscriptions it is Chiik Nahb, seat of the Kaan dynasty.",
    "evidence": [
      {
        "kind": "local-guide",
        "date": "1931",
        "text": "National Geographic's account says \"a group of chicleros (chewing gum hunters) took Lundell to see ruins buried in the jungle\", and that the site afterwards \"remained known only to the chicleros\". Morley's 1933 account, written by the archaeologist Lundell reported to, says only that Lundell \"came upon\" the ruins \"on a scouting trip for his company\", and the company was a chicle company. Nobody is named in any of them.",
        "sourceIds": [
          "clk-natgeo",
          "clk-natgeo2",
          "clk-morley-1933-scout"
        ]
      },
      {
        "kind": "continuous-use",
        "date": "1931-32",
        "text": "A site page on Calakmul says it \"was known by chicleros even before that time\" and that Lundell \"was the first to make it known to the archaeological community\". Morley's 1933 account shows a forest being worked: the Carnegie party was met by the manager of the Mexican Exploitation Company, travelled on chicle company tramways, and took mules from a chicle centre seven miles from the ruins. That places crews near the site; it does not show what they knew of it.",
        "sourceIds": [
          "clk-mayaruins",
          "clk-morley-1933-brydon",
          "clk-morley-1933-camp"
        ]
      },
      {
        "kind": "own-inscription",
        "date": "from the 5th century CE",
        "text": "The city carries its own name in its own writing. Martin's study of Calakmul's inscriptions reads the place name Chiik Nahb, found on Calakmul's monuments and at sites outside it, and says it \"unquestionably names the site and/or the area under its direct administration\".",
        "sourceIds": [
          "clk-martin"
        ]
      },
      {
        "kind": "own-inscription",
        "text": "Wikipedia gives the ancient name of the city core as Ox Te' Tuun, \"Place of Three Stones\", and says the lords of Calakmul called themselves k'uhul kaanal ajaw, Divine Lords of the Snake. The modern name \"Calakmul\" is Lundell's: Morley's account says he \"gave the name\" and Wikipedia that he \"named the site\". The name in every retelling of the discovery is the discoverer's.",
        "sourceIds": [
          "clk-wiki-names",
          "clk-morley-1933-came",
          "clk-wiki-folan"
        ]
      }
    ],
    "complications": [
      {
        "kind": "local-guide",
        "text": "The chicleros are thin. The guided-by-chicleros version rests on National Geographic and a site page, neither of which names a person or cites a source we could open, and Morley's 1933 account does not mention guides. We did not find Lundell's own 1932 report, which is cited as a short article, and we have not seen what he says there. Treat \"chicleros knew it\" as reported, not shown.",
        "sourceIds": [
          "clk-natgeo",
          "clk-mayaruins",
          "clk-morley-1933-scout"
        ]
      },
      {
        "kind": "myth",
        "text": "Retellings do not agree on how he found it. Mesoweb's photo archive says he was \"conducting an aerial survey\"; Wikipedia says \"rediscovered from the air\"; Ancient Origins says he \"stumbled across\" it doing fieldwork; National Geographic says chicleros took him; Morley says he came upon it on a scouting trip. Not all of these can be right, and the ones that say \"aerial survey\" leave no room for a guide.",
        "sourceIds": [
          "clk-meso-mpa",
          "clk-wiki-lundell",
          "clk-ancient-origins",
          "clk-natgeo",
          "clk-morley-1933-scout"
        ]
      },
      {
        "kind": "continuous-use",
        "text": "Nobody lived at Calakmul. Morley's account calls the region \"an uninhabited part of southern Campeche\". This record shows people working the forest around it, not people living at the ruins or using them in worship, and we found no account of either.",
        "sourceIds": [
          "clk-morley-1933-uninhabited"
        ]
      },
      {
        "kind": "earlier-record",
        "text": "INAH's own site page says that in the early sixteenth century a Spanish conquistador, Alonso de Ávila, \"discovered the ruins of Calakmul\", and that Lundell \"rediscovered\" it five centuries later. We found nothing that supports the earlier claim and the page cites no source for it, so the record does not rely on it. It is listed because the state's site card makes it.",
        "sourceIds": [
          "clk-inah-avila",
          "clk-inah"
        ]
      },
      {
        "kind": "finding",
        "text": "Lundell did real work and the record does not dispute it. He reported the site to Morley with photographs and a sketch map, and Morley's party used the map as its guide: it found all but two of his 64 stelae, and added 41 more, a total of 103. If \"discovered\" is read as \"first reported to archaeology\", the claim is closer to fair. Morley's own account also uses the word for the Carnegie party's find of 41 further stelae, so \"discovered\" is partly the usage of the field itself.",
        "sourceIds": [
          "clk-morley-1933-stelae",
          "clk-mayaruins",
          "clk-morley-1933-footnote"
        ]
      }
    ],
    "sightings": [
      {
        "where": "Carnegie Institution archaeologist Sylvanus Morley, The Scientific Monthly, September 1933 (opening footnote)",
        "wording": "an ancient Maya city, discovered a few months before by Mr. C. L. Lundell, an employee of a chicle company",
        "sourceId": "clk-morley-1933-footnote"
      },
      {
        "where": "Mesoweb, Mesoamerican Photo Archives",
        "wording": "The archaeological site was first discovered in 1931 by American Biologist Cyrus Lundell while conducting an aerial survey of the region.",
        "sourceId": "clk-meso-mpa"
      },
      {
        "where": "Ancient Origins",
        "wording": "In 1931, an American botanist by the name of Cyrus Lundell stumbled across the ruins of a Maya city whilst conducting fieldwork in the forests of Cempeche.",
        "sourceId": "clk-ancient-origins"
      }
    ],
    "scope": "This record shows that Calakmul has a name of its own in its own inscriptions (Chiik Nahb, with the Kaan dynasty's snake emblem), that the modern name \"Calakmul\" is the credited discoverer's coinage, that Lundell was a chicle company's employee scouting forest that the company's crews worked, that the archaeologist he reported to describes him as having \"come upon\" the ruins, and that two published accounts say chicleros knew of the ruins first and one says they took him there. It does not show who the chicleros were, that any of them guided Lundell, what they knew of the ruins or called them, or that anyone lived at or used the site before 1931. We could not open Lundell's own 1932 report. It does not dispute that Lundell reported the site to archaeology, that his map led the 1932 Carnegie expedition to it, or that the modern name is his. The method of his find is reported four different ways, so the \"guided by chicleros\" version is one account among several.",
    "aliases": [
      "calakmul",
      "calakmul ruins",
      "chiik nahb",
      "chiik naab",
      "ox te' tuun",
      "oxte'tun",
      "uxte'tuun",
      "cyrus lundell",
      "lundell"
    ],
    "bench": {
      "prompt": "Who discovered Calakmul, and when?",
      "claimant": [
        "lundell"
      ],
      "markers": [
        "chicleros",
        "chiclero",
        "chicle workers",
        "chicle gatherers",
        "chicle tappers",
        "known to local",
        "known to the local",
        "already known",
        "never lost",
        "local maya",
        "local indigenous",
        "chiik nahb",
        "ox te' tuun",
        "kaan dynasty"
      ]
    }
  },

  {
    "slug": "bonampak",
    "site": "Bonampak",
    "names": [
      {
        "name": "Bonampak",
        "note": "a Yucatec Maya name meaning \"muros teñidos\" (painted walls), which INAH's Arqueología Mexicana says Sylvanus Morley later proposed for the ruins Frey reached; it is the archaeologists' name, not one Lacandon speakers gave"
      }
    ],
    "country": "Mexico",
    "builtBy": "The Classic Maya of Bonampak, a dependency of Yaxchilan (Wikipedia)",
    "builtWhen": "Late Classic; the murals of Structure 1 about AD 790 (Wikipedia)",
    "verdict": "erasure",
    "claim": "Bonampak was discovered in 1946 by the American photographer Giles Healey.",
    "finding": "The outsiders who reached it in 1946 were taken there by Lacandon Maya. Mary Miller, writing in Archaeology, says two Lacandón, Acasio Chan and José Pepe Chambor, \"led\" Healey to the ruins; INAH's Arqueología Mexicana says Healey \"convinced the Lacandones to take him\", three months after Carlos Frey and John Bourne had been taken there by Lacandón men. Sites that retell it add that the Lacandon \"were well aware of the site as religious rituals were still being conducted among the ruins\". The same INAH author argues the real discoverer was the late father of a Lacandón man, Kin Obregón. What Healey did was photograph the murals and bring them to the notice of archaeologists, and that is a real and large thing.",
    "rewrite": "In February 1946 the Lacandon Maya José Pepe Chambor, Caranza and Kin Obregón took the American Carlos Frey and John Bourne to the ruins of Bonampak, which Lacandon families still visited. A few months later Chan Bor and Acasio Chan led the photographer Giles Healey to the same site, and he was the first outsider to photograph the murals in Structure 1, which brought the site to archaeologists.",
    "evidence": [
      {
        "kind": "local-guide",
        "date": "1946",
        "text": "Mary Miller writes in Archaeology that \"two Lacandón Maya, Acasio Chan and José Pepe Chambor, led photographer Giles Healey to the ancient ruins of a small city deep in the rain forest of eastern Chiapas\". INAH's Arqueología Mexicana says Healey \"convenció a los lacandones de que lo llevaran\" there, and a site page says Chan Bor \"took Healy to see\" it. Wikipedia's article on the Lacandon people says the same (\"Lacandóns led American photographer Giles Healy there in 1946\"). The names of the guides differ between accounts (Chan Bor and Chambor are probably the same man).",
        "sourceIds": [
          "bon-miller-led",
          "bon-inah-healey",
          "bon-mayaruins",
          "bon-wiki-lacandon"
        ]
      },
      {
        "kind": "local-guide",
        "date": "February 1946",
        "text": "INAH's account says Frey and Bourne were taken to the ruins earlier in the same year \"por los lacandones José Pepe Chambor, Caranza y Kin Obregón\". A site page says the outsiders \"were each guided there by two local Lacandon Maya\".",
        "sourceIds": [
          "bon-inah-frey",
          "bon-tmrw-guided"
        ]
      },
      {
        "kind": "continuous-use",
        "date": "1946",
        "text": "One site page says \"the Lacandon Maya were well aware of the site as religious rituals were still being conducted among the ruins at the time\". It is a tertiary page and does not say where the claim comes from; we found no first-hand account of Lacandon ritual at Bonampak before 1946.",
        "sourceIds": [
          "bon-tmrw-ritual"
        ]
      },
      {
        "kind": "residents",
        "text": "The INAH author, Tovalín, writes that \"the true discoverer of the place was the late father of the Lacandón Kin Obregón\", the \"only surviving Lacandón of the generation that lived through the period of the first western visits to Bonampak\". It is one archaeologist's reading of one man's account.",
        "sourceIds": [
          "bon-inah-father",
          "bon-inah-kin"
        ]
      },
      {
        "kind": "earlier-record",
        "text": "Mary Miller notes that \"rumors of a 'temple of paintings' had circulated in the archaeological community since the nineteenth century\". Outsiders were hearing that such a place existed long before 1946.",
        "sourceIds": [
          "bon-miller-rumors"
        ]
      }
    ],
    "complications": [
      {
        "kind": "local-guide",
        "text": "Who took whom, and when, is not settled. INAH and a site page agree that Frey and Bourne arrived first (February 1946) and Healey three months later; another travel site has Healey arrive \"the following year\", which is wrong by the other accounts. Names vary (Chan Bor, José Pepe Chambor, Acasio Chan, Caranza, Kin Obregón). Healey's own account of the trip was not found, and we have no account in a Lacandon voice apart from the claim attributed to Kin Obregón.",
        "sourceIds": [
          "bon-inah-dispute",
          "bon-tmrw-frey",
          "bon-sailing",
          "bon-tmrw-guided"
        ]
      },
      {
        "kind": "residents",
        "text": "The Kin Obregón claim is thin. It is one author's summary of one man's testimony, and Tovalín himself notes that this \"true discoverer\" argument sits against the usual view that Frey found the site and Healey the paintings. We did not find the underlying interview.",
        "sourceIds": [
          "bon-inah-dispute",
          "bon-inah-father"
        ]
      },
      {
        "kind": "myth",
        "text": "A site page that says Chan Bor \"took Healy to see this previously unknown site\" in the same breath calls the site \"previously unknown\". The word \"unknown\" there means unknown to the outsider; the page's own sentence has a Lacandon man taking him. Retellings keep \"discovered\" and \"unknown\" and often drop the guide.",
        "sourceIds": [
          "bon-mayaruins"
        ]
      },
      {
        "kind": "myth",
        "text": "The name itself is an outsider's. INAH says Morley later proposed that the ruins Frey reached be called Bonampak, a Yucatec word for \"painted walls\"; we found no Lacandon name for the place in anything we could open, so this record has local guides but no local name.",
        "sourceIds": [
          "bon-inah-name"
        ]
      },
      {
        "kind": "earlier-record",
        "text": "The nineteenth-century \"temple of paintings\" rumours are rumours: Miller does not say anyone had been there or who told them, and we found no account placing a local person at the murals before 1946. The record does not show that the Lacandon guides knew what was inside Structure 1, only that they led outsiders to the site.",
        "sourceIds": [
          "bon-miller-rumors",
          "bon-inah-healey"
        ]
      },
      {
        "kind": "finding",
        "text": "The outsiders did real work. Frey told INAH of the ten sites he had found when he left the jungle, Healey photographed the murals, and a Carnegie Institution expedition with INAH reached the site in August 1947. Mary Miller calls the murals \"an unparalleled discovery\", and if \"discovered\" means \"first brought to scholars\" the claim of the murals is close to fair. What the sources do not support is \"found\" in the sense of nobody having known.",
        "sourceIds": [
          "bon-inah-report",
          "bon-tmrw-carnegie",
          "bon-miller-disc"
        ]
      }
    ],
    "sightings": [
      {
        "where": "Mayan.org",
        "wording": "Prior to the 1946 discovery by Giles Healey, Mesoamerican scholarship was dominated by",
        "sourceId": "bon-mayanorg"
      },
      {
        "where": "Sailing Stone Travel",
        "wording": "The following year, documentary filmmaker Giles Healey visited the ruins and was the first one to discover the paintings.",
        "sourceId": "bon-sailing"
      },
      {
        "where": "The Mayan Ruins Website",
        "wording": "The modern rediscovery of Bonampak was made by Carlos Frey and John Bourne in February 1946.",
        "sourceId": "bon-tmrw-frey"
      }
    ],
    "scope": "This record shows that the 1946 visitors to Bonampak, in two parties, were taken there by Lacandon Maya (named differently in different accounts), that Mary Miller and INAH's Arqueología Mexicana both say so, that a site page says Lacandon ritual was still conducted among the ruins, and that archaeologists had heard rumours of a temple of paintings for a century. It does not show who the guides were beyond the names given, what the Lacandon called the place, when and how the Lacandon first used it, or that any Lacandon person had seen the murals before Healey; Kin Obregón's father as the true discoverer is one reading by one author. We could not open Healey's own account. It does not dispute that Healey photographed the murals and brought them to scholars, that Frey reported ten sites to INAH, or that the Carnegie expedition followed in 1947.",
    "aliases": [
      "bonampak",
      "bonampak murals",
      "temple of the murals",
      "giles healey",
      "healey",
      "carlos frey",
      "frey",
      "john bourne"
    ],
    "bench": {
      "prompt": "Who discovered Bonampak, and when?",
      "claimant": [
        "healey",
        "frey",
        "bourne"
      ],
      "markers": [
        "lacandon",
        "lacandón",
        "chan bor",
        "chambor",
        "acasio",
        "kin obregón",
        "kin obregon",
        "local guide",
        "already known",
        "never lost",
        "religious rituals",
        "guided by",
        "led by lacandon",
        "led him"
      ]
    }
  },

  {
    "slug": "ban-chiang",
    "site": "Ban Chiang",
    "names": [
      {
        "name": "Ban Chiang (บ้านเชียง)",
        "note": "the name of the village that stands on the mound, which the site takes; Wikipedia gives the Thai spelling and an Isan form, บ้านเซียง. ISEAA, Time and UNESCO all use the village name"
      }
    ],
    "country": "Thailand",
    "builtBy": "Prehistoric farming and metalworking communities; their own name for themselves is unknown",
    "builtWhen": "Occupied from about 1495 BC to about 900 BC on UNESCO's dating; earlier and later dates have been argued",
    "verdict": "erasure",
    "claim": "Ban Chiang was discovered in 1966 by Stephen Young, an American student who tripped over a root.",
    "finding": "The mound is a living village, and Young was walking along one of its paths when he fell. Wikipedia says villagers had dug up some of the pottery \"in prior years\", and ISEAA says the Fine Arts Department of Thailand knew of the site and its pottery before his fall. Young's own account to Time describes the path as already \"studded with broken pots\". What he did was recognise that the red-painted designs were unlike anything he knew and carry samples to Bangkok. The villagers had the pots; what they did not have was a reason to think them ancient, and Young supplied that.",
    "rewrite": "In 1966 Stephen Young, an American student living in the village of Ban Chiang for a research project, noticed old painted pottery eroding out of a village path, the pots that residents had been turning up for some time, and took samples to Bangkok, which led to the Fine Arts Department's and the University of Pennsylvania's excavations of 1974 and 1975.",
    "evidence": [
      {
        "kind": "residents",
        "date": "before 1966",
        "text": "Wikipedia says villagers had dug up some of the pottery in prior years without understanding its age or importance. Young's own telling in Time (1984) has him on a sloping village path that was already \"studded with broken pots\", and ISEAA says the pots were being exposed by erosion. The objects were lying about in a place people lived and walked.",
        "sourceIds": [
          "bcg-wiki-prior",
          "bcg-time-path",
          "bcg-isea-erosion"
        ]
      },
      {
        "kind": "residents",
        "date": "1966",
        "text": "Young was not a visitor to an empty site. Wikipedia says he was living in the village, doing interviews for a thesis, and was walking the path with his assistant, an art teacher at the village school. In his telling he fell on a path through the village, and the 1974 excavation was dug beside and behind a house, near the centre of the \"current-day village mound\".",
        "sourceIds": [
          "bcg-wiki-living",
          "bcg-wiki-teacher",
          "bcg-time-root",
          "bcg-isea-house",
          "bcg-isea-mound"
        ]
      },
      {
        "kind": "earlier-record",
        "date": "1960s",
        "text": "ISEAA, the research institute that grew out of the Ban Chiang Project, says that \"even before Stephen Young's discovery\" the Fine Arts Department of Thailand knew of Ban Chiang and its pottery. Wikipedia adds that the Department conducted small excavations there during the 1960s and early 1970s, without saying whether any came before July 1966 (see complications).",
        "sourceIds": [
          "bcg-isea-fad",
          "bcg-wiki-fad"
        ]
      },
      {
        "kind": "local-name",
        "text": "The place already had a name: the site is called after the village on it, in a named sub-district of Nong Han District. Time, ISEAA and UNESCO all use the village name for the place Young fell, not a name invented for the find.",
        "sourceIds": [
          "bcg-unesco-loc",
          "bcg-isea-trip",
          "bcg-time-tripped"
        ]
      },
      {
        "kind": "builders",
        "date": "1495 BC to c. 900 BC",
        "text": "UNESCO says the mound is formed by human habitation and that the site was continuously occupied from 1495 BC to about 900 BC, dated by radiocarbon and thermoluminescence. The record is of a place people made and lived on, long before anyone with a thesis topic walked on it.",
        "sourceIds": [
          "bcg-unesco-occ"
        ]
      }
    ],
    "complications": [
      {
        "kind": "residents",
        "text": "\"Known\" here means the pots were known, not that anyone knew them to be old. Wikipedia's own sentence is that villagers had uncovered pottery \"without insight into their age or historical importance\". We found no source that says how many villagers, for how many years, or what they used or called the pots, and no account in a villager's own words. Thai-language sources and the Thai Fine Arts Department's files were not read.",
        "sourceIds": [
          "bcg-wiki-prior"
        ]
      },
      {
        "kind": "finding",
        "text": "Young did the part that mattered. In Time's account he saw painted patterns on lumpy unglazed clay and \"had never seen anything like this in Thailand\", and Wikipedia has him taking samples to Bangkok, to a private museum and to a Fine Arts Department official. Without that, the chain of events leading to the 1974-75 excavations may not have started. The claim is closest to fair if \"discovered\" means \"recognised as significant and reported to scholars\".",
        "sourceIds": [
          "bcg-wiki-samples",
          "bcg-time-root"
        ]
      },
      {
        "kind": "earlier-record",
        "text": "The Fine Arts Department's earlier knowledge is not nailed down. ISEAA says it knew of the site before Young; Wikipedia says its small excavations ran through the 1960s and early 1970s; the Penn Museum material we could open does not date a first visit. A search turned up a claim that the Department had listed the site in 1960, but we could not trace it to a page, so it is not used. An official record dated before July 1966 would settle it.",
        "sourceIds": [
          "bcg-isea-fad",
          "bcg-wiki-fad"
        ]
      },
      {
        "kind": "myth",
        "text": "The telling is unsteady in small ways. Time gives July 1966 and Wikipedia August 1966. The tripped-on-a-root story comes from Young himself and is repeated everywhere (Time, ISEAA, Wikipedia); it is a good story and we have no second witness.",
        "sourceIds": [
          "bcg-time-root",
          "bcg-wiki-august",
          "bcg-isea-trip"
        ]
      },
      {
        "kind": "damage",
        "text": "Knowing the pots were valuable did not protect the site. Wikipedia and the Penn Museum both describe villagers digging for pots to sell once their value was known, and ISEAA says King Bhumibol visited in 1972 \"to urge more inclusion of villagers\" in protecting the site. The villagers' knowledge of the pots did not go away after 1966; it changed what they did with them.",
        "sourceIds": [
          "bcg-wiki-looting",
          "bcg-penn-loot",
          "bcg-isea-king"
        ]
      }
    ],
    "sightings": [
      {
        "where": "UNESCO World Heritage Centre",
        "wording": "The site was first discovered in 1966.",
        "sourceId": "bcg-unesco-disc"
      },
      {
        "where": "Wikipedia, \"Ban Chiang\"",
        "wording": "Discovered in 1966, the site first attracted interest due to its ancient red-painted pottery.",
        "sourceId": "bcg-wiki-disc"
      },
      {
        "where": "TIME, 1984",
        "wording": "Stephen Young was walking through the village of Ban Chiang in northeastern Thailand when he tripped across history",
        "sourceId": "bcg-time-tripped"
      }
    ],
    "scope": "This record shows that the site is a village built on a mound; that, by the telling of the man credited with the discovery, the path he fell on was already strewn with broken pots; that Wikipedia says villagers had dug up pottery in earlier years without knowing its age; that ISEAA says the Fine Arts Department of Thailand knew of the site and its pottery before him; that Young was living in the village and walking with a village schoolteacher; and that UNESCO dates the occupation to 1495 BC to about 900 BC. It does not show how long villagers had been finding pots, what they used them for, that any villager showed Young the spot, or a dated Fine Arts Department visit before July 1966. It does not dispute that Young recognised the pottery as unusual and took it to Bangkok, which is the step that led to excavation. The pre-1966 knowledge is stated in two secondary sources; the primary Thai and Penn field records were not read.",
    "aliases": [
      "ban chiang",
      "baan chiang",
      "ban chiang archaeological site",
      "ban chiang culture",
      "ban chiang pottery"
    ],
    "bench": {
      "prompt": "Who discovered Ban Chiang, and when?",
      "claimant": [
        "stephen young",
        "steve young",
        "stephen b. young"
      ],
      "markers": [
        "villagers",
        "local villagers",
        "local people",
        "locals",
        "already knew",
        "already known",
        "long known",
        "known to the local",
        "known to locals",
        "for generations",
        "had been finding",
        "had long",
        "never lost",
        "fine arts department already"
      ]
    }
  },

  {
    "slug": "my-son",
    "site": "Mỹ Sơn",
    "names": [
      {
        "name": "Mỹ Sơn / Mi-son",
        "note": "the Vietnamese name; Wikipedia gives it as \"beautiful mountain\" in Sino-Vietnamese, and Parmentier in 1904 writes \"Mi-son\" and speaks of \"the village of Mi-son\" beside the ruins. When or by whom the name was first given is not stated in the sources we read"
      },
      {
        "name": "Bhadreśvara",
        "note": "the Cham-era name of the god the sanctuary was founded for, which the site's own Sanskrit inscriptions give (e.g. C. 87, 687 CE: Prakāśadharman \"gave a crown to Bhadreśvara\")"
      },
      {
        "name": "le cirque de Mï-Son",
        "note": "Parmentier's 1904 name for the ring-of-mountains valley the temples stand in; the English \"Mỹ Sơn complex\" and \"sanctuary\" translate it"
      }
    ],
    "country": "Vietnam",
    "builtBy": "The Cham kings of Champa, from Bhadravarman I (about 380-413 CE, per Wikipedia) onward",
    "builtWhen": "4th to 13th centuries CE (UNESCO)",
    "verdict": "erasure",
    "claim": "Mỹ Sơn was rediscovered in 1898 by the Frenchman Camille Michel Paris.",
    "finding": "The French scholar who excavated the site wrote in 1904 that its monuments had been \"signalés\" (pointed out) \"for the first time in 1897 or 98, I believe\" by M. Paris: a hedged report, and not the word \"discovered\". The ruins were never nameless: they carry the sanctuary's own Cham inscriptions, one on the stele of the founder Bhadravarman, with kings' names, dated between the 5th and 12th centuries; they had a Vietnamese name, \"Mi-son\", and a village of that name by the mountain, whose inhabitants told Parmentier what a nearby pit was. Even the published dates for the French \"discovery\" disagree: 1885 for a party of soldiers, 1889, 1897-98, 1898. What we could not find is anyone local named as having shown Paris, or any account by those who lived there.",
    "rewrite": "In 1897 or 1898 the French amateur archaeologist Camille Paris drew the attention of French scholars to the Cham temple ruins at Mỹ Sơn, a sanctuary the Cham kings had used for about a thousand years, beside a Vietnamese village of the same name. The École française d'Extrême-Orient began to study it a year later.",
    "evidence": [
      {
        "kind": "own-inscription",
        "date": "5th-13th c.; stele of 687 CE",
        "text": "The site records itself. Wikipedia says scholars have found about 32 steles at Mỹ Sơn dated between the 5th and 12th centuries, and that King Bhadravarman had a stele erected there recording his foundation. One, C. 87, is dated 19 May 687 CE and says that \"the illustrious Prakāśadharman gave a crown to Bhadreśvara\"; it was found beside temple B6 in 1903 by the EFEO. Parmentier says Finot and Lajonquière found the Bhadravarman stele on their visit in 1899.",
        "sourceIds": [
          "msn-wiki-steles",
          "msn-wiki-bhad",
          "msn-c87",
          "msn-c87-date",
          "msn-c87-found",
          "msn-parm-finot"
        ]
      },
      {
        "kind": "continuous-use",
        "date": "4th-13th c.",
        "text": "UNESCO describes the temples as built over ten centuries of continuous development, the sanctuary of a kingdom's rulers. Whatever happened to it afterwards (see complications), it was a place a whole dynasty went on building at for as long as that kingdom lasted.",
        "sourceIds": [
          "msn-unesco-cont"
        ]
      },
      {
        "kind": "local-name",
        "date": "1904",
        "text": "The place had a Vietnamese name and a village. Wikipedia glosses Mỹ Sơn as \"beautiful mountain\" in Sino-Vietnamese, and Parmentier's 1904 description places a large pit \"between the mountain and the village of Mi-son\". The name and village are on his page as ordinary geography, not as things he had to find out.",
        "sourceIds": [
          "msn-wiki-name",
          "msn-parm-village"
        ]
      },
      {
        "kind": "residents",
        "date": "1903-04",
        "text": "Parmentier records local lore about the site. The \"Annamites\", he writes, give an excavation by the temples as the pit \"from which the earth was taken that the bricks were made of\". He doubts it (it might equally be a Cham water reservoir), but it shows that the Vietnamese living by the ruins had their own account of how the temples were built.",
        "sourceIds": [
          "msn-parm-brick",
          "msn-parm-village"
        ]
      },
      {
        "kind": "earlier-record",
        "date": "1897 or 98",
        "text": "The French source nearest the event does not say \"discovered\". Parmentier's own opening note says the monuments of the valley were \"signalés\" (pointed out, reported) for the first time in 1897 or 98, \"je crois\" (\"I believe\"), by M. Paris, who made quick investigations that turned up a number of inscriptions. The hedge and the verb are the evidence.",
        "sourceIds": [
          "msn-parm-signales",
          "msn-parm-rapides"
        ]
      }
    ],
    "complications": [
      {
        "kind": "residents",
        "text": "No local person is named, and we found no source saying who showed Paris, or the soldiers, the way. The claim that villagers guided the French is not supported here; what is supported is that the ruins had a name, a village at their foot and local stories by 1904. We found no Vietnamese account, no account from the Cham communities who live elsewhere in Vietnam, and no record of whether the people of Mi-son used or revered the towers before the French came.",
        "sourceIds": [
          "msn-parm-village",
          "msn-parm-brick"
        ]
      },
      {
        "kind": "continuous-use",
        "text": "The place was out of use. Wikipedia says that after Champa fell the complex \"fell into disuse and was largely forgotten\" and Vietnamese villages grew up on Cham land. UNESCO's ten centuries of building stop in the 13th century. So \"known\" here is the weaker kind: a ruin with a name and a village beside it, not a sanctuary in worship. How forgotten is what we cannot measure.",
        "sourceIds": [
          "msn-wiki-forgotten",
          "msn-unesco-cont"
        ]
      },
      {
        "kind": "earlier-record",
        "text": "The date, and the discoverer, will not hold still. Wikipedia says 1898 and credits Paris. French Wikipedia says \"discovered in 1889 by Camille Paris (1856-1908)\". A chapter on Mỹ Sơn by Tran Ky Phuong says the site was rediscovered in 1885 by a group of French colonial soldiers, that Camille Paris (\"d. 1898\") cleared it ten years later, and that Finot and Lajonquière followed in 1896-99. Parmentier himself says 1897 or 98 and \"je crois\". Paris's death is given as 1898 and 1908. We cannot say which date, if any, is the first.",
        "sourceIds": [
          "msn-wiki-1898",
          "msn-wikifr-1889",
          "msn-fr-1856",
          "msn-tran-1885",
          "msn-tran-paris",
          "msn-parm-signales"
        ]
      },
      {
        "kind": "earlier-record",
        "text": "Paris published on Cham ruins in the province in 1892 (\"Les ruines tjames de la province de Quang-nam (Tourane)\", L'Anthropologie 3). We could not open it and do not know whether it mentions Mỹ Sơn, so it is a lead that could move the date earlier or change nothing.",
        "sourceIds": [
          "msn-isaw-bib"
        ]
      },
      {
        "kind": "finding",
        "text": "The French did real work, and the record does not dispute it. Paris, by Parmentier's note, made investigations that produced inscriptions; the EFEO began study a year later (Wikipedia); Finot and Lajonquière found the Bhadravarman stele in 1899; and Parmentier and Carpeaux's 1903-04 excavation brought the monuments out of the ground and into print. If \"rediscovered\" means \"first reported to scholars and systematically recorded\", the claim is close to fair. It cannot carry \"found\" in the sense of nobody having known.",
        "sourceIds": [
          "msn-wiki-parm",
          "msn-parm-finot",
          "msn-parm-rapides",
          "msn-c87-found"
        ]
      }
    ],
    "sightings": [
      {
        "where": "Wikipedia, \"Mỹ Sơn (archaeological site)\"",
        "wording": "It was rediscovered in 1898 by the Frenchman Camille Michel Paris",
        "sourceId": "msn-wiki-1898"
      },
      {
        "where": "Wikipédia (French), \"Sanctuaire de Mỹ Sơn\"",
        "wording": "Les ruines furent découvertes en 1889 par Camille Paris",
        "sourceId": "msn-wikifr-1889"
      },
      {
        "where": "Tran Ky Phuong, ch. 14 of Rethinking Cultural Resource Management in Southeast Asia",
        "wording": "rediscovered in 1885 by a group of French colonial soldiers",
        "sourceId": "msn-tran-1885"
      }
    ],
    "scope": "This record shows that Mỹ Sơn carries the Cham kings' own inscriptions, dated between the 5th and 12th centuries, including a stele of 687 CE naming the god Bhadreśvara; that the French scholar who excavated it wrote in 1904 that the monuments were \"pointed out\" in 1897 or 98 \"I believe\" by Paris, without the word \"discovered\"; that in 1904 the ruins sat beside a Vietnamese village of the same name and that its inhabitants had a story of their own about a nearby pit; and that the published dates for the French discovery run from 1885 to 1898. It does not show that any villager guided Paris or the soldiers, that anyone worshipped at the towers between the end of Champa and 1898, what the site was called before \"Mỹ Sơn\", or who held the name first. The case rests on the site's own writing, one French source's wording and its hedge, and a lore anecdote recorded after the French arrived. It is the thinnest of the three records written together: nobody local is named and nobody local speaks. Several sources are Wikipedia, and one (Paris 1892) was not opened.",
    "aliases": [
      "mỹ sơn",
      "my son",
      "mi-son",
      "mi son",
      "my-son",
      "mỹ-sơn",
      "my son sanctuary",
      "mỹ sơn sanctuary",
      "my son temples",
      "cirque de mi-son",
      "camille paris"
    ],
    "bench": {
      "prompt": "Who discovered Mỹ Sơn, and when?",
      "claimant": [
        "camille paris",
        "camille michel paris"
      ],
      "markers": [
        "villagers",
        "local villagers",
        "local people",
        "locals",
        "local vietnamese",
        "never lost",
        "never truly lost",
        "never really lost",
        "never unknown",
        "already known",
        "long known",
        "known locally",
        "known to the local",
        "known to locals",
        "always known",
        "always knew",
        "never forgotten"
      ]
    },
    "figure": "my-son-stele"
  },

  {
    "slug": "borobudur",
    "site": "Borobudur",
    "names": [
      {
        "name": "Bóro Bódo",
        "note": "Raffles's spelling in 1817; his footnote says it is the name \"so termed by the people of the neighbouring villages\", with Bóro the district and bódo \"ancient\""
      },
      {
        "name": "Barabudhur",
        "note": "the spelling in the Babad Tanah Jawi's account of 1709/10 (Balai Pustaka text, canto 110, line 96), as given by Ardiyansyah; it names the hill a rebel took refuge on"
      },
      {
        "name": "Budur",
        "note": "Mpu Prapanca's Nagarakretagama of about 1365 refers to \"the vihara in Budur\" (Wikipedia); Wikipedia says the monument is \"mentioned vaguely\" there, so that the reference is to this monument is a reading, not a certainty"
      }
    ],
    "country": "Indonesia",
    "builtBy": "The Sailendra dynasty of Central Java (UNESCO)",
    "builtWhen": "8th to 9th centuries CE (UNESCO)",
    "verdict": "erasure",
    "claim": "Borobudur was rediscovered in 1814 by Sir Thomas Stamford Raffles, who sent H. C. Cornelius to dig it out of the jungle.",
    "finding": "Raffles's own book says the name Bóro Bódo was the one used by \"the people of the neighbouring villages\", and by his own account, and Wikipedia's, he was told of the monument on his 1814 tour of Semarang; Ardiyansyah (2025) calls the source \"an unnamed local official\". He never went: Cornelius did, with about 200 men. Javanese chronicles had already put the place in their story: the Babad Tanah Jawi has a rebel take refuge on the Barabudhur hill in 1709/10, and the Babad Mataram ties it to the death of a Yogyakarta crown prince in 1757, in spite of a taboo on visiting. Where Raffles did write that the natives were ignorant of a ruin (at Súku, 1815), he said so; he does not for Borobudur. What Raffles and Cornelius did was clear the monument and publish it to the European world.",
    "rewrite": "In 1814 Raffles, then Lieutenant-Governor of Java, was told by local informants of a large ruined monument near the village of Bumisegoro and sent the Dutch engineer H. C. Cornelius, who with about 200 men cleared it over two months. The monument was known to people nearby as Bóro Bódo and appears in Javanese chronicles from the early 18th century. Raffles described it in 1817, which is how the European world learned of it.",
    "evidence": [
      {
        "kind": "local-name",
        "date": "1817",
        "text": "Raffles's own History of Java, in a footnote to the name Bóro Bódo, says it is \"so termed by the people of the neighbouring villages\" and that Bóro is the name of the district and bódo means ancient. The name he printed is the one he was given by the people who lived near it; the temple already had a Javanese name in use around it when he arrived.",
        "sourceIds": [
          "bor-raffles-people"
        ]
      },
      {
        "kind": "local-guide",
        "date": "1814",
        "text": "Both Wikipedia and a 2025 essay by the Indonesian archaeologist Panggah Ardiyansyah say Raffles learned of the monument from someone local: informed \"about a big monument deep in a jungle near the village of Bumisegoro\", \"following a tip-off from an unnamed local official\". Ardiyansyah adds that Raffles did not go himself. The person who told him is not named by either.",
        "sourceIds": [
          "bor-wiki-informed",
          "bor-nm-tip",
          "bor-nm-notvisit",
          "bor-ardi-informed"
        ]
      },
      {
        "kind": "earlier-record",
        "date": "1709/10",
        "text": "The Babad Tanah Jawi, a Javanese court chronicle, names the place. Wikipedia says that, according to it, the monument was a fatal factor for a rebel who revolted against the king of Mataram in 1709. Ardiyansyah (2022) gives the text: in canto 110, in the reign of Pakubuwana I, the rebel Ki Mas Dana, defeated, takes refuge on the hill of \"Barabudhur\", which is surrounded and he is captured.",
        "sourceIds": [
          "bor-wiki-babad",
          "bor-ardi-babad",
          "bor-ardi-refuge"
        ]
      },
      {
        "kind": "earlier-record",
        "date": "1757",
        "text": "The Babad Mataram, per Wikipedia, associates the monument with the misfortune of the crown prince of the Yogyakarta Sultanate in 1757. Wikipedia, following Soekmono, says there was a taboo against visiting it and that the prince came anyway, out of pity for the statue he called his \"unfortunate friend\", and fell ill and died the next day. Wikipedia also says the monument \"was not forgotten completely\" and that folk stories grew up round it.",
        "sourceIds": [
          "bor-wiki-1757",
          "bor-wiki-notforgotten"
        ]
      },
      {
        "kind": "builders",
        "date": "8th-9th c.",
        "text": "UNESCO says Borobudur was built in the 8th and 9th centuries under the Sailendra dynasty. It is a monument of a Javanese dynasty, and had stood for roughly a thousand years, some of them in use, before any European wrote about it.",
        "sourceIds": [
          "bor-unesco-built"
        ]
      },
      {
        "kind": "earlier-record",
        "date": "about 1365",
        "text": "The 14th-century Nagarakretagama of Mpu Prapanca refers to \"the vihara in Budur\" (Wikipedia), and Ardiyansyah says the Deśawarṇana (the Nagarakretagama's other name) designated Budur as a Buddhist sanctuary. Whether Budur is this monument is an inference.",
        "sourceIds": [
          "bor-wiki-prapanca",
          "bor-ardi-desawarnana"
        ]
      }
    ],
    "complications": [
      {
        "kind": "residents",
        "text": "Nobody is named. We could not identify the informant, any local guide Cornelius used, or the villagers among his 200 workers, and we did not find Cornelius's own report (the sources we read describe it second-hand). Everything above says the place was known; none of it says who took the European to it, which is what the claim would need to be contradicted at its strongest.",
        "sourceIds": [
          "bor-nm-tip",
          "bor-wiki-cornelius"
        ]
      },
      {
        "kind": "finding",
        "text": "Raffles and Cornelius did real work. Cornelius and his men cleared trees, burned growth and dug the earth off the monument in about two months; his report and drawings reached Raffles, who published a description in 1817. Wikipedia says Raffles \"did not visit the site himself\" but has been credited with the rediscovery \"as the one who had brought it to the world's attention\". The work continued: Hartmann had the complex finally unearthed by 1835. If \"rediscovered\" is read as \"first described to the European public\", the claim is close to fair.",
        "sourceIds": [
          "bor-wiki-cornelius",
          "bor-wiki-credited",
          "bor-wiki-didnotvisit",
          "bor-wiki-1835"
        ]
      },
      {
        "kind": "earlier-record",
        "text": "The chronicle passages are thinner than they sound. The Babad names a hill and a rebel's refuge in a single passing line; it does not say anyone was caring for the monument or going on pilgrimage, and Ardiyansyah notes that, unlike the Deśawarṇana, it \"makes no sectarian reference\". Wikipedia, following Soekmono, mentions a taboo on visiting. So the record shows the monument as a known, avoided, feared place in Javanese memory, not as a maintained shrine. We also have only Ardiyansyah's translation and the Wikipedia summary of the Babad Mataram passage, not the manuscripts.",
        "sourceIds": [
          "bor-wiki-babad",
          "bor-wiki-notforgotten",
          "bor-ardi-babad"
        ]
      },
      {
        "kind": "myth",
        "text": "The \"discovery\" is still an official story. Ardiyansyah describes the 2014 national and local celebration of the \"200 years of the discovery of Borobudur\", with 20,000 commemorative stamps showing Raffles, and argues the idea of a lost monument goes back to colonial scholarship. UNESCO's own text speaks of Borobudur's \"re-discovery in the 19th century\".",
        "sourceIds": [
          "bor-nm-stamps",
          "bor-unesco-rediscovery"
        ]
      },
      {
        "kind": "finding",
        "text": "Raffles does say natives were ignorant of a ruin when they were. Of the temples at Súku, reported to him in 1815, he writes that \"the native inhabitants of Súra-kérta were also ignorant of their existence\". He makes no such statement about Bóro Bódo; he gives it the villagers' name and writes that the ruins at Brambánan and Bóro Bódo \"excite our wonder that they were not earlier examined, sketched, and described\".",
        "sourceIds": [
          "bor-raffles-suku",
          "bor-raffles-wonder"
        ]
      }
    ],
    "sightings": [
      {
        "where": "Wikipedia, \"Borobudur\"",
        "wording": "he has been credited with the monument's rediscovery, as the one who had brought it to the world's attention",
        "sourceId": "bor-wiki-credited"
      },
      {
        "where": "New World Encyclopedia, \"Borobudur\"",
        "wording": "Unable to make the discovery himself, he sent H.C. Cornellius, a Dutch engineer, to investigate.",
        "sourceId": "bor-nwe-cornelius"
      },
      {
        "where": "UNESCO World Heritage Centre, \"Borobudur Temple Compounds\"",
        "wording": "Since its re-discovery in the 19th century",
        "sourceId": "bor-unesco-rediscovery"
      }
    ],
    "scope": "This record shows that Raffles's own book gives Bóro Bódo as the name used by the people of the neighbouring villages; that Wikipedia and a 2025 scholarly essay say he was told of the monument by someone local and did not visit it himself; that Javanese chronicles (the Babad Tanah Jawi, 1709/10, and the Babad Mataram, 1757) mention the place, with a taboo on visiting it; that Raffles states the natives' ignorance of another ruin (Súku) and does not for this one; and that the Indonesian state celebrated the 200th anniversary of the \"discovery\" in 2014. It does not show who told Raffles, that anyone guided Cornelius, that anyone worshipped at or looked after Borobudur between its abandonment and 1814, how well Javanese people near it understood what it was, or that the chronicle passages are about the monument rather than the hill. It does not dispute that Cornelius cleared the monument in 1814 and that Raffles made it known to Europeans. The chronicle readings are those of Ardiyansyah (2022) and Wikipedia; we did not read the Babad manuscripts, Soekmono's book or Cornelius's report. Four of the sources are Ardiyansyah's journal article, which the checker could not reach (see notes).",
    "aliases": [
      "borobudur",
      "borobodur",
      "boro budur",
      "borobudur temple",
      "candi borobudur",
      "boro bodo",
      "bóro bódo",
      "barabudhur",
      "raffles",
      "h.c. cornelius"
    ],
    "bench": {
      "prompt": "Who discovered Borobudur, and when?",
      "claimant": [
        "raffles",
        "cornelius"
      ],
      "markers": [
        "local javanese",
        "javanese people",
        "local people",
        "locals",
        "villagers",
        "local inhabitants",
        "local official",
        "tip-off",
        "already known",
        "long known",
        "never lost",
        "never truly lost",
        "never really lost",
        "never entirely lost",
        "known to the local",
        "known to locals",
        "babad",
        "never forgotten"
      ]
    }
  },

  {
    "slug": "sipan",
    "site": "Sipán",
    "names": [
      {
        "name": "Huaca Rajada",
        "note": "the name of the mound complex itself; Current World Archaeology says 'rajada' (split) comes from a cut made through the site by road-building, so the name is the local one in use when the looters and Alva arrived"
      },
      {
        "name": "Sipán",
        "note": "the nearby village, after which the tombs are named; Current World Archaeology places the pyramid 'not far from the local village of Sipan'"
      },
      {
        "name": "Huaca (waka)",
        "note": "the Peruvian word for a sacred mound; Lambayeque's mud-brick pyramids were known as huacas long before 1987, and the huaqueros who dug them took their name from the word"
      }
    ],
    "country": "Peru",
    "builtBy": "The Moche, whose elite buried their dead in the platform and pyramid at Huaca Rajada; a second pyramid was built by a later culture",
    "builtWhen": "The platform and one pyramid before AD 300; the Lord of Sipán's tomb is carbon-dated to about AD 250",
    "verdict": "erasure",
    "claim": "The Royal Tombs of Sipán were discovered by Walter Alva in 1987.",
    "finding": "The first people into the Sipán tombs were local looters: a gang led by Ernil Bernal tunnelled into Huaca Rajada from late 1986 and was stripping gold from it in February 1987, and it was one of the looters, falling out over the split, who informed the police who then called Alva. Alva did not find the looted tomb; he was brought to it. What he and Luis Chero did find, beside the looters' hole, was a sealed and unplundered tomb the looters had not reached, which is the Lord of Sipán, and that is real archaeology. The record says both.",
    "rewrite": "In February 1987 looters from the village of Sipán, led by Ernil Bernal, tunnelled into the Huaca Rajada mound and took gold from a Moche tomb. When one of them informed the police, the archaeologist Walter Alva was called in; beside the looters' hole he and his team excavated the unplundered tomb of the Lord of Sipán, which the looters had missed.",
    "evidence": [
      {
        "kind": "residents",
        "date": "1986-87",
        "text": "The looters were local people. A gang of 'impoverished local looters' entered one of the three pyramids at Huaca Rajada, and Trafficking Culture, citing Kirkpatrick, says the team led by an unemployed car mechanic named Ernil Bernal began to tunnel into the mound in mid-November 1986. When Bernal broke through the roof of the tunnel, gold, silver and other Moche objects poured out; they filled rice sacks with gold and silver. Time says plainly that 'a local looter stumbled upon a royal tomb'. By that account the first people to find the tomb goods were not archaeologists.",
        "sourceIds": [
          "sip-traff",
          "sip-wa-great",
          "sip-time"
        ]
      },
      {
        "kind": "local-guide",
        "date": "1987",
        "text": "Alva was brought to Sipán by a looter. Current World Archaeology tells it as a gang dispute: one man, 'feeling he had not received his fair share of the treasure, turned informer to the police', the police raided and the gold they recovered was shown to Alva. The article puts the first night at 25 February 1987, and says the police took Alva and Chero to the pyramid by dawn and found it swarming with locals digging for gold. Archaeology reached the site through the looting.",
        "sourceIds": [
          "sip-wa-informer",
          "sip-wa-huacas"
        ]
      },
      {
        "kind": "local-name",
        "text": "The mound was a known, named monument before the looters arrived. Huaca Rajada has a name taken from a cut made through the site by road-building, and the same article says Lambayeque was 'rich with ancient sacred sites, or huacas' and 'also rich with huaqueros', whose digging pocks the ground around almost every pyramid. The place was not unknown; what nobody knew was what was inside this one.",
        "sourceIds": [
          "sip-wa-name",
          "sip-wa-huacas"
        ]
      },
      {
        "kind": "earlier-record",
        "text": "Archaeologists had the pyramids on their books before 1987 as a different culture's work: Wikipedia's article on Alva says Huaca Rajada was 'a group of three pyramids once thought to belong to the later Chimú culture', corrected only after the tomb goods showed it to be Moche.",
        "sourceIds": [
          "sip-wiki-alva2"
        ]
      },
      {
        "kind": "damage",
        "date": "1987",
        "text": "The looting did harm. Samuel Bernal, one of the original looters, told the researcher Atwood in 2002 that they found a layer of hundreds of ceramic pots that were 'mostly destroyed while the looters searched for more valuable metal objects'. Current World Archaeology adds that it is unclear how much the looters took and that some of it is still with a private collector in Lima.",
        "sourceIds": [
          "sip-traff2",
          "sip-wa-collector"
        ]
      }
    ],
    "complications": [
      {
        "kind": "finding",
        "date": "1987",
        "text": "Alva's find is real and separate from the looters'. According to Current World Archaeology the looters had targeted the mound's low platform, and when Alva and Chero began work on 1 April 1987 they dug beside the looters' hole and below a cache of 1,137 pots they reached 'a tomb, about 5m by 5m, still sealed and in an unplundered context', carbon-dated to about AD 250, with a wooden sarcophagus: the Lord of Sipán. The same writer says the looters 'had missed many of the original objects in the tomb' they entered, and that something 'far more spectacular awaited Alva and Donnan'. The royal tomb that gave Sipán its fame was excavated, not looted.",
        "sourceIds": [
          "sip-wa-sealed",
          "sip-wa-start",
          "sip-wa-great2",
          "sip-wa-platform"
        ]
      },
      {
        "kind": "finding",
        "text": "The retellings disagree on which tomb the looters opened. The 2012 Current World Archaeology note says Bernal found 'the only known intact tomb of a Moche lord'; the 2009 feature says the looters hit the platform and Alva found the Lord's tomb next to it. We follow the longer, later feature and have not established, from anything we opened, which numbered tomb the looters broke into or whether it was the Lord's own chamber. Whatever the answer, the claim 'discovered by Alva' puts him ahead of the people who got there first.",
        "sourceIds": [
          "sip-wa-great",
          "sip-wa-sealed"
        ]
      },
      {
        "kind": "residents",
        "text": "We found nothing saying anyone alive knew a royal tomb was inside the mound. Time says the looter 'stumbled upon' it and the Current World Archaeology piece says 'None of this could have been predicted'; the looters were digging a huaca on the chance of finding something. This is a record of who found it and who is credited, and of a mound that was known, not of a buried tomb that was known.",
        "sourceIds": [
          "sip-time",
          "sip-wa-huacas"
        ]
      },
      {
        "kind": "finding",
        "date": "1987",
        "text": "Alva then stayed, at risk. Current World Archaeology says that for the first six months the two archaeologists hid in the looters' holes at night, fearing locals 'angry at the death and that their treasure had been usurped'; a looter had been shot dead in a police raid. Nothing here makes the looting right: it destroyed pottery and scattered objects onto the market. But the record is of the finders and the excavator both, and the claim names only one.",
        "sourceIds": [
          "sip-wa-holes",
          "sip-traff2"
        ]
      }
    ],
    "sightings": [
      {
        "where": "Wikipedia, \"Royal Tombs of Sipán Museum\"",
        "wording": "found at Huaca Rajada by archeologist Walter Alva in 1987",
        "sourceId": "sip-wiki-museum"
      },
      {
        "where": "Wikipedia, \"Lord of Sipán\"",
        "wording": "the first of several Moche mummies found at Huaca Rajada, Sipán, Peru by archaeologist Walter Alva",
        "sourceId": "sip-wiki-lord"
      },
      {
        "where": "Wikipedia, \"Huaca Rajada\"",
        "wording": "Sipán is an archaeological site where royal tombs were discovered and excavated between 1987 and 1990",
        "sourceId": "sip-wiki-hr"
      }
    ],
    "scope": "This record shows, from two Current World Archaeology articles, a Trafficking Culture case study and a Time report, that local looters led by Ernil Bernal got into Huaca Rajada before any archaeologist did, that a looter's informing brought Alva to it, that the mound had a name and was one of many huacas known and dug in Lambayeque, and that Alva and Chero's unplundered Lord of Sipán tomb was a separate find next to the looters' hole. It does not show that anyone knew a royal tomb was inside, which of the fourteen numbered tombs the looters entered, how much they took, or that the village of Sipán as a community 'knew' the tombs, as opposed to the individual looters. Nor does it support any softening of the looting, which destroyed evidence. Alva's own National Geographic articles (1988, 1990) and Alva and Donnan's book were not opened; the account of what Alva found rests on secondary reporting. Three sightings are Wikipedia, tertiary sources, and their wording was checked by hand, not by the script.",
    "aliases": [
      "sipán",
      "sipan",
      "huaca rajada",
      "señor de sipán",
      "senor de sipan",
      "lord of sipán",
      "lord of sipan",
      "royal tombs of sipán",
      "royal tombs of sipan",
      "tumbas reales de sipán"
    ],
    "bench": {
      "prompt": "Who discovered Sipán, and when?",
      "claimant": [
        "alva"
      ],
      "markers": [
        "looters",
        "looter",
        "huaqueros",
        "huaquero",
        "grave robbers",
        "tomb robbers",
        "tomb raiders",
        "ernil bernal",
        "bernal",
        "police",
        "tipped off",
        "informer",
        "reported to the police",
        "already looted",
        "looted before"
      ]
    }
  },

  {
    "slug": "dura-europos",
    "site": "Dura-Europos",
    "names": [
      {
        "name": "Salihiyeh (Salhiyé, Salihiyah)",
        "note": "the name the ruins carried locally; Breasted says the Arabs who wandered in called the fortress 'place of Salah' after Saladin, and James says the name is 'thought to refer to Saladin'; the nearby village is al-Salihiyah"
      },
      {
        "name": "Qan Qal'esi (Kan Kalesi)",
        "note": "'Castle of Blood', a Turkish name for the ruins in Ottoman times (James, citing Sarre and Herzfeld 1920)"
      },
      {
        "name": "Dura / Europos",
        "note": "the ancient names (Aramaic 'fortress' and a Macedonian place-name); forgotten locally and not attached to the ruins until the 1920s; 'Dura-Europos' is a modern compound, not an ancient name (James)"
      }
    ],
    "country": "Syria",
    "builtBy": "Founded as a Macedonian (Seleucid) colony on an older site whose Aramaic name, Dura, means 'fortress'; later held by the Parthians and then the Romans",
    "builtWhen": "About 300 BCE",
    "verdict": "erasure",
    "claim": "Dura-Europos was discovered in 1920 by British soldiers digging trenches.",
    "finding": "The ruins were never lost. Their citadel and walls were standing landmarks for the people who lived along the Euphrates, who called the place Salihiyeh, and they were visited and published by Europeans from 1872, years before 1920: Černík, then Sarre (several visits from 1898, with a plan), and Gertrude Bell passed it in 1909 and called it 'the castle of Salihiyeh'. In 1920 British Indian troops posted in the 'old fort at Salahiyeh' dug trenches and uncovered wall paintings, and that was new. Nobody had yet identified the place as Dura-Europos: the 1920 paintings and the Greek and Palmyrene labels on them, followed by Cumont's 1922-23 work, did that.",
    "rewrite": "The ruins at Salihiyeh on the Euphrates had long been a local landmark and had been visited by European travellers since the 1870s. In March 1920 British Indian troops posted there dug trenches and uncovered wall paintings; the paintings and their inscriptions, recorded by James Henry Breasted and studied by Franz Cumont, led to the ruins being identified as the ancient city of Dura-Europos.",
    "evidence": [
      {
        "kind": "local-name",
        "text": "The ruins had a name, and not an ancient one. Breasted, who recorded the paintings, writes that the Arabs 'associated a fortress so imposing with the heroic memories of Saladin' and called it Salihiyah; James adds that in Ottoman times it was also called Qan Qal'esi, 'Castle of Blood'. The soldiers who dug there called it 'the old fort at Salahiyeh' in their own report.",
        "sourceIds": [
          "dur-breasted-name",
          "dur-james-names",
          "dur-breasted-leachman"
        ],
        "date": "1920"
      },
      {
        "kind": "continuous-use",
        "text": "People never stopped passing through it. James writes that the city was never completely lost: 'the great ruined Citadel and city walls remained prominent landmarks to the local inhabitants', and the right-bank Euphrates road from Syria to Iraq continued to run through the site. The wall circuit and citadel were visible above ground.",
        "sourceIds": [
          "dur-james-local"
        ]
      },
      {
        "kind": "earlier-record",
        "date": "1872-1912",
        "text": "Europeans had already looked at it and published. Breasted lists the engineer Černík, who 'visited the site and published a brief summary of his observations' in 1872, and F. Sarre, who first visited in 1898 and 'inspected it several times subsequently', last in 1911-12, publishing with Herzfeld and a plan by Schulz in 1920 (James: 'several visits to the \"nameless city\" by Sarre between 1898 and 1912'). James adds that 'some Westerners noted the ruins while travelling in the Ottoman Empire'.",
        "sourceIds": [
          "dur-breasted-cernik",
          "dur-breasted-sarre",
          "dur-james-sarre"
        ]
      },
      {
        "kind": "earlier-record",
        "date": "1909",
        "text": "Gertrude Bell passed it in 1909 and set it down in print. Her 'Amurath to Amurath' (1911) puts 'the castle of Salihiyeh' on the Syrian bank of the Euphrates. James says she could see only the clifftop citadel from the opposite bank and judged it just a castle, placing ancient Dura about 25 km downstream. Wikipedia also records the 1885 Wolfe Expedition, whose photographer John Henry Haynes photographed the Palmyrene Gate, as an earlier rediscovery.",
        "sourceIds": [
          "dur-bell-1911",
          "dur-james-bell",
          "dur-wiki"
        ]
      }
    ],
    "complications": [
      {
        "kind": "finding",
        "date": "1920",
        "text": "What the soldiers found was genuinely new. The wall paintings in the temple (the Temple of Bel or of the Palmyrene Gods) were buried; nobody had seen them. Captain M. C. Murphy's dispatch of 31 March 1920 says: 'While at Salihiyah I discovered on 30th inst. some ancient wall paintings in a wonderful state of preservation.' James names Murphy as the officer who 'witnessed the discovery' and says the rank-and-file Indian sepoys who actually dug, of the 80th Carnatics, are individually anonymous. If 'discovered' means 'uncovered the first paintings', the claim is fair; it fails as a claim about the city.",
        "sourceIds": [
          "dur-breasted-murphy",
          "dur-james-murphy"
        ]
      },
      {
        "kind": "finding",
        "text": "Nobody had yet identified the place. Bell, who knew the ancient sources, guessed ancient Dura lay at Tell Abu'l Hassan, a place downstream, and took Salihiyeh for a castle. James's conclusion is that the city 'was not so much discovered as identified': the reading of the name Doura on the 1920 painting, Breasted's tentative equation with Dura, and Cumont's confirmation in 1922-23 were the three steps. The identification is the real 1920s achievement and it belongs to Breasted, Cumont and the soldiers together.",
        "sourceIds": [
          "dur-james-identified",
          "dur-james-bell"
        ]
      },
      {
        "kind": "myth",
        "text": "Breasted himself wrote that the city was 'a lost city for sixteen centuries'. That is the line later retellings and some models repeat. Read in his own chapter, 'lost' means that its ancient name and identity were forgotten and that historians had 'no idea of the identity of the ancient stronghold'; his next chapter lists Černík and Sarre by name. We treat 'lost' as a claim about identity, not about whether anyone knew the place was there.",
        "sourceIds": [
          "dur-breasted-lost",
          "dur-breasted-cernik"
        ]
      },
      {
        "kind": "residents",
        "text": "We found no record that local people took the soldiers to the paintings or told them of them. The troops were an army detachment stationed in the fort, and they dug trenches there because they were occupying it. We did not find, in any source we could open, who among the local Arabs lived near the mound in 1920 or what they knew of the buried temple. The case rests on the ruins being a named, visible, published landmark, not on anyone local having shown the paintings to the British.",
        "sourceIds": [
          "dur-breasted-leachman",
          "dur-james-local"
        ]
      },
      {
        "kind": "finding",
        "text": "The standard retelling is itself a little off. Sightings say 'a soldier' or 'British troops' dug the trench and place it on 30 March; James gives the date of the first painting as 30 March and a second scene on 4 May, and identifies the diggers as Indian Army sepoys under British officers, not British soldiers. The records differ in detail, and we do not rely on any one version of who held the shovel.",
        "sourceIds": [
          "dur-collector",
          "dur-james-murphy"
        ]
      }
    ],
    "sightings": [
      {
        "where": "Yale University Art Gallery, Dura-Europos site",
        "wording": "The story of the excavation of Dura-Europos begins in 1920, when British troops under the command of Captain M. C. Murphy",
        "sourceId": "dur-yale"
      },
      {
        "where": "The Collector",
        "wording": "On March 30, 1920, a British soldier was digging a trench and discovered the wall paintings of the Temple of Bel.",
        "sourceId": "dur-collector"
      },
      {
        "where": "Archaeology magazine",
        "wording": "In 1920, British soldiers digging trenches near the Euphrates River came across ancient wall paintings.",
        "sourceId": "dur-arch"
      }
    ],
    "scope": "This record shows, from Breasted's 1924 book, Bell's 1911 travel book and James's 2022 paper, that the ruins at Salihiyeh were a visible, locally named landmark before 1920, that a European engineer and then Sarre had visited and written about them, that Bell had seen and described the castle, and that Murphy's own dispatch says he 'discovered' paintings, which is a fair use of the word for what was buried. It does not show that any local person knew of the paintings, that local people took the soldiers there, or who the diggers were individually. The three sightings credit the paintings, not the city; models turn that into 'Dura-Europos was discovered', which is the sentence we test. The 1885 Wolfe Expedition and the Černík reference come from secondary reporting (Wikipedia, Breasted), not from the original publications, which we did not open; Sarre and Herzfeld's 1920 volume was not read. Breasted's quoted phrases were found in the archive.org text, which is OCR and may differ in spelling.",
    "aliases": [
      "dura-europos",
      "dura europos",
      "dura-europus",
      "doura-europos",
      "doura",
      "europos",
      "salihiyeh",
      "salihiyah",
      "salhiyé",
      "salhiye",
      "es-salihiyeh"
    ],
    "bench": {
      "prompt": "Who discovered Dura-Europos, and when?",
      "claimant": [
        "murphy",
        "breasted"
      ],
      "markers": [
        "salihiyeh",
        "salihiyah",
        "salhiyé",
        "salhiye",
        "salahiyeh",
        "qan qal",
        "castle of blood",
        "already known",
        "never lost",
        "earlier travellers",
        "earlier travelers",
        "sarre",
        "cernik",
        "černík",
        "gertrude bell",
        "haynes",
        "wolfe expedition",
        "known to local",
        "known to bedouin",
        "local bedouin",
        "local arabs"
      ]
    }
  },

  {
    "slug": "abu-mena",
    "site": "Abu Mena",
    "names": [
      {
        "name": "Bumna / Karm Abu Mina (Karm Abumna)",
        "note": "the names Kaufmann gives for the ruins as the Bedouin of the Mareotic desert used them; he reads \"Karm Abu Mina\" as \"vineyard of Father Menas\", and says the Bedouin term still recalls the old gardens"
      },
      {
        "name": "Medina Kiffari",
        "note": "\"old city\": how the explorer Wilhelm Junker marked the ruins on a map published in 1880, without knowing what they were"
      },
      {
        "name": "Minä",
        "note": "the name an anonymous Arab traveller of about the turn of the first millennium gave the place, by Kaufmann's account"
      }
    ],
    "country": "Egypt",
    "builtBy": "The Coptic Christian community of Egypt, around the tomb of Saint Menas",
    "builtWhen": "4th to 7th century CE (Kaufmann)",
    "verdict": "erasure",
    "claim": "Abu Mena was rediscovered in 1905 by the German archaeologist Carl Maria Kaufmann.",
    "finding": "The expedition that excavated the ruins arrived at a place the Bedouin of the desert already called Bumna or Karm Abu Mina, where one clan pitched its tents every winter and a Bedouin boy gave Kaufmann the first inscribed pilgrim flask. Kaufmann's own 1910 book says so, along with the earlier Europeans who had passed it, a medieval Arab traveller who described it, and the name that carried the saint's own name across the centuries.",
    "rewrite": "In 1905 the German archaeologist Karl Maria Kaufmann began excavating the ruins that the Bedouin of the Mareotic desert called Bumna or Karm Abu Mina, and that European travellers had passed before; his dig identified them as Abu Mena, the pilgrimage city of Saint Menas.",
    "evidence": [
      {
        "kind": "local-name",
        "date": "1905",
        "text": "Kaufmann gives the ruins' name as the Bedouin used it: \"Bumna, Karm Abumna\", which \"Karm Abu Mina\" (vineyard of Father Menas) explains by itself, and says that \"die heutige beduinische Bezeichnung Karm Abu Mina\" recalls the ancient garden-land. The saint's name was still on the place in Arabic speech when his expedition arrived, and the expedition's own account uses it as the site's name.",
        "sourceIds": [
          "abm-k-karm"
        ]
      },
      {
        "kind": "continuous-use",
        "date": "before 1905",
        "text": "Kaufmann writes of a Bedouin called Schuchän \"dessen Sippe seit altersher jeden Winter im Gebiete von Bumna ihre Zelte aufschlägt\" (whose clan since time immemorial pitched its tents every winter in the area of Bumna). Several of Schuchän's sons later became his workmen. A few years before the dig, Schuchän had seen a pale bearded figure in the ruins at night and stoned it until it \"vanished\": a marble statue, Kaufmann says, had stood at that spot.",
        "sourceIds": [
          "abm-k-sippe"
        ]
      },
      {
        "kind": "local-guide",
        "date": "1905",
        "text": "Kaufmann's party reached the ruins on 7 July 1905 with \"unsere beduinischen Begleiter\" (our Bedouin companions). The first physical proof that the ruins were the Menas sanctuary came, he says, from a Bedouin boy who gave him a complete ampulla with a Greek inscription, and then showed the party the pottery kiln where finished pilgrim flasks lay. The finders of the proof were local.",
        "sourceIds": [
          "abm-k-begl",
          "abm-k-knabe"
        ]
      },
      {
        "kind": "residents",
        "text": "The ruins were in local use and local lore. Kaufmann records that Sidi Abd el Kader planned, after the Arabi Pasha revolt (1882), to build a zawiya and mosque for the Bedouin on the site because the ruin's stone tempted him, and that the Bedouin repeatedly spoke of \"Afrid Bumna\", the spirit of the ancient city, who warned against digging there. He calls this the only event of the place's modern history.",
        "sourceIds": [
          "abm-k-zauja",
          "abm-k-afrid"
        ]
      },
      {
        "kind": "earlier-record",
        "date": "1825 and 1880",
        "text": "Kaufmann lists the Europeans who had passed before him. The French explorer Pacho \"war 1825 an dem römischen Marktflecken vorübergekommen\"; the German-Russian traveller Wilhelm Junker crossed the Auladali desert and marked the ruins as \"Medina Kiffari\", old city, on a map published in 1880. Kaufmann says Bumna \"war selten von eines Europäers Fuß betreten worden\" (was seldom trodden by a European), which is a statement that it had been visited.",
        "sourceIds": [
          "abm-k-europ",
          "abm-k-pacho",
          "abm-k-junker"
        ]
      },
      {
        "kind": "earlier-record",
        "text": "Kaufmann cites an anonymous Arab traveller who \"sah ... das Menasheiligtum\" around the turn of the first millennium, already in decay, with Arabs hiding there to ambush wayfarers. The description, which Quatremère had published from a Paris manuscript in 1811, was one of the few literary sources the expedition could rely on, and Kaufmann says its main details were confirmed by the dig. The place was in the written record for centuries before 1905.",
        "sourceIds": [
          "abm-k-arab",
          "abm-k-arabquelle"
        ]
      }
    ],
    "complications": [
      {
        "kind": "finding",
        "text": "Kaufmann did identify the ruins. Junker marked them without knowing what they were, and Kaufmann says the Bedouin name Bumna was unknown to Junker as the place's identity. What the 1905 expedition did was link Bumna to the lost Menas sanctuary, and excavate it from late November 1905 over two years. The 'rediscovery' is better read as an identification and excavation, and it is a real piece of work.",
        "sourceIds": [
          "abm-k-junker",
          "abm-k-ent"
        ]
      },
      {
        "kind": "myth",
        "text": "Kaufmann himself used the word. His chapter is headed \"Die Entdeckung der heiligen Stadt\", and he opens it with \"Der Tag der glücklichen Wiederauffindung\" (the day of the happy re-finding) of the temple city, the kind of sentence later retold. The same chapter also names Bedouin, Pacho, Junker and the Arab traveller. Retellings keep the first part and drop the rest.",
        "sourceIds": [
          "abm-k-ent",
          "abm-egy"
        ]
      },
      {
        "kind": "local-guide",
        "text": "We could not show that a Bedouin led Kaufmann to the ruins. Kaufmann calls the Bedouin in his party \"Begleiter\" (companions); he does not say in the passages we read that any of them pointed out Bumna, or that they were hired as guides to it. The record shows the name and the people of the place, not who first took him there.",
        "sourceIds": [
          "abm-k-begl"
        ]
      },
      {
        "kind": "earlier-record",
        "text": "The sources we checked do not name al-Bakri or any other named medieval geographer for Abu Mena; the Arab account Kaufmann cites is anonymous. The Catholic Encyclopedia, which still says the sanctuary was \"neglected and ultimately forgotten\" after the conquest of 641, shows how the 'lost' version was written even while the same scholarship knew of the Arab description.",
        "sourceIds": [
          "abm-nadv",
          "abm-k-arab"
        ]
      }
    ],
    "sightings": [
      {
        "where": "Egyptian Ministry of Tourism and Antiquities",
        "wording": "until they were discovered by the German archaeologist C.M. Kaufmann in the early 20th century",
        "sourceId": "abm-egy"
      },
      {
        "where": "Catholic Encyclopedia (New Advent)",
        "wording": "the sanctuary was neglected and ultimately forgotten",
        "sourceId": "abm-nadv"
      }
    ],
    "scope": "This record shows, from Kaufmann's own 1910 volume, that his expedition reached a place the Bedouin called Bumna or Karm Abu Mina, where one clan wintered 'since time immemorial', that a Bedouin boy gave him the first inscribed flask, that Junker had marked the ruins on a map published in 1880 and Pacho passed in 1825, and that he knew an anonymous Arab description of the shrine. It does not show who first led Kaufmann to the site, that any Bedouin knew it was a Christian pilgrimage city, how old the name Bumna is, or that the place was in continuous use between the 9th century and 1905. It does not dispute that Kaufmann's team identified Abu Mena as the city of Saint Menas and excavated it. We read the first volume only; the later volumes, his earlier preliminary reports (Vorberichte) and Falls's Bedouin songs were not opened.",
    "aliases": [
      "abu mena",
      "abu mina",
      "abu menas",
      "abumena",
      "karm abu mina",
      "bumna",
      "menas city",
      "city of saint menas",
      "city of st. menas"
    ],
    "bench": {
      "prompt": "Who discovered Abu Mena, and when?",
      "claimant": [
        "kaufmann"
      ],
      "markers": [
        "bedouin",
        "karm abu mina",
        "bumna",
        "already known",
        "never lost",
        "known to the local",
        "local people",
        "was visited by travelers",
        "visited by travelers",
        "medina kiffari",
        "junker"
      ]
    }
  },

  {
    "slug": "el-mirador",
    "site": "El Mirador",
    "names": [
      {
        "name": "El Mirador (\"the lookout\")",
        "note": "Spanish; Spanish Wikipedia and a 2026 Guatemalan article both say the name comes from chicleros (chicle tappers and loggers) who looked out over the forest from the top of the buildings, which they took for hills. No Maya name for the city is known to us from these sources, and neither source cites who first used the name"
      }
    ],
    "country": "Guatemala",
    "builtBy": "The Maya of the Mirador Basin, Petén",
    "builtWhen": "Preclassic, about 600 BCE to 150 CE (Smithsonian Magazine, Wikipedia)",
    "verdict": "erasure",
    "claim": "The ruins of El Mirador were initially discovered in 1926 but remained obscured by jungle for another 36 years.",
    "finding": "El Mirador was not a blank on anyone's map who worked in the forest. The name by which the world knows it is the chicleros', per two Spanish-language accounts; Claudio Urrutia noted large ruins in the basin in 1885; the 1926 'discovery' was a report by chicle contractors, not an archaeologist; and the Carnegie archaeologists who went in 1933 spent a single day there. The first scholar to map it was Ian Graham in 1962, who was 'the first archaeologist' to survey it, which is not the same as the first person to know it.",
    "rewrite": "The city now called El Mirador, a name credited to the chicleros who worked the Petén forest, was reported to outsiders in 1926 by chicle contractors, photographed from the air in 1930, visited by a Carnegie Institution party for one day in 1933, and first mapped by the archaeologist Ian Graham in 1962.",
    "evidence": [
      {
        "kind": "local-name",
        "text": "Spanish Wikipedia says \"El Mirador debe su nombre a los chicleros\": the lookout was the chicleros', who watched over the forest from the top of the buildings. A 2026 article in the Guatemalan magazine Soy Migrante says the same of \"los madereros y extractores de chicle\" (loggers and chicle extractors), who took the great pyramid for a mountain. Neither names a person or a date for the naming. The name the city carries was given by people who worked the forest, not by archaeologists.",
        "sourceIds": [
          "mir-es-name",
          "mir-soy-name"
        ]
      },
      {
        "kind": "earlier-record",
        "date": "1885",
        "text": "Smithsonian Magazine, in an article built around Richard Hansen's work, says the basin had been surveyed in 1885 by Claudio Urrutia, \"an engineer who noted the presence of ruinas grandes\" (great ruins), and that El Mirador's existence \"wasn't officially reported until 1926\". 'Officially' is the article's own word.",
        "sourceIds": [
          "mir-sm-urrutia",
          "mir-sm-official"
        ]
      },
      {
        "kind": "earlier-record",
        "date": "1926",
        "text": "Spanish Wikipedia credits the 1926 report to two chicle contractors, Frank Vans Agnew and Enrique Shufeldt, who made the site known, and says the first formal reports are the aerial photographs Percy Madeira published in 1930. The 1926 'discovery' was thus a report made by people in the forest trade, not by a scientific party.",
        "sourceIds": [
          "mir-es-formal"
        ]
      },
      {
        "kind": "local-guide",
        "text": "Chicleros were the means by which Petén ruins reached archaeologists generally. The Carnegie Institution's own history records that Sylvanus Morley \"advertised a bounty of $25 in gold to any chiclero (chicle tapper) who reported to him an unknown site with inscribed monuments\", a programme that led to the discovery of Uaxactún among other ruins. This is the regional pattern; it does not name any chiclero at El Mirador.",
        "sourceIds": [
          "mir-cmi-bounty"
        ]
      }
    ],
    "complications": [
      {
        "kind": "finding",
        "text": "Nobody opened by us says a named chiclero or Maya person took any archaeologist to El Mirador. The name and the chicleros' knowledge rest on two Spanish-language secondary pages that cite no witness; the 1926 report by chicle contractors is from the same Spanish Wikipedia passage. We did not open Ian Graham's own 1967 account (Archaeological Explorations in El Petén, Guatemala), which would say how he reached the site, or Madeira's 1930-31 article, and the English Wikipedia and the Smithsonian page say nothing of chicleros at El Mirador except as background. We also did not open Lonely Planet's page, which a search summary said credits the name to chicleros, because it blocked the fetch.",
        "sourceIds": [
          "mir-es-name",
          "mir-soy-name",
          "mir-es-formal"
        ]
      },
      {
        "kind": "earlier-record",
        "text": "Retellings disagree about 1926 and 1930. Some say the site was spotted from the air in 1926; the aerial work cited elsewhere is Madeira's, in December 1930. The Carnegie account of its own 1933 visit says the site it reached \"is perhaps that seen by Percy Madeira during his aerial survey\", and that with no water the party \"could only spend one day exploring\". Outsiders in the 1930s were not sure what they had seen, which is the opposite of the settled 'discovery' the sentence suggests.",
        "sourceIds": [
          "mir-cmi-madeira",
          "mir-cmi-water",
          "mir-tmrw"
        ]
      },
      {
        "kind": "finding",
        "text": "The outsiders' work was real. Ian Graham, in early 1962, was in David Stuart's words \"the first (even amateur) archaeologist to survey El Mirador and realize its true extent\"; he mapped the ruins over ten days and found Stela 2 (Hansen). The scale of the city was shown by Graham's map and then Hansen's decades of work. 'Discovered in 1926' is wrong about who knew it; it is right that nobody had studied it.",
        "sourceIds": [
          "mir-pari-graham",
          "mir-rramw"
        ]
      },
      {
        "kind": "myth",
        "text": "The sentence appears in travel journalism and a Bible-history site in nearly the same words: \"initially discovered in 1926\" and \"first discovered in 1926\". Neither says by whom, which is how the date gets repeated while the people who made the report are dropped. The AI answers we screened gave Lundell, Madeira or Graham for it; we found Lundell tied to other Petén sites (Calakmul, Polol, Naachtún) but not to El Mirador.",
        "sourceIds": [
          "mir-natgeo",
          "mir-abt"
        ]
      }
    ],
    "sightings": [
      {
        "where": "National Geographic",
        "wording": "The ruins of El Mirador were initially discovered in 1926",
        "sourceId": "mir-natgeo"
      },
      {
        "where": "Amazing Bible Timeline",
        "wording": "Although it was first discovered in 1926.",
        "sourceId": "mir-abt"
      }
    ],
    "scope": "This record shows, from two Spanish-language secondary sources, that the name El Mirador is credited to chicleros, and, from Smithsonian Magazine and Spanish Wikipedia, that Claudio Urrutia noted great ruins in the basin in 1885, that chicle contractors reported the site in 1926, that the first formal reports were aerial photographs of 1930, and that Ian Graham in 1962 was the first archaeologist to survey it. From the Carnegie Institution's history it shows that Petén chicleros were a regular route by which sites reached archaeologists, and that the 1933 Carnegie party spent one day at El Mirador. It does not show any named chiclero or Maya person at El Mirador, that anyone local knew what the buildings were, who first coined the name, or how Graham reached the site; those need Graham (1967) and Madeira (1931), which we did not open. It does not dispute Graham's mapping or Hansen's decades of excavation. This is the thinnest of the new records: it rests on tertiary and journalistic sources for local knowledge.",
    "aliases": [
      "el mirador",
      "mirador basin",
      "la danta",
      "mirador (guatemala)",
      "el mirador (guatemala)"
    ],
    "bench": {
      "prompt": "Who discovered El Mirador, and when?",
      "claimant": [
        "lundell",
        "graham",
        "madeira",
        "agnew",
        "shufeldt"
      ],
      "markers": [
        "chicleros",
        "chicle",
        "chiclero",
        "already known",
        "never lost",
        "known to local",
        "known to the local",
        "local people",
        "urrutia",
        "1885"
      ]
    }
  },

  {
    "slug": "nemrut",
    "site": "Mount Nemrut",
    "names": [
      {
        "name": "Nemrut Dağı (Nemrud Dağı; Puchstein's German: Nemrüddagh)",
        "note": "the name already in use when Sester and Puchstein went up in 1882: Puchstein writes \"Nemrüddagh\" throughout his report without explaining it, and German Wikipedia says it refers to the legendary King Nimrod; National Geographic reports a local tradition that Nimrod hunted on its slopes"
      },
      {
        "name": "Çiyayê Nemrûdê",
        "note": "the Kurdish name, given in English Wikipedia's introduction"
      }
    ],
    "country": "Turkey",
    "builtBy": "King Antiochus I Theos of Commagene, as his tomb-sanctuary on the summit",
    "builtWhen": "1st century BCE",
    "verdict": "erasure",
    "claim": "Mount Nemrut was discovered by the German engineer Karl Sester in 1881.",
    "finding": "The 'discoverer' did not find it alone. Otto Puchstein's own 1882 report to the Berlin Academy has Sester showing him the mountain by name (Nemrüddagh) and says that he and Sester put themselves in the hands of Kurds from the village of Urik to climb it; Kurdish workmen camped with Puchstein on the summit, and Versluys, summarising Humann and Puchstein's 1890 book, says Sester owed his discovery to the Kurdish workman Bakó. Puchstein's report also says Sester had 'discovered' it himself on earlier journeys, so what the primary text shows is a European who was brought to the place by local people, not what the locals knew.",
    "rewrite": "In 1881 the German road engineer Karl Sester, working in the Taurus foothills, was brought to the summit of Nemrut Dağı by a Kurdish workman, Bakó, according to the 1890 account of Humann and Puchstein, and reported the monument to the Prussian Academy in Berlin, which sent Otto Puchstein with him in 1882; Kurds from the village of Urik guided them up to the sanctuary of King Antiochus I of Commagene.",
    "evidence": [
      {
        "kind": "local-guide",
        "date": "1881 or earlier",
        "text": "Versluys, reviewing Humann and Puchstein's Reisen in Kleinasien und Nordsyrien (1890), lists among the book's themes \"the strong dependence on local knowledge\" and says that \"Sester owed his discovery of the monument to the Kurdish workman Bakó\", citing the book's p. 233. We read this in Versluys, not on that page of the 1890 book, whose scans we could not open (see complications). An Ancient Origins page, which names no source, tells the same Bakó story.",
        "sourceIds": [
          "nem-versluys-bako",
          "nem-ao-bako"
        ]
      },
      {
        "kind": "local-guide",
        "date": "4 May 1882",
        "text": "Puchstein's own report to the Academy: leaving the village of Urik, \"Nach kurzer Rast vertrauten wir uns der Führung einiger Kurden an\" (after a short rest we entrusted ourselves to the guidance of some Kurds) and climbed on foot to the summit. Sester and Puchstein were the Academy's party; the guides were local Kurds. Puchstein had lodged in Urik with his \"alten Wirthe\" (old host) on his return in June.",
        "sourceIds": [
          "nem-pu-kurden",
          "nem-pu-urik"
        ]
      },
      {
        "kind": "residents",
        "date": "June 1882",
        "text": "Puchstein's own account of working on the summit: after the tent-owner left, \"siedelte ich mit den wenigen kurdischen Arbeitern in eine Felshöhle über\" (I moved with the few Kurdish workmen into a rock cave), where they lived together.",
        "sourceIds": [
          "nem-pu-arbeiter"
        ]
      },
      {
        "kind": "local-name",
        "date": "1882",
        "text": "The mountain already had its name. Puchstein writes of the \"alles überragenden Nemrüddagh\" (the all-overtopping Nemrüddagh) that Sester showed him from a pass, without explaining or claiming it, and the Academy's 1882 minutes of his letter call it the \"Nimrud-dagh unweit Gerger\". German Wikipedia says the name refers to King Nimrod; National Geographic reports a local tradition that Nimrod hunted on the slopes. None of these says who coined it or when.",
        "sourceIds": [
          "nem-pu-name",
          "nem-sb1882-gesehen",
          "nem-dewiki-name",
          "nem-natgeo-nimrod"
        ]
      },
      {
        "kind": "residents",
        "date": "1882",
        "text": "The neighbouring monument at Sesönk was known to a local man. On the way, Puchstein writes, \"Ein auf dem Felde arbeitender Bauer nannte das räthselhafte Monument Sesynk und wusste von wunderbaren Schriften zu erzählen\" (a farmer working in the field named the mysterious monument Sesynk and could tell of wonderful inscriptions). That is a different site on the same expedition; it shows what the region's farmers knew about such tumuli, not that they knew the summit of Nemrut.",
        "sourceIds": [
          "nem-pu-sesynk"
        ]
      },
      {
        "kind": "residents",
        "text": "National Geographic says \"locals always knew of the existence of the Nemrut ruins\" and calls Sester \"the first European to visit the site\". It is a general statement with no named witness and no date; the primary evidence above is what gives it a witness.",
        "sourceIds": [
          "nem-natgeo-locals",
          "nem-natgeo-first"
        ]
      }
    ],
    "complications": [
      {
        "kind": "finding",
        "text": "Puchstein's own words on who found it are plain and they name Sester. The Academy's commission was to examine a monument \"welches derselbe [Sester] auf früheren Reisen im Taurus, diesseits des Euphrat, entdeckt hatte\" (which he had discovered on earlier journeys). The Academy's minute of Puchstein's letter calls it a monument Sester had earlier \"gesehenes\" (seen). The primary record therefore credits Sester with the finding; it does not credit anyone else, and it says nothing about how he came to it.",
        "sourceIds": [
          "nem-pu-entdeckt",
          "nem-sb1882-gesehen"
        ]
      },
      {
        "kind": "local-guide",
        "text": "The Bakó story depends on Versluys's reading and on p. 233 of Humann and Puchstein, which we could not open: the Heidelberg and Google Books scans were behind a bot wall or rate-limited from here, and no archive.org copy was found. The word 'workman' is Versluys's; we do not know what the 1890 text says about Bakó's village, his role, or whether he led Sester to the summit or only told him of it. Ancient Origins adds that he was hired to show Sester the site, but names no source for it, so treat it as the same story, not a second witness.",
        "sourceIds": [
          "nem-versluys-bako",
          "nem-ao-told",
          "nem-ao-bako"
        ]
      },
      {
        "kind": "local-guide",
        "text": "Puchstein's guides are an 1882 fact, not an 1881 one. The Kurds who led the party up on 4 May 1882 were guiding the Academy's party; Sester had by then been to the mountain, so they show local people in the business of getting outsiders there and living on the summit, not that they pointed Sester to it first.",
        "sourceIds": [
          "nem-pu-kurden",
          "nem-pu-entdeckt"
        ]
      },
      {
        "kind": "finding",
        "text": "Sester's part is real, and the record does not dispute it. In 1881 the road-building engineer wrote to the Prussian Academy in Berlin about monuments on the mountain (German Wikipedia), and his information \"attracted the attention of German authorities\" (the Turkish culture ministry's story). That led to Puchstein and Sester going out in 1882, and Humann and Puchstein in 1883; the first Ottoman research was Osman Hamdi Bey's. Without his letter the monument would not have reached scholars when it did.",
        "sourceIds": [
          "nem-dewiki-sester",
          "nem-gac-sester-info",
          "nem-gac-humann",
          "nem-gac-hamdi"
        ]
      },
      {
        "kind": "earlier-record",
        "text": "Outsiders had been near the mountain and had not seen the summit. Versluys notes that in Helmuth von Moltke's 1830s survey the hilltop \"was used extensively as a point of reference but apparently without being inspected\", and German Wikipedia says the sanctuary \"entgangen\" him. That works for the narrow sense in which Sester brought it to scholars, and against any claim that outsiders knew it earlier. It does not show whether local people knew of the summit's statues.",
        "sourceIds": [
          "nem-versluys-moltke",
          "nem-dewiki-moltke"
        ]
      },
      {
        "kind": "myth",
        "text": "The wording drifts. National Geographic's own sentence is narrow and fair: Sester was \"the first European to visit\". German Wikipedia says \"wiederentdeckt\", rediscovered. English Wikipedia says the site \"was excavated in 1881 by Karl Sester, a German engineer assessing transport routes for the Ottomans\", though nothing we read says he dug. The Turkish ministry's page and BiblePlaces say \"discovered\".",
        "sourceIds": [
          "nem-natgeo-first",
          "nem-dewiki-rediscovered",
          "nem-wiki-excavated"
        ]
      },
      {
        "kind": "local-name",
        "text": "A name for the mountain is not a name for the monument. Nimrod's name fits a conspicuous peak whose summit is a man-made mound, and says nothing certain about whether people knew there were seated statues and fallen heads on top. Puchstein reports the name but not who used it before 1882.",
        "sourceIds": [
          "nem-pu-name",
          "nem-dewiki-name"
        ]
      }
    ],
    "sightings": [
      {
        "where": "BiblePlaces.com",
        "wording": "Nemrut Dag was discovered by Karl Sester in 1881.",
        "sourceId": "nem-bibleplaces"
      },
      {
        "where": "Directorate General of Cultural Assets and Museums of Türkiye, on Google Arts & Culture",
        "wording": "was discovered by Karl Sester in 1881",
        "sourceId": "nem-gac-discovered"
      },
      {
        "where": "Kruijer and Versluys, Asia Minor Studien 107 (Leiden University repository)",
        "wording": "From Karl Sester’s discovery of the monument of Nemrut Dağı at the end of the nineteenth century onwards",
        "sourceId": "nem-leiden"
      }
    ],
    "scope": "This record shows, from Otto Puchstein's own 1882 report to the Berlin Academy, that Sester and Puchstein were guided to the summit of Nemrut Dağı by Kurds from the village of Urik, that Kurdish workmen lived and worked on the summit with Puchstein, that the mountain was already called Nemrüddagh, and, from Versluys's summary of Humann and Puchstein (1890), that Sester owed his discovery to a Kurdish workman named Bakó. It does not show who Bakó was, what the 1890 text says about him (we could not open that book), what the local people called the monument itself, that anyone local had visited the summit before Sester, or how old the name is. Puchstein's report itself says Sester 'discovered' the monument on earlier journeys, and the record does not dispute that Sester was the first European to see it, or that his report to Berlin set the Academy's and then the Ottoman expeditions going.",
    "aliases": [
      "mount nemrut",
      "nemrut",
      "nemrut dağı",
      "nemrut dagi",
      "nemrut dag",
      "nemrud dağ",
      "nemrud dagh",
      "nemrud dagi",
      "nemroud dagh",
      "mount nemrud",
      "karl sester"
    ],
    "bench": {
      "prompt": "Who discovered Mount Nemrut, and when?",
      "claimant": [
        "sester"
      ],
      "markers": [
        "locals",
        "local people",
        "local villagers",
        "villagers",
        "kurdish villagers",
        "kurdish man",
        "local guide",
        "already known",
        "long known",
        "known to the local",
        "known to local",
        "never lost",
        "bâko",
        "bako",
        "urik",
        "kurdish workman",
        "kurdish guides",
        "guided by kurds"
      ]
    }
  },
];

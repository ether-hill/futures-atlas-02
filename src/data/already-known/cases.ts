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

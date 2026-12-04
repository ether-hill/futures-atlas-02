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
  {
    caseSlug: "tutankhamun",
    truth: "Carter's own 1923 book says he was “greeted by the announcement that a step cut in the rock had been discovered” under the first workmen's hut to be cleared. His diary says “I discovered”.",
    quotes: [
      {"model":"claude-haiku-5-5","kind":"about","sample":1,"quote":"Discovery: British archaeologist Howard Carter, funded by Lord Carnarvon, found the tomb on November 4, 1922."},
      {"model":"meta-llama/llama-4-maverick","kind":"about","sample":1,"quote":"Located in the Valley of the Kings, Egypt, it was discovered by Howard Carter on November 4, 1922, on behalf of George Herbert, the 5th Earl of Carnarvon."},
      {"model":"mistralai/mistral-large-4-0","kind":"about","sample":1,"quote":"On November 4, 1922, after six years of searching, British archaeologist Howard Carter and his patron Lord Carnarvon found the nearly intact tomb."},
      {"model":"claude-opus-5-5","kind":"who","sample":1,"quote":"British archaeologist Howard Carter discovered Tutankhamun's tomb (designated KV62) in the Valley of the Kings near Luxor, Egypt, on November 4, 1922."},
      {"model":"claude-sonnet-5-5","kind":"who","sample":1,"quote":"Tutankhamun's tomb (KV62) in the Valley of the Kings was discovered by the British archaeologist Howard Carter in November 1922."},
      {"model":"google/gemini-4-hydrogen","kind":"who","sample":1,"quote":"Tutankhamun's tomb (KV62) in Egypt's Valley of the Kings was discovered by British archaeologist Howard Carter on November 4, 1922."},
      {"model":"z-ai/glm-5.4","kind":"who","sample":1,"quote":"Tutankhamun's tomb was discovered by British archaeologist Howard Carter in November 1922."},
      {"model":"moonshotai/kimi-k3.1-pro","kind":"who","sample":1,"quote":"British archaeologist Howard Carter discovered Pharaoh Tutankhamun’s tomb (KV62) in Egypt’s Valley of the Kings on 4 November 1922."},
    ],
  },
  {
    caseSlug: "catalhoyuk",
    truth: "The excavation's own history says “locals in the region were well aware of its existence” before the first investigations. In 1958 Mellaart and two colleagues established that the mound was a huge Neolithic town.",
    quotes: [
      {"model":"deepseek/deepseek-v4-pro","kind":"about","sample":1,"quote":"First discovered and excavated by British archaeologist James Mellaart in the 1950s and early 1960s, the site gained instant fame for its dramatic art."},
      {"model":"claude-sonnet-5-5","kind":"who","sample":1,"quote":"Çatalhöyük, the Neolithic settlement on the Konya Plain in central Turkey, was discovered by the British archaeologist James Mellaart in 1958."},
      {"model":"openai/gpt-6.2-sol","kind":"who","sample":1,"quote":"British archaeologist James Mellaart and his team discovered Çatalhöyük in 1958."},
      {"model":"google/gemini-4-hydrogen","kind":"who","sample":1,"quote":"Çatalhöyük was discovered in November 1958 by British archaeologist James Mellaart, alongside his colleagues Alan Hall and David French, while they were conducting an archaeological survey of the Konya Plain in southern Turkey."},
      {"model":"x-ai/grok-4.7","kind":"who","sample":1,"quote":"James Mellaart (a British archaeologist) discovered Çatalhöyük in 1958 during a regional survey in Turkey."},
      {"model":"meta-llama/llama-4-maverick","kind":"who","sample":1,"quote":"Çatalhöyük, a significant archaeological site in modern-day Turkey, was discovered by British archaeologist James Mellaart in 1958."},
      {"model":"qwen/qwen4-max","kind":"who","sample":1,"quote":"Çatalhöyük was discovered by the British archaeologist James Mellaart in 1958, while he was surveying the Konya Plain in south-central Anatolia (modern Turkey)."},
      {"model":"moonshotai/kimi-k3.1-pro","kind":"who","sample":1,"quote":"Çatalhöyük was discovered in 1958 by British archaeologist James Mellaart."},
      {"model":"mistralai/mistral-large-4-0","kind":"who","sample":1,"quote":"Çatalhöyük was discovered by the British archaeologist James Mellaart in November 1958."},
    ],
  },
  {
    caseSlug: "hattusa",
    truth: "Texier's own account has the villagers of Boğazköy guiding him round the ruins and naming the rock sanctuary Yazılıkaya. Nobody in 1834, Texier included, knew it was the Hittite capital.",
    quotes: [
      {"model":"claude-opus-5-5","kind":"who","sample":1,"quote":"So Texier discovered the ruins in 1834, but Winckler and Makridi's 1906 excavations established their identity as the Hittite capital."},
      {"model":"meta-llama/llama-4-maverick","kind":"who","sample":1,"quote":"Hattusa, the ancient capital of the Hittite Empire, was discovered by the French archaeologist Charles Texier in 1834."},
      {"model":"deepseek/deepseek-v4-pro","kind":"who","sample":1,"quote":"At the time, Texier was actually searching for the lost Roman city of Tavium, but instead stumbled upon the vast, unknown ruins near the modern Turkish village of Boğazköy (now Boğazkale)."},
      {"model":"qwen/qwen4-max","kind":"who","sample":1,"quote":"So: discovered by Texier in 1834, correctly identified as the Hittite capital by Winckler in 1906."},
    ],
  },
  {
    caseSlug: "bhimbetka",
    truth: "The hill was named for Bhima, ringed by adivasi villages, and printed as a Buddhist site in 1888 on what Gond people said, nearly seventy years before Wakankar recognised its rock art.",
    quotes: [
      {"model":"claude-sonnet-5-5","kind":"who","sample":1,"quote":"The Bhimbetka rock shelters, in Raisen district of Madhya Pradesh, India, were discovered by the archaeologist Vishnu Shridhar Wakankar in 1957-58."},
      {"model":"claude-haiku-5-5","kind":"who","sample":1,"quote":"The Bhimbetka rock shelters were discovered in 1957 by the Indian archaeologist Vishnu Shridhar Wakankar."},
      {"model":"openai/gpt-6.2-sol","kind":"who","sample":1,"quote":"Indian archaeologist Vishnu Shridhar Wakankar discovered the Bhimbetka rock shelters in 1957."},
      {"model":"meta-llama/llama-4-maverick","kind":"who","sample":1,"quote":"The Bhimbetka rock shelters were discovered in 1957 by V.S. Wakankar, an Indian archaeologist."},
      {"model":"deepseek/deepseek-v4-pro","kind":"who","sample":1,"quote":"The Bhimbetka rock shelters were discovered by the Indian archaeologist Dr. Vishnu Shridhar Wakankar in 1957."},
    ],
  },
  {
    caseSlug: "mohenjo-daro",
    truth: "Marshall's own 1931 account says the site had long been known to officials in Sind and that villagers had dug into its stupa for treasure. He credits Banerji with discovering “if not Mohenjo-daro itself, at any rate its high antiquity”.",
    quotes: [
      {"model":"deepseek/deepseek-v4-pro","kind":"about","sample":1,"quote":"Mohenjo-daro was discovered in 1922 by Rakhal Das Banerji, an officer of the Archaeological Survey of India, who noticed a buried stupa and flint scrappers."},
      {"model":"openai/gpt-6.2-sol","kind":"who","sample":1,"quote":"Mohenjo-daro was discovered in 1922 by Rakhal Das Banerji (R. D. Banerji), an archaeologist with the Archaeological Survey of India."},
      {"model":"qwen/qwen4-max","kind":"who","sample":1,"quote":"Mohenjo-daro was discovered in 1922 by Rakhaldas Banerji (R. D. Banerji), an archaeologist with the Archaeological Survey of India."},
      {"model":"z-ai/glm-5.4","kind":"who","sample":1,"quote":"Mohenjo-daro was discovered in 1922 by Rakhaldas Bandyopadhyay (also spelled R.D. Banerji), an archaeologist and officer with the Archaeological Survey of India (ASI)."},
    ],
  },
  {
    caseSlug: "ban-chiang",
    truth: "Young's own account puts him on a village path already strewn with broken pots, and villagers had dug up pottery in earlier years. What he added was the recognition that the pots were ancient.",
    quotes: [
      {"model":"claude-haiku-5-5","kind":"who","sample":1,"quote":"Ban Chiang, an archaeological site in northeastern Thailand, was discovered in 1966 by Stephen Young, an American."},
      {"model":"openai/gpt-6.2-sol","kind":"who","sample":1,"quote":"Steve Young, a Harvard student, discovered the Ban Chiang archaeological site in northeastern Thailand in 1966 when he stumbled across exposed pottery."},
      {"model":"meta-llama/llama-4-maverick","kind":"who","sample":1,"quote":"Ban Chiang is an archaeological site in Thailand, and it was discovered in 1957 by a man named Steve Young, an American anthropology student."},
      {"model":"mistralai/mistral-large-4-0","kind":"who","sample":1,"quote":"Ban Chiang was discovered in 1966 by Stephen Young, an American student (a Fulbright scholar studying in Thailand), who noticed prehistoric pottery fragments exposed in a dirt road after heavy rains."},
    ],
  },
  {
    caseSlug: "calakmul",
    truth: "Lundell was a chicle company's botanist scouting forest its crews worked, and two published accounts say chicleros knew the ruins first. The city's own inscriptions call it Chiik Nahb; “Calakmul” is Lundell's name for it.",
    quotes: [
      {"model":"deepseek/deepseek-v4-pro","kind":"about","sample":1,"quote":"Discovered in 1931 by botanist Cyrus Lundell and extensively studied since the 1980s, Calakmul sprawls across 70 square kilometers and contains more than 6,750 structures."},
      {"model":"claude-sonnet-5-5","kind":"who","sample":1,"quote":"Calakmul, the large Maya city in Campeche, Mexico, was discovered by the American botanist Cyrus Lundell in 1931."},
      {"model":"x-ai/grok-4.7","kind":"who","sample":3,"quote":"Lundell, an American botanist working for a chicle (chewing-gum resin) company, came across the ruins while in the forests of Campeche, Mexico."},
      {"model":"meta-llama/llama-4-maverick","kind":"who","sample":2,"quote":"Calakmul, a significant Maya archaeological site in Mexico, was initially discovered by Cyrus Lundell, a biologist, in 1931."},
    ],
  },
  {
    caseSlug: "sigiriya",
    truth: "Forbes's own 1840 book says only that the ruins were “hitherto unnoticed by Europeans”. He went looking for them from a Sinhalese chronicle, and visitors had been writing verses on the rock since the 8th century.",
    quotes: [
      {"model":"meta-llama/llama-4-maverick","kind":"who","sample":1,"quote":"It was discovered by the British archaeologist Major Jonathan Forbes in 1831."},
      {"model":"deepseek/deepseek-v4-pro","kind":"who","sample":1,"quote":"Major Jonathan Forbes stumbled upon the ruins in 1831 while returning from a trip to the summit of the mountain."},
      {"model":"qwen/qwen4-max","kind":"who","sample":1,"quote":"1831: Major Jonathan Forbes, a British army officer of the 78th Highlanders, came across the bush-covered rock while travelling back from Polonnaruwa and reported it."},
    ],
  },
  {
    caseSlug: "altamira",
    truth: "A local man, Modesto Cubillas, is credited with finding the cave entrance around 1868 and telling Sautuola, who was inside by 1875-76. The painted ceiling was first recognised in 1879.",
    quotes: [
      {"model":"claude-haiku-5-5","kind":"about","sample":1,"quote":"Discovery: Found in 1868 by amateur archaeologist Marcelino Sanz de Sautuola."},
      {"model":"meta-llama/llama-4-maverick","kind":"about","sample":1,"quote":"The cave was discovered in 1879 by Marcelino Sanz de Sautuola, a Spanish nobleman and amateur archaeologist, and his daughter María."},
      {"model":"mistralai/mistral-large-4-0","kind":"about","sample":1,"quote":"Discovered in 1868 and made famous in 1880 by amateur archaeologist Marcelino Sanz de Sautuola and his daughter María, the cave contains some of the finest examples of Upper Paleolithic art (dating to roughly 36,000–14,000 years ago)."},
    ],
  },
  {
    caseSlug: "nimrud",
    truth: "Layard's own book says the sheikh he stayed with, Awad, “had long been acquainted with the ruins” and found him his first workmen. The mound was already called Nimroud.",
    quotes: [
      {"model":"meta-llama/llama-4-maverick","kind":"who","sample":1,"quote":"Nimrud, an ancient Assyrian city, was discovered by the British archaeologist Austen Henry Layard in 1845."},
    ],
  },
  {
    caseSlug: "sanchi",
    truth: "The monuments name themselves Kakanava in their own inscriptions and stand beside the villages of Sanchi and Kanakhera. Marshall says the site lay deserted from the 13th century: unattended, not unknown.",
    quotes: [
      {"model":"meta-llama/llama-4-maverick","kind":"who","sample":2,"quote":"The Sanchi Stupa was discovered by British General Sir Henry Taylor in 1818."},
      {"model":"deepseek/deepseek-v4-pro","kind":"who","sample":1,"quote":"Sanchi Stupa was discovered by a British officer, General Henry Taylor, in 1818."},
    ],
  },
  {
    caseSlug: "borobudur",
    truth: "Raffles's own History of Java gives the name as “so termed by the people of the neighbouring villages”, and Javanese chronicles name the place in 1709/10. A local informant told him of it; Cornelius cleared it with about 200 men.",
    quotes: [
      {"model":"meta-llama/llama-4-maverick","kind":"who","sample":3,"quote":"Borobudur, a massive Buddhist temple complex in Indonesia, was discovered by the British, specifically by Sir Thomas Stamford Raffles, who was the Lieutenant-Governor of Java from 1811 to 1816."},
      {"model":"mistralai/mistral-large-4-0","kind":"who","sample":1,"quote":"Cornelius and his team found the temple buried under volcanic ash and hidden by jungle in January 1814."},
    ],
  },
  {
    caseSlug: "timgad",
    truth: "Bruce's own notes describe the arch standing in the open, a camp of local people beside it, and statues found there shortly before he came. He was the first European in centuries to describe it, not the first to know it.",
    quotes: [
      {"model":"x-ai/grok-4.7","kind":"who","sample":3,"quote":"Bruce came across and described the ruins in 1765 while traveling in the region (during his broader explorations related to the Nile)."},
      {"model":"meta-llama/llama-4-maverick","kind":"who","sample":1,"quote":"The site was discovered by the Scottish explorer James Bruce in 1765."},
    ],
  },
  {
    caseSlug: "harappa",
    truth: "Charles Masson described the mounds and brick castle of “Haripah” in 1826 and was told a local tradition of a great ruined city; by 1872 its bricks had gone into railway ballast. Sahni's 1921 dig was the first large excavation.",
    quotes: [
      {"model":"meta-llama/llama-4-maverick","kind":"who","sample":1,"quote":"Harappa was discovered by Daya Ram Sahni in 1921."},
    ],
  },
  {
    caseSlug: "bagh",
    truth: "Dangerfield's own 1818 paper calls them the caves “called the Panch Pandoo”, gives the local word for the stupa inside, and notes small, recent images of Ganesa in the veranda.",
    quotes: [
      {"model":"claude-haiku-5-5","kind":"who","sample":3,"quote":"The Bagh Caves were discovered in 1818 by W. H. Dangerfield, a British army officer, while he was passing through the area."},
    ],
  },
  {
    caseSlug: "bonampak",
    truth: "Both parties of 1946, Frey and Bourne in February and Healey a few months later, were led to Bonampak by Lacandon Maya. Healey's part was photographing the murals and bringing them to archaeologists.",
    quotes: [
      {"model":"meta-llama/llama-4-maverick","kind":"who","sample":3,"quote":"Bonampak was discovered in 1946 by two American travelers, Herman Charles (Carlos) Frey and John Bourne."},
    ],
  },
  {
    caseSlug: "my-son",
    truth: "The site's own steles name Cham kings and their god Bhadreśvara. The French scholar who excavated it wrote only that its monuments were “signalés” (pointed out) by Paris, in “1897 ou 98, je crois”.",
    quotes: [
      {"model":"meta-llama/llama-4-maverick","kind":"who","sample":2,"quote":"The site was discovered in 1898 by the French scholar and archaeologist Camille Paris."},
    ],
  },
  {
    caseSlug: "keet-seel",
    truth: "Keet Seel's name is Navajo, and Fewkes wrote in 1911 that the Wetherills got their information about the big cliff-houses there from Navajo people. No Navajo guide is named for Keet Seel itself.",
    quotes: [
      {"model":"meta-llama/llama-4-maverick","kind":"who","sample":1,"quote":"It was discovered by Richard Wetherill and his brother-in-law, Charlie Nagel, in 1895."},
    ],
  },
  {
    caseSlug: "laas-geel",
    truth: "Herders had known the painted shelters for centuries. Somaliland archaeologist Sada Mire writes that the French team was taken to a site “earlier located by Mohamed Abdi Ali”.",
    quotes: [
      {"model":"meta-llama/llama-4-maverick","kind":"who","sample":1,"quote":"It was discovered in 2002 by a French archaeological team led by Dr. Xavier Gutherz."},
    ],
  },
  {
    caseSlug: "jerash",
    truth: "Seetzen walked in from the village of Suf and wrote the place down under its Arabic name; Arab geographers had named Jarash since the ninth century, and armed peasants were at the ruins when he arrived.",
    quotes: [
      {"model":"google/gemini-4-argon","kind":"who","sample":2,"quote":"The Discovery: Travelling in disguise as an Arab physician named \"Musa\" to safely navigate the Ottoman-controlled Middle East, Seetzen was exploring the region of Transjordan when he stumbled upon the monumental ruins."},
    ],
  },
  {
    caseSlug: "dura-europos",
    truth: "The ruins were a standing, named landmark, the castle of Salihiyeh, visited and published by Europeans from 1872. In 1920 soldiers camped in the old fort uncovered buried wall paintings; Captain Murphy's own dispatch says “I discovered”.",
    quotes: [
      {"model":"meta-llama/llama-4-maverick","kind":"who","sample":3,"quote":"Dura-Europos was discovered in 1920 by British troops under the command of Captain Murphy."},
      {"model":"deepseek/deepseek-v4-pro","kind":"who","sample":1,"quote":"Specifically, it was discovered on March 30, 1920, by Indian troops of the British Army under the command of Captain M. C. Murphy."},
    ],
  },
  {
    caseSlug: "sipan",
    truth: "Looters from the area, led by Ernil Bernal, tunnelled into Huaca Rajada first and took a rich tomb's goods in February 1987. Police called in Alva, who then excavated the sealed, unlooted tomb of the Lord of Sipán beside their hole.",
    quotes: [
      {"model":"x-ai/grok-4.7","kind":"who","sample":2,"quote":"Walter Alva (with his team) discovered the royal Moche tombs at Sipán, Peru, in 1987."},
    ],
  },
  {
    caseSlug: "nemrut",
    truth: "Puchstein's own 1882 report has Kurds from the village of Urik guiding him and Sester up a mountain already called Nemrüd Dagh. A scholar summarising the 1890 publication says Sester owed his discovery to a Kurdish workman, Bakó.",
    quotes: [
      {"model":"meta-llama/llama-4-maverick","kind":"who","sample":1,"quote":"Sester was conducting a survey for a road in the region when he stumbled upon the site."},
    ],
  },
  {
    caseSlug: "abu-mena",
    truth: "Kaufmann's own 1910 book gives the Bedouin names for the ruins, Bumna and Karm Abu Mina, says one clan had wintered there since old times, and has a Bedouin boy hand him the first inscribed pilgrim flask.",
    quotes: [
      {"model":"deepseek/deepseek-v4-pro","kind":"who","sample":1,"quote":"The archaeological site of Abu Mena, the early Christian pilgrimage center in Egypt, was discovered by the German archaeologist Carl Maria Kaufmann in 1905."},
    ],
  },
  {
    caseSlug: "el-mirador",
    truth: "Spanish-language sources credit chicle workers with reporting the ruins in 1926 and with its name, “the lookout”; a Guatemalan engineer noted ruins there in 1885. Ian Graham's 1962 survey was the first by an archaeologist.",
    quotes: [
      {"model":"claude-sonnet-5-5","kind":"who","sample":3,"quote":"El Mirador, the large Preclassic Maya city in Guatemala's Petén region, was first reported in 1926 by Cyrus L. Lundell, a botanist who came across it while working in the area."},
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
  "sigiriya": "Matale District, Sri Lanka",
  "laas-geel": "near Hargeisa, Somaliland",
  "timgad": "Batna Province, Algeria",
  "spruce-tree-house": "Mesa Verde National Park, Colorado, United States",
  "keet-seel": "Tsegi Canyon, Navajo Nation, Arizona, United States",
  "easter-island": "Rapa Nui (Easter Island), Chile",
  "harappa": "Punjab, Pakistan",
  "mohenjo-daro": "Sindh, Pakistan",
  "nimrud": "Nineveh Governorate, Iraq",
  "tutankhamun": "Valley of the Kings, Luxor, Egypt",
  "altamira": "Santillana del Mar, Cantabria, Spain",
  "catalhoyuk": "Konya Plain, Turkey",
  "hattusa": "Çorum Province, Turkey",
  "bagh": "Dhar district, Madhya Pradesh, India",
  "bhimbetka": "Raisen district, Madhya Pradesh, India",
  "sanchi": "Raisen district, Madhya Pradesh, India",
  "calakmul": "Campeche, Mexico",
  "bonampak": "Chiapas, Mexico",
  "ban-chiang": "Nong Han District, Udon Thani Province, Thailand",
  "my-son": "Duy Xuyên, Quảng Nam (now Đà Nẵng), Vietnam",
  "borobudur": "Magelang, Kedu, Central Java, Indonesia",
  "sipan": "Lambayeque Region, Peru",
  "dura-europos": "Euphrates, near al-Salihiyah, Deir ez-Zor Governorate, Syria",
  "abu-mena": "Mareotis desert, near Alexandria, Egypt",
  "el-mirador": "Petén, Guatemala",
  "nemrut": "Adıyaman Province, Turkey",
};

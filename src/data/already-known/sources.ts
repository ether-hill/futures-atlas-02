import type { Source } from "./types";

/**
 * Every source the register cites. `verified: true` only where
 * `scripts/already-known-sources.mts` found the stored `quote` on the live
 * page; the rest stay false with a `todo`. Wikipedia is `tertiary`: used where
 * nothing better could be opened (UNESCO and Britannica refused automated
 * requests in the first round), and the first thing to replace.
 */
export const SOURCES: Source[] = [
  /* ---------- Banteay Srei ---------- */
  {
    id: "efeo-1926",
    citation: "École française d'Extrême-Orient, “Le Temple d'Içvarapura (Bantãy Srëi, Cambodge)”, Mémoires archéologiques I, G. Van Oest, Paris, 1926 (extracts, malraux.org)",
    url: "https://malraux.org/wp-content/uploads/2019/07/574jg_temple_icvarapura_extraits_1926.pdf",
    quote: "visitées pour la première fois en janvier 1914 par le lieutenant",
    verified: true,
  },
  {
    id: "efeo-1926-name",
    citation: "École française d'Extrême-Orient, “Le Temple d'Içvarapura”, 1926, opening line (extracts, malraux.org)",
    url: "https://malraux.org/wp-content/uploads/2019/07/574jg_temple_icvarapura_extraits_1926.pdf",
    quote: "Cambodgiens nomment aujourd'hui",
    verified: true,
  },
  {
    id: "efeo-1926-clearing",
    citation: "École française d'Extrême-Orient, “Le Temple d'Içvarapura”, 1926, on the 1924 clearing (extracts, malraux.org)",
    url: "https://malraux.org/wp-content/uploads/2019/07/574jg_temple_icvarapura_extraits_1926.pdf",
    quote: "dégagement complet des édifices",
    verified: true,
  },
  {
    id: "marchal-1928",
    citation: "Henri Marchal, “Guide archéologique aux temples d'Angkor”, G. Van Oest, 1928, pp. 200–202 (extracts, malraux.org)",
    url: "https://malraux.org/wp-content/uploads/2019/07/572jg_angkor_marchal_extraits_1928.pdf",
    quote: "les indigènes le nomment Banteai Srei",
    verified: true,
  },
  {
    id: "angkor-guide-bs",
    citation: "The Angkor Guide, “Banteay Srei” (after Maurice Glaize, 1944)",
    url: "https://www.theangkorguide.com/text/part-two/outer-monuments/banteaysrei.htm",
    quote: "its discovery by lieutenant Marec",
    verified: true,
  },
  {
    id: "adb-malraux",
    citation: "Angkor Database, “One Hundred Years of Solipsism: The Malraux Case Revisited”, 2023",
    url: "https://angkordatabase.asia/publications/one-hundred-years-of-solipsism-the-malraux-case-revisited",
    quote: "officially sanctioned looting played its part",
    verified: true,
  },
  {
    id: "adb-marec",
    citation: "Angkor Database, “Jules Ferdinand Marec”",
    url: "https://angkordatabase.asia/authors/jules-ferdinand-marec",
    quote: "first to survey the site of Banteay Srei in January 1914",
    verified: true,
  },
  {
    id: "wiki-banteay-srei",
    citation: "Wikipedia, “Banteay Srei”",
    url: "https://en.wikipedia.org/wiki/Banteay_Srei",
    quote: "rediscovered in 1914",
    verified: true,
    tertiary: true,
  },


  /* ---------- Ajanta ---------- */
  {
    id: "wiki-ajanta",
    citation: "Wikipedia, “Ajanta Caves” (citing Cohen 2006)",
    url: "https://en.wikipedia.org/wiki/Ajanta_Caves",
    quote: "The caves were well known by locals already",
    verified: true,
    tertiary: true,
  },
  {
    id: "wiki-ajanta-boy",
    citation: "Wikipedia, “Ajanta Caves” (on the shepherd boy, citing Cohen 2006)",
    url: "https://en.wikipedia.org/wiki/Ajanta_Caves",
    quote: "a local shepherd boy guided him to the location and the door",
    verified: true,
    tertiary: true,
  },
  {
    id: "gac-ajanta",
    citation: "Archaeological Survey of India, “Vignettes of Ajanta & Ellora”, Google Arts & Culture",
    url: "https://artsandculture.google.com/story/HQVhGmGkIycnKA",
    quote: "he found locals using a part of it as a site of worship",
    verified: true,
  },
  {
    id: "gac-ajanta-claim",
    citation: "Archaeological Survey of India, “Vignettes of Ajanta & Ellora”, Google Arts & Culture (opening)",
    url: "https://artsandculture.google.com/story/HQVhGmGkIycnKA",
    quote: "stumbled upon one of the caves",
    verified: true,
  },
  {
    id: "lhi-ajanta",
    citation: "Amit Bhagat, “How Ajanta Caves Were Rediscovered”, Live History India, 2019",
    url: "https://livehistoryindia.com/story/monuments/how-ajanta-caves-were-rediscovered",
    quote: "28th Cavalry",
    verified: true,
  },








  /* ---------- What models are trained on (the homepage's "where it lives") ---------- */
  {
    id: "gpt3-mix",
    citation: "Brown et al., \u201cLanguage Models are Few-Shot Learners\u201d (GPT-3), OpenAI, 2020, Table 2.2 and \u00a72.2",
    url: "https://arxiv.org/pdf/2005.14165",
    quote: "datasets we view as higher-quality are sampled more frequently",
    verified: true,
  },
  {
    id: "llama-mix",
    citation: "Touvron et al., \u201cLLaMA: Open and Efficient Foundation Language Models\u201d, Meta AI, 2023, Table 1 and \u00a72.1",
    url: "https://arxiv.org/pdf/2302.13971",
    quote: "classify pages used as references in Wikipedia",
    verified: true,
  },

  /* ---------- Cliff Palace ---------- */
  {
    id: "nps-cp-tours",    
    citation: "National Park Service, Mesa Verde National Park, “Cliff Dwelling Tours” (Cliff Palace entry)",
    url: "https://www.nps.gov/meve/planyourvisit/cliff_dwelling_tours.htm",
    quote: "Built between 1190 and 1280 CE, Cliff Palace was once home to over 100 people",
    verified: true,
  },
  {
    id: "nps-cp",    
    citation: "National Park Service, Mesa Verde National Park, “Cliff Palace”",
    url: "https://www.nps.gov/meve/learn/historyculture/cliff_palace.htm",
    quote: "discovery' of Cliff Palace in the late 1800s",
    verified: true,
  },
  {
    id: "nps-people",    
    citation: "National Park Service, Mesa Verde National Park, “People”",
    url: "https://www.nps.gov/meve/learn/historyculture/people.htm",
    quote: "The Pueblo and Hopi people are the direct descendants of those who built and lived in the communities",
    verified: true,
  },
  {
    id: "nps-stories",    
    citation: "National Park Service, Mesa Verde National Park, “Histories of Mesa Verde” (timeline)",
    url: "https://www.nps.gov/meve/historyculture/stories.htm",
    quote: "rode out in search of lost cattle with their Ute guide Acowitz",
    verified: true,
  },
  {
    id: "mvnotes-1937",    
    citation: "Lynn Harrison, “The Passing of a Pioneer”, Mesa Verde Notes vol. VII no. 1, March 1937 (NPS publication, hosted at npshistory.com)",
    url: "https://npshistory.com/nature_notes/meve/vol7-1g.htm",
    quote: "A Ute Indian, named Acowitz, had told us about it and we had always hoped to find it",
    verified: true,
  },
  {
    id: "fewkes-1911",    
    citation: "Jesse Walter Fewkes, “Antiquities of the Mesa Verde National Park: Cliff Palace”, Bureau of American Ethnology Bulletin 51, 1911, “Recent History” (NPS online edition, hosted at npshistory.com; also Project Gutenberg #42266)",
    url: "https://npshistory.com/series/archeology/bae/bul/51/sec3.htm",
    quote: "several residents of the towns of Mancos and Cortez claim to have visited it before that time",
    verified: true,
  },
  {
    id: "doi-2020",    
    citation: "U.S. Department of the Interior, “Trump Administration Finalizes the Return of American Indian Ancestral Remains and Funerary Objects from Finland”, 17 September 2020",
    url: "https://www.doi.gov/pressreleases/trump-administration-finalizes-return-american-indian-ancestral-remains-and-funerary",
    quote: "removing a large collection of American Indian ancestral remains, funerary items",
    verified: true,
  },
  {
    id: "wiki-mv",    
    citation: "Wikipedia, “Mesa Verde National Park”, section “Wetherills”",
    url: "https://en.wikipedia.org/wiki/Mesa_Verde_National_Park",
    quote: "With the Ute tribe's approval, the Wetherills were allowed to bring cattle",
    verified: true,
    tertiary: true,
  },
  {
    id: "ancientpages-cp",    
    citation: "AncientPages.com, “On This Day In History: Cliff Palace At Mesa Verde, Colorado Discovered – On Dec 18, 1888”, 2016",
    url: "https://www.ancientpages.com/2016/12/18/day-history-cliff-palace-mesa-verde-colorado-discovered-dec-18-1888/",
    quote: "was discovered by rancher Richard Wetherill",
    verified: true,
  },
  {
    id: "wiys-cp",    
    citation: "When In Your State, “Mesa Verde’s ancient Cliff Palace stayed hidden until two ranchers looked up during a blizzard”",
    url: "https://wheninyourstate.com/colorado/mesa-verdes-ancient-cliff-palace-stayed-hidden-until-two-ranchers-looked-up-during-a-blizzard-heres-the-story/",
    quote: "Accidental Discovery of Cliff Palace",
    verified: true,
  },

  /* ---------- Abu Simbel ---------- */
  {
    id: "burckhardt-1819-name",    
    citation: "John Lewis Burckhardt, “Travels in Nubia”, John Murray, London, 1819, p. 88 (archive.org full text)",
    url: "https://archive.org/download/travelsinnubia00burc/travelsinnubia00burc_djvu.txt",
    quote: "on the west side the mountain bears the name of Ebsambal",
    verified: true,
  },
  {
    id: "burckhardt-1819-refuge",    
    citation: "Burckhardt, “Travels in Nubia”, 1819, p. 92 (archive.org full text)",
    url: "https://archive.org/download/travelsinnubia00burc/travelsinnubia00burc_djvu.txt",
    quote: "The temple of Ebsambal serves as a place of refuge",
    verified: true,
  },
  {
    id: "burckhardt-1819-colossi",    
    citation: "Burckhardt, “Travels in Nubia”, 1819, p. 91 (archive.org full text)",
    url: "https://archive.org/download/travelsinnubia00burc/travelsinnubia00burc_djvu.txt",
    quote: "a vast temple would be discovered",
    verified: true,
  },
  {
    id: "belzoni-1820-castle",    
    citation: "Giovanni Battista Belzoni, “Narrative of the Operations and Recent Discoveries within the Pyramids, Temples, Tombs, and Excavations, in Egypt and Nubia”, John Murray, 1820, Part I, ch. on the second journey (archive.org full text)",
    url: "https://archive.org/download/narrativeofopera00belz/narrativeofopera00belz_djvu.txt",
    quote: "as no one supposed any temple really existed there",
    verified: true,
  },
  {
    id: "belzoni-1820-cacheff",    
    citation: "Belzoni, “Narrative of the Operations”, 1820, pp. 81–82, arrival at the village of Ybsambul (archive.org full text)",
    url: "https://archive.org/download/narrativeofopera00belz/narrativeofopera00belz_djvu.txt",
    quote: "Daoud Cacheff demanded of me what business brought me there",
    verified: true,
  },
  {
    id: "belzoni-1820-labour",    
    citation: "Belzoni, “Narrative of the Operations”, 1820, p. 208, on the work at the sand (archive.org full text)",
    url: "https://archive.org/download/narrativeofopera00belz/narrativeofopera00belz_djvu.txt",
    quote: "Our perseverance and independence drew some of the peasants, to offer their services",
    verified: true,
  },
  {
    id: "belzoni-1820-sand",    
    citation: "Belzoni, “Narrative of the Operations”, 1820, p. 79–80, first sight of the temples (archive.org full text)",
    url: "https://archive.org/download/narrativeofopera00belz/narrativeofopera00belz_djvu.txt",
    quote: "I had the satisfaction of entering the great Temple of Ybsambul",
    verified: true,
  },
  {
    id: "unesco-nubia",    
    citation: "UNESCO World Heritage Centre, “Nubian Monuments from Abu Simbel to Philae” (Wayback copy)",
    url: "https://web.archive.org/web/2024/https://whc.unesco.org/en/list/88",
    quote: "saved from the rising waters of the Nile thanks to the International Campaign launched by UNESCO",
    verified: true,
  },
  {
    id: "wiki-abu-simbel",    
    citation: "Wikipedia, “Abu Simbel temples”",
    url: "https://en.wikipedia.org/wiki/Abu_Simbel_temples",
    quote: "The temple remained unknown to Europeans until March 1813",
    verified: true,
    tertiary: true,
  },
  {
    id: "lindahall-burckhardt",    
    citation: "Linda Hall Library, “Scientist of the Day: Johann Ludwig Burckhardt”",
    url: "https://www.lindahall.org/about/news/scientist-of-the-day/johann-ludwig-burckhardt/",
    quote: "Burckhardt had discovered the temple of Ramesses II at Abu Simbel",
    verified: true,
  },
  {
    id: "thepast-abu-simbel",    
    citation: "The Past, “The rescue of Abu Simbel: A history of restoration, exploration, and resurrection”, Ancient Egypt magazine 140",
    url: "https://the-past.com/ancient-egypt/140/the-picture-desk/the-rescue-of-abu-simbel-a-history-of-restoration-exploration-and-resurrection/",
    quote: "The discovery is generally credited to the Swiss traveller Johann Ludwig Burckhardt",
    verified: true,
  },
  {
    id: "gonomad-abu-simbel",    
    citation: "GoNOMAD, “The Remarkable Rock Temples of Abu Simbel”",
    url: "https://www.gonomad.com/?p=179102",
    quote: "Many believe that Abu Simbel was a young local boy",
    verified: true,
  },
  {
    id: "aljazeera-nubians",    
    citation: "Al Jazeera, “Egypt’s Nubians call for their right to return home”, 8 July 2017",
    url: "https://www.aljazeera.com/features/2017/7/8/egypts-nubians-call-for-their-right-to-return-home",
    quote: "Since the construction of the Aswan High Dam in 1964, which flooded the Nubian villages",
    verified: true,
  },

  /* ---------- Espíritu Pampa ---------- */
  {
    id: "bingham-inca-land-lopez-torres",    
    citation: "Hiram Bingham, Inca Land: Explorations in the Highlands of Peru, Houghton Mifflin, 1922, ch. XIV “Conservidayoc” (Project Gutenberg #10772, via archive.org)",
    url: "https://archive.org/download/incaland10772gut/10772.txt",
    quote: "in 1902 Lopez Torres, who had traveled much in the montana looking for rubber trees",
    verified: true,
  },
  {
    id: "bingham-inca-land-name",    
    citation: "Hiram Bingham, Inca Land, 1922, ch. XIV (on the name Espíritu Pampa)",
    url: "https://archive.org/download/incaland10772gut/10772.txt",
    quote: "One of our informants said the Inca city was called Espiritu Pampa",
    verified: true,
  },
  {
    id: "bingham-inca-land-saavedra",    
    citation: "Hiram Bingham, Inca Land, 1922, ch. XIV (on Saavedra)",
    url: "https://archive.org/download/incaland10772gut/10772.txt",
    quote: "an individual named Saavedra lived at Conservidayoc and undoubtedly knew all about the ruins",
    verified: true,
  },
  {
    id: "bingham-inca-land-guzman",    
    citation: "Hiram Bingham, Inca Land, 1922, ch. XIV (on Guzmán of Pampaconas)",
    url: "https://archive.org/download/incaland10772gut/10772.txt",
    quote: "had been to Conservidayoc and had himself actually seen ruins at Espiritu Pampa",
    verified: true,
  },
  {
    id: "bingham-inca-land-trail",    
    citation: "Hiram Bingham, Inca Land, 1922, ch. XV “The Pampa of Ghosts” (on the trail to the ruins)",
    url: "https://archive.org/download/incaland10772gut/10772.txt",
    quote: "Saavedra's son and our Pampaconas Indians had been clearing",
    verified: true,
  },
  {
    id: "bingham-inca-land-campa",    
    citation: "Hiram Bingham, Inca Land, 1922, ch. XIV (on the Campa people at Conservidayoc)",
    url: "https://archive.org/download/incaland10772gut/10772.txt",
    quote: "these Indians were Pichanguerras, a subdivision of the Campa tribe",
    verified: true,
  },
  {
    id: "bingham-inca-land-guides",    
    citation: "Hiram Bingham, Inca Land, 1922, ch. XV (on Campa men guiding him to Eromboni)",
    url: "https://archive.org/download/incaland10772gut/10772.txt",
    quote: "They offered to guide us to other ruins",
    verified: true,
  },
  {
    id: "bingham-inca-land-meets",    
    citation: "Hiram Bingham, Inca Land, 1922, ch. XV (his reading of Espíritu Pampa)",
    url: "https://archive.org/download/incaland10772gut/10772.txt",
    quote: "Espiritu Pampa in the montana does meet the requirements of the place called Vilcabamba",
    verified: true,
  },
  {
    id: "wiki-ep-local-name",    
    citation: "Wikipedia, “Vilcabamba, Peru” (the Espíritu Pampa article; on Bingham's 1911 visit)",
    url: "https://en.wikipedia.org/wiki/Esp%C3%ADritu_Pampa",
    quote: "he also visited a ruin called Espiritu Pampa by local Peruvians",
    verified: true,
    tertiary: true,
  },
  {
    id: "wiki-ep-santander",    
    citation: "Wikipedia, “Vilcabamba, Peru” (on Santander Caselli, 1964)",
    url: "https://en.wikipedia.org/wiki/Esp%C3%ADritu_Pampa",
    quote: "Antonio Santander Caselli visited Espiritu Pampa and later claimed the discovery",
    verified: true,
    tertiary: true,
  },
  {
    id: "wiki-ep-savoy-main",    
    citation: "Wikipedia, “Vilcabamba, Peru” (on what Savoy found beyond Bingham's visit)",
    url: "https://en.wikipedia.org/wiki/Esp%C3%ADritu_Pampa",
    quote: "Bingham had only seen a minor part of the ruin",
    verified: true,
    tertiary: true,
  },
  {
    id: "blair-flavio",    
    citation: "Laurence Blair, “Beyond Machu Picchu: Espíritu Pampa is where the Inca Empire made its last stand against the Spanish” (republished on CuencaHighLife, 2025; first published in the Guardian, 2018, per Wikipedia; the Guardian copy refused our fetch)",
    url: "https://cuencahighlife.com/beyond-machu-picchu-espiritu-pampa-is-where-the-inca-empire-made-its-last-stand-against-the-spanish/",
    quote: "Flavio was born at Espíritu Pampa, and returned with explorers to conclusively identify it",
    verified: true,
  },
  {
    id: "ddc-qhapaq-nan-2025-wari",    
    citation: "Dirección Desconcentrada de Cultura de Cusco (Peru's Ministry of Culture), Qhapaq Ñan Cusco: Avances de investigación, 1st ed., Nov 2025 (chapter on the Vitkus–Incawasi road)",
    url: "https://www.culturacusco.gob.pe/dmdocuments/ddc-publicaciones/1778865637_e49e6eb269b85c8d.pdf",
    quote: "ocupación Wari de Espíritu Pampa y el ingreso de los waris",
    verified: true,
  },
  {
    id: "ddc-qhapaq-nan-2025-manco",    
    citation: "Dirección Desconcentrada de Cultura de Cusco (Peru's Ministry of Culture), Qhapaq Ñan Cusco: Avances de investigación, 2025 (same chapter, on the resistance period)",
    url: "https://www.culturacusco.gob.pe/dmdocuments/ddc-publicaciones/1778865637_e49e6eb269b85c8d.pdf",
    quote: "la retirada de Manco Inca hacia Vilcabamba, desde 1536 hasta 1572",
    verified: true,
  },
  {
    id: "culturacusco-2017",    
    citation: "Dirección Desconcentrada de Cultura de Cusco, “Importantes hallazgos reportan en sitio arqueológico de Espiritupampa”, press note, 15 Dec 2017",
    url: "https://www.culturacusco.gob.pe/noticia/patrimonio-cultural/importantes-hallazgos-reportan-en-sitio-arqueologico-de-espiritupampa/",
    quote: "Importantes evidencias de las culturas Wari e Inka fueron descubiertos",
    verified: true,
  },
  {
    id: "encyc-vilcabamba",    
    citation: "Encyclopedia.com (Gale), “Vilcabamba”",
    url: "https://encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/vilcabamba",
    quote: "Gene Savoy convincingly demonstrated that Bingham's original identification",
    verified: true,
  },
  {
    id: "whiterock-savoy-obit",    
    citation: "“Gene Savoy, Andean Explorer, Obituary”, thewhiterock.co.uk",
    url: "https://www.thewhiterock.co.uk/?page_id=1137",
    quote: "dismissed it as being too insubstantial for the lost city",
    verified: true,
  },
  {
    id: "whiterock-savoy-find",    
    citation: "“Gene Savoy, Andean Explorer, Obituary”, thewhiterock.co.uk (on the 1964 “discovery”)",
    url: "https://www.thewhiterock.co.uk/?page_id=1137",
    quote: "most important find of an Inca site since Hiram Bingham stumbled on Machu Picchu in 1911",
    verified: true,
  },
  {
    id: "hnn-ap-obit",    
    citation: "Associated Press, “Explorer who found lost Peru cities dies”, 16 Sep 2007 (History News Network)",
    url: "https://www.historynewsnetwork.org/article/42801",
    quote: "Savoy was credited with finding four of Peru's most important archaeological sites, including Vilcabamba",
    verified: true,
  },
  {
    id: "andina-savoy-2007",    
    citation: "Andina (Peru's state news agency), “Fallece Douglas Savoy, el descubridor del Gran Saposoa, Vilcabamba y Gran Vilaya”, 16 Sep 2007",
    url: "https://andina.pe/agencia/noticia-fallece-douglas-savoy-descubridor-del-gran-saposoa-vilcabamba-y-gran-vilaya-142005.aspx",
    quote: "Savoy es considerado el descubridor de cuatro de los sitios arqueológicos más importantes de Perú",
    verified: true,
  },
  {
    id: "ict-savoy",    
    citation: "ICT News, “Lost Incan City, Last Refuge of Warrior Túpac Amaru, Found at Last”",
    url: "https://ictnews.org/archive/lost-incan-city-last-refuge-of-warrior-tpac-amaru-found-at-last/",
    quote: "an American explorer named Gene Savoy claimed to have discovered Vilcabamba",
    verified: true,
  },

  /* ---------- khajuraho ---------- */
  {
    id: "burt-1839-bearer",    
    citation: "Capt. T. S. Burt, “Extract from the Journal” (Burt's narrative), in “Inscribed Slab found near Chhatarpur”, Journal of the Asiatic Society of Bengal vol. 8, March 1839, pp. 162–164 (Digital Library of India scan at archive.org)",
    url: "https://archive.org/details/dli.calcutta.00006",
    quote: "I heard, from a palky bearer, of the wonders of this place",
    verified: true,
  },
  {
    id: "burt-1839-village",    
    citation: "Burt, JASB vol. 8, 1839, p. 162 (his arrival at the temples)",
    url: "https://archive.org/details/dli.calcutta.00006",
    quote: "The ruins which I went to see lie at some distance from the village, which lies beyond them, and this place I did not see",
    verified: true,
  },
  {
    id: "burt-1839-jungle",    
    citation: "Burt, JASB vol. 8, 1839, pp. 162–163",
    url: "https://archive.org/details/dli.calcutta.00006",
    quote: "But the chances are, the trees (or jungle rather) will eventually have the best of it",
    verified: true,
  },
  {
    id: "burt-1839-pointed",    
    citation: "Burt, JASB vol. 8, 1839, p. 163 (the inscription)",
    url: "https://archive.org/details/dli.calcutta.00006",
    quote: "pointed out as the possessor of one",
    verified: true,
  },
  {
    id: "burt-1839-rajah",    
    citation: "Burt, JASB vol. 8, 1839, p. 163",
    url: "https://archive.org/details/dli.calcutta.00006",
    quote: "the Rajah of which sent to express a hope I would pay him a visit on my return",
    verified: true,
  },
  {
    id: "burt-1839-bat",    
    citation: "Burt, JASB vol. 8, 1839, p. 164 (on the roof of a temple)",
    url: "https://archive.org/details/dli.calcutta.00006",
    quote: "my sole predecessors there for several years before had been evidently the bat and the monkey",
    verified: true,
  },
  {
    id: "burt-1839-date",    
    citation: "Burt, JASB vol. 8, 1839, p. 163 (his reading of the slab's date)",
    url: "https://archive.org/details/dli.calcutta.00006",
    quote: "The date of it is 1123,",
    verified: true,
  },
  {
    id: "cunningham-1871-village",    
    citation: "Alexander Cunningham, Archaeological Survey of India, Four Reports made during the Years 1862-63-64-65, vol. II (Simla, 1871), ch. XXII “Khajuraho” (Report for 1864-65; Digital Library of India scan at archive.org)",
    url: "https://archive.org/details/india.history.resource.87434",
    quote: "Khajuraho is a small village of 162 houses",
    verified: true,
  },
  {
    id: "cunningham-1871-rajputs",    
    citation: "Cunningham, Four Reports vol. II, ch. XXII “Khajuraho”",
    url: "https://archive.org/details/india.history.resource.87434",
    quote: "eleven houses of Chandel Rajputs",
    verified: true,
  },
  {
    id: "cunningham-1871-ibn",    
    citation: "Cunningham, Four Reports vol. II, ch. XXII “Khajuraho” (on Ibn Batuta, at second hand)",
    url: "https://archive.org/details/india.history.resource.87434",
    quote: "Ibn Batuta, who visited it about A. D. 1335. He calls it Kajurd, and describes it as having a lake about one mile in length, which was surrounded by idol temples",
    verified: true,
  },
  {
    id: "cunningham-1871-abu",    
    citation: "Cunningham, Four Reports vol. II, ch. XXII “Khajuraho” (on Abu Rihan, at second hand)",
    url: "https://archive.org/details/india.history.resource.87434",
    quote: "He calls it Kajurdhah, the capital of Jajahuti",
    verified: true,
  },
  {
    id: "cunningham-1871-gone",    
    citation: "Cunningham, Four Reports vol. II, ch. XXII “Khajuraho”",
    url: "https://archive.org/details/india.history.resource.87434",
    quote: "the place is not even mentioned in the Ain Akbari",
    verified: true,
  },
  {
    id: "cunningham-1871-overgrown",    
    citation: "Cunningham, Four Reports vol. II, ch. XXII “Khajuraho”",
    url: "https://archive.org/details/india.history.resource.87434",
    quote: "In the beginning of the present century it is said to have been overgrown with jangal",
    verified: true,
  },
  {
    id: "cunningham-1871-franklin",    
    citation: "Cunningham, Four Reports vol. II, ch. XXII “Khajuraho”",
    url: "https://archive.org/details/india.history.resource.87434",
    quote: "Franklin, who surveyed the country after 1818, takes no notice of it in his memoir, and simply enters it in his map as Kajrow",
    verified: true,
  },
  {
    id: "cunningham-1871-pilgrims",    
    citation: "Cunningham, Four Reports vol. II, ch. XXII “Khajuraho” (Report for 1864-65)",
    url: "https://archive.org/details/india.history.resource.87434",
    quote: "But Khajuraho is still frequented by pilgrims, who assemble in thousands for the celebration of the Sid-ratré in the month of Phalgun, at which time an annual fair is held",
    verified: true,
  },
  {
    id: "cunningham-1871-whitewash",    
    citation: "Cunningham, Four Reports vol. II, ch. XXII “Khajuraho”, temple No. 18 “Mritang Mahadeo” (Report for 1864-65, p. 427–428)",
    url: "https://archive.org/details/india.history.resource.87434",
    quote: "thickly coated with white-wash that any common ornamentation has been lost",
    verified: true,
  },
  {
    id: "cunningham-1871-lingam",    
    citation: "Cunningham, Four Reports vol. II, ch. XXII “Khajuraho”, temple No. 18 “Mritang Mahadeo”",
    url: "https://archive.org/details/india.history.resource.87434",
    quote: "enshrining a colossal lingam of Siva, 8 feet in height",
    verified: true,
  },
  {
    id: "cunningham-1871-gilt",    
    citation: "Cunningham, Four Reports vol. II, ch. XXII “Khajuraho”, temple No. 18 “Mritang Mahadeo”",
    url: "https://archive.org/details/india.history.resource.87434",
    quote: "surmounted by a brightly gilt pinnacle, the work of the late Raja of Chatrpur",
    verified: true,
  },
  {
    id: "cunningham-1871-notenter",    
    citation: "Cunningham, Four Reports vol. II, ch. XXII “Khajuraho”, temple No. 18 “Mritang Mahadeo”",
    url: "https://archive.org/details/india.history.resource.87434",
    quote: "As I was not permitted to enter this Priapian temple",
    verified: true,
  },
  {
    id: "cunningham-1871-repair",    
    citation: "Cunningham, Four Reports vol. II, ch. XXII “Khajuraho”, western group",
    url: "https://archive.org/details/india.history.resource.87434",
    quote: "after 1843, when the building was being repaired by the Chatrpur Raja",
    verified: true,
  },
  {
    id: "cunningham-1871-burt-west",    
    citation: "Cunningham, Four Reports vol. II, ch. XXII “Khajuraho”",
    url: "https://archive.org/details/india.history.resource.87434",
    quote: "proves that Burt’s visit to the Khajuraho temples was limited to the western group",
    verified: true,
  },
  {
    id: "cunningham-1871-first-visit",    
    citation: "Cunningham, Four Reports vol. II, ch. XXII “Khajuraho”",
    url: "https://archive.org/details/india.history.resource.87434",
    quote: "in 1852, at the time of my first visit",
    verified: true,
  },
  {
    id: "cunningham-1871-slabs",    
    citation: "Cunningham, Four Reports vol. II, ch. XXII “Khajuraho”, temple No. 7 (Viswanatha)",
    url: "https://archive.org/details/india.history.resource.87434",
    quote: "there are two large inscribed slabs which are dated, respectively, in the Samvat years 1056 and 1058, or A.D. 999 and 1001",
    verified: true,
  },
  {
    id: "cunningham-1871-burt-slab",    
    citation: "Cunningham, Four Reports vol. II, ch. XXII “Khajuraho”, temple No. 7 (Viswanatha)",
    url: "https://archive.org/details/india.history.resource.87434",
    quote: "As the earlier record was the only inscription seen by Burt in 1838, I conclude that it most probably belongs to the temple",
    verified: true,
  },
  {
    id: "cunningham-1871-sambhu",    
    citation: "Cunningham, Four Reports vol. II, ch. XXII “Khajuraho”, temple No. 7 (Viswanatha)",
    url: "https://archive.org/details/india.history.resource.87434",
    quote: "records the building of the temple to Sambhu (or Siva)",
    verified: true,
  },
  {
    id: "cunningham-1880-granary",    
    citation: "Cunningham, Report of Tours in Bundelkhand and Malwa in 1874-75 and 1876-77 (Calcutta, 1880), §6 “Khajuraho”, the Ghantai temple (Google Books scan at archive.org)",
    url: "https://archive.org/details/reporttoursinbu00cunngoog",
    quote: "owing to its being used as a granary",
    verified: true,
  },
  {
    id: "cunningham-1880-lingam",    
    citation: "Cunningham, Report of Tours in Bundelkhand and Malwa, 1874-75 and 1876-77, §7 “Jatkara” (a ruined temple about a mile and a half south of Khajuraho)",
    url: "https://archive.org/details/reporttoursinbu00cunngoog",
    quote: "Inside there is a broken marble lingam, which is still worshipped",
    verified: true,
  },
  {
    id: "wiki-kgm-forgotten",    
    citation: "Wikipedia, “Khajuraho Group of Monuments”",
    url: "https://en.wikipedia.org/wiki/Khajuraho_Group_of_Monuments",
    quote: "The temple complex was forgotten and overgrown by the jungle until 1838 when Captain T.S. Burt, a British engineer, visited the complex",
    verified: true,
    tertiary: true,
  },
  {
    id: "wiki-kgm-guided",    
    citation: "Wikipedia, “Khajuraho Group of Monuments” (History section)",
    url: "https://en.wikipedia.org/wiki/Khajuraho_Group_of_Monuments",
    quote: "In the 1830s, local Hindus guided a British surveyor, T.S. Burt, to the temples",
    verified: true,
    tertiary: true,
  },
  {
    id: "wiki-khajuraho-franklin",    
    citation: "Wikipedia, “Khajuraho” (the town)",
    url: "https://en.wikipedia.org/wiki/Khajuraho",
    quote: "only \"rediscovered\" by C. J. Franklin (a military surveyor) in 1819",
    verified: true,
    tertiary: true,
  },
  {
    id: "wiki-matangeshvara",    
    citation: "Wikipedia, “Matangeshvara Temple, Khajuraho”",
    url: "https://en.wikipedia.org/wiki/Matangeshvara_Temple,_Khajuraho",
    quote: "it is the only Hindu temple that is still actively used for worship",
    verified: true,
    tertiary: true,
  },
  {
    id: "unesco-khajuraho",    
    citation: "UNESCO World Heritage Centre, “Khajuraho Group of Monuments”, Brief synthesis (read from the Wayback Machine copy of 2023)",
    url: "https://whc.unesco.org/en/list/240/",
    quote: "the Chandella dynasty who ruled the region in the 10th and 11th centuries CE",
    verified: true,
  },
  {
    id: "historyhit-khajuraho",    
    citation: "History Hit, “Khajuraho”",
    url: "https://www.historyhit.com/locations/khajuraho/",
    quote: "Rediscovered in 1838 by British army captain TS Burt",
    verified: true,
  },

  /* ---------- jerash ---------- */
  {
    id: "seetzen-1854-name",    
    citation: "Ulrich Jasper Seetzen's Reisen durch Syrien, Palästina, Phönicien, die Transjordan-Länder, Arabia Petraea und Unter-Aegypten, ed. F. Kruse et al., vol. 1, G. Reimer, Berlin, 1854, p. 390, diary of 9 March 1806 (archive.org full text)",
    url: "https://archive.org/download/ulrichjaspersee00seetgoog/ulrichjaspersee00seetgoog_djvu.txt",
    quote: "In Dscherräsch stehen noch jetzt wirklich über 200",
    verified: true,
  },
  {
    id: "seetzen-1854-gerasa",    
    citation: "Seetzen's Reisen, 1854, vol. 1, p. 388, same entry",
    url: "https://archive.org/download/ulrichjaspersee00seetgoog/ulrichjaspersee00seetgoog_djvu.txt",
    quote: "dem alten Gerasa. Hier sieht man noch die Reste eines herrlichen Amphitheaters",
    verified: true,
  },
  {
    id: "seetzen-1854-jan",    
    citation: "Seetzen's Reisen, 1854, vol. 1, p. 303, diary entry of 11 January 1806 written at Damascus (under the heading 'Damask. Jahr 1806.')",
    url: "https://archive.org/download/ulrichjaspersee00seetgoog/ulrichjaspersee00seetgoog_djvu.txt",
    quote: "Gerasa jetzt Dscherasch",
    verified: true,
  },
  {
    id: "seetzen-1854-peasants",    
    citation: "Seetzen's Reisen, 1854, vol. 1, p. 391, diary of 9 March 1806 at the ruins",
    url: "https://archive.org/download/ulrichjaspersee00seetgoog/ulrichjaspersee00seetgoog_djvu.txt",
    quote: "Wir fanden einige bewaffnete arabische Bauern.",
    verified: true,
  },
  {
    id: "seetzen-1854-wheat",    
    citation: "Seetzen's Reisen, 1854, vol. 1, p. 391, same entry",
    url: "https://archive.org/download/ulrichjaspersee00seetgoog/ulrichjaspersee00seetgoog_djvu.txt",
    quote: "Der Weizen von hier ist sehr geschätzt und soll dem Hauraner gleich kommen.",
    verified: true,
  },
  {
    id: "seetzen-1854-list",    
    citation: "Seetzen's Reisen, 1854, vol. 1, p. 394, 'Oerterverzeichnisse' (lists of places), Dschibbal Edschlun",
    url: "https://archive.org/download/ulrichjaspersee00seetgoog/ulrichjaspersee00seetgoog_djvu.txt",
    quote: "gende aber sind verwüstet und unbewohnt: Nähhie, Abubeckr, Dscherräsch (Dschörrasch)",
    verified: true,
  },
  {
    id: "seetzen-1810-escaped",    
    citation: "Ulrich Jasper Seetzen, \"A Brief Account of the Countries Adjoining the Lake of Tiberias, the Jordan, and the Dead Sea\", Palestine Association of London, Bath, 1810, p. 32 (archive.org full text)",
    url: "https://archive.org/download/briefaccountofco00seetrich/briefaccountofco00seetrich_djvu.txt",
    quote: "It is impossible to explain how this place, formerly of such manifest celebrity, can have so long escaped the notice of all lovers of antiquity.",
    verified: true,
  },
  {
    id: "seetzen-1810-name",    
    citation: "Seetzen, \"A Brief Account\", 1810, p. 33",
    url: "https://archive.org/download/briefaccountofco00seetrich/briefaccountofco00seetrich_djvu.txt",
    quote: "Jerrash can be no other than the ancient Gerasa",
    verified: true,
  },
  {
    id: "seetzen-1810-suf",    
    citation: "Seetzen, \"A Brief Account\", 1810, p. 32",
    url: "https://archive.org/download/briefaccountofco00seetrich/briefaccountofco00seetrich_djvu.txt",
    quote: "a number of springs unite to form a little river, which runs towards Jerrash",
    verified: true,
  },
  {
    id: "seetzen-1810-position",    
    citation: "Notes to Seetzen, \"A Brief Account\", 1810 (Note F, on Jerrasch), archive.org full text",
    url: "https://archive.org/download/briefaccountofco00seetrich/briefaccountofco00seetrich_djvu.txt",
    quote: "but its position is not at all ascertained",
    verified: true,
  },
  {
    id: "burckhardt-1822-name",    
    citation: "John Lewis Burckhardt, \"Travels in Syria and the Holy Land\", John Murray, London, 1822, p. 252 (archive.org full text)",
    url: "https://archive.org/download/b22017355/b22017355_djvu.txt",
    quote: "or Kerash, the Dj being the Bedouin pronunciation of",
    verified: true,
  },
  {
    id: "burckhardt-1822-irrig",    
    citation: "Burckhardt, \"Travels in Syria\", 1822, p. 250, on Souf",
    url: "https://archive.org/download/b22017355/b22017355_djvu.txt",
    quote: "and with their united waters the narrow plain of Djerash is irrigated",
    verified: true,
  },
  {
    id: "burckhardt-1822-caverns",    
    citation: "Burckhardt, \"Travels in Syria\", 1822, p. 251",
    url: "https://archive.org/download/b22017355/b22017355_djvu.txt",
    quote: "Near the sources are numerous caverns",
    verified: true,
  },
  {
    id: "burckhardt-1822-guide",    
    citation: "Burckhardt, \"Travels in Syria\", 1822, p. 248, 1 May 1812, setting out from Remtha",
    url: "https://archive.org/download/b22017355/b22017355_djvu.txt",
    quote: "It was with difficulty that I found a guide",
    verified: true,
  },
  {
    id: "burckhardt-1822-bedouin",    
    citation: "Burckhardt, \"Travels in Syria\", 1822, p. 253",
    url: "https://archive.org/download/b22017355/b22017355_djvu.txt",
    quote: "on account of their fear of the Bedouins, who are in the habit of visiting this Wady",
    verified: true,
  },
  {
    id: "burckhardt-1822-discovered",    
    citation: "Burckhardt, \"Travels in Syria\", 1822, opening of the 'Tour from Damascus into the Haouran' (April-May 1812), near p. 209",
    url: "https://archive.org/download/b22017355/b22017355_djvu.txt",
    quote: "which M. Seetzen had discovered in his journey from Damascus to Jerusalem",
    verified: true,
  },
  {
    id: "burckhardt-1822-visited",    
    citation: "Burckhardt, \"Travels in Syria\", 1822, editor's Preface, pp. v-vi",
    url: "https://archive.org/download/b22017355/b22017355_djvu.txt",
    quote: "had visited the ancient sites at Omkeis, Beit-er-Ras, Abil, Djerash and Amman",
    verified: true,
  },
  {
    id: "lestrange-yaqubi",    
    citation: "Guy Le Strange, \"Palestine under the Moslems\", 1890, p. 462, entry 'Jarash (Gerasa)', quoting al-Ya'qubi, Kitab al-Buldan, 891 (archive.org full text)",
    url: "https://archive.org/download/palestineundermo00lest/palestineundermo00lest_djvu.txt",
    quote: "The population is half Greek, half Arab.",
    verified: true,
  },
  {
    id: "lestrange-faqih",    
    citation: "Le Strange, \"Palestine under the Moslems\", 1890, p. 30, quoting Ibn al-Faqih (c. 903)",
    url: "https://archive.org/download/palestineundermo00lest/palestineundermo00lest_djvu.txt",
    quote: "Of its districts (Kurah) are Tabariyyah, As Samirah (Samaria), which is Nabulus, Baisan, Fahl (Pella) Jarash",
    verified: true,
  },
  {
    id: "lestrange-muq",    
    citation: "Le Strange, \"Palestine under the Moslems\", 1890, entry 'Adhri'ah', quoting al-Muqaddasi (c. 985)",
    url: "https://archive.org/download/palestineundermo00lest/palestineundermo00lest_djvu.txt",
    quote: "To it belongs the District of Jabal Jarash",
    verified: true,
  },
  {
    id: "lestrange-yaqut",    
    citation: "Le Strange, \"Palestine under the Moslems\", 1890, p. 462, entry 'Jarash (Gerasa)', quoting Yaqut, Mu'jam al-Buldan, 1225",
    url: "https://archive.org/download/palestineundermo00lest/palestineundermo00lest_djvu.txt",
    quote: "is the name of what was once a mighty city, but is now a total ruin. This I am told by those who have seen it.",
    verified: true,
  },
  {
    id: "lestrange-dim",    
    citation: "Le Strange, \"Palestine under the Moslems\", 1890, entry ''Ajlun', quoting al-Dimashqi (c. 1300)",
    url: "https://archive.org/download/palestineundermo00lest/palestineundermo00lest_djvu.txt",
    quote: "In the Iklim (or district of) Jarash",
    verified: true,
  },
  {
    id: "antiquity",    
    citation: "Antiquity (Cambridge University Press), \"Mapping Gerasa: a new and open data map of the site\", 2019",
    url: "https://www.cambridge.org/core/journals/antiquity/article/mapping-gerasa-a-new-and-open-data-map-of-the-site/5071C6A16B5F92350A3C967617835970",
    quote: "has been the subject of continuous research since it was rediscovered by the German scholar Ulrich Jasper Seetzen in 1806",
    verified: true,
  },
  {
    id: "natgeo",    
    citation: "National Geographic History, \"Jerash, ancient city of Jordan\"",
    url: "https://www.nationalgeographic.com/history/history-magazine/article/jerash-ancient-city-of-jordan",
    quote: "the ruins were located in 1806 by German explorer Ulrich Jasper Seetzen",
    verified: true,
  },
  {
    id: "wp-jerash",    
    citation: "Wikipedia, \"Jerash\"",
    url: "https://en.wikipedia.org/wiki/Jerash",
    quote: "Jerash was then deserted and reappeared in the historical record at the beginning of Ottoman rule in the area during the early 16th century.",
    verified: true,
    tertiary: true,
  },

  /* ---------- edakkal ---------- */
  /* ---------- edakkal ---------- */
  {
    id: "edk-fawcett-denial",
    citation: "F. Fawcett (assisted by R. C. Temple), “Notes on the Rock Carvings in the Edakal Cave, Wynaad”, The Indian Antiquary vol. XXX, October 1901, p. 412 (archive.org scan)",
    url: "https://archive.org/details/in.ernet.dli.2015.206685",
    quote: "known for at least 12 or 15 years past to residents in the neighbourhood",
    verified: true,
  },
  {
    id: "edk-fawcett-honour",
    citation: "F. Fawcett, “Notes on the Rock Carvings in the Edakal Cave”, Indian Antiquary XXX, Oct. 1901, p. 412, his reply to Hultzsch",
    url: "https://archive.org/details/in.ernet.dli.2015.206685",
    quote: "does me too much honour",
    verified: true,
  },
  {
    id: "edk-hultzsch-discovered",
    citation: "E. Hultzsch's report as quoted in Fawcett, Indian Antiquary XXX, Oct. 1901, p. 412",
    url: "https://archive.org/details/in.ernet.dli.2015.206685",
    quote: "discovered a very remarkable natural cave",
    verified: true,
  },
  {
    id: "edk-hultzsch-1896",
    citation: "E. Hultzsch's report as quoted in Fawcett, Indian Antiquary XXX, Oct. 1901, p. 412, on the date",
    url: "https://archive.org/details/in.ernet.dli.2015.206685",
    quote: "About the beginning of the year 1896",
    verified: true,
  },
  {
    id: "edk-hultzsch-archaic",
    citation: "E. Hultzsch's report as quoted in Fawcett, Indian Antiquary XXX, Oct. 1901, p. 412, on the inscriptions",
    url: "https://archive.org/details/in.ernet.dli.2015.206685",
    quote: "Four of these are in archaic characters",
    verified: true,
  },
  {
    id: "edk-fawcett-hill",
    citation: "F. Fawcett, Indian Antiquary XXX, Oct. 1901, p. 420, on the hill's name",
    url: "https://archive.org/details/in.ernet.dli.2015.206685",
    quote: "On the ridge of Edakalmala itself",
    verified: true,
  },
  {
    id: "edk-fawcett-kurumbar",
    citation: "F. Fawcett, Indian Antiquary XXX, Oct. 1901, p. 421, on who made the carvings",
    url: "https://archive.org/details/in.ernet.dli.2015.206685",
    quote: "the carvings being the handiwork of Kurumbars of a by-gone day",
    verified: true,
  },
  {
    id: "edk-fawcett-awe",
    citation: "F. Fawcett, Indian Antiquary XXX, Oct. 1901, p. 421",
    url: "https://archive.org/details/in.ernet.dli.2015.206685",
    quote: "would suffice to inspire the Kurumbar with a kind of awe",
    verified: true,
  },
  {
    id: "edk-fawcett-paniya",
    citation: "F. Fawcett, Indian Antiquary XXX, Oct. 1901, p. 421",
    url: "https://archive.org/details/in.ernet.dli.2015.206685",
    quote: "the Paniya is a particularly fearless individual",
    verified: true,
  },
  {
    id: "edk-fawcett-newcomers",
    citation: "F. Fawcett, Indian Antiquary XXX, Oct. 1901, p. 421, on the local Hindus",
    url: "https://archive.org/details/in.ernet.dli.2015.206685",
    quote: "very small in numbers and not long resident in the Wynaad",
    verified: true,
  },
  {
    id: "edk-fawcett-hindus",
    citation: "F. Fawcett, Indian Antiquary XXX, Oct. 1901, p. 421, on the local Hindus",
    url: "https://archive.org/details/in.ernet.dli.2015.206685",
    quote: "the local Hindus, who are, however, very small in numbers",
    verified: true,
  },
  {
    id: "edk-nair-shrine",
    citation: "C. Gopalan Nair, “Wynad: its Peoples and Traditions”, Higginbotham & Co., Madras, 1911, on the Wynadan Chettis (archive.org scan)",
    url: "https://archive.org/details/wynaditspeoplest00goparich",
    quote: "Mudianpuli at the shrine on Edakal Mala",
    verified: true,
  },
  {
    id: "edk-nair-chettis",
    citation: "C. Gopalan Nair, “Wynad: its Peoples and Traditions”, 1911, section on the Wynadan Chettis",
    url: "https://archive.org/details/wynaditspeoplest00goparich",
    quote: "This is a peculiar class of Chettis, who are found in the four amsams",
    verified: true,
  },
  {
    id: "edk-wiki-discovered",
    citation: "Wikipedia, “Edakkal Caves”",
    url: "https://en.wikipedia.org/wiki/Edakkal_Caves",
    quote: "The caves were discovered by Fred Fawcett, a police official of the erstwhile Malabar state in 1890",
    verified: true,
    tertiary: true,
  },
  {
    id: "edk-wiki-inhabited",
    citation: "Wikipedia, “Edakkal Caves”",
    url: "https://en.wikipedia.org/wiki/Edakkal_Caves",
    quote: "Evidence suggests that the Edakkal caves were inhabited several times at different points in history",
    verified: true,
    tertiary: true,
  },
  {
    id: "edk-wiki-6000",
    citation: "Wikipedia, “Edakkal Caves”",
    url: "https://en.wikipedia.org/wiki/Edakkal_Caves",
    quote: "etched petroglyphs believed to date to at least 6,000 BCE",
    verified: true,
    tertiary: true,
  },
  {
    id: "edk-incredible",
    citation: "Incredible India (Ministry of Tourism, Government of India), “Edakkal Caves”",
    url: "https://www.incredibleindia.gov.in/en/kerala/wayanad/edakkal-caves",
    quote: "when Fred Fawcett, a British police official, stumbled upon it during a hunting expedition.",
    verified: true,
  },

  /* ---------- loulan ---------- */
  {
    id: "loulan-adv-first",
    citation: "Sven Hedin, “Adventures in Tibet”, 1904, ch. XI “Across the Desert of Lop” (archive.org scan)",
    url: "https://archive.org/details/adventuresintibe00hediuoft",
    quote: "that they had found the ruins of two or three houses",
    verified: true,
  },
  {
    id: "loulan-adv-stumbled",
    citation: "Sven Hedin, “Adventures in Tibet”, 1904, ch. XI, Ordek's story (archive.org scan)",
    url: "https://archive.org/details/adventuresintibe00hediuoft",
    quote: "he had stumbled across the ruins of several houses",
    verified: true,
  },
  {
    id: "loulan-adv-natives",
    citation: "Sven Hedin, “Adventures in Tibet”, 1904, ch. XI (archive.org scan)",
    url: "https://archive.org/details/adventuresintibe00hediuoft",
    quote: "the marvellous topographical knowledge displayed by the natives",
    verified: true,
  },
  {
    id: "loulan-adv-order",
    citation: "Sven Hedin, “Adventures in Tibet”, 1904, ch. XI, on sending Ordek back for the planks (archive.org scan)",
    url: "https://archive.org/details/adventuresintibe00hediuoft",
    quote: "I at once ordered Ordek to go back first thing next morning",
    verified: true,
  },
  {
    id: "loulan-adv-loplik",
    citation: "Sven Hedin, “Adventures in Tibet”, 1904, on the men at the camp (archive.org scan)",
    url: "https://archive.org/details/adventuresintibe00hediuoft",
    quote: "Ordek, a Loplik, whom we found at the camp",
    verified: true,
  },
  {
    id: "loulan-adv-third",
    citation: "Sven Hedin, “Adventures in Tibet”, 1904, on the 1901 return (archive.org scan)",
    url: "https://archive.org/details/adventuresintibe00hediuoft",
    quote: "but a third place, an ancient town",
    verified: true,
  },
  {
    id: "loulan-cat-ordek",
    citation: "Sven Hedin, “Central Asia and Tibet”, vol. II, 1903, on the 1901 return (archive.org scan)",
    url: "https://archive.org/details/centralasiatibet0002sven",
    quote: "the ruins which Ordek discovered",
    verified: true,
  },
  {
    id: "loulan-cat-spot",
    citation: "Sven Hedin, “Central Asia and Tibet”, vol. II, 1903, ch. “The Ruins of Ancient Lop-nor” (archive.org scan)",
    url: "https://archive.org/details/centralasiatibet0002sven",
    quote: "This was the actual spot where Ordek had made his discoveries",
    verified: true,
  },
  {
    id: "loulan-cat-chinese",
    citation: "Sven Hedin, “Central Asia and Tibet”, vol. II, 1903, reprinting Himly's note in Petermanns Mitteilungen, 1902 (archive.org scan)",
    url: "https://archive.org/details/centralasiatibet0002sven",
    quote: "played, in spite of its small size, a very important part",
    verified: true,
  },
  {
    id: "loulan-cat-wylie",
    citation: "Sven Hedin, “Central Asia and Tibet”, vol. II, 1903, reprinting George Macartney, Geographical Journal, March 1903 (archive.org scan)",
    url: "https://archive.org/details/centralasiatibet0002sven",
    quote: "an error approximately of 250 miles",
    verified: true,
  },
  {
    id: "loulan-wp-sighting",
    citation: "Wikipedia, “Loulan”, section “Sven Hedin”",
    url: "https://en.wikipedia.org/wiki/Loulan",
    quote: "The ruined city of Loulan was discovered by Sven Hedin",
    verified: true,
    tertiary: true,
  },
  {
    id: "loulan-wp-known",
    citation: "Wikipedia, “Loulan”, opening paragraph",
    url: "https://en.wikipedia.org/wiki/Loulan",
    quote: "Loulan was already known as far back as the 2nd century BCE",
    verified: true,
    tertiary: true,
  },
  {
    id: "loulan-wp-kroran",
    citation: "Wikipedia, “Loulan”, section “Shanshan”",
    url: "https://en.wikipedia.org/wiki/Loulan",
    quote: "continued to be known as Kroran by the locals",
    verified: true,
    tertiary: true,
  },
  {
    id: "loulan-wp-abandoned",
    citation: "Wikipedia, “Loulan”, on the abandonment",
    url: "https://en.wikipedia.org/wiki/Loulan",
    quote: "The town of Loulan was abandoned in 330 CE",
    verified: true,
    tertiary: true,
  },
  {
    id: "loulan-pd",
    citation: "People's Daily Online, on the Loulan conservation project, 16 September 2020",
    url: "https://en.people.cn/n3/2020/0916/c90000-9760775.html",
    quote: "first rediscovered by Swedish adventurer Sven Hedin in 1900",
    verified: true,
  },
  {
    id: "loulan-star",
    citation: "The Star (Malaysia), “Loulan, one of the world's most mysterious ancient ruins”, 21 April 2024",
    url: "https://www.thestar.com.my/lifestyle/travel/2024/04/21/loulan-one-of-the-world039s-most-mysterious-ancient-ruins",
    quote: "reappeared to the world in an accidental discovery in the Taklimakan Desert by Swedish explorer Sven Hedin",
    verified: true,
  },
  {
    id: "loulan-woc",
    citation: "The World of Chinese, “Riddle of the Sands”, 2019",
    url: "https://www.theworldofchinese.com/2019/03/riddle-of-the-sands/",
    quote: "Uyghur guide, Oerdek, loses his way while searching for a shovel",
    verified: true,
  },

  /* ---------- qusayr-amra ---------- */
  /* ---------- qusayr 'amra ---------- */
  {
    id: "qa-wp-amra",
    citation: "Wikipedia, “Qasr Amra”, section “Rediscovery in 1898”",
    url: "https://en.wikipedia.org/wiki/Qasr_Amra",
    quote: "The abandoned structure was re-discovered by Alois Musil in 1898",
    verified: true,
    tertiary: true,
  },
  {
    id: "qa-wp-built",
    citation: "Wikipedia, “Qasr Amra”, opening paragraph",
    url: "https://en.wikipedia.org/wiki/Qasr_Amra",
    quote: "built some time between 723 and 743, by Walid Ibn Yazid",
    verified: true,
    tertiary: true,
  },
  {
    id: "qa-wp-musil",
    citation: "Wikipedia, “Alois Musil”",
    url: "https://en.wikipedia.org/wiki/Alois_Musil",
    quote: "Qusayr 'Amra in Jordan was discovered by Musil",
    verified: true,
    tertiary: true,
  },
  {
    id: "qa-wp-musil-damage",
    citation: "Wikipedia, “Alois Musil” (citing Garth Fowden, Qusayr ‘Amra, 2004, p. 198; not opened)",
    url: "https://en.wikipedia.org/wiki/Alois_Musil",
    quote: "he permanently damaged the painting",
    verified: true,
    tertiary: true,
  },
  {
    id: "qa-mzv-disc",
    citation: "Embassy of the Czech Republic in Amman, “Dr. Alois Musil - The Discoverer of Qasr Amra”",
    url: "https://mzv.gov.cz/amman/en/mutual_relations/dr_alois_musil_the_discoverer_of_qasr/",
    quote: "During this expedition he discovered a little desert castle called Quseyr Amra",
    verified: true,
  },
  {
    id: "qa-mzv-disbelieved",
    citation: "Embassy of the Czech Republic in Amman, “Dr. Alois Musil - The Discoverer of Qasr Amra”",
    url: "https://mzv.gov.cz/amman/en/mutual_relations/dr_alois_musil_the_discoverer_of_qasr/",
    quote: "Musil's first report on this discovery was strongly disbelieved",
    verified: true,
  },
  {
    id: "qa-mzv-return",
    citation: "Embassy of the Czech Republic in Amman, “Dr. Alois Musil - The Discoverer of Qasr Amra”",
    url: "https://mzv.gov.cz/amman/en/mutual_relations/dr_alois_musil_the_discoverer_of_qasr/",
    quote: "in summer 1900 he was back again - equipped to take photographic evidence",
    verified: true,
  },
  {
    id: "qa-musil-hajel",
    citation: "Alois Musil, The Northern Hegaz: A Topographical Itinerary, American Geographical Society, New York, 1926 (archive.org full text)",
    url: "https://archive.org/download/northerneztopogr00musi/northerneztopogr00musi_djvu.txt",
    quote: "who in the years 1898, 1900, and 1901 accompanied me to the castle of ‘Amra",
    verified: true,
  },
  {
    id: "qa-musil-staying",
    citation: "Alois Musil, Arabia Deserta: A Topographical Itinerary, American Geographical Society, New York, 1927, p. 414 (archive.org full text)",
    url: "https://archive.org/download/arabiadesertatop00musi/arabiadesertatop00musi_djvu.txt",
    quote: "at Kusejr ‘Amra, where I was staying with Hajel",
    verified: true,
  },
  {
    id: "qa-musil-famous",
    citation: "Alois Musil, Arabia Deserta, 1927, p. 334, ride from al-Kara to Damascus (archive.org full text)",
    url: "https://archive.org/download/arabiadesertatop00musi/arabiadesertatop00musi_djvu.txt",
    quote: "It was the famous Kusejr ‘Amra",
    verified: true,
  },
  {
    id: "qa-musil-spirit",
    citation: "Alois Musil, Arabia Deserta, 1927, p. 334, same passage (archive.org full text)",
    url: "https://archive.org/download/arabiadesertatop00musi/arabiadesertatop00musi_djvu.txt",
    quote: "by an evil spirit",
    verified: true,
  },
  {
    id: "qa-musil-herdsmen",
    citation: "Alois Musil, Arabia Deserta, 1927, p. 346 (archive.org full text)",
    url: "https://archive.org/download/arabiadesertatop00musi/arabiadesertatop00musi_djvu.txt",
    quote: "puzzled the Bedouin herdsmen, who poked off the canvas with their daggers and lances",
    verified: true,
  },
  {
    id: "qa-musil-canvas",
    citation: "Alois Musil, Arabia Deserta, 1927, p. 346 (archive.org full text)",
    url: "https://archive.org/download/arabiadesertatop00musi/arabiadesertatop00musi_djvu.txt",
    quote: "we had plastered canvas over it, cut the canvas in sections",
    verified: true,
  },
  {
    id: "qa-aramco-heard",
    citation: "Saudi Aramco World, “From Moravia to Arabia”, November/December 2009",
    url: "https://archive.aramcoworld.com/issue/200906/from.moravia.to.arabia.htm",
    quote: "he heard that, in the lawless country to the east, there stood a ruined building",
    verified: true,
  },
  {
    id: "qa-aramco-offered",
    citation: "Saudi Aramco World, “From Moravia to Arabia”, November/December 2009",
    url: "https://archive.aramcoworld.com/issue/200906/from.moravia.to.arabia.htm",
    quote: "headed that way to raid the Ruwala, offered to take him there",
    verified: true,
  },
  {
    id: "qa-aramco-fragments",
    citation: "Saudi Aramco World, “From Moravia to Arabia”, November/December 2009",
    url: "https://archive.aramcoworld.com/issue/200906/from.moravia.to.arabia.htm",
    quote: "he also brought back plaster fragments removed from the walls",
    verified: true,
  },
  {
    id: "qa-aramco-discovery",
    citation: "Saudi Aramco World, “From Moravia to Arabia”, November/December 2009, quoting Musil's Tajemná Amra (Prague, 1932)",
    url: "https://archive.aramcoworld.com/issue/200906/from.moravia.to.arabia.htm",
    quote: "I understand the importance of my discovery and thank God",
    verified: true,
  },
  {
    "id": "sig-forbes-unnoticed",
    "citation": "Jonathan Forbes, \"Eleven Years in Ceylon\", vol. 2, Richard Bentley, 1840 (archive.org scan)",
    "url": "https://archive.org/details/elevenyearsincey02majo",
    "quote": "hitherto unnoticed by Europeans",
    "verified": true
  },
  {
    "id": "sig-forbes-discover",
    "citation": "Jonathan Forbes, \"Eleven Years in Ceylon\", vol. 2, 1840 (archive.org scan)",
    "url": "https://archive.org/details/elevenyearsincey02majo",
    "quote": "this was the very place I was anxious to discover",
    "verified": true
  },
  {
    "id": "sig-forbes-mahawanso",
    "citation": "Jonathan Forbes, \"Eleven Years in Ceylon\", vol. 2, 1840 (archive.org scan), quoting Turnour's translation of the Mahawanso",
    "url": "https://archive.org/details/elevenyearsincey02majo",
    "quote": "a Cingalese history written immediately after these events",
    "verified": true
  },
  {
    "id": "sig-forbes-deceived",
    "citation": "Jonathan Forbes, \"Eleven Years in Ceylon\", vol. 2, 1840 (archive.org scan)",
    "url": "https://archive.org/details/elevenyearsincey02majo",
    "quote": "had always deceived me as to the nature and extent of the ruins of Sigiri",
    "verified": true
  },
  {
    "id": "sig-forbes-terrified",
    "citation": "Jonathan Forbes, \"Eleven Years in Ceylon\", vol. 2, 1840 (archive.org scan)",
    "url": "https://archive.org/details/elevenyearsincey02majo",
    "quote": "The natives, terrified lest I should employ them",
    "verified": true
  },
  {
    "id": "sig-forbes-1833",
    "citation": "Jonathan Forbes, \"Eleven Years in Ceylon\", vol. 2, 1840 (archive.org scan)",
    "url": "https://archive.org/details/elevenyearsincey02majo",
    "quote": "I returned to Sigiri in 1833",
    "verified": true
  },
  {
    "id": "sig-forbes-priest",
    "citation": "Jonathan Forbes, \"Eleven Years in Ceylon\", vol. 2, 1840 (archive.org scan)",
    "url": "https://archive.org/details/elevenyearsincey02majo",
    "quote": "which appear on the rock of Sigiri, and on the neighbouring hill",
    "verified": true
  },
  {
    "id": "sig-forbes-priest2",
    "citation": "Jonathan Forbes, \"Eleven Years in Ceylon\", vol. 2, 1840 (archive.org scan)",
    "url": "https://archive.org/details/elevenyearsincey02majo",
    "quote": "an old and intelligent priest, the incumbent of the rock-temple of Pedurugalla",
    "verified": true
  },
  {
    "id": "sig-forbes-ruin",
    "citation": "Jonathan Forbes, \"Eleven Years in Ceylon\", vol. 2, 1840 (archive.org scan)",
    "url": "https://archive.org/details/elevenyearsincey02majo",
    "quote": "his cave-temple had been long in a state of ruin",
    "verified": true
  },
  {
    "id": "sig-forbes-name",
    "citation": "Jonathan Forbes, \"Eleven Years in Ceylon\", vol. 2, 1840 (archive.org scan), footnote",
    "url": "https://archive.org/details/elevenyearsincey02majo",
    "quote": "the learned natives derive its name from Siha or Singha",
    "verified": true
  },
  {
    "id": "sig-wiki-mirror",
    "citation": "Wikipedia, \"Sigiriya\", section \"Mirror wall\"",
    "url": "https://en.wikipedia.org/wiki/Sigiriya",
    "quote": "the wall is now partially covered with verses scribbled by visitors, some of them dating from as early as the 8th century",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "sig-wiki-monastery",
    "citation": "Wikipedia, \"Sigiriya\", section \"History\"",
    "url": "https://en.wikipedia.org/wiki/Sigiriya",
    "quote": "converting Sigiriya into a Buddhist monastery complex",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "sig-wiki-gap",
    "citation": "Wikipedia, \"Sigiriya\", section \"History\"",
    "url": "https://en.wikipedia.org/wiki/Sigiriya",
    "quote": "After this period, no records are found on Sigiriya until the 16th and 17th centuries",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "sig-wiki-forbes",
    "citation": "Wikipedia, \"Sigiriya\", section \"Archaeological remains and features\"",
    "url": "https://en.wikipedia.org/wiki/Sigiriya",
    "quote": "encountered the \"brushwood-covered summit of the rock of Sigiri\"",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "sig-ng-villagers",
    "citation": "National Geographic History, \"Sigiriya rock\", 2019",
    "url": "https://www.nationalgeographic.com/history/magazine/2019/09-10/sri-lanka-sigiriya-fortress/",
    "quote": "The fortress was later swallowed by the forest, and only familiar to local villagers.",
    "verified": true
  },
  {
    "id": "sig-ng-locals",
    "citation": "National Geographic History, \"Sigiriya rock\", 2019",
    "url": "https://www.nationalgeographic.com/history/magazine/2019/09-10/sri-lanka-sigiriya-fortress/",
    "quote": "In 1831 he set off to where locals told him he would find the remains of an ancient city.",
    "verified": true
  },
  {
    "id": "sig-showcaves",
    "citation": "Showcaves.com, \"Sigiriya\"",
    "url": "https://showcaves.com/english/lk/caves/Sigiriya.html",
    "quote": "1831 discovered by British Army Major Jonathan Forbes",
    "verified": true
  },
  {
    "id": "sig-histcoll",
    "citation": "History Collection, \"5 Wonders of the Ancient World You've Probably Never Heard Of\"",
    "url": "https://historycollection.com/5-wonders-ancient-world-youve-probably-never-heard/4/",
    "quote": "it was only discovered by Western explorers in 1831 when Major Jonathan Forbes of the British Army found it",
    "verified": true
  },
  {
    "id": "lg-mire-nomads",
    "citation": "Sada Mire, \"Somaliland: archaeology in a breakaway state\" (Mire was Somaliland's first director of antiquities)",
    "url": "https://www.sadamire.com/somaliland-archaeology-in-a-breakaway-state/",
    "quote": "contain vivid paintings that for centuries were known only to nomads",
    "verified": true
  },
  {
    "id": "lg-mire-devil",
    "citation": "Sada Mire, \"Somaliland: archaeology in a breakaway state\"",
    "url": "https://www.sadamire.com/somaliland-archaeology-in-a-breakaway-state/",
    "quote": "They spurned the site, believing the shelters to be ‘Devil’s caves’ haunted by evil spirits.",
    "verified": true
  },
  {
    "id": "lg-mire-located",
    "citation": "Sada Mire, \"Somaliland: archaeology in a breakaway state\"",
    "url": "https://www.sadamire.com/somaliland-archaeology-in-a-breakaway-state/",
    "quote": "the Ministry of Tourism and Culture took them to the site of Laas Geel, which had been earlier located by Mohamed Abdi Ali",
    "verified": true
  },
  {
    "id": "lg-som-abdi",
    "citation": "\"Indiana Jones in Somaliland\", SomTribune via MENAFN, 31 July 2021",
    "url": "https://menafn.com/1102546215/Indiana-Jones-in-Somaliland",
    "quote": "On that day in 2000, Mohamed discovered Laas Geel",
    "verified": true
  },
  {
    "id": "lg-som-shepherds",
    "citation": "\"Indiana Jones in Somaliland\", SomTribune via MENAFN, 31 July 2021",
    "url": "https://menafn.com/1102546215/Indiana-Jones-in-Somaliland",
    "quote": "The shepherds who knew about the paintings believed that they had been created by djin",
    "verified": true
  },
  {
    "id": "lg-som-secret",
    "citation": "\"Indiana Jones in Somaliland\", SomTribune via MENAFN, 31 July 2021",
    "url": "https://menafn.com/1102546215/Indiana-Jones-in-Somaliland",
    "quote": "I kept the secret for two years",
    "verified": true
  },
  {
    "id": "lg-som-gutherz",
    "citation": "\"Indiana Jones in Somaliland\", SomTribune via MENAFN, 31 July 2021",
    "url": "https://menafn.com/1102546215/Indiana-Jones-in-Somaliland",
    "quote": "recalls the key role of the Somali Indiana Jones",
    "verified": true
  },
  {
    "id": "lg-wiki-known",
    "citation": "Wikipedia, \"Laas Geel\", section \"Discovery\"",
    "url": "https://en.wikipedia.org/wiki/Laas_Geel",
    "quote": "Although the Laas Geel rock art had been known to the area's inhabitants for centuries, its existence only came to international attention after the 2002 discovery.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "lg-wiki-disc",
    "citation": "Wikipedia, \"Laas Geel\", section \"Discovery\"",
    "url": "https://en.wikipedia.org/wiki/Laas_Geel",
    "quote": "the excavation team discovered the Laas Geel cave paintings",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "lg-wiki-name",
    "citation": "Wikipedia, \"Laas Geel\"",
    "url": "https://en.wikipedia.org/wiki/Laas_Geel",
    "quote": "the word laas means well and the word geel means camel in Somali",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "lg-bm",
    "citation": "British Museum, African Rock Art, \"Laas Geel, Somaliland\"",
    "url": "https://africanrockart.britishmuseum.org/country/somalia-somaliland/laas-geel/",
    "quote": "The site was discovered in 2002 by a French team led by Xavier Gutherz",
    "verified": false,
    "todo": "Read in a browser-style fetch (the sentence is on the page) but scripts/already-known-sources.mts gets 'fetch failed' for this host twice; set verified:true only after the checker prints FOUND."
  },
  {
    "id": "lg-france",
    "citation": "Archeologie.culture.gouv.fr (French Ministry of Culture), \"Laas Geel: the African Lascaux\"",
    "url": "https://archeologie.culture.gouv.fr/en/laas-geel-african-lascaux",
    "quote": "before a French mission discovered the site of Laas Geel in December 2002",
    "verified": true
  },
  {
    "id": "lg-france-date",
    "citation": "Archeologie.culture.gouv.fr (French Ministry of Culture), \"Laas Geel: the African Lascaux\"",
    "url": "https://archeologie.culture.gouv.fr/en/laas-geel-african-lascaux",
    "quote": "DATE OF DISCOVERY 2 December 2002",
    "verified": true
  },
  {
    "id": "lg-afp",
    "citation": "AFP, \"Rocky future for Somalia's ancient cave art\", via The Express Tribune, 2016",
    "url": "https://tribune.com.pk/story/1130467/entertainment",
    "quote": "Centuries of isolation and local beliefs that the site was haunted and the art the work of evil spirits may have contributed to Laas Geel's protection.",
    "verified": true
  },
  {
    "id": "lg-world",
    "citation": "PRI The World, \"Protecting Somaliland's endangered cave paintings\", 1 August 2016",
    "url": "https://theworld.org/stories/2016/08/01/protecting-somalilands-endangered-cave-paintings",
    "quote": "local herders, unaware of the historic significance of the rock paintings, used to take shelter in the rock outcroppings, lighting campfires",
    "verified": true
  },
  {
    "id": "lg-ao",
    "citation": "Ancient Origins, \"Laas Geel Complex and The Magnificent Ancient Rock Art of Somaliland\"",
    "url": "https://www.ancient-origins.net/node/3174",
    "quote": "Locals knew of the place for centuries but avoided it due to what they believed to be the haunt of demons and evil spirits.",
    "verified": true
  },
  {
    "id": "lg-ao-dec4",
    "citation": "Ancient Origins, \"Laas Geel Complex and The Magnificent Ancient Rock Art of Somaliland\"",
    "url": "https://www.ancient-origins.net/node/3174",
    "quote": "On December 4, French archaeologist Xavier Gutherz from Paul Valery University, and his team ‘discovered’ the Laas Geel caves",
    "verified": true
  },
  {
    "id": "lg-unige",
    "citation": "Gutherz et al., \"The Hargeisan revisited: lithic industries from shelter 7 of Laas Geel\", Quaternary International 343, 2014 (UNIGE record)",
    "url": "https://archive-ouverte.unige.ch/unige:105883",
    "quote": "This set of sites identified in 2002 is composed of around 20 rock shelters",
    "verified": true
  },
  {
    "id": "tg-bruce-12th",
    "citation": "Robert Lambert Playfair, \"Travels in the Footsteps of Bruce in Algeria and Tunis\", 1877, p. 83, printing Bruce's own notes (archive.org scan)",
    "url": "https://archive.org/details/travelsinfootste00play",
    "quote": "The 12th, in the morning, arrived at Timegad",
    "verified": true
  },
  {
    "id": "tg-bruce-designed",
    "citation": "Playfair, \"Travels in the Footsteps of Bruce\", 1877, p. 83, printing Bruce's notes",
    "url": "https://archive.org/details/travelsinfootste00play",
    "quote": "Designed the triumphal arch, and lay that night near the town",
    "verified": true
  },
  {
    "id": "tg-bruce-dowar",
    "citation": "Playfair, \"Travels in the Footsteps of Bruce\", 1877, p. 83, printing Bruce's notes",
    "url": "https://archive.org/details/travelsinfootste00play",
    "quote": "lay that night near the town in a Dowar of Lushash",
    "verified": true
  },
  {
    "id": "tg-bruce-villages",
    "citation": "Playfair, \"Travels in the Footsteps of Bruce\", 1877, p. 83, printing Bruce's notes",
    "url": "https://archive.org/details/travelsinfootste00play",
    "quote": "the mountain of the Weled Abdi, who have here alone twenty-three villages",
    "verified": true
  },
  {
    "id": "tg-bruce-found",
    "citation": "Playfair, \"Travels in the Footsteps of Bruce\", 1877, p. 84, printing Bruce's notes",
    "url": "https://archive.org/details/travelsinfootste00play",
    "quote": "A short time since two statues of finest Parian marble were found here",
    "verified": true
  },
  {
    "id": "tg-bruce-pedestals",
    "citation": "Playfair, \"Travels in the Footsteps of Bruce\", 1877, p. 84, printing Bruce's notes",
    "url": "https://archive.org/details/travelsinfootste00play",
    "quote": "and probably the statues buried near them",
    "verified": true
  },
  {
    "id": "tg-bruce-pavement",
    "citation": "Playfair, \"Travels in the Footsteps of Bruce\", 1877, p. 84, printing Bruce's notes",
    "url": "https://archive.org/details/travelsinfootste00play",
    "quote": "I found the pavement of the temple twenty-eight inches under the surface",
    "verified": true
  },
  {
    "id": "tg-bruce-temple",
    "citation": "Playfair, \"Travels in the Footsteps of Bruce\", 1877, p. 84, printing Bruce's notes",
    "url": "https://archive.org/details/travelsinfootste00play",
    "quote": "designed the large Corinthian temple. The arch lies N.E. from it.",
    "verified": true
  },
  {
    "id": "tg-pf-camp",
    "citation": "Playfair, \"Travels in the Footsteps of Bruce\", 1877, ch. X \"Timegad\"",
    "url": "https://archive.org/details/travelsinfootste00play",
    "quote": "We found our camp pitched in the very centre of the ruined city",
    "verified": true
  },
  {
    "id": "tg-pf-host",
    "citation": "Playfair, \"Travels in the Footsteps of Bruce\", 1877, ch. X",
    "url": "https://archive.org/details/travelsinfootste00play",
    "quote": "boasts of his Roman descent",
    "verified": true
  },
  {
    "id": "tg-pf-raid",
    "citation": "Playfair, \"Travels in the Footsteps of Bruce\", 1877, ch. IX",
    "url": "https://archive.org/details/travelsinfootste00play",
    "quote": "Si Bou-Dhiaf, the Raid of Timegad",
    "verified": true
  },
  {
    "id": "tg-pf-ptolemy",
    "citation": "Playfair, \"Travels in the Footsteps of Bruce\", 1877, ch. X",
    "url": "https://archive.org/details/travelsinfootste00play",
    "quote": "It is mentioned by Ptolemy under the name of Thanutada",
    "verified": true
  },
  {
    "id": "tg-pf-535",
    "citation": "Playfair, \"Travels in the Footsteps of Bruce\", 1877, ch. X",
    "url": "https://archive.org/details/travelsinfootste00play",
    "quote": "he found the city ruined",
    "verified": true
  },
  {
    "id": "tg-pf-646",
    "citation": "Playfair, \"Travels in the Footsteps of Bruce\", 1877, ch. X",
    "url": "https://archive.org/details/travelsinfootste00play",
    "quote": "At the time of the Arab invasion it was a Christian city",
    "verified": true
  },
  {
    "id": "tg-wiki-name",
    "citation": "Wikipedia, \"Timgad\"",
    "url": "https://en.wikipedia.org/wiki/Timgad",
    "quote": "Thamugadi is the Berber name of the site on which the city was built",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "tg-wiki-bruce",
    "citation": "Wikipedia, \"Timgad\"",
    "url": "https://en.wikipedia.org/wiki/Timgad",
    "quote": "likely having been the first European to visit the site in centuries",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "tg-ng-buried",
    "citation": "National Geographic History, \"The Sahara buried this ancient Roman city\", 2019",
    "url": "https://www.nationalgeographic.com/history/magazine/2019/07-08/thamugadi-roman-outpost-ruins/",
    "quote": "Thamugadi was forgotten under desert sands, until a Scottish explorer went looking for it centuries later.",
    "verified": true
  },
  {
    "id": "tg-ng-guide",
    "citation": "National Geographic History, \"The Sahara buried this ancient Roman city\", 2019",
    "url": "https://www.nationalgeographic.com/history/magazine/2019/07-08/thamugadi-roman-outpost-ruins/",
    "quote": "He set out under a hospitable Berber guide",
    "verified": true
  },
  {
    "id": "tg-ng-first",
    "citation": "National Geographic History, \"The Sahara buried this ancient Roman city\", 2019",
    "url": "https://www.nationalgeographic.com/history/magazine/2019/07-08/thamugadi-roman-outpost-ruins/",
    "quote": "Many believe that they were the first Europeans in centuries to visit the site",
    "verified": true
  },
  {
    "id": "tg-ati",
    "citation": "All That's Interesting, \"Timgad\"",
    "url": "https://allthatsinteresting.com/timgad",
    "quote": "is credited with the rediscovery of the ancient city, which he stumbled upon in 1765",
    "verified": true
  },
  {
    "id": "tg-jw",
    "citation": "Awake!/Watchtower (jw.org), \"Timgad: A Buried City Reveals Its Secrets\", 2014",
    "url": "https://www.jw.org/en/library/magazines/wp20141201/ancient-city-timgad",
    "quote": "When Scotsman James Bruce made this discovery in 1765",
    "verified": true
  },
  {
    "id": "tg-arch",
    "citation": "The Archaeologist, \"Buried in the sand for a millennium: Africa's Roman ghost city\"",
    "url": "https://www.thearchaeologist.org/blog/buried-in-the-sand-for-a-millennium-africas-roman-ghost-city",
    "quote": "Still largely buried then, he called it",
    "verified": true
  },
  {
    "id": "sth-nps-page",
    "citation": "National Park Service, Mesa Verde National Park, “Spruce Tree House”",
    "url": "https://www.nps.gov/meve/learn/historyculture/cd_spruce_tree_house.htm",
    "quote": "was constructed between about 1211 and 1278 CE by the ancestors of the Pueblo peoples of the Southwest",
    "verified": true
  },
  {
    "id": "sth-nps-timeline",
    "citation": "National Park Service, Mesa Verde National Park, “Histories of Mesa Verde” (timeline), entry for 1888",
    "url": "https://www.nps.gov/meve/historyculture/stories.htm",
    "quote": "That afternoon Richard entered Spruce Tree House",
    "verified": true
  },
  {
    "id": "sth-nps-lee",
    "citation": "National Park Service, “The Lee Story: Vandalism” (Mesa Verde)",
    "url": "https://www.nps.gov/articles/lee-story-vandalism.htm",
    "quote": "On the same day, in a nearby canyon, they discovered another large cliff dwelling they named Spruce Tree House.",
    "verified": true
  },
  {
    "id": "sth-fewkes-nord",
    "citation": "Jesse Walter Fewkes, “Antiquities of the Mesa Verde National Park: Spruce-Tree House”, Bureau of American Ethnology Bulletin 41, 1909, “Recent History” (NPS online edition, hosted at npshistory.com), quoting Gustaf Nordenskiöld, The Cliff Dwellers of the Mesa Verde (Stockholm, 1893)",
    "url": "https://npshistory.com/series/archeology/bae/bul/41/sec2.htm",
    "quote": "they discovered on the same day another very large cliff-dwelling",
    "verified": true
  },
  {
    "id": "sth-fewkes-ute",
    "citation": "Jesse Walter Fewkes, “Antiquities of the Mesa Verde National Park: Spruce-Tree House”, Bureau of American Ethnology Bulletin 41, 1909, “Recent History” (NPS online edition, hosted at npshistory.com)",
    "url": "https://npshistory.com/series/archeology/bae/bul/41/sec2.htm",
    "quote": "The Ute designate them as the houses of the dead, or moki",
    "verified": true
  },
  {
    "id": "sth-fewkes-jackson",
    "citation": "Jesse Walter Fewkes, “Antiquities of the Mesa Verde National Park: Spruce-Tree House”, Bureau of American Ethnology Bulletin 41, 1909, “Recent History” (NPS online edition, hosted at npshistory.com)",
    "url": "https://npshistory.com/series/archeology/bae/bul/41/sec2.htm",
    "quote": "The ruins in Mancos canyon were discovered and first explored in 1874 by a Government party under Mr. W. H. Jackson.",
    "verified": true
  },
  {
    "id": "sth-fewkes-notseen",
    "citation": "Jesse Walter Fewkes, “Antiquities of the Mesa Verde National Park: Spruce-Tree House”, Bureau of American Ethnology Bulletin 41, 1909, “Recent History” (NPS online edition, hosted at npshistory.com)",
    "url": "https://npshistory.com/series/archeology/bae/bul/41/sec2.htm",
    "quote": "Neither Jackson nor Holmes, however, saw the most magnificent ruins of the Mesa Verde.",
    "verified": true
  },
  {
    "id": "sth-fewkes-spanish",
    "citation": "Jesse Walter Fewkes, “Antiquities of the Mesa Verde National Park: Spruce-Tree House”, Bureau of American Ethnology Bulletin 41, 1909, “Recent History” (NPS online edition, hosted at npshistory.com)",
    "url": "https://npshistory.com/series/archeology/bae/bul/41/sec2.htm",
    "quote": "the early visitors to this part of Colorado seem not to have been impressed with the prehistoric cliff-houses",
    "verified": true
  },
  {
    "id": "ks-rothman-found",
    "citation": "Hal K. Rothman, “Navajo National Monument: A Place and Its People. An Administrative History” (National Park Service, 1991), chapter VII (Preservation; NPS online edition, hosted at npshistory.com)",
    "url": "https://npshistory.com/publications/nava/adhi/chap7.htm",
    "quote": "In January 1895, Richard Wetherill, Alfred Wetherill, and Charlie Mason found Keet Seel.",
    "verified": true
  },
  {
    "id": "ks-rothman-stumbled",
    "citation": "Hal K. Rothman, “Navajo National Monument: A Place and Its People. An Administrative History” (National Park Service, 1991), chapter II (Founding Navajo National Monument; NPS online edition, hosted at npshistory.com)",
    "url": "https://npshistory.com/publications/nava/adhi/chap2.htm",
    "quote": "Again Wetherill had stumbled on one of the prizes hidden in the wilds of the Southwest.",
    "verified": true
  },
  {
    "id": "ks-rothman-name",
    "citation": "Hal K. Rothman, “Navajo National Monument: A Place and Its People. An Administrative History” (National Park Service, 1991), chapter II (Founding Navajo National Monument; NPS online edition, hosted at npshistory.com)",
    "url": "https://npshistory.com/publications/nava/adhi/chap2.htm",
    "quote": "later called Keet Seel, \"broken pottery\" in the Navajo language",
    "verified": true
  },
  {
    "id": "ks-rothman-route",
    "citation": "Hal K. Rothman, “Navajo National Monument: A Place and Its People. An Administrative History” (National Park Service, 1991), chapter II (Founding Navajo National Monument; NPS online edition, hosted at npshistory.com)",
    "url": "https://npshistory.com/publications/nava/adhi/chap2.htm",
    "quote": "unaware that it led toward a spectacular prehistoric ruin",
    "verified": true
  },
  {
    "id": "ks-rothman-nedi",
    "citation": "Hal K. Rothman, “Navajo National Monument: A Place and Its People. An Administrative History” (National Park Service, 1991), chapter II (Founding Navajo National Monument; NPS online edition, hosted at npshistory.com)",
    "url": "https://npshistory.com/publications/nava/adhi/chap2.htm",
    "quote": "John Wetherill hired Clatsozen Benully, Nedi Cloey's son-in-law, to take a group of six to the ruin on August 9, 1909.",
    "verified": true
  },
  {
    "id": "ks-rothman-collect",
    "citation": "Hal K. Rothman, “Navajo National Monument: A Place and Its People. An Administrative History” (National Park Service, 1991), chapter II (Founding Navajo National Monument; NPS online edition, hosted at npshistory.com)",
    "url": "https://npshistory.com/publications/nava/adhi/chap2.htm",
    "quote": "Wetherill perceived an extraordinary opportunity to make a collection of artifacts.",
    "verified": true
  },
  {
    "id": "ks-rothman-1897",
    "citation": "Hal K. Rothman, “Navajo National Monument: A Place and Its People. An Administrative History” (National Park Service, 1991), chapter II (Founding Navajo National Monument; NPS online edition, hosted at npshistory.com)",
    "url": "https://npshistory.com/publications/nava/adhi/chap2.htm",
    "quote": "In 1897, as part of an expedition with both intellectual and commercial objectives, Richard Wetherill brought another party to Keet Seel.",
    "verified": true
  },
  {
    "id": "ks-rothman-miners",
    "citation": "Hal K. Rothman, “Navajo National Monument: A Place and Its People. An Administrative History” (National Park Service, 1991), chapter II (Founding Navajo National Monument; NPS online edition, hosted at npshistory.com)",
    "url": "https://npshistory.com/publications/nava/adhi/chap2.htm",
    "quote": "a few days after a group of miners visited Keet Seel",
    "verified": true
  },
  {
    "id": "ks-rothman-fled",
    "citation": "Hal K. Rothman, “Navajo National Monument: A Place and Its People. An Administrative History” (National Park Service, 1991), chapter I (the western reservation; NPS online edition, hosted at npshistory.com)",
    "url": "https://npshistory.com/publications/nava/adhi/chap1.htm",
    "quote": "Some of the Navajo escaped capture and fled west, to the Navajo Mountain and Shonto Plateau areas.",
    "verified": true
  },
  {
    "id": "ks-rothman-12",
    "citation": "Hal K. Rothman, “Navajo National Monument: A Place and Its People. An Administrative History” (National Park Service, 1991), chapter III (the 1930s; NPS online edition, hosted at npshistory.com)",
    "url": "https://npshistory.com/publications/nava/adhi/chap3.htm",
    "quote": "About twelve Navajos lived in the canyon, one of whom appeared to control land usage.",
    "verified": true
  },
  {
    "id": "ks-rothman-115",
    "citation": "Hal K. Rothman, “Navajo National Monument: A Place and Its People. An Administrative History” (National Park Service, 1991), chapter VII (Preservation; NPS online edition, hosted at npshistory.com)",
    "url": "https://npshistory.com/publications/nava/adhi/chap7.htm",
    "quote": "Wetherill counted 115 rooms on his first trip",
    "verified": true
  },
  {
    "id": "ks-fewkes-info",
    "citation": "Jesse Walter Fewkes, “Preliminary Report on a Visit to the Navaho National Monument, Arizona”, Bureau of American Ethnology Bulletin 50, 1911 (Internet Archive scan)",
    "url": "https://archive.org/details/bulletin501911smit",
    "quote": "information was obtained from Navaho by Richard and John Wetherill of the existence of some of the large cliff-houses on Laguna creek and its branches",
    "verified": true
  },
  {
    "id": "ks-fewkes-guides",
    "citation": "Jesse Walter Fewkes, “Preliminary Report on a Visit to the Navaho National Monument, Arizona”, Bureau of American Ethnology Bulletin 50, 1911 (Internet Archive scan)",
    "url": "https://archive.org/details/bulletin501911smit",
    "quote": "Navaho guides said they were familiar with others in this neighborhood similar in structure and situation",
    "verified": true
  },
  {
    "id": "ks-nps-ancestors",
    "citation": "National Park Service, “Arizona: Navajo National Monument”",
    "url": "https://www.nps.gov/articles/navajo.htm",
    "quote": "The Hopi, San Juan Southern Paiute, Zuni, and Navajo Indians all trace their ancestors to Navajo National Monument.",
    "verified": true
  },
  {
    "id": "ks-nps-brochure",
    "citation": "National Park Service, Navajo National Monument, park brochure (2015)",
    "url": "https://www.npshistory.com/publications/nava/brochures/2015.pdf",
    "quote": "Rough translation of Navajo name meaning \"broken pottery scattered around.\"",
    "verified": true
  },
  {
    "id": "ks-wiki-known",
    "citation": "Wikipedia, “Navajo National Monument”, section “Discovery”",
    "url": "https://en.wikipedia.org/wiki/Navajo_National_Monument",
    "quote": "The site of Keet Seel was known to resident Navajos in the area for decades or longer prior to the first Europeans arriving in 1895",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "ei-rog-named",
    "citation": "Jacob Roggeveen, Dagverhaal der ontdekkings-reis (1838 edition of the journal of the 1721–22 voyage), entries for April 1722 (DBNL, public-domain text), entry for 5 April",
    "url": "https://www.dbnl.org/tekst/rogg021dagv01_01/rogg021dagv01_01_0016.php",
    "quote": "omdat het van ons op paaschdag ontdekt en gevonden is",
    "verified": true
  },
  {
    "id": "ei-rog-smoke",
    "citation": "Jacob Roggeveen, Dagverhaal der ontdekkings-reis (1838 edition of the journal of the 1721–22 voyage), entries for April 1722 (DBNL, public-domain text), entry for 6 April",
    "url": "https://www.dbnl.org/tekst/rogg021dagv01_01/rogg021dagv01_01_0016.php",
    "quote": "saegen wy van verscheyde plaetsen rook opgaen, waeruyt men besloot dat hetselve van menschen bewoond wierd",
    "verified": true
  },
  {
    "id": "ei-rog-canoe",
    "citation": "Jacob Roggeveen, Dagverhaal der ontdekkings-reis (1838 edition of the journal of the 1721–22 voyage), entries for April 1722 (DBNL, public-domain text), entry for 7 April",
    "url": "https://www.dbnl.org/tekst/rogg021dagv01_01/rogg021dagv01_01_0016.php",
    "quote": "een Paaschlander met desselfs vaertuyg aen ons boord",
    "verified": true
  },
  {
    "id": "ei-rog-food",
    "citation": "Jacob Roggeveen, Dagverhaal der ontdekkings-reis (1838 edition of the journal of the 1721–22 voyage), entries for April 1722 (DBNL, public-domain text), entry for 10 April",
    "url": "https://www.dbnl.org/tekst/rogg021dagv01_01/rogg021dagv01_01_0016.php",
    "quote": "bragten sy eene menigte van suykerriet, hoenderen, ubaswortelen en bananas",
    "verified": true
  },
  {
    "id": "ei-rog-huts",
    "citation": "Jacob Roggeveen, Dagverhaal der ontdekkings-reis (1838 edition of the journal of the 1721–22 voyage), entries for April 1722 (DBNL, public-domain text), entry for 10 April",
    "url": "https://www.dbnl.org/tekst/rogg021dagv01_01/rogg021dagv01_01_0016.php",
    "quote": "syn sonder eenig cieraed, hebbende eene lenkte van 50 voeten en de breete van 15",
    "verified": true
  },
  {
    "id": "ei-rog-statues",
    "citation": "Jacob Roggeveen, Dagverhaal der ontdekkings-reis (1838 edition of the journal of the 1721–22 voyage), entries for April 1722 (DBNL, public-domain text), entry for 10 April",
    "url": "https://www.dbnl.org/tekst/rogg021dagv01_01/rogg021dagv01_01_0016.php",
    "quote": "sy voor eenige bysondere hoog opgeregte steenenbeelden, vuuren aensteeken",
    "verified": true
  },
  {
    "id": "ei-rog-shot",
    "citation": "Jacob Roggeveen, Dagverhaal der ontdekkings-reis (1838 edition of the journal of the 1721–22 voyage), entries for April 1722 (DBNL, public-domain text), entry for 10 April",
    "url": "https://www.dbnl.org/tekst/rogg021dagv01_01/rogg021dagv01_01_0016.php",
    "quote": "namen de vlugt, met agterlating van 10",
    "verified": true
  },
  {
    "id": "ei-unesco-300",
    "citation": "UNESCO World Heritage Centre, “Rapa Nui National Park”, criterion (iii)",
    "url": "https://whc.unesco.org/en/list/715/",
    "quote": "A society of Polynesian origin that settled there c. A.D. 300",
    "verified": true
  },
  {
    "id": "ei-unesco-ouv",
    "citation": "UNESCO World Heritage Centre, “Rapa Nui National Park”, Brief Synthesis",
    "url": "https://whc.unesco.org/en/list/715/",
    "quote": "The island was colonized toward the end of the first millennium of the Christian era by a small group of settlers from Eastern Polynesia",
    "verified": true
  },
  {
    "id": "ei-uh-1200",
    "citation": "University of Hawaiʻi at Mānoa, news release on Hunt and Lipo, “Late Colonization of Easter Island”, Science, 9 March 2006",
    "url": "https://www.hawaii.edu/news/article.php?aId=1364",
    "quote": "but at least 400 to 800 years later, closer to 1200 A.D.",
    "verified": true
  },
  {
    "id": "ei-wiki-1200",
    "citation": "Wikipedia, “Easter Island”, lede",
    "url": "https://en.wikipedia.org/wiki/Easter_Island",
    "quote": "a 2007 study provided compelling evidence suggesting their arrival was closer to 1200",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "ei-wiki-name",
    "citation": "Wikipedia, “Easter Island”, section “Etymology”",
    "url": "https://en.wikipedia.org/wiki/Easter_Island",
    "quote": "was coined after the slave raids of the early 1860s",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "ei-wiki-pito",
    "citation": "Wikipedia, “Easter Island”, section “Etymology”",
    "url": "https://en.wikipedia.org/wiki/Easter_Island",
    "quote": "these being the three capes",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "ei-wiki-census",
    "citation": "Wikipedia, “Easter Island”, lede (2017 Chilean census)",
    "url": "https://en.wikipedia.org/wiki/Easter_Island",
    "quote": "3,512 (45%) identified as Rapa Nui",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "ei-wiki-rog",
    "citation": "Wikipedia, “Jacob Roggeveen”",
    "url": "https://en.wikipedia.org/wiki/Jacob_Roggeveen",
    "quote": "but instead found Easter Island (called so because he landed there on Easter Sunday)",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "ei-dict",
    "citation": "Dictionary.com, “Easter Island” (Why Is Easter Island Named “Easter”?)",
    "url": "https://www.dictionary.com/e/easter-island/",
    "quote": "since the Dutch explorer Jacob Roggeveen came across it in 1722",
    "verified": true
  },
  {
    "id": "hrp-masson-village",
    "citation": "C. Masson, “Narrative of Various Journeys in Balochistan, Afghanistan, the Panjab, and Kalat”, vol. I, Richard Bentley, London (1842; archive.org scan of the 1844 issue), pp. 452-454, on arriving at Haripah",
    "url": "https://archive.org/details/in.ernet.dli.2015.210709",
    "quote": "in front of the village and ruinous brick castle",
    "verified": true
  },
  {
    "id": "hrp-masson-tradition",
    "citation": "C. Masson, “Narrative of Various Journeys in Balochistan, Afghanistan, the Panjab, and Kalat”, vol. I, Richard Bentley, London (1842; archive.org scan of the 1844 issue), pp. 452-454, on the local tradition",
    "url": "https://archive.org/details/in.ernet.dli.2015.210709",
    "quote": "Tradition affirms the existence here of a city, so considerable that it extended to",
    "verified": true
  },
  {
    "id": "hrp-masson-inhabitants",
    "citation": "C. Masson, “Narrative of Various Journeys in Balochistan, Afghanistan, the Panjab, and Kalat”, vol. I, Richard Bentley, London (1842; archive.org scan of the 1844 issue), pp. 452-454, the inhabitants' warning",
    "url": "https://archive.org/details/in.ernet.dli.2015.210709",
    "quote": "We were cautioned by the inhabitants, that on the plain we were likely to be assailed by makkahs",
    "verified": true
  },
  {
    "id": "hrp-masson-faquir",
    "citation": "C. Masson, “Narrative of Various Journeys in Balochistan, Afghanistan, the Panjab, and Kalat”, vol. I, Richard Bentley, London (1842; archive.org scan of the 1844 issue), pp. 452-454, the stones credited to a faquir",
    "url": "https://archive.org/details/in.ernet.dli.2015.210709",
    "quote": "two circular perforated stones, affirmed to have been used as bangles",
    "verified": true
  },
  {
    "id": "hrp-masson-sangala",
    "citation": "C. Masson, “Narrative of Various Journeys in Balochistan, Afghanistan, the Panjab, and Kalat”, vol. I, Richard Bentley, London (1842; archive.org scan of the 1844 issue), pp. 452-454, on why he thought the site was Alexander's Sangala",
    "url": "https://archive.org/details/in.ernet.dli.2015.210709",
    "quote": "of Arrian's Sangala was here fulfilled",
    "verified": true
  },
  {
    "id": "hrp-cunn-1853",
    "citation": "A. Cunningham, “Report for the Year 1872-73”, Archaeological Survey of India vol. V, Calcutta 1875, pp. 105-108 (archive.org scan), on the fort and the date",
    "url": "https://archive.org/details/india.history.resource.86136",
    "quote": "In 1853 I was informed that Mer Singh, a Sikh, had built a fort at",
    "verified": true
  },
  {
    "id": "hrp-cunn-masson1826",
    "citation": "A. Cunningham, “Report for the Year 1872-73”, Archaeological Survey of India vol. V, Calcutta 1875, pp. 105-108 (archive.org scan), dating Masson's visit",
    "url": "https://archive.org/details/india.history.resource.86136",
    "quote": "visit was made in 1826",
    "verified": true
  },
  {
    "id": "hrp-cunn-temple",
    "citation": "A. Cunningham, “Report for the Year 1872-73”, Archaeological Survey of India vol. V, Calcutta 1875, pp. 105-108 (archive.org scan), what the people say of the north-west mound",
    "url": "https://archive.org/details/india.history.resource.86136",
    "quote": "Here the people say was the site of a great Hindu temple in the time of Raja Har Pal or Hara Pala",
    "verified": true
  },
  {
    "id": "hrp-cunn-naogaja",
    "citation": "A. Cunningham, “Report for the Year 1872-73”, Archaeological Survey of India vol. V, Calcutta 1875, pp. 105-108 (archive.org scan), the tomb and the stones on the same mound",
    "url": "https://archive.org/details/india.history.resource.86136",
    "quote": "which the people believed to be the thumb rings of the gigantic Naogaja",
    "verified": true
  },
  {
    "id": "hrp-cunn-ballast",
    "citation": "A. Cunningham, “Report for the Year 1872-73”, Archaeological Survey of India vol. V, Calcutta 1875, pp. 105-108 (archive.org scan), the railway ballast",
    "url": "https://archive.org/details/india.history.resource.86136",
    "quote": "they have more than sufficed to furnish brick ballast for about 100 miles of the Lahor and Multan Railway",
    "verified": true
  },
  {
    "id": "hrp-cunn-cleared",
    "citation": "A. Cunningham, “Report for the Year 1872-73”, Archaeological Survey of India vol. V, Calcutta 1875, pp. 105-108 (archive.org scan), his own excavations",
    "url": "https://archive.org/details/india.history.resource.86136",
    "quote": "so completely cleared out by the Railway contractors that I found very little worth preserving",
    "verified": true
  },
  {
    "id": "hrp-wiki-village",
    "citation": "Wikipedia, “Harappa”",
    "url": "https://en.wikipedia.org/wiki/Harappa",
    "quote": "that takes its name from a modern village near the former course of the Ravi River",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "hrp-wiki-sahni",
    "citation": "Wikipedia, “Daya Ram Sahni”",
    "url": "https://en.wikipedia.org/wiki/Daya_Ram_Sahni",
    "quote": "Sahni excavated the Indus Valley site at Harappa, the first of the Indus Valley sites to be excavated",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "hrp-wiki-masson",
    "citation": "Wikipedia, “Indus Valley Civilisation”, section on discovery and history of excavation",
    "url": "https://en.wikipedia.org/wiki/Indus_Valley_Civilisation",
    "quote": "Masson's major archaeological discovery in the Punjab was Harappa",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "hrp-wiki-ivc",
    "citation": "Wikipedia, “Indus Valley Civilisation”, on Marshall's term",
    "url": "https://en.wikipedia.org/wiki/Indus_Valley_Civilisation",
    "quote": "used the term 'Indus civilization' for the culture discovered at Harappa and Mohenjo-daro",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "hrp-tribune",
    "citation": "Supriya Varma, “Wonder land: Discovery of Harappa and Mohenjodaro 100 years ago”, The Tribune (India), 29 Sep 2024",
    "url": "https://www.tribuneindia.com/news/wonder-land-discovery-of-harappa-and-mohenjodaro-100-years-ago",
    "quote": "announcing to the world the discovery of Harappa in western Punjab and Mohenjodaro in Sindh",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "mjd-marshall-known",
    "citation": "J. Marshall (ed.), “Mohenjo-daro and the Indus Civilization”, vol. I, Arthur Probsthain, London 1931 (archive.org scan), ch. on the history of the excavation",
    "url": "https://archive.org/details/in.ernet.dli.2015.722",
    "quote": "The site had long been known to",
    "verified": true
  },
  {
    "id": "mjd-marshall-visited",
    "citation": "J. Marshall (ed.), “Mohenjo-daro and the Indus Civilization”, vol. I, Arthur Probsthain, London 1931 (archive.org scan), ch. on the history of the excavation",
    "url": "https://archive.org/details/in.ernet.dli.2015.722",
    "quote": "had been visited more than once by local archaeological officers",
    "verified": true
  },
  {
    "id": "mjd-marshall-1922",
    "citation": "J. Marshall (ed.), “Mohenjo-daro and the Indus Civilization”, vol. I, Arthur Probsthain, London 1931 (archive.org scan), ch. on the history of the excavation",
    "url": "https://archive.org/details/in.ernet.dli.2015.722",
    "quote": "but it was not until 1922, when Mr. R. D.",
    "verified": true
  },
  {
    "id": "mjd-marshall-villagers",
    "citation": "J. Marshall (ed.), “Mohenjo-daro and the Indus Civilization”, vol. I, Arthur Probsthain, London 1931 (archive.org scan), on the Buddhist stupa",
    "url": "https://archive.org/details/in.ernet.dli.2015.722",
    "quote": "Long before Mr. Banerji's arrival, villagers are said to have excavated beneath the hollow middle of the drum",
    "verified": true
  },
  {
    "id": "mjd-marshall-locally",
    "citation": "J. Marshall (ed.), “Mohenjo-daro and the Indus Civilization”, vol. I, Arthur Probsthain, London 1931 (archive.org scan), on the site's situation",
    "url": "https://archive.org/details/in.ernet.dli.2015.722",
    "quote": "on what is known locally as",
    "verified": true
  },
  {
    "id": "mjd-marshall-credit",
    "citation": "J. Marshall (ed.), “Mohenjo-daro and the Indus Civilization”, vol. I, Arthur Probsthain, London 1931 (archive.org scan), preface",
    "url": "https://archive.org/details/in.ernet.dli.2015.722",
    "quote": "to whom belongs the credit of having discovered, if not Mohenjo-daro itself, at any rate its high antiquity",
    "verified": true
  },
  {
    "id": "mjd-wiki-sindhi",
    "citation": "Wikipedia, “Mohenjo-daro”, section on etymology",
    "url": "https://en.wikipedia.org/wiki/Mohenjo-daro",
    "quote": "the modern name for the site, has been interpreted as",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "mjd-wiki-stupa",
    "citation": "Wikipedia, “Mohenjo-daro”, section on rediscovery and excavation",
    "url": "https://en.wikipedia.org/wiki/Mohenjo-daro",
    "quote": "known to be there and finding a flint scraper which convinced him of the site's antiquity",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "mjd-wiki-undoc",
    "citation": "Wikipedia, “Mohenjo-daro”, section on rediscovery and excavation",
    "url": "https://en.wikipedia.org/wiki/Mohenjo-daro",
    "quote": "The ruins of the city remained undocumented for around 3,700 years until R. D. Banerji",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "mjd-wiki-marshall",
    "citation": "Wikipedia, “John Marshall (archaeologist)”",
    "url": "https://en.wikipedia.org/wiki/John_Marshall_(archaeologist)",
    "quote": "Mohenjo-daro was discovered by R. D. Banerji in 1921",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "mjd-lindahall",
    "citation": "Linda Hall Library, “Scientist of the Day: R. D. Banerji”",
    "url": "https://www.lindahall.org/about/news/scientist-of-the-day/r-d-banerji/",
    "quote": "Banerji had discovered Mohenjo-daro, the oldest and best preserved settlement",
    "verified": true,
    "tertiary": false
  },
  {
    "id": "nim-layard-awad",
    "citation": "A. H. Layard, “Nineveh and its Remains”, new edition without abridgment, G. P. Putnam, New York 1854 (archive.org scan, vol. I), ch. 2, Awad at Naifa",
    "url": "https://archive.org/details/ninevehanditsre09layagoog",
    "quote": "He had long been acquainted with the ruins, and entertained me with traditions connected with them",
    "verified": true
  },
  {
    "id": "nim-layard-awad-workmen",
    "citation": "A. H. Layard, “Nineveh and its Remains”, new edition without abridgment, G. P. Putnam, New York 1854 (archive.org scan, vol. I), ch. 2, Awad sent to fetch workmen",
    "url": "https://archive.org/details/ninevehanditsre09layagoog",
    "quote": "Awad volunteered to walk, in the middle of the night",
    "verified": true
  },
  {
    "id": "nim-layard-tales",
    "citation": "A. H. Layard, “Nineveh and its Remains”, new edition without abridgment, G. P. Putnam, New York 1854 (archive.org scan, vol. I), ch. 2, the legend of Nimrod's gnat",
    "url": "https://archive.org/details/ninevehanditsre09layagoog",
    "quote": "Such are the tales to this day repeated by the Arabs who wander round the remains of a great city",
    "verified": true
  },
  {
    "id": "nim-layard-unwittingly",
    "citation": "A. H. Layard, “Nineveh and its Remains”, new edition without abridgment, G. P. Putnam, New York 1854 (archive.org scan, vol. I), ch. 2, the legend of Nimrod's gnat",
    "url": "https://archive.org/details/ninevehanditsre09layagoog",
    "quote": "by their traditions, they unwittingly help to identify",
    "verified": true
  },
  {
    "id": "nim-layard-name",
    "citation": "A. H. Layard, “Nineveh and its Remains”, new edition without abridgment, G. P. Putnam, New York 1854 (archive.org scan, vol. I), ch. 1, on the ruins and their name",
    "url": "https://archive.org/details/ninevehanditsre09layagoog",
    "quote": "attributing its foundation to Nimrod, whose name the ruins now bear",
    "verified": true
  },
  {
    "id": "nim-layard-village",
    "citation": "A. H. Layard, “Nineveh and its Remains”, new edition without abridgment, G. P. Putnam, New York 1854 (archive.org scan, vol. I), ch. 2, arrival at the mound",
    "url": "https://archive.org/details/ninevehanditsre09layagoog",
    "quote": "the small village of Nimroud, like Naifa, a heap of ruins",
    "verified": true
  },
  {
    "id": "nim-layard-arabs",
    "citation": "A. H. Layard, “Nineveh and its Remains”, new edition without abridgment, G. P. Putnam, New York 1854 (archive.org scan, vol. I), ch. 2, first walk over the mound",
    "url": "https://archive.org/details/ninevehanditsre09layagoog",
    "quote": "The Arabs watched my motions as I wandered to and fro, and observed with surprise the objects I had collected",
    "verified": true
  },
  {
    "id": "nim-layard-tribe",
    "citation": "A. H. Layard, “Nineveh and its Remains”, new edition without abridgment, G. P. Putnam, New York 1854 (archive.org scan, vol. I), ch. 2, what Awad told him",
    "url": "https://archive.org/details/ninevehanditsre09layagoog",
    "quote": "the Arab tribe of Abou Salman had moved from the plain of Nimroud, which they usually inhabited",
    "verified": true
  },
  {
    "id": "nim-layard-botta",
    "citation": "A. H. Layard, “Nineveh and its Remains”, new edition without abridgment, G. P. Putnam, New York 1854 (archive.org scan, vol. I), ch. 1, on Botta and Nimroud",
    "url": "https://archive.org/details/ninevehanditsre09layagoog",
    "quote": "particularly calling his attention to the mound of Nimroud",
    "verified": true
  },
  {
    "id": "nim-layard-honor",
    "citation": "A. H. Layard, “Nineveh and its Remains”, new edition without abridgment, G. P. Putnam, New York 1854 (archive.org scan, vol. I), ch. 1, on Botta",
    "url": "https://archive.org/details/ninevehanditsre09layagoog",
    "quote": "to him is due the honor of having found the first Assyrian monument",
    "verified": true
  },
  {
    "id": "nim-rich-villagers",
    "citation": "C. J. Rich, “Narrative of a Residence in Koordistan, and on the Site of Ancient Nineveh”, vol. II, James Duncan, London 1836, ch. XVIII, “Ruins of Nimrod's City” (archive.org scan; Rich visited in 1820)",
    "url": "https://archive.org/details/narrativeofresi02rich",
    "quote": "It is curious that the villagers of Deraweish still consider Nimrod as their founder",
    "verified": true
  },
  {
    "id": "nim-rich-tales",
    "citation": "C. J. Rich, “Narrative of a Residence in Koordistan”, vol. II, 1836, ch. XVIII",
    "url": "https://archive.org/details/narrativeofresi02rich",
    "quote": "The village story-tellers have a book they call the",
    "verified": true
  },
  {
    "id": "nim-wiki-arabic",
    "citation": "Wikipedia, “Nimrud”, section on earlier identifications (Ashur)",
    "url": "https://en.wikipedia.org/wiki/Nimrud",
    "quote": "Sir Henry Rawlinson mentioned that the Arabic geographers referred to it as Athur",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "nim-wiki-ainsworth",
    "citation": "Wikipedia, “Nimrud”, section on earlier identifications",
    "url": "https://en.wikipedia.org/wiki/Nimrud",
    "quote": "The site of Nimrud was visited by William Francis Ainsworth in 1837",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "nim-wiki-nineveh",
    "citation": "Wikipedia, “Nimrud”, section on Nineveh",
    "url": "https://en.wikipedia.org/wiki/Nimrud",
    "quote": "Prior to 1850, Layard believed that the site of",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "nim-wiki-neoassyrian",
    "citation": "Wikipedia, “Neo-Assyrian Empire”",
    "url": "https://en.wikipedia.org/wiki/Neo-Assyrian_Empire",
    "quote": "Layard discovered ruins of numerous palaces, including the Northwest Palace of Ashurnasirpal II",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "tut-carter-vol1",
    "citation": "H. Carter and A. C. Mace, \"The Tomb of Tut-ankh-Amen\", vol. I, Cassell, 1923 (archive.org scan)",
    "url": "https://archive.org/details/in.ernet.dli.2015.77344",
    "quote": "I was greeted by the announcement that a step cut in the rock had been discovered underneath the very first hut to be attacked",
    "verified": true
  },
  {
    "id": "tut-carter-vol1-robbers",
    "citation": "H. Carter and A. C. Mace, \"The Tomb of Tut-ankh-Amen\", vol. I, Cassell, 1923 (archive.org scan)",
    "url": "https://archive.org/details/in.ernet.dli.2015.77344",
    "quote": "Tut-ankh Amen’s tomb was entered by robbers within ten, or at most fifteen, years of his death",
    "verified": true
  },
  {
    "id": "tut-diary",
    "citation": "Howard Carter, diary, season 1922-23 (TAA i.2.1.25), \"Tutankhamun: Anatomy of an Excavation\", Griffith Institute, University of Oxford",
    "url": "https://tutankhamun.griffith.ox.ac.uk/journals-and-diaries/taa-i2125-53-1st-season/taa-i2125",
    "quote": "At about 10 am I discovered beneath almost the first hut attacked the first traces of the Entrance of the tomb",
    "verified": true
  },
  {
    "id": "tut-notes-staff",
    "citation": "Howard Carter, notebook of lecture notes, TAA i.12.04, Griffith Institute, University of Oxford (transcription)",
    "url": "https://tutankhamun.griffith.ox.ac.uk/miscellaneous/taa-i12/taa-i1204",
    "quote": "a step in the rock had been discovered, and that was the real reason why the work had been temporarily stopped",
    "verified": true
  },
  {
    "id": "tut-notes-huts",
    "citation": "Howard Carter, notebook of lecture notes, TAA i.12.03, Griffith Institute, University of Oxford (transcription)",
    "url": "https://tutankhamun.griffith.ox.ac.uk/miscellaneous/taa-i12/taa-i1203",
    "quote": "Immediately above was the beginning of a group of workmen’s huts built of rough stonework",
    "verified": true
  },
  {
    "id": "tut-wiki-carter",
    "citation": "Wikipedia, \"Howard Carter\"",
    "url": "https://en.wikipedia.org/wiki/Howard_Carter",
    "quote": "According to Carter's published account, the workmen discovered the step while digging beneath the remains of the huts",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "tut-wiki-disc",
    "citation": "Wikipedia, \"Discovery of the tomb of Tutankhamun\", note on the water-boy",
    "url": "https://en.wikipedia.org/wiki/Discovery_of_the_tomb_of_Tutankhamun",
    "quote": "identify the water-boy as Hussein Abd el-Rassul, a member of a prominent local family",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "tut-wiki-riggs",
    "citation": "Wikipedia, \"Discovery of the tomb of Tutankhamun\", note citing Christina Riggs",
    "url": "https://en.wikipedia.org/wiki/Discovery_of_the_tomb_of_Tutankhamun",
    "quote": "Christina Riggs, suggests the story may instead be a conflation of Keedick's account",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "tut-wiki-tut",
    "citation": "Wikipedia, \"Tutankhamun\"",
    "url": "https://en.wikipedia.org/wiki/Tutankhamun",
    "quote": "Carter discovered the actual tomb of Tutankhamun (KV62) in November 1922.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "tut-natgeo",
    "citation": "Simon Ingram, \"Unmasking Howard Carter\", National Geographic History, 2023",
    "url": "https://www.nationalgeographic.com/history/article/howard-carter-tomb-tutankhamun",
    "quote": "Unmasking Howard Carter—the man who found Tutankhamun",
    "verified": true
  },
  {
    "id": "alt-wiki-en",
    "citation": "Wikipedia, \"Cave of Altamira\"",
    "url": "https://en.wikipedia.org/wiki/Cave_of_Altamira",
    "quote": "The site was discovered in 1868 by Modesto Cubillas and subsequently studied by Marcelino Sanz de Sautuola.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "alt-wiki-en-tiler",
    "citation": "Wikipedia, \"Cave of Altamira\", Discovery section",
    "url": "https://en.wikipedia.org/wiki/Cave_of_Altamira",
    "quote": "following its discovery a decade earlier by local tiler Modesto Cubillas",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "alt-wiki-en-rockfall",
    "citation": "Wikipedia, \"Cave of Altamira\"",
    "url": "https://en.wikipedia.org/wiki/Cave_of_Altamira",
    "quote": "Around 13,000 years ago a rockfall sealed the cave's entrance, preserving its contents until its eventual discovery",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "alt-wiki-sautuola",
    "citation": "Wikipedia, \"Marcelino Sanz de Sautuola\"",
    "url": "https://en.wikipedia.org/wiki/Marcelino_Sanz_de_Sautuola",
    "quote": "was well known to local people, but had not been given much attention until 1868",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "alt-wiki-sautuola-maria",
    "citation": "Wikipedia, \"Marcelino Sanz de Sautuola\"",
    "url": "https://en.wikipedia.org/wiki/Marcelino_Sanz_de_Sautuola",
    "quote": "He did not become aware of the paintings until 1879, when his eight-year-old daughter María noticed that the ceiling was covered with images of bison.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "alt-wiki-sautuola-box",
    "citation": "Wikipedia, \"Marcelino Sanz de Sautuola\", infobox",
    "url": "https://en.wikipedia.org/wiki/Marcelino_Sanz_de_Sautuola",
    "quote": "Discoverer and researcher of Altamira",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "alt-wiki-es-comm",
    "citation": "Wikipedia (Spanish), \"Cueva de Altamira\", Historia del descubrimiento",
    "url": "https://es.wikipedia.org/wiki/Cueva_de_Altamira",
    "quote": "Cubillas se lo comunicó a Marcelino Sanz de Sautuola, rico propietario local",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "alt-wiki-es-nina",
    "citation": "Wikipedia (Spanish), \"Cueva de Altamira\", Historia del descubrimiento",
    "url": "https://es.wikipedia.org/wiki/Cueva_de_Altamira",
    "quote": "El descubrimiento de las pinturas rupestres lo realizó, en realidad, la niña.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "alt-wiki-es-lines",
    "citation": "Wikipedia (Spanish), \"Cueva de Altamira\", Historia del descubrimiento",
    "url": "https://es.wikipedia.org/wiki/Cueva_de_Altamira",
    "quote": "reconoció algunos signos abstractos, como rayas negras repetidas, a las que no dio ninguna importancia por no considerarlas obra humana",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "alt-wiki-es-karst",
    "citation": "Wikipedia (Spanish), \"Cueva de Altamira\", Historia del descubrimiento",
    "url": "https://es.wikipedia.org/wiki/Cueva_de_Altamira",
    "quote": "el descubrimiento de una más no supuso ninguna novedad",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "alt-wiki-es-dog",
    "citation": "Wikipedia (Spanish), \"Cueva de Altamira\", Historia del descubrimiento",
    "url": "https://es.wikipedia.org/wiki/Cueva_de_Altamira",
    "quote": "quien yendo de caza encontró la entrada al intentar liberar a su perro",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "alt-wiki-es-visit",
    "citation": "Wikipedia (Spanish), \"Cueva de Altamira\", Historia del descubrimiento",
    "url": "https://es.wikipedia.org/wiki/Cueva_de_Altamira",
    "quote": "no la visitó hasta al menos 1875, y muy probablemente en 1876",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "alt-wiki-es-tenant",
    "citation": "Wikipedia (Spanish), \"Cueva de Altamira\", Historia del descubrimiento",
    "url": "https://es.wikipedia.org/wiki/Cueva_de_Altamira",
    "quote": "de cuya finca era aparcero",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "alt-geocaching",
    "citation": "Geocaching listing GC7VB92, text on the cave's history (author not stated)",
    "url": "https://www.geocaching.com/geocache/GC7VB92",
    "quote": "La cavidad fue descubierta por un lugareño, Modesto Cubillas, hacia el año 1868.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "alt-unican",
    "citation": "Universidad de Cantabria, Altamira \"History of discoveries\": \"Mr. Marcelino Sanz de Sautuola\"",
    "url": "https://grupos.unican.es/arte/ingles/prehist/histo/D3.htm",
    "quote": "showed the world for the first time the palaeolithic rock art through the paintings of Altamira, found in 1879",
    "verified": true
  },
  {
    "id": "alt-xataka",
    "citation": "Andres P. Mohorte, \"¿Quién descubrió Altamira?\", Xataka, 26 Sept 2018",
    "url": "https://www.xataka.com/magnet/quien-descubrio-altamira-tatarabuelo-ana-botin-pinturas-modesto-cubillas-cueva",
    "quote": "El oficial, en efecto, señala siempre a Sautuola y su hija como las dos personas que se toparon por primera vez con las pinturas.",
    "verified": true
  },
  {
    "id": "alt-xataka-2",
    "citation": "Andres P. Mohorte, \"¿Quién descubrió Altamira?\", Xataka, 26 Sept 2018",
    "url": "https://www.xataka.com/magnet/quien-descubrio-altamira-tatarabuelo-ana-botin-pinturas-modesto-cubillas-cueva",
    "quote": "descubrió la cueva; Sautuola las pinturas",
    "verified": true
  },
  {
    "id": "ctl-project-history",
    "citation": "Çatalhöyük Research Project, \"History of the Excavations\", catalhoyuk.com",
    "url": "https://catalhoyuk.com/node/61",
    "verified": true,
    "quote": "locals in the region were well aware of its existence"
  },
  {
    "id": "ctl-project-continuous",
    "citation": "Çatalhöyük Research Project, \"History of the Excavations\", catalhoyuk.com (same page)",
    "url": "https://catalhoyuk.com/node/61",
    "verified": true,
    "quote": "used by different communities almost continuously from the Neolithic right up to the present day"
  },
  {
    "id": "ctl-project-stumbled",
    "citation": "Çatalhöyük Research Project, \"History of the Excavations\", catalhoyuk.com (the 1958 entry, same page)",
    "url": "https://catalhoyuk.com/node/61",
    "verified": true,
    "quote": "Çatalhöyük was stumbled upon by a team of British archaeologists: David French, Alan Hall and James Mellaart"
  },
  {
    "id": "ctl-ba-mound",
    "citation": "\"James Mellaart 1925–2012\", Biographical Memoirs of Fellows of the British Academy XIV (2015), pp. 411–420",
    "url": "https://www.thebritishacademy.ac.uk/documents/1521/17_Mellaart_1820.pdf",
    "verified": true,
    "quote": "Mellaart discovered the Neolithic date of a large mound in the Konya Plain called Çatalhöyük"
  },
  {
    "id": "ctl-ba-distance",
    "citation": "\"James Mellaart 1925–2012\", Biographical Memoirs of Fellows of the British Academy XIV (2015), pp. 411–420",
    "url": "https://www.thebritishacademy.ac.uk/documents/1521/17_Mellaart_1820.pdf",
    "verified": true,
    "quote": "He had actually seen the site in the distance in the early 1950s"
  },
  {
    "id": "ctl-ba-arlette",
    "citation": "\"James Mellaart 1925–2012\", Biographical Memoirs of Fellows of the British Academy XIV (2015), pp. 411–420",
    "url": "https://www.thebritishacademy.ac.uk/documents/1521/17_Mellaart_1820.pdf",
    "verified": true,
    "quote": "in the village by Çatalhöyük it is she who is still remembered as the excavator of the site"
  },
  {
    "id": "ctl-unesco-village",
    "citation": "Republic of Türkiye, \"The Neolithic Site of Çatalhöyük\", UNESCO World Heritage nomination dossier (ref. 1405), 2011",
    "url": "https://whc.unesco.org/uploads/nominations/1405.pdf",
    "verified": true,
    "quote": "Çatalhöyük lies within the village boundaries of Küçükköy, a small village of approximately 100 hundred houses"
  },
  {
    "id": "ctl-unesco-1952",
    "citation": "Republic of Türkiye, \"The Neolithic Site of Çatalhöyük\", UNESCO World Heritage nomination dossier (ref. 1405), 2011",
    "url": "https://whc.unesco.org/uploads/nominations/1405.pdf",
    "verified": true,
    "quote": "Çatalhöyük was observed from a distance in 1952"
  },
  {
    "id": "ctl-unesco-1958",
    "citation": "Republic of Türkiye, \"The Neolithic Site of Çatalhöyük\", UNESCO World Heritage nomination dossier (ref. 1405), 2011",
    "url": "https://whc.unesco.org/uploads/nominations/1405.pdf",
    "verified": true,
    "quote": "In 1958, he, David French, and Alan Hall visited the mound and exposed areas revealing mud brick buildings"
  },
  {
    "id": "ctl-unesco-plough",
    "citation": "Republic of Türkiye, \"The Neolithic Site of Çatalhöyük\", UNESCO World Heritage nomination dossier (ref. 1405), 2011",
    "url": "https://whc.unesco.org/uploads/nominations/1405.pdf",
    "verified": true,
    "quote": "Roger Matthews noted evidence for historic ploughing and agricultural use"
  },
  {
    "id": "ctl-wiki-name",
    "citation": "Wikipedia, \"Çatalhöyük\"",
    "url": "https://en.wikipedia.org/wiki/%C3%87atalh%C3%B6y%C3%BCk",
    "verified": true,
    "quote": "from Turkish çatal \"fork\" + höyük",
    "tertiary": true
  },
  {
    "id": "ctl-wiki-discovered",
    "citation": "Wikipedia, \"Çatalhöyük\"",
    "url": "https://en.wikipedia.org/wiki/%C3%87atalh%C3%B6y%C3%BCk",
    "verified": true,
    "quote": "The site was discovered by James Mellaart in 1958 during a regional survey of the Konya Plain.",
    "tertiary": true
  },
  {
    "id": "ctl-mellaart-1962",
    "citation": "J. Mellaart, \"Excavations at Çatal Hüyük, First Preliminary Report, 1961\", Anatolian Studies 12 (1962), Cambridge University Press",
    "url": "https://cambridge.org/core/services/aop-cambridge-core/content/view/9AB698544FFD6EF2918A691AAA4486C2/S0066154600002283a.pdf/excavations_at_catal_huyuk_first_preliminary_report_1961.pdf",
    "verified": false,
    "quote": "discovered during our survey of the Konya Plain in November, 1958",
    "todo": "Cambridge refuses automated fetches and the paper is not open elsewhere. The quote came from a search-result snippet, not from the page; open the paper, confirm the wording and what it says about how the mound was reached and who was on the plain, then set verified."
  },
  {
    "id": "hat-texier-guided",
    "citation": "C. Texier, \"Asie Mineure: description géographique, historique et archéologique\", Paris: Firmin Didot, 1862 (popular edition of the 1839 Description de l'Asie Mineure; archive.org scan), the Boghaz keui (Ptérium) chapters, on the temple",
    "url": "https://archive.org/details/asiemineuredesc01texigoog",
    "quote": "guidé par les habitants du village, je portai mon attention sur les rochers qui entourent le temple",
    "verified": true
  },
  {
    "id": "hat-texier-yazilikaya",
    "citation": "C. Texier, \"Asie Mineure: description géographique, historique et archéologique\", Paris: Firmin Didot, 1862 (popular edition of the 1839 Description de l'Asie Mineure; archive.org scan), the Boghaz keui (Ptérium) chapters, on Yazılıkaya",
    "url": "https://archive.org/details/asiemineuredesc01texigoog",
    "quote": "c'est ainsi que le désignent les habitants",
    "verified": true
  },
  {
    "id": "hat-texier-defile",
    "citation": "C. Texier, \"Asie Mineure: description géographique, historique et archéologique\", Paris: Firmin Didot, 1862 (popular edition of the 1839 Description de l'Asie Mineure; archive.org scan), the Boghaz keui (Ptérium) chapters, on the Ptérie",
    "url": "https://archive.org/details/asiemineuredesc01texigoog",
    "quote": "Boghaz keui, le village du défilé",
    "verified": true
  },
  {
    "id": "hat-texier-1834",
    "citation": "C. Texier, \"Asie Mineure: description géographique, historique et archéologique\", Paris: Firmin Didot, 1862 (popular edition of the 1839 Description de l'Asie Mineure; archive.org scan), the Boghaz keui (Ptérium) chapters, on the finding of the ruins",
    "url": "https://archive.org/details/asiemineuredesc01texigoog",
    "quote": "nous avons retrouvé dans le village de Boghaz keui le 28 juillet 1834",
    "verified": true
  },
  {
    "id": "hat-texier-village",
    "citation": "C. Texier, \"Asie Mineure: description géographique, historique et archéologique\", Paris: Firmin Didot, 1862 (popular edition of the 1839 Description de l'Asie Mineure; archive.org scan), the Boghaz keui (Ptérium) chapters, same passage",
    "url": "https://archive.org/details/asiemineuredesc01texigoog",
    "quote": "l'obscur village turc est devenu célèbre parmi les érudits",
    "verified": true
  },
  {
    "id": "hat-texier-cultivated",
    "citation": "C. Texier, \"Asie Mineure: description géographique, historique et archéologique\", Paris: Firmin Didot, 1862 (popular edition of the 1839 Description de l'Asie Mineure; archive.org scan), the Boghaz keui (Ptérium) chapters, on the site",
    "url": "https://archive.org/details/asiemineuredesc01texigoog",
    "quote": "le terrain cultivé par les habitants forme quelques ondulations",
    "verified": true
  },
  {
    "id": "hat-texier-learned",
    "citation": "C. Texier, \"Asie Mineure: description géographique, historique et archéologique\", Paris: Firmin Didot, 1862 (popular edition of the 1839 Description de l'Asie Mineure; archive.org scan), the Boghaz keui (Ptérium) chapters, on Yazılıkaya",
    "url": "https://archive.org/details/asiemineuredesc01texigoog",
    "quote": "il existait une enceinte taillée dans le roc, et autour de laquelle sont sculptés des bas-reliefs",
    "verified": true
  },
  {
    "id": "hat-texier-peasants",
    "citation": "C. Texier, \"Asie Mineure: description géographique, historique et archéologique\", Paris: Firmin Didot, 1862 (popular edition of the 1839 Description de l'Asie Mineure; archive.org scan), the Boghaz keui (Ptérium) chapters, on Yazılıkaya",
    "url": "https://archive.org/details/asiemineuredesc01texigoog",
    "quote": "les paysans craindraient de s'y trouver à la tombée de la nuit",
    "verified": true
  },
  {
    "id": "hat-texier-lumiere",
    "citation": "C. Texier, \"Asie Mineure: description géographique, historique et archéologique\", Paris: Firmin Didot, 1862 (popular edition of the 1839 Description de l'Asie Mineure; archive.org scan), the Boghaz keui (Ptérium) chapters, same passage",
    "url": "https://archive.org/details/asiemineuredesc01texigoog",
    "quote": "nous avons remis en lumière une ville oubliée depuis vingt-cinq siècles",
    "verified": true
  },
  {
    "id": "hat-ham-agha",
    "citation": "W. J. Hamilton, \"Researches in Asia Minor, Pontus, and Armenia\", vol. I, London: John Murray, 1842, ch. XXII (archive.org scan)",
    "url": "https://archive.org/details/researchesinasia01hami",
    "quote": "Here I was conducted to the konak of the Agha, who was absent at Constantinople",
    "verified": true
  },
  {
    "id": "hat-ham-coins",
    "citation": "W. J. Hamilton, \"Researches in Asia Minor, Pontus, and Armenia\", vol. I, London: John Murray, 1842, ch. XXII (archive.org scan)",
    "url": "https://archive.org/details/researchesinasia01hami",
    "quote": "The son of the Agha of Boghaz Kieui said that many were formerly found there",
    "verified": true
  },
  {
    "id": "hat-ham-quarry",
    "citation": "W. J. Hamilton, \"Researches in Asia Minor, Pontus, and Armenia\", vol. I, London: John Murray, 1842, ch. XXII (archive.org scan), on the temple",
    "url": "https://archive.org/details/researchesinasia01hami",
    "quote": "The destruction of the building may in great part be attributed to a desire to extract materials of such value",
    "verified": true
  },
  {
    "id": "hat-ham-texier",
    "citation": "W. J. Hamilton, \"Researches in Asia Minor, Pontus, and Armenia\", vol. I, London: John Murray, 1842, ch. XXII (archive.org scan)",
    "url": "https://archive.org/details/researchesinasia01hami",
    "quote": "I visited the interesting discoveries of M. Texier, who remained here eight days",
    "verified": true
  },
  {
    "id": "hat-ham-bas",
    "citation": "W. J. Hamilton, \"Researches in Asia Minor, Pontus, and Armenia\", vol. I, London: John Murray, 1842, ch. XXII (archive.org scan), on Yazılıkaya",
    "url": "https://archive.org/details/researchesinasia01hami",
    "quote": "the remarkable bas-reliefs, which were discovered by M. Texier",
    "verified": true
  },
  {
    "id": "hat-wiki-discovered",
    "citation": "Wikipedia, \"Hattusa\", Archaeology section",
    "url": "https://en.wikipedia.org/wiki/Hattusa",
    "quote": "where in 1834 he discovered monumental ruins near the town of Boğazköy",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "hat-wiki-lead",
    "citation": "Wikipedia, \"Hattusa\", introduction",
    "url": "https://en.wikipedia.org/wiki/Hattusa",
    "quote": "French archeologist Charles Texier brought attention to the ruins after his visit in 1834",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "hat-wiki-perrot",
    "citation": "Wikipedia, \"Hattusa\", Archaeology section",
    "url": "https://en.wikipedia.org/wiki/Hattusa",
    "quote": "Perrot was the first to suggest, in 1886, that Boğazköy was the Hittite capital of Hattusa",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "hat-wiki-chantre",
    "citation": "Wikipedia, \"Hattusa\", Archaeology section",
    "url": "https://en.wikipedia.org/wiki/Hattusa",
    "quote": "opened some trial trenches at the village then called Boğazköy, in 1893–94",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "hat-gac",
    "citation": "Directorate General of Cultural Assets and Museums of Türkiye, \"Hattusha Boğazköy: Explore the Capital of the Hittite Empire\", Google Arts & Culture",
    "url": "https://artsandculture.google.com/story/XAWBKlpTHSD1Ug",
    "quote": "In 1834, Charles Texier discovered the ruins of Boğazköy in north-eastern Central Anatolia",
    "verified": true
  },
  {
    "id": "bag-dang-pandoo",
    "citation": "F. Dangerfield, “Some Account of the Caves near Baug, called the Panch Pandoo”, Transactions of the Literary Society of Bombay vol. II (1820), pp. 206-214 (archive.org scan), on the name",
    "url": "https://archive.org/details/transactionsofli02asiauoft",
    "quote": "derive their name from the same fabulous tradition as all remains of Hindu antiquity",
    "verified": true
  },
  {
    "id": "bag-dang-churn",
    "citation": "F. Dangerfield, “Some Account of the Caves near Baug, called the Panch Pandoo”, Transactions of the Literary Society of Bombay vol. II (1820), pp. 206-214 (archive.org scan), on the rock-cut stupa in the inner chamber",
    "url": "https://archive.org/details/transactionsofli02asiauoft",
    "quote": "is what the natives term",
    "verified": true
  },
  {
    "id": "bag-dang-ganesa",
    "citation": "F. Dangerfield, “Some Account of the Caves near Baug, called the Panch Pandoo”, Transactions of the Literary Society of Bombay vol. II (1820), pp. 206-214 (archive.org scan), on the veranda rooms",
    "url": "https://archive.org/details/transactionsofli02asiauoft",
    "quote": "a bad representation of Ganesa",
    "verified": true
  },
  {
    "id": "bag-dang-bheels",
    "citation": "F. Dangerfield, “Some Account of the Caves near Baug, called the Panch Pandoo”, Transactions of the Literary Society of Bombay vol. II (1820), pp. 206-214 (archive.org scan), on the surrounding country",
    "url": "https://archive.org/details/transactionsofli02asiauoft",
    "quote": "peopled by Bheels of the wildest description",
    "verified": true
  },
  {
    "id": "bag-dang-notrad",
    "citation": "F. Dangerfield, “Some Account of the Caves near Baug, called the Panch Pandoo”, Transactions of the Literary Society of Bombay vol. II (1820), pp. 206-214 (archive.org scan), closing remarks",
    "url": "https://archive.org/details/transactionsofli02asiauoft",
    "quote": "the natives have no tradition",
    "verified": true
  },
  {
    "id": "bag-dang-tigers",
    "citation": "F. Dangerfield, “Some Account of the Caves near Baug, called the Panch Pandoo”, Transactions of the Literary Society of Bombay vol. II (1820), pp. 206-214 (archive.org scan), on entering the caves",
    "url": "https://archive.org/details/transactionsofli02asiauoft",
    "quote": "tigers, which abound in this country, have been found in the interior of the caves",
    "verified": true
  },
  {
    "id": "bag-dang-camp",
    "citation": "F. Dangerfield, “Some Account of the Caves near Baug, called the Panch Pandoo”, Transactions of the Literary Society of Bombay vol. II (1820), pp. 206-214 (archive.org scan), the dateline at the end of the paper",
    "url": "https://archive.org/details/transactionsofli02asiauoft",
    "quote": "Camp at Mhow, May, 1818",
    "verified": true
  },
  {
    "id": "bag-dang-read",
    "citation": "F. Dangerfield, “Some Account of the Caves near Baug, called the Panch Pandoo”, Transactions of the Literary Society of Bombay vol. II (1820), pp. 206-214 (archive.org scan), the heading of the paper",
    "url": "https://archive.org/details/transactionsofli02asiauoft",
    "quote": "28th July, 1818",
    "verified": true
  },
  {
    "id": "bag-marshall-first",
    "citation": "J. Marshall and others, “The Bagh Caves in the Gwalior State”, India Society, London, 1927 (archive.org scan), “Literature”",
    "url": "https://archive.org/details/baghcavesingwali0000etal",
    "quote": "These caves were discovered in modern times, or at any rate first described to the world of antiquarians by Lieutenant Dangerfield",
    "verified": true
  },
  {
    "id": "bag-marshall-pandava",
    "citation": "J. Marshall and others, “The Bagh Caves in the Gwalior State”, India Society, London, 1927 (archive.org scan), on Cave 2",
    "url": "https://archive.org/details/baghcavesingwali0000etal",
    "quote": "known popularly as the Pandavonki gupha or Pandava’s cave",
    "verified": true
  },
  {
    "id": "bag-marshall-local",
    "citation": "J. Marshall and others, “The Bagh Caves in the Gwalior State”, India Society, London, 1927 (archive.org scan), on Cave 3",
    "url": "https://archive.org/details/baghcavesingwali0000etal",
    "quote": "The third cave of the series is known locally as the Aathikhana or elephant stable",
    "verified": true
  },
  {
    "id": "bag-marshall-worship",
    "citation": "J. Marshall and others, “The Bagh Caves in the Gwalior State”, India Society, London, 1927 (archive.org scan), on the iconography",
    "url": "https://archive.org/details/baghcavesingwali0000etal",
    "quote": "the ancient sanctuaries of a banished religion attract Hindu worshippers",
    "verified": true
  },
  {
    "id": "bag-marshall-bhils",
    "citation": "J. Marshall and others, “The Bagh Caves in the Gwalior State”, India Society, London, 1927 (archive.org scan), the account of a visit by one of the contributors",
    "url": "https://archive.org/details/baghcavesingwali0000etal",
    "quote": "boys and girls of the local aboriginal Bhils",
    "verified": true
  },
  {
    "id": "bag-mpt",
    "citation": "Madhya Pradesh Tourism (madhya-pradesh-tourism.com), “Bagh Caves”, section “Rediscovery of Bagh Caves”",
    "url": "https://www.madhya-pradesh-tourism.com/destination/Bagh-Caves-69",
    "quote": "It is believed that Bagh Caves were first brought in to light by Lieutenant Dangerfield",
    "verified": true
  },
  {
    "id": "bag-wiki-pandava",
    "citation": "Wikipedia, “Bagh Caves”",
    "url": "https://en.wikipedia.org/wiki/Bagh_Caves",
    "quote": "Cave 2 is the best preserved cave, also known as \"Pandava Cave\"",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "bhb-dossier-name",
    "citation": "Archaeological Survey of India, “Rock Shelters of Bhimbetka”, World Heritage nomination dossier, UNESCO, 2002, description of the site",
    "url": "https://whc.unesco.org/uploads/nominations/925.pdf",
    "quote": "the word Bhimbetka is said to be derived from Bhimbaithaka, or the seat of Bhima",
    "verified": true
  },
  {
    "id": "bhb-dossier-bhiyanpura",
    "citation": "Archaeological Survey of India, “Rock Shelters of Bhimbetka”, World Heritage nomination dossier, UNESCO, 2002, on the Pandava names",
    "url": "https://whc.unesco.org/uploads/nominations/925.pdf",
    "quote": "Bhiyanpura is claimed to be a corrupted version of Bhimapur",
    "verified": true
  },
  {
    "id": "bhb-dossier-nolit",
    "citation": "Archaeological Survey of India, “Rock Shelters of Bhimbetka”, World Heritage nomination dossier, UNESCO, 2002, on the Pandava names",
    "url": "https://whc.unesco.org/uploads/nominations/925.pdf",
    "quote": "there is no literary evidence to connect the area with the Mahabharata",
    "verified": true
  },
  {
    "id": "bhb-dossier-villages",
    "citation": "Archaeological Survey of India, “Rock Shelters of Bhimbetka”, World Heritage nomination dossier, UNESCO, 2002, on the people of the area",
    "url": "https://whc.unesco.org/uploads/nominations/925.pdf",
    "quote": "There are 21 villages around Bhimbetka but the area around Bhimbetka is sparsely populated largely by the tribes of the Gonds",
    "verified": true
  },
  {
    "id": "bhb-dossier-kincaid",
    "citation": "Archaeological Survey of India, “Rock Shelters of Bhimbetka”, World Heritage nomination dossier, UNESCO, 2002, “A history of Bhimbetka”",
    "url": "https://whc.unesco.org/uploads/nominations/925.pdf",
    "quote": "the first reference to Bhimbetka was by W. Kincaid, published in a paper on information from the adivasis",
    "verified": true
  },
  {
    "id": "bhb-dossier-bhimbet",
    "citation": "Archaeological Survey of India, “Rock Shelters of Bhimbetka”, World Heritage nomination dossier, UNESCO, 2002, “A history of Bhimbetka”",
    "url": "https://whc.unesco.org/uploads/nominations/925.pdf",
    "quote": "mentions Bhimbet hill on the opposite end of the lake as a Buddhist site",
    "verified": true
  },
  {
    "id": "bhb-dossier-sunga",
    "citation": "Archaeological Survey of India, “Rock Shelters of Bhimbetka”, World Heritage nomination dossier, UNESCO, 2002, on the early historical remains",
    "url": "https://whc.unesco.org/uploads/nominations/925.pdf",
    "quote": "stupas in dressed stone of the Sunga period corresponding to the second century BC inscriptions in the rock shelters",
    "verified": true
  },
  {
    "id": "bhb-dossier-discovered",
    "citation": "Archaeological Survey of India, “Rock Shelters of Bhimbetka”, World Heritage nomination dossier, UNESCO, 2002, “Current status”",
    "url": "https://whc.unesco.org/uploads/nominations/925.pdf",
    "quote": "The rock shelters and paintings of Bhimbetka were discovered by VS Wakankar in 1957.",
    "verified": true
  },
  {
    "id": "bhb-kincaid-gonds",
    "citation": "W. Kincaid, “Rambles among Ruins in Central India”, The Indian Antiquary vol. XVII, December 1888, p. 351 (Bhojpur lake, on the Gonds’ tales)",
    "url": "https://jainqq.org/pagetext/Indian_Antiquary_Vol_17/032509/383",
    "quote": "It is most interesting to listen to the Gônds",
    "verified": true
  },
  {
    "id": "bhb-kincaid-caves",
    "citation": "W. Kincaid, “Rambles among Ruins in Central India”, The Indian Antiquary vol. XVII, December 1888, p. 351 (Raja Bhoj and the caves)",
    "url": "https://jainqq.org/pagetext/Indian_Antiquary_Vol_17/032509/383",
    "quote": "for his early orisons among the Buddhist caves",
    "verified": true
  },
  {
    "id": "bhb-wakankar",
    "citation": "Bradshaw Foundation, “Dr V. S. Wakankar”, quoting K. L. Kamat, “An Accidental Interview with Wakankar”",
    "url": "https://bradshawfoundation.com/india/dr_vs_wakankar/index.php",
    "quote": "I got down in the next station and walked up here. The very first cave I entered had paintings in it!",
    "verified": true
  },
  {
    "id": "bhb-wakankar-year",
    "citation": "Bradshaw Foundation, “Dr V. S. Wakankar”, quoting K. L. Kamat, “An Accidental Interview with Wakankar”, on the date",
    "url": "https://bradshawfoundation.com/india/dr_vs_wakankar/index.php",
    "quote": "In 1956, I was going from Bhopal to Itarasi by train",
    "verified": true
  },
  {
    "id": "bhb-deccan",
    "citation": "Deccan Herald, “Snapshot of the past”",
    "url": "https://www.deccanherald.com/content/203855/snapshot-past.html",
    "quote": "He got off at the very next station and walked back to investigate.",
    "verified": true
  },
  {
    "id": "bhb-livehistory",
    "citation": "Live History India, “Bhimbetka: India’s oldest art gallery”",
    "url": "https://livehistoryindia.com/story/monuments/bhimbetka-indias-oldest-art-gallery",
    "quote": "It was in March 1957 that archaeologist V S Wakankar chanced upon the cave art at Bhimbetka.",
    "verified": true
  },
  {
    "id": "bhb-wiki-wakankar",
    "citation": "Wikipedia, “V. S. Wakankar”",
    "url": "https://en.wikipedia.org/wiki/V._S._Wakankar",
    "quote": "Wakankar is credited with the discovery of the Bhimbetka rock caves in 1957",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "bhb-wiki-name",
    "citation": "Wikipedia, “Bhimbetka rock shelters”",
    "url": "https://en.wikipedia.org/wiki/Bhimbetka_rock_shelters",
    "quote": "According to the native belief, Bhima during his exile used to rest here to interact with the locals.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "bhb-wiki-kincaid",
    "citation": "Wikipedia, “Bhimbetka rock shelters”, History",
    "url": "https://en.wikipedia.org/wiki/Bhimbetka_rock_shelters",
    "quote": "He relied on the information he gathered from adivasis (tribals) about Bhojpur lake in the area and referred to Bhimbetka as a Buddhist site.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "sch-marshall-names",
    "citation": "J. Marshall and A. Foucher, The Monuments of Sanchi, vol. I (1940; Swati Publications reprint, Delhi, 1982), ch. II, on the names of the hill",
    "url": "https://archive.org/details/monumentsofsanch01john",
    "quote": "the ancient name of Sanchi is given as Kakanava or Kakanaya",
    "verified": true
  },
  {
    "id": "sch-marshall-curse",
    "citation": "J. Marshall and A. Foucher, The Monuments of Sanchi, vol. I (1940; Swati Publications reprint, Delhi, 1982), the translation of the imprecation on a gateway (inscription 396)",
    "url": "https://archive.org/details/monumentsofsanch01john",
    "quote": "an arch or a rail of this Kakanava, or causes it to be transferred to another Church",
    "verified": true
  },
  {
    "id": "sch-cunningham-chetiya",
    "citation": "A. Cunningham, The Bhilsa Topes; or, Buddhist Monuments of Central India, Smith, Elder & Co., London, 1854, ch. XIV",
    "url": "https://archive.org/details/bhilsatopesorbud00cunn",
    "quote": "Chetiyagiri was the hill of the great Chaitya at Sanchi",
    "verified": true
  },
  {
    "id": "sch-cunningham-called",
    "citation": "A. Cunningham, The Bhilsa Topes; or, Buddhist Monuments of Central India, Smith, Elder & Co., London, 1854, on the name of the village",
    "url": "https://archive.org/details/bhilsatopesorbud00cunn",
    "quote": "In the same way Sanchi is invariably called",
    "verified": true
  },
  {
    "id": "sch-cunningham-village",
    "citation": "A. Cunningham, The Bhilsa Topes; or, Buddhist Monuments of Central India, Smith, Elder & Co., London, 1854, ch. XIV, on the village",
    "url": "https://archive.org/details/bhilsatopesorbud00cunn",
    "quote": "The village is now very small",
    "verified": true
  },
  {
    "id": "sch-maisey-villages",
    "citation": "F. C. Maisey, Sanchi and its Remains, Kegan Paul, London, 1892, ch. I",
    "url": "https://archive.org/details/sanchiitsremains00mais_0",
    "quote": "close to the two adjoining villages of Sanchi and Kanakhera, in the territory of the Begam of Bhupal",
    "verified": true
  },
  {
    "id": "sch-maisey-inhabitant",
    "citation": "F. C. Maisey, Sanchi and its Remains, Kegan Paul, London, 1892, on the Great Stupa",
    "url": "https://archive.org/details/sanchiitsremains00mais_0",
    "quote": "I was told, by an old inhabitant of Sanchi, that there was once an outer ascent to the enclosure at the summit of the Sthupa",
    "verified": true
  },
  {
    "id": "sch-maisey-fell",
    "citation": "F. C. Maisey, Sanchi and its Remains, Kegan Paul, London, 1892, on the Great Stupa",
    "url": "https://archive.org/details/sanchiitsremains00mais_0",
    "quote": "Captain Fell visited Sanchi in a.d. 1819",
    "verified": true
  },
  {
    "id": "sch-marshall-deserted",
    "citation": "J. Marshall and A. Foucher, The Monuments of Sanchi, vol. I (1940; Swati Publications reprint, Delhi, 1982), ch. I, “Sanchi in modern times”",
    "url": "https://archive.org/details/monumentsofsanch01john",
    "quote": "From the thirteenth century onwards Safichi appears to have been left deserted and desolate",
    "verified": true
  },
  {
    "id": "sch-marshall-unscathed",
    "citation": "J. Marshall and A. Foucher, The Monuments of Sanchi, vol. I (1940; Swati Publications reprint, Delhi, 1982), ch. I, “Sanchi in modern times”",
    "url": "https://archive.org/details/monumentsofsanch01john",
    "quote": "were left unscathed",
    "verified": true
  },
  {
    "id": "sch-marshall-taylor",
    "citation": "J. Marshall and A. Foucher, The Monuments of Sanchi, vol. I (1940; Swati Publications reprint, Delhi, 1982), ch. I, “Rediscovery”",
    "url": "https://archive.org/details/monumentsofsanch01john",
    "quote": "in 1818, proved to be in a remarkably good state of preservation",
    "verified": true
  },
  {
    "id": "sch-marshall-hamlets",
    "citation": "J. Marshall and A. Foucher, The Monuments of Sanchi, vol. I (1940; Swati Publications reprint, Delhi, 1982), ch. II, on the two villages at the foot of the hill",
    "url": "https://archive.org/details/monumentsofsanch01john",
    "quote": "Both are poor, squalid little hamlets",
    "verified": true
  },
  {
    "id": "sch-marshall-villagers",
    "citation": "J. Marshall and A. Foucher, The Monuments of Sanchi, vol. I (1940; Swati Publications reprint, Delhi, 1982), ch. II, on the reservoirs",
    "url": "https://archive.org/details/monumentsofsanch01john",
    "quote": "where the villagers of Kanakheda and Safichi now do their bathing and their washing",
    "verified": true
  },
  {
    "id": "sch-marshall-johnson",
    "citation": "J. Marshall and A. Foucher, The Monuments of Sanchi, vol. I (1940; Swati Publications reprint, Delhi, 1982), ch. I, “Rediscovery”",
    "url": "https://archive.org/details/monumentsofsanch01john",
    "quote": "opened the Great Stupa from top to bottom on one side",
    "verified": true
  },
  {
    "id": "sch-swati-blurb",
    "citation": "Publisher's note on the dust jacket of The Monuments of Sanchi, vol. I, Swati Publications reprint, Delhi, 1982",
    "url": "https://archive.org/details/monumentsofsanch01john",
    "quote": "Since its discovery in 1818 by General Taylor",
    "verified": true
  },
  {
    "id": "sch-wiki-western",
    "citation": "Wikipedia, “Sanchi”, section “Western Discovery”",
    "url": "https://en.wikipedia.org/wiki/Sanchi",
    "quote": "was the first known Western historian to document in 1818 (in English) the existence of Sanchi Stupa",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "sch-wiki-recorded",
    "citation": "Wikipedia, “Sanchi”",
    "url": "https://en.wikipedia.org/wiki/Sanchi",
    "quote": "In 1818, General Taylor of the Bengal Cavalry recorded a visit to Sanchi.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "sch-wiki-begums",
    "citation": "Wikipedia, “Sanchi”, section “Western Discovery”",
    "url": "https://en.wikipedia.org/wiki/Sanchi",
    "quote": "The rule of Bhopal, Shahjehan Begum and her successor Sultan Jehan Begum, provided money for the preservation of the ancient site.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "clk-morley-1933-footnote",
    "citation": "Sylvanus G. Morley, “The Calakmul Expedition”, The Scientific Monthly, September 1933 (JSTOR scan hosted by latinamericanstudies.org), opening footnote",
    "url": "https://www.latinamericanstudies.org/calakmul/Calakmul-1933.pdf",
    "quote": "an ancient Maya city, discovered a few months before by Mr. C. L. Lundell, an employee of a chicle company",
    "verified": true
  },
  {
    "id": "clk-morley-1933-scout",
    "citation": "Sylvanus G. Morley, “The Calakmul Expedition”, The Scientific Monthly, September 1933 (JSTOR scan hosted by latinamericanstudies.org), opening footnote",
    "url": "https://www.latinamericanstudies.org/calakmul/Calakmul-1933.pdf",
    "quote": "When on a scouting trip for his company, Lundell, on December 29, 1931, came upon jungle-covered ruins",
    "verified": true
  },
  {
    "id": "clk-morley-1933-came",
    "citation": "Sylvanus G. Morley, “The Calakmul Expedition”, The Scientific Monthly, September 1933 (JSTOR scan hosted by latinamericanstudies.org), opening footnote",
    "url": "https://www.latinamericanstudies.org/calakmul/Calakmul-1933.pdf",
    "quote": "came upon jungle-covered ruins to which he gave the name",
    "verified": true
  },
  {
    "id": "clk-morley-1933-uninhabited",
    "citation": "Sylvanus G. Morley, “The Calakmul Expedition”, The Scientific Monthly, September 1933 (JSTOR scan hosted by latinamericanstudies.org), opening footnote",
    "url": "https://www.latinamericanstudies.org/calakmul/Calakmul-1933.pdf",
    "quote": "into an uninhabited part of southern Campeche",
    "verified": true
  },
  {
    "id": "clk-morley-1933-camp",
    "citation": "Sylvanus G. Morley, “The Calakmul Expedition”, The Scientific Monthly, September 1933 (JSTOR scan hosted by latinamericanstudies.org), on the approach to the site",
    "url": "https://www.latinamericanstudies.org/calakmul/Calakmul-1933.pdf",
    "quote": "the remaining seven miles south to the ruins of Calakmul",
    "verified": true
  },
  {
    "id": "clk-morley-1933-brydon",
    "citation": "Sylvanus G. Morley, “The Calakmul Expedition”, The Scientific Monthly, September 1933 (JSTOR scan hosted by latinamericanstudies.org), on the approach to the site",
    "url": "https://www.latinamericanstudies.org/calakmul/Calakmul-1933.pdf",
    "quote": "Mr. J. C. Brydon, manager of the Mexican Exploitation Company, met the party",
    "verified": true
  },
  {
    "id": "clk-morley-1933-stelae",
    "citation": "Sylvanus G. Morley, “The Calakmul Expedition”, The Scientific Monthly, September 1933 (JSTOR scan hosted by latinamericanstudies.org), on the Carnegie party's work at the site",
    "url": "https://www.latinamericanstudies.org/calakmul/Calakmul-1933.pdf",
    "quote": "expedition, during the 15 days it was at the site, discovered 41 additional stelae",
    "verified": true
  },
  {
    "id": "clk-natgeo",
    "citation": "National Geographic, “The hidden ruins of the great Maya Snake Kingdom were almost lost to time”",
    "url": "https://www.nationalgeographic.com/history/article/calakmul-maya-snake-kingdom-mexico",
    "quote": "A group of chicleros (chewing gum hunters) took Lundell to see ruins buried in the jungle.",
    "verified": true
  },
  {
    "id": "clk-natgeo2",
    "citation": "National Geographic, “The hidden ruins of the great Maya Snake Kingdom were almost lost to time”",
    "url": "https://www.nationalgeographic.com/history/article/calakmul-maya-snake-kingdom-mexico",
    "quote": "remained known only to the chicleros",
    "verified": true
  },
  {
    "id": "clk-mayaruins",
    "citation": "mayaruins.com (Mesoamerican site pages), “The Kingdom of the Snake”, Calakmul",
    "url": "https://mayaruins.com/calakmul/calakmul_map.html",
    "quote": "Although the site was known by chicleros even before that time, Lundell was the first to make it known to the archaeological community",
    "verified": true
  },
  {
    "id": "clk-meso-mpa",
    "citation": "Mesoweb, Mesoamerican Photo Archives, “Calakmul Background”",
    "url": "https://www.mesoweb.com/mpa/calakmul/summary.html",
    "quote": "The archaeological site was first discovered in 1931 by American Biologist Cyrus Lundell while conducting an aerial survey of the region.",
    "verified": true
  },
  {
    "id": "clk-ancient-origins",
    "citation": "Ancient Origins, “Calakmul: Ancient Maya City of the Two Pyramids and Three Stones”",
    "url": "https://www.ancient-origins.net/ancient-places-americas/calakmul-0010464",
    "quote": "In 1931, an American botanist by the name of Cyrus Lundell stumbled across the ruins of a Maya city whilst conducting fieldwork in the forests of Cempeche.",
    "verified": true
  },
  {
    "id": "clk-martin",
    "citation": "Simon Martin, “Of Snakes and Bats: Shifting Identities at Calakmul”, The PARI Journal 6(2), 2005",
    "url": "https://www.mesoweb.com/pari/publications/journal/602/SnakesBats.pdf",
    "quote": "it unquestionably names the site and/or the area under its direct administration",
    "verified": true
  },
  {
    "id": "clk-wiki-names",
    "citation": "Wikipedia, “Calakmul”",
    "url": "https://en.wikipedia.org/wiki/Calakmul",
    "quote": "In ancient times the city core was known as Ox Te' Tuun, meaning \"Place of Three Stones\".",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "clk-wiki-folan",
    "citation": "Wikipedia, “Calakmul”",
    "url": "https://en.wikipedia.org/wiki/Calakmul",
    "quote": "Calakmul is a modern name; according to Cyrus L. Lundell, who named the site",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "clk-wiki-lundell",
    "citation": "Wikipedia, “Calakmul”",
    "url": "https://en.wikipedia.org/wiki/Calakmul",
    "quote": "Rediscovered from the air by biologist Cyrus L. Lundell of the Mexican Exploitation Chicle Company on December 29, 1931",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "clk-inah",
    "citation": "INAH, Lugares INAH, Calakmul",
    "url": "https://lugares.inah.gob.mx/en/node/4376",
    "quote": "Five centuries later, the biologist Cyrus Lundell rediscovered the site in 1931",
    "verified": true
  },
  {
    "id": "clk-inah-avila",
    "citation": "INAH, Lugares INAH, Calakmul",
    "url": "https://lugares.inah.gob.mx/en/node/4376",
    "quote": "a Spanish conquistador and explorer, Alonso de Ávila, discovered the ruins of Calakmul and other Maya sites",
    "verified": true
  },
  {
    "id": "bon-miller-led",
    "citation": "Mary Miller, “Imaging Maya Art”, Archaeology 50(3), May/June 1997 (Archaeology magazine archive)",
    "url": "https://archive.archaeology.org/9705/abstracts/bonampak.html",
    "quote": "led photographer Giles Healey to the ancient ruins of a small city deep in the rain forest of eastern Chiapas",
    "verified": true
  },
  {
    "id": "bon-miller-rumors",
    "citation": "Mary Miller, “Imaging Maya Art”, Archaeology 50(3), May/June 1997 (Archaeology magazine archive)",
    "url": "https://archive.archaeology.org/9705/abstracts/bonampak.html",
    "quote": "Rumors of a \"temple of paintings\" had circulated in the archaeological community since the nineteenth century.",
    "verified": true
  },
  {
    "id": "bon-miller-disc",
    "citation": "Mary Miller, “Imaging Maya Art”, Archaeology 50(3), May/June 1997 (Archaeology magazine archive)",
    "url": "https://archive.archaeology.org/9705/abstracts/bonampak.html",
    "quote": "the murals were an unparalleled discovery",
    "verified": true
  },
  {
    "id": "bon-inah-healey",
    "citation": "Alejandro Tovalín Ahumada (INAH Chiapas Center), “Bonampak”, Arqueología Mexicana no. 30, 1998 (online at arqueologiamexicana.mx)",
    "url": "https://arqueologiamexicana.mx/mexico-antiguo/bonampak",
    "quote": "Tres meses después, el norteamericano Giles Healey convenció a los lacandones de que lo llevaran a conocer el mismo sitio",
    "verified": true
  },
  {
    "id": "bon-inah-frey",
    "citation": "Alejandro Tovalín Ahumada (INAH Chiapas Center), “Bonampak”, Arqueología Mexicana no. 30, 1998 (online at arqueologiamexicana.mx)",
    "url": "https://arqueologiamexicana.mx/mexico-antiguo/bonampak",
    "quote": "por los lacandones José Pepe Chambor, Caranza y Kin Obregón a las ruinas",
    "verified": true
  },
  {
    "id": "bon-inah-father",
    "citation": "Alejandro Tovalín Ahumada (INAH Chiapas Center), “Bonampak”, Arqueología Mexicana no. 30, 1998 (online at arqueologiamexicana.mx)",
    "url": "https://arqueologiamexicana.mx/mexico-antiguo/bonampak",
    "quote": "el verdadero descubridor del lugar fue el difunto padre del lacandón Kin Obregón",
    "verified": true
  },
  {
    "id": "bon-inah-kin",
    "citation": "Alejandro Tovalín Ahumada (INAH Chiapas Center), “Bonampak”, Arqueología Mexicana no. 30, 1998 (online at arqueologiamexicana.mx)",
    "url": "https://arqueologiamexicana.mx/mexico-antiguo/bonampak",
    "quote": "único lacandón sobreviviente de la generación que vivió la época de las primeras visitas occidentales a Bonampak",
    "verified": true
  },
  {
    "id": "bon-inah-dispute",
    "citation": "Alejandro Tovalín Ahumada (INAH Chiapas Center), “Bonampak”, Arqueología Mexicana no. 30, 1998 (online at arqueologiamexicana.mx)",
    "url": "https://arqueologiamexicana.mx/mexico-antiguo/bonampak",
    "quote": "Se ha considerado a Frey como descubridor del sitio y a Healey de las pinturas",
    "verified": true
  },
  {
    "id": "bon-inah-report",
    "citation": "Alejandro Tovalín Ahumada (INAH Chiapas Center), “Bonampak”, Arqueología Mexicana no. 30, 1998 (online at arqueologiamexicana.mx)",
    "url": "https://arqueologiamexicana.mx/mexico-antiguo/bonampak",
    "quote": "Al salir de la selva, Frey dio aviso al Instituto Nacional de Antropología e Historia de los diez sitios arqueológicos que había descubierto",
    "verified": true
  },
  {
    "id": "bon-inah-name",
    "citation": "Alejandro Tovalín Ahumada (INAH Chiapas Center), “Bonampak”, Arqueología Mexicana no. 30, 1998 (online at arqueologiamexicana.mx)",
    "url": "https://arqueologiamexicana.mx/mexico-antiguo/bonampak",
    "quote": "propondría fueran bautizadas como Bonampak, palabra yucateca que significa",
    "verified": true
  },
  {
    "id": "bon-mayaruins",
    "citation": "mayaruins.com (Mesoamerican site pages), Bonampak",
    "url": "https://mayaruins.com/bonampak/bonampak_map.html",
    "quote": "In 1946, a Lancandon Maya, Chan Bor, took Healy to see this previously unknown site.",
    "verified": true
  },
  {
    "id": "bon-tmrw-ritual",
    "citation": "The Mayan Ruins Website, “Bonampak”",
    "url": "https://www.themayanruinswebsite.com/bonampak.html",
    "quote": "The Lacandon Maya were well aware of the site as religious rituals were still being conducted among the ruins at the time.",
    "verified": true
  },
  {
    "id": "bon-tmrw-guided",
    "citation": "The Mayan Ruins Website, “Bonampak”",
    "url": "https://www.themayanruinswebsite.com/bonampak.html",
    "quote": "They were each guided there by two local Lacandon Maya; Jose Pepe Chan Bor and Acasio Chan.",
    "verified": true
  },
  {
    "id": "bon-tmrw-frey",
    "citation": "The Mayan Ruins Website, “Bonampak”",
    "url": "https://www.themayanruinswebsite.com/bonampak.html",
    "quote": "The modern rediscovery of Bonampak was made by Carlos Frey and John Bourne in February 1946.",
    "verified": true
  },
  {
    "id": "bon-tmrw-carnegie",
    "citation": "The Mayan Ruins Website, “Bonampak”",
    "url": "https://www.themayanruinswebsite.com/bonampak.html",
    "quote": "The First Carnegie Expedition, along with INAH, reached the site in August 1947",
    "verified": true
  },
  {
    "id": "bon-wiki-lacandon",
    "citation": "Wikipedia, “Lacandon people”",
    "url": "https://en.wikipedia.org/wiki/Lacandon_people",
    "quote": "became known to the outside world when Lacandóns led American photographer Giles Healy there in 1946.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "bon-sailing",
    "citation": "Sailing Stone Travel, “Visiting the Jungle Ruins of Yaxchilan and Bonampak”",
    "url": "https://sailingstonetravel.com/yaxchilan-bonampak/",
    "quote": "The following year, documentary filmmaker Giles Healey visited the ruins and was the first one to discover the paintings.",
    "verified": true
  },
  {
    "id": "bon-mayanorg",
    "citation": "Mayan.org, “Bonampak: The Painted Murals and the Splendor of the Late Classic Maya Court”",
    "url": "https://mayan.org/ruins/bonampak/",
    "quote": "Prior to the 1946 discovery by Giles Healey, Mesoamerican scholarship was dominated by",
    "verified": true
  },
  {
    "id": "bcg-isea-trip",
    "citation": "Institute for Southeast Asian Archaeology (ISEAA), “The Ban Chiang Project – Background”, on the discovery",
    "url": "https://iseaarchaeology.org/ban-chiang-project/background/",
    "quote": "was walking through the village of Ban Chiang in northeast Thailand when he tripped on a kapok tree root and fell flat",
    "verified": true
  },
  {
    "id": "bcg-isea-erosion",
    "citation": "ISEAA, “The Ban Chiang Project – Background”, on what Young saw",
    "url": "https://iseaarchaeology.org/ban-chiang-project/background/",
    "quote": "The pots—slowly being exposed by erosion—were buff in color with striking designs in red.",
    "verified": true
  },
  {
    "id": "bcg-isea-fad",
    "citation": "ISEAA, “The Ban Chiang Project – Background”, on the excavations",
    "url": "https://iseaarchaeology.org/ban-chiang-project/background/",
    "quote": "Even before Stephen Young's discovery, the Fine Arts Department of Thailand (FAD) knew of Ban Chiang and its pottery",
    "verified": true
  },
  {
    "id": "bcg-isea-house",
    "citation": "ISEAA, “The Ban Chiang Project – Background”, on where the 1974 dig was",
    "url": "https://iseaarchaeology.org/ban-chiang-project/background/",
    "quote": "took place at the side and backyard of a house",
    "verified": true
  },
  {
    "id": "bcg-isea-mound",
    "citation": "ISEAA, “The Ban Chiang Project – Background”, on why those spots were chosen",
    "url": "https://iseaarchaeology.org/ban-chiang-project/background/",
    "quote": "near the center of the current-day village mound",
    "verified": true
  },
  {
    "id": "bcg-isea-king",
    "citation": "ISEAA, “The Ban Chiang Project – Background”, on the 1972 royal visit",
    "url": "https://iseaarchaeology.org/ban-chiang-project/background/",
    "quote": "King Bhumibol of Thailand visited Ban Chiang in 1972 to fact-find and to urge more inclusion of villagers",
    "verified": true
  },
  {
    "id": "bcg-time-root",
    "citation": "A. Toufexis, “Science: Hidden Treasures at a Dead End”, TIME, 19 November 1984, quoting Young",
    "url": "https://content.time.com/time/subscriber/article/0,33009,950209,00.html",
    "quote": "I stumbled over the root of a kapok tree and ended up spread-eagle in the dirt, and under my face was the rim of a pot",
    "verified": true
  },
  {
    "id": "bcg-time-path",
    "citation": "A. Toufexis, “Science: Hidden Treasures at a Dead End”, TIME, 19 November 1984",
    "url": "https://content.time.com/time/subscriber/article/0,33009,950209,00.html",
    "quote": "he saw that the sloping path was studded with broken pots",
    "verified": true
  },
  {
    "id": "bcg-time-tripped",
    "citation": "A. Toufexis, “Science: Hidden Treasures at a Dead End”, TIME, 19 November 1984",
    "url": "https://content.time.com/time/subscriber/article/0,33009,950209,00.html",
    "quote": "Stephen Young was walking through the village of Ban Chiang in northeastern Thailand when he tripped across history",
    "verified": true
  },
  {
    "id": "bcg-wiki-prior",
    "citation": "Wikipedia, “Ban Chiang”, section Discovery",
    "url": "https://en.wikipedia.org/wiki/Ban_Chiang",
    "quote": "Villagers had uncovered some of the pottery in prior years without insight into their age or historical importance.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "bcg-wiki-disc",
    "citation": "Wikipedia, “Ban Chiang”, lead",
    "url": "https://en.wikipedia.org/wiki/Ban_Chiang",
    "quote": "Discovered in 1966, the site first attracted interest due to its ancient red-painted pottery.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "bcg-wiki-teacher",
    "citation": "Wikipedia, “Ban Chiang”, section Discovery",
    "url": "https://en.wikipedia.org/wiki/Ban_Chiang",
    "quote": "with his assistant, an art teacher at the village school, Young tripped over the root of a red kapok tree",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "bcg-wiki-living",
    "citation": "Wikipedia, “Ban Chiang”, section Discovery",
    "url": "https://en.wikipedia.org/wiki/Ban_Chiang",
    "quote": "was living in the village conducting interviews for his senior honors thesis",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "bcg-wiki-august",
    "citation": "Wikipedia, “Ban Chiang”, section Discovery, on the date",
    "url": "https://en.wikipedia.org/wiki/Ban_Chiang",
    "quote": "In August 1966, Steve Young, a political science student at Harvard College",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "bcg-wiki-samples",
    "citation": "Wikipedia, “Ban Chiang”, section Discovery, on what Young did next",
    "url": "https://en.wikipedia.org/wiki/Ban_Chiang",
    "quote": "to Chin Yu Di of the Thai Government's Fine Arts Department",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "bcg-wiki-fad",
    "citation": "Wikipedia, “Ban Chiang”, section Archaeology",
    "url": "https://en.wikipedia.org/wiki/Ban_Chiang",
    "quote": "The Fine Arts Department of Thailand conducted several small excavations during the 1960s and early 1970s.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "bcg-wiki-looting",
    "citation": "Wikipedia, “Ban Chiang”, section Discovery, on what publicity did",
    "url": "https://en.wikipedia.org/wiki/Ban_Chiang",
    "quote": "led to avid collecting and consequent avid looting by the villagers",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "bcg-unesco-disc",
    "citation": "UNESCO World Heritage Centre, “Ban Chiang Archaeological Site”, Brief synthesis",
    "url": "https://whc.unesco.org/en/list/575",
    "quote": "The site was first discovered in 1966.",
    "verified": true
  },
  {
    "id": "bcg-unesco-occ",
    "citation": "UNESCO World Heritage Centre, “Ban Chiang Archaeological Site”, Brief synthesis",
    "url": "https://whc.unesco.org/en/list/575",
    "quote": "the site was continuously occupied from 1495BC until c. 900BC",
    "verified": true
  },
  {
    "id": "bcg-unesco-loc",
    "citation": "UNESCO World Heritage Centre, “Ban Chiang Archaeological Site”, Brief synthesis",
    "url": "https://whc.unesco.org/en/list/575",
    "quote": "located in an agricultural area in the Ban Chiang Sub-district, Nong Han District of Udon Thani Province",
    "verified": true
  },
  {
    "id": "bcg-penn-loot",
    "citation": "C. Gorman and P. Charoenwongsa et al., “Archaeological Survey and Excavation of Ban Chiang Culture Sites in Northeast Thailand”, Expedition 18(4), Penn Museum, 1976, on looting",
    "url": "https://www.penn.museum/sites/expedition/archaeological-survey-and-excavation-of-ban-chiang-culture-sites-in-northeast-thailand/",
    "quote": "perfectly rational behavior to indigent villagers",
    "verified": true
  },
  {
    "id": "msn-parm-signales",
    "citation": "H. Parmentier, “Les monuments du cirque de Mï-Son”, Bulletin de l’École française d’Extrême-Orient IV (1904), 805-896, opening note (Persée)",
    "url": "https://www.persee.fr/doc/befeo_0336-1519_1904_num_4_1_1404",
    "quote": "signalés pour la première fois en 1897 ou 98, je crois, par M. G. Paris",
    "verified": true
  },
  {
    "id": "msn-parm-finot",
    "citation": "H. Parmentier, “Les monuments du cirque de Mï-Son”, BEFEO IV (1904), opening note, on Finot and Lajonquière (Persée)",
    "url": "https://www.persee.fr/doc/befeo_0336-1519_1904_num_4_1_1404",
    "quote": "visitèrent ces ruines en 1899 et y découvrirent la",
    "verified": true
  },
  {
    "id": "msn-parm-rapides",
    "citation": "H. Parmentier, “Les monuments du cirque de Mï-Son”, BEFEO IV (1904), opening note, on Paris's own work (Persée)",
    "url": "https://www.persee.fr/doc/befeo_0336-1519_1904_num_4_1_1404",
    "quote": "de rapides recherches qui amenèrent la découverte d'un certain nombre d'inscriptions",
    "verified": true
  },
  {
    "id": "msn-parm-village",
    "citation": "H. Parmentier, “Les monuments du cirque de Mï-Son”, BEFEO IV (1904), 805-896, on the setting (archive.org scan of vol. IV, OCR text)",
    "url": "https://archive.org/details/dli.ministry.10703",
    "quote": "entre la montagne et le village de Mi-son",
    "verified": true
  },
  {
    "id": "msn-parm-brick",
    "citation": "H. Parmentier, “Les monuments du cirque de Mï-Son”, BEFEO IV (1904), on a pit near the village (archive.org scan of vol. IV, OCR text)",
    "url": "https://archive.org/details/dli.ministry.10703",
    "quote": "comme la fosse d'où l'on a extrait la terre dont on fit les briques",
    "verified": true
  },
  {
    "id": "msn-c87",
    "citation": "Corpus of the Inscriptions of Campā (ISAW/NYU), C. 87, Stela from Mỹ Sơn B6, translation of stanza VI",
    "url": "https://isaw.nyu.edu/publications/inscriptions/campa/inscriptions/C0087.html",
    "quote": "the illustrious Prakāśadharman gave a crown to Bhadreśvara",
    "verified": true
  },
  {
    "id": "msn-c87-date",
    "citation": "Corpus of the Inscriptions of Campā (ISAW/NYU), C. 87, Stela from Mỹ Sơn B6, date",
    "url": "https://isaw.nyu.edu/publications/inscriptions/campa/inscriptions/C0087.html",
    "quote": "609 Śaka (19 May 687 CE)",
    "verified": true
  },
  {
    "id": "msn-c87-found",
    "citation": "Corpus of the Inscriptions of Campā (ISAW/NYU), C. 87, Stela from Mỹ Sơn B6, findspot",
    "url": "https://isaw.nyu.edu/publications/inscriptions/campa/inscriptions/C0087.html",
    "quote": "found near the western side of monument B6 at Mỹ Sơn in 1903 during excavations carried out by EFEO",
    "verified": true
  },
  {
    "id": "msn-wiki-1898",
    "citation": "Wikipedia, “Mỹ Sơn (archaeological site)”, on the rediscovery",
    "url": "https://en.wikipedia.org/wiki/M%E1%BB%B9_S%C6%A1n_archaeological_site",
    "quote": "It was rediscovered in 1898 by the Frenchman Camille Michel Paris",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "msn-wiki-forgotten",
    "citation": "Wikipedia, “Mỹ Sơn (archaeological site)”, on the site after Champa",
    "url": "https://en.wikipedia.org/wiki/M%E1%BB%B9_S%C6%A1n_archaeological_site",
    "quote": "the Mỹ Sơn complex fell into disuse and was largely forgotten",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "msn-wiki-parm",
    "citation": "Wikipedia, “Mỹ Sơn (archaeological site)”, on the EFEO",
    "url": "https://en.wikipedia.org/wiki/M%E1%BB%B9_S%C6%A1n_archaeological_site",
    "quote": "A year later, members of the scholarly society called École française d'Extrême-Orient (EFEO) began to study",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "msn-wiki-steles",
    "citation": "Wikipedia, “Mỹ Sơn (archaeological site)”, on the inscriptions",
    "url": "https://en.wikipedia.org/wiki/M%E1%BB%B9_S%C6%A1n_archaeological_site",
    "quote": "Scholars have found approximately 32 steles at Mỹ Sơn, dated between the 5th and the 12th century AD.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "msn-wiki-bhad",
    "citation": "Wikipedia, “Mỹ Sơn (archaeological site)”, on Bhadravarman",
    "url": "https://en.wikipedia.org/wiki/M%E1%BB%B9_S%C6%A1n_archaeological_site",
    "quote": "King Bhadravarman caused a stele to be erected at Mỹ Sơn the inscription on which recorded his foundation.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "msn-wiki-name",
    "citation": "Wikipedia, “Mỹ Sơn (archaeological site)”, on the name",
    "url": "https://en.wikipedia.org/wiki/M%E1%BB%B9_S%C6%A1n_archaeological_site",
    "quote": "My Son means \"beautiful mountain\" in Sino-Vietnamese.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "msn-wikifr-1889",
    "citation": "Wikipédia (français), “Sanctuaire de Mỹ Sơn”, on the discovery",
    "url": "https://fr.wikipedia.org/wiki/Sanctuaire_de_M%E1%BB%B9_S%C6%A1n",
    "quote": "Les ruines furent découvertes en 1889 par Camille Paris",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "msn-fr-1856",
    "citation": "Wikipédia (français), “Sanctuaire de Mỹ Sơn”, on Paris's dates",
    "url": "https://fr.wikipedia.org/wiki/Sanctuaire_de_M%E1%BB%B9_S%C6%A1n",
    "quote": "Les ruines furent découvertes en 1889 par Camille Paris (1856-1908)",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "msn-tran-1885",
    "citation": "Tran Ky Phuong, “The Preservation and Management of the Monuments of Champa in Central Vietnam”, in Rethinking Cultural Resource Management in Southeast Asia, ch. 14, pp. 235-236",
    "url": "https://cdn.angkordatabase.asia/libs/docs/publications/the-preservation-and-management-of-the-monuments-of-champa-in-central-vietnam/Chapter_14_THE_PRESERVATION_AND_MANAGEME.pdf",
    "quote": "rediscovered in 1885 by a group of French colonial soldiers",
    "verified": true
  },
  {
    "id": "msn-tran-paris",
    "citation": "Tran Ky Phuong, ch. 14, p. 235, footnote 1 on Camille Paris",
    "url": "https://cdn.angkordatabase.asia/libs/docs/publications/the-preservation-and-management-of-the-monuments-of-champa-in-central-vietnam/Chapter_14_THE_PRESERVATION_AND_MANAGEME.pdf",
    "quote": "Camille Paris (d. 1898), a French art collector, amateur explorer and archaeologist",
    "verified": true
  },
  {
    "id": "msn-unesco-cont",
    "citation": "UNESCO World Heritage Centre, “My Son Sanctuary”, Brief synthesis",
    "url": "https://whc.unesco.org/en/list/949",
    "quote": "The tower temples were constructed over ten centuries of continuous development",
    "verified": true
  },
  {
    "id": "msn-isaw-bib",
    "citation": "Corpus of the Inscriptions of Campā (ISAW/NYU), bibliography, entry for Paris 1892",
    "url": "https://isaw.nyu.edu/publications/inscriptions/campa/bibliography/",
    "quote": "Les ruines tjames de la province de Quang-nam (Tourane)",
    "verified": true
  },
  {
    "id": "bor-raffles-people",
    "citation": "T. S. Raffles, The History of Java, 2nd ed., vol. II (1830), ch. IX, note 210 on the name Bóro Bódo (archive.org scan, OCR text)",
    "url": "https://archive.org/details/historyofjava02raff",
    "quote": "So termed by the people of the neighbouring villages.",
    "verified": true
  },
  {
    "id": "bor-raffles-wonder",
    "citation": "T. S. Raffles, The History of Java, 2nd ed., vol. II (1830), ch. IX, on Bóro Bódo and Brambánan (archive.org scan, OCR text)",
    "url": "https://archive.org/details/historyofjava02raff",
    "quote": "excite our wonder that they were not earlier examined, sketched, and described",
    "verified": true
  },
  {
    "id": "bor-raffles-suku",
    "citation": "T. S. Raffles, The History of Java, 2nd ed., vol. II (1830), ch. IX, on the temples at Súku (archive.org scan, OCR text)",
    "url": "https://archive.org/details/historyofjava02raff",
    "quote": "the native inhabitants of Súra-kérta were also ignorant of their existence",
    "verified": true
  },
  {
    "id": "bor-nm-tip",
    "citation": "P. Ardiyansyah, “Javanese candhi beyond abandonment and discovery”, New Mandala, 8 December 2025",
    "url": "https://www.newmandala.org/javanese-candhi-beyond-abandonment-and-discovery/",
    "quote": "following a tip-off from an unnamed local official",
    "verified": true
  },
  {
    "id": "bor-nm-notvisit",
    "citation": "P. Ardiyansyah, “Javanese candhi beyond abandonment and discovery”, New Mandala, 8 December 2025",
    "url": "https://www.newmandala.org/javanese-candhi-beyond-abandonment-and-discovery/",
    "quote": "he did not personally go to see the temple in 1814",
    "verified": true
  },
  {
    "id": "bor-nm-stamps",
    "citation": "P. Ardiyansyah, “Javanese candhi beyond abandonment and discovery”, New Mandala, 8 December 2025, on the 2014 bicentenary",
    "url": "https://www.newmandala.org/javanese-candhi-beyond-abandonment-and-discovery/",
    "quote": "celebrated the 200 th anniversary of the supposed “discovery” of the temple of Borobudur",
    "verified": true
  },
  {
    "id": "bor-ardi-informed",
    "citation": "P. Ardiyansyah, “Writings of Borobudur”, Berkala Arkeologi 42(2), 2022, 165-178, p. 166",
    "url": "https://eprints.whiterose.ac.uk/id/eprint/237205/1/4.%2BMain%2BArticle_Ardiansyah-2022.pdf",
    "quote": "he was informed of the existence of this ruined candi while residing in Semarang in 1814",
    "verified": false,
    "todo": "The checker's Node fetch times out connecting to eprints.whiterose.ac.uk (curl reaches it, slowly). The quote was copied from the PDF text extracted with pypdf, not from a checker FOUND. Rerun when the host answers."
  },
  {
    "id": "bor-ardi-babad",
    "citation": "P. Ardiyansyah, “Writings of Borobudur”, Berkala Arkeologi 42(2), 2022, on the Babad Tanah Jawi (Balai Pustaka text, canto 110)",
    "url": "https://eprints.whiterose.ac.uk/id/eprint/237205/1/4.%2BMain%2BArticle_Ardiansyah-2022.pdf",
    "quote": "Borobudur appears during the account of the reign of Pakubuwana I (r. 1705 –1719) in canto 110, lines 90–99",
    "verified": false,
    "todo": "The checker's Node fetch times out connecting to eprints.whiterose.ac.uk (curl reaches it, slowly). The quote was copied from the PDF text extracted with pypdf, not from a checker FOUND. Rerun when the host answers."
  },
  {
    "id": "bor-ardi-refuge",
    "citation": "P. Ardiyansyah, “Writings of Borobudur”, Berkala Arkeologi 42(2), 2022, on the 1709/10 episode",
    "url": "https://eprints.whiterose.ac.uk/id/eprint/237205/1/4.%2BMain%2BArticle_Ardiansyah-2022.pdf",
    "quote": "following the defeat, he took refuge in Borobudur",
    "verified": false,
    "todo": "The checker's Node fetch times out connecting to eprints.whiterose.ac.uk (curl reaches it, slowly). The quote was copied from the PDF text extracted with pypdf, not from a checker FOUND. Rerun when the host answers."
  },
  {
    "id": "bor-ardi-desawarnana",
    "citation": "P. Ardiyansyah, “Writings of Borobudur”, Berkala Arkeologi 42(2), 2022, on the Deśawarṇana",
    "url": "https://eprints.whiterose.ac.uk/id/eprint/237205/1/4.%2BMain%2BArticle_Ardiansyah-2022.pdf",
    "quote": "unlike Deśawarṇana, which designated Budur as a Buddhist sanctuary",
    "verified": false,
    "todo": "The checker's Node fetch times out connecting to eprints.whiterose.ac.uk (curl reaches it, slowly). The quote was copied from the PDF text extracted with pypdf, not from a checker FOUND. Rerun when the host answers."
  },
  {
    "id": "bor-wiki-babad",
    "citation": "Wikipedia, “Borobudur”, on abandonment and later memory",
    "url": "https://en.wikipedia.org/wiki/Borobudur",
    "quote": "the monument was a fatal factor for a rebel who revolted against the king of Mataram in 1709",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "bor-wiki-1757",
    "citation": "Wikipedia, “Borobudur”, on the Babad Mataram",
    "url": "https://en.wikipedia.org/wiki/Borobudur",
    "quote": "In the Babad Mataram (or the History of the Mataram Kingdom), the monument was associated with the misfortune of the crown prince of the Yogyakarta Sultanate in 1757.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "bor-wiki-prapanca",
    "citation": "Wikipedia, “Borobudur”, on the Nagarakretagama",
    "url": "https://en.wikipedia.org/wiki/Borobudur",
    "quote": "mentioning \"the vihara in Budur\"",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "bor-wiki-notforgotten",
    "citation": "Wikipedia, “Borobudur”, on local memory",
    "url": "https://en.wikipedia.org/wiki/Borobudur",
    "quote": "The monument was not forgotten completely, and folk stories gradually became superstitious beliefs associated with bad luck and misery",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "bor-wiki-informed",
    "citation": "Wikipedia, “Borobudur”, section Rediscovery",
    "url": "https://en.wikipedia.org/wiki/Borobudur",
    "quote": "he was informed about a big monument deep in a jungle near the village of Bumisegoro",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "bor-wiki-cornelius",
    "citation": "Wikipedia, “Borobudur”, section Rediscovery",
    "url": "https://en.wikipedia.org/wiki/Borobudur",
    "quote": "Cornelius and his 200 men cut down trees, burned down vegetation and dug away the earth to reveal the monument",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "bor-wiki-didnotvisit",
    "citation": "Wikipedia, “Borobudur”, section Rediscovery",
    "url": "https://en.wikipedia.org/wiki/Borobudur",
    "quote": "did not visit the site himself",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "bor-wiki-credited",
    "citation": "Wikipedia, “Borobudur”, section Rediscovery",
    "url": "https://en.wikipedia.org/wiki/Borobudur",
    "quote": "he has been credited with the monument's rediscovery, as the one who had brought it to the world's attention",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "bor-wiki-1835",
    "citation": "Wikipedia, “Borobudur”, section Rediscovery",
    "url": "https://en.wikipedia.org/wiki/Borobudur",
    "quote": "continued Cornelius's work, and in 1835, the whole complex was finally unearthed",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "bor-nwe-cornelius",
    "citation": "New World Encyclopedia, “Borobudur”, section Rediscovery",
    "url": "https://www.newworldencyclopedia.org/entry/Borobudur",
    "quote": "Unable to make the discovery himself, he sent H.C. Cornellius, a Dutch engineer, to investigate.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "bor-unesco-rediscovery",
    "citation": "UNESCO World Heritage Centre, “Borobudur Temple Compounds”, Brief synthesis",
    "url": "https://whc.unesco.org/en/list/592",
    "quote": "Since its re-discovery in the 19th century",
    "verified": true
  },
  {
    "id": "bor-unesco-built",
    "citation": "UNESCO World Heritage Centre, “Borobudur Temple Compounds”, Brief synthesis",
    "url": "https://whc.unesco.org/en/list/592",
    "quote": "was built in the 8th and 9th centuries AD during the reign of the Syailendra Dynasty",
    "verified": true
  },
  {
    "id": "sip-traff",
    "citation": "Trafficking Culture Encyclopedia, \"Sipán\" (University of Glasgow)",
    "url": "https://traffickingculture.org/encyclopedia/case-studies/sipan",
    "quote": "a team of looters led by an unemployed car mechanic named Ernil Bernal began to tunnel into Huaca Rajada",
    "verified": true
  },
  {
    "id": "sip-traff2",
    "citation": "Trafficking Culture Encyclopedia, \"Sipán\" (University of Glasgow)",
    "url": "https://traffickingculture.org/encyclopedia/case-studies/sipan",
    "quote": "a layer of hundreds of ceramic pots which were mostly destroyed while the looters searched for more valuable metal objects",
    "verified": true
  },
  {
    "id": "sip-time",
    "citation": "Time, \"Golden Wonder\" (archive)",
    "url": "https://time.com/archive/6725539/golden-wonder",
    "quote": "In 1987 a local looter stumbled upon a royal tomb deep inside an adobe-brick pyramid",
    "verified": true
  },
  {
    "id": "sip-wa-great",
    "citation": "Current World Archaeology, \"Alva at Huaca Rajada\", issue 55, 2012",
    "url": "https://www.world-archaeology.com/great-discoveries/alva-at-huaca-rajada/",
    "quote": "A gang of impoverished local looters entered one of three pyramids at Huaca Rajada",
    "verified": true
  },
  {
    "id": "sip-wa-great2",
    "citation": "Current World Archaeology, \"Alva at Huaca Rajada\", issue 55, 2012",
    "url": "https://www.world-archaeology.com/great-discoveries/alva-at-huaca-rajada/",
    "quote": "The looters had missed many of the original objects in the tomb",
    "verified": true
  },
  {
    "id": "sip-wa-huacas",
    "citation": "Nadia Durrani, \"Tombs of the Lords of Sipan\", Current World Archaeology, issue 35, 2009",
    "url": "https://www.world-archaeology.com/features/tombs-of-the-lords-of-sipan/",
    "quote": "even though Lambayeque is rich with ancient sacred sites, or huacas (pronounced ‘wakas’), it was also rich with huaqueros (or looters)",
    "verified": true
  },
  {
    "id": "sip-wa-name",
    "citation": "Nadia Durrani, \"Tombs of the Lords of Sipan\", Current World Archaeology, issue 35, 2009",
    "url": "https://www.world-archaeology.com/features/tombs-of-the-lords-of-sipan/",
    "quote": "takes its name from a large cut made through the site by road-building",
    "verified": true
  },
  {
    "id": "sip-wa-platform",
    "citation": "Nadia Durrani, \"Tombs of the Lords of Sipan\", Current World Archaeology, issue 35, 2009",
    "url": "https://www.world-archaeology.com/features/tombs-of-the-lords-of-sipan/",
    "quote": "It was Huaca Rajada’s more accessible low platform",
    "verified": true
  },
  {
    "id": "sip-wa-sealed",
    "citation": "Nadia Durrani, \"Tombs of the Lords of Sipan\", Current World Archaeology, issue 35, 2009",
    "url": "https://www.world-archaeology.com/features/tombs-of-the-lords-of-sipan/",
    "quote": "still sealed and in an unplundered context",
    "verified": true
  },
  {
    "id": "sip-wa-informer",
    "citation": "Nadia Durrani, \"Tombs of the Lords of Sipan\", Current World Archaeology, issue 35, 2009",
    "url": "https://www.world-archaeology.com/features/tombs-of-the-lords-of-sipan/",
    "quote": "feeling he had not received his fair share of the treasure, turned informer to the police",
    "verified": true
  },
  {
    "id": "sip-wa-start",
    "citation": "Nadia Durrani, \"Tombs of the Lords of Sipan\", Current World Archaeology, issue 35, 2009",
    "url": "https://www.world-archaeology.com/features/tombs-of-the-lords-of-sipan/",
    "quote": "On 1 April 1987, Alva and Chero began work at Huaca Rajada",
    "verified": true
  },
  {
    "id": "sip-wa-holes",
    "citation": "Nadia Durrani, \"Tombs of the Lords of Sipan\", Current World Archaeology, issue 35, 2009",
    "url": "https://www.world-archaeology.com/features/tombs-of-the-lords-of-sipan/",
    "quote": "locals who were angry at the death and that their treasure had been usurped",
    "verified": true
  },
  {
    "id": "sip-wa-collector",
    "citation": "Nadia Durrani, \"Tombs of the Lords of Sipan\", Current World Archaeology, issue 35, 2009",
    "url": "https://www.world-archaeology.com/features/tombs-of-the-lords-of-sipan/",
    "quote": "a quantity of material is still in the hands of a private Italian collector based in Lima",
    "verified": true
  },
  {
    "id": "sip-wiki-alva2",
    "citation": "Wikipedia, \"Walter Alva\"",
    "url": "https://en.wikipedia.org/wiki/Walter_Alva",
    "quote": "a group of three pyramids once thought to belong to the later Chimú culture",
    "verified": false,
    "tertiary": true,
    "todo": "The page was read directly and the wording matches, but the checker was refused with HTTP 429 by Wikipedia on every attempt; re-run scripts/already-known-sources.mts before setting verified."
  },
  {
    "id": "sip-wiki-museum",
    "citation": "Wikipedia, \"Royal Tombs of Sipán Museum\"",
    "url": "https://en.wikipedia.org/wiki/Royal_Tombs_of_Sip%C3%A1n_Museum",
    "quote": "found at Huaca Rajada by archeologist Walter Alva in 1987",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "sip-wiki-lord",
    "citation": "Wikipedia, \"Lord of Sipán\"",
    "url": "https://en.wikipedia.org/wiki/Lord_of_Sip%C3%A1n",
    "quote": "the first of several Moche mummies found at Huaca Rajada, Sipán, Peru by archaeologist Walter Alva",
    "verified": false,
    "tertiary": true,
    "todo": "The page was read directly and the wording matches, but the checker was refused with HTTP 429 by Wikipedia on every attempt; re-run scripts/already-known-sources.mts before setting verified."
  },
  {
    "id": "sip-wiki-hr",
    "citation": "Wikipedia, \"Huaca Rajada\"",
    "url": "https://en.wikipedia.org/wiki/Huaca_Rajada",
    "quote": "Sipán is an archaeological site where royal tombs were discovered and excavated between 1987 and 1990",
    "verified": false,
    "tertiary": true,
    "todo": "The page was read directly and the wording matches, but the checker was refused with HTTP 429 by Wikipedia on every attempt; re-run scripts/already-known-sources.mts before setting verified."
  },
  {
    "id": "dur-breasted-murphy",
    "citation": "J. H. Breasted, \"Oriental Forerunners of Byzantine Painting\", University of Chicago Oriental Institute Publications vol. 1, 1924 (archive.org scan), p. 53, Murphy's dispatch of 31 March 1920",
    "url": "https://archive.org/details/orientalforerunn00brea_0",
    "quote": "While at Salihiyah I discovered on 30th inst. some ancient wall paintings in a wonderful state of preservation.",
    "verified": true
  },
  {
    "id": "dur-breasted-leachman",
    "citation": "J. H. Breasted, \"Oriental Forerunners of Byzantine Painting\", University of Chicago Oriental Institute Publications vol. 1, 1924 (archive.org scan), Leachman's covering note",
    "url": "https://archive.org/details/orientalforerunn00brea_0",
    "quote": "As a result of our occupation of the old fort at Salahiyeh and the digging of trenches, a certain amount of finds have been made.",
    "verified": true
  },
  {
    "id": "dur-breasted-name",
    "citation": "J. H. Breasted, \"Oriental Forerunners of Byzantine Painting\", University of Chicago Oriental Institute Publications vol. 1, 1924 (archive.org scan), ch. 'The History of Dura-Salihiyah'",
    "url": "https://archive.org/details/orientalforerunn00brea_0",
    "quote": "they naturally associated a fortress so imposing with the heroic memories of Saladin",
    "verified": true
  },
  {
    "id": "dur-breasted-cernik",
    "citation": "J. H. Breasted, \"Oriental Forerunners of Byzantine Painting\", University of Chicago Oriental Institute Publications vol. 1, 1924 (archive.org scan), ch. 'The Discovery of the Dura-Salihiyah Paintings'",
    "url": "https://archive.org/details/orientalforerunn00brea_0",
    "quote": "visited the site and published a brief summary of his observations",
    "verified": true
  },
  {
    "id": "dur-breasted-sarre",
    "citation": "J. H. Breasted, \"Oriental Forerunners of Byzantine Painting\", University of Chicago Oriental Institute Publications vol. 1, 1924 (archive.org scan), ch. 'The Discovery of the Dura-Salihiyah Paintings'",
    "url": "https://archive.org/details/orientalforerunn00brea_0",
    "quote": "He inspected it several times subsequently",
    "verified": true
  },
  {
    "id": "dur-breasted-lost",
    "citation": "J. H. Breasted, \"Oriental Forerunners of Byzantine Painting\", University of Chicago Oriental Institute Publications vol. 1, 1924 (archive.org scan), ch. 'The History of Dura-Salihiyah'",
    "url": "https://archive.org/details/orientalforerunn00brea_0",
    "quote": "thereafter it was a lost city for sixteen centuries",
    "verified": true
  },
  {
    "id": "dur-bell-1911",
    "citation": "Gertrude Bell, \"Amurath to Amurath\", Heinemann, 1911 (archive.org scan)",
    "url": "https://archive.org/details/amurathtoamurath00bell",
    "quote": "hills whereon stands the castle of Salihiyeh",
    "verified": true
  },
  {
    "id": "dur-james-local",
    "citation": "Simon James, \"Strange Meeting at Salihiyeh: Who Discovered (or Encountered, or Identified, or Invented) Dura-Europos, and When?\", Electrum 29, 2022 (Wayback copy; the journal's own server fails certificate checks)",
    "url": "https://web.archive.org/web/2023if_/https://ejournals.eu/pliki/art/21435/",
    "quote": "the city was never completely ‘lost.’ The great ruined Citadel and city walls remained prominent landmarks to the local inhabitants",
    "verified": true
  },
  {
    "id": "dur-james-names",
    "citation": "Simon James, \"Strange Meeting at Salihiyeh: Who Discovered (or Encountered, or Identified, or Invented) Dura-Europos, and When?\", Electrum 29, 2022 (Wayback copy; the journal's own server fails certificate checks)",
    "url": "https://web.archive.org/web/2023if_/https://ejournals.eu/pliki/art/21435/",
    "quote": "the ruins became known as Salihiyeh, a name thought to refer to Saladin",
    "verified": true
  },
  {
    "id": "dur-james-sarre",
    "citation": "Simon James, \"Strange Meeting at Salihiyeh: Who Discovered (or Encountered, or Identified, or Invented) Dura-Europos, and When?\", Electrum 29, 2022 (Wayback copy; the journal's own server fails certificate checks)",
    "url": "https://web.archive.org/web/2023if_/https://ejournals.eu/pliki/art/21435/",
    "quote": "Some Westerners noted the ruins while travelling in the Ottoman Empire.",
    "verified": true
  },
  {
    "id": "dur-james-identified",
    "citation": "Simon James, \"Strange Meeting at Salihiyeh: Who Discovered (or Encountered, or Identified, or Invented) Dura-Europos, and When?\", Electrum 29, 2022 (Wayback copy; the journal's own server fails certificate checks)",
    "url": "https://web.archive.org/web/2023if_/https://ejournals.eu/pliki/art/21435/",
    "quote": "But the city was not so much discovered as identified",
    "verified": true
  },
  {
    "id": "dur-james-murphy",
    "citation": "Simon James, \"Strange Meeting at Salihiyeh: Who Discovered (or Encountered, or Identified, or Invented) Dura-Europos, and When?\", Electrum 29, 2022 (Wayback copy; the journal's own server fails certificate checks)",
    "url": "https://web.archive.org/web/2023if_/https://ejournals.eu/pliki/art/21435/",
    "quote": "Captain Murphy, a veterinary officer who had been at Salihiyeh and witnessed the discovery",
    "verified": true
  },
  {
    "id": "dur-james-bell",
    "citation": "Simon James, \"Strange Meeting at Salihiyeh: Who Discovered (or Encountered, or Identified, or Invented) Dura-Europos, and When?\", Electrum 29, 2022 (Wayback copy; the journal's own server fails certificate checks)",
    "url": "https://web.archive.org/web/2023if_/https://ejournals.eu/pliki/art/21435/",
    "quote": "she could see only the clifftop citadel",
    "verified": true
  },
  {
    "id": "dur-wiki",
    "citation": "Wikipedia, \"Dura-Europos\"",
    "url": "https://en.wikipedia.org/wiki/Dura-Europos",
    "quote": "Its actual location was rediscovered by the American \"Wolfe Expedition\" in 1885",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "dur-yale",
    "citation": "Yale University Art Gallery, \"Dura-Europos: Excavating Antiquity\"",
    "url": "https://duraeuropos.artgallery.yale.edu/",
    "quote": "The story of the excavation of Dura-Europos begins in 1920, when British troops under the command of Captain M. C. Murphy",
    "verified": true
  },
  {
    "id": "dur-collector",
    "citation": "The Collector, \"Dura Europos: The Unknown Pompeii of the Desert\"",
    "url": "https://thecollector.com/dura-europos-pompeii-desert",
    "quote": "On March 30, 1920, a British soldier was digging a trench and discovered the wall paintings of the Temple of Bel.",
    "verified": true
  },
  {
    "id": "dur-arch",
    "citation": "Archaeology magazine, \"The Melting Pot of the Ancient Middle East\"",
    "url": "https://archive.archaeology.org/online/features/dura_europos/",
    "quote": "In 1920, British soldiers digging trenches near the Euphrates River came across ancient wall paintings.",
    "verified": true
  },
  {
    "id": "abm-k-europ",
    "citation": "Karl Maria Kaufmann, Die Menasstadt und das Nationalheiligtum der altchristlichen Aegypter in der westalexandrinischen Wüste, vol. 1 (Leipzig: Hiersemann, 1910), p. 4, archive.org scan",
    "url": "https://archive.org/details/ldpd_7138227_000",
    "quote": "war selten von eines Europäers Fuß betreten worden",
    "verified": true
  },
  {
    "id": "abm-k-karm",
    "citation": "Karl Maria Kaufmann, Die Menasstadt und das Nationalheiligtum der altchristlichen Aegypter in der westalexandrinischen Wüste, vol. 1 (Leipzig: Hiersemann, 1910), in the passage on the garden-land of the city, archive.org scan",
    "url": "https://archive.org/details/ldpd_7138227_000",
    "quote": "noch die heutige beduinische Bezeichnung Karm Abu Mina",
    "verified": true
  },
  {
    "id": "abm-k-sippe",
    "citation": "Karl Maria Kaufmann, Die Menasstadt und das Nationalheiligtum der altchristlichen Aegypter in der westalexandrinischen Wüste, vol. 1 (Leipzig: Hiersemann, 1910), p. 61, archive.org scan",
    "url": "https://archive.org/details/ldpd_7138227_000",
    "quote": "dessen Sippe seit altersher jeden Winter im Gebiete von",
    "verified": true
  },
  {
    "id": "abm-k-knabe",
    "citation": "Karl Maria Kaufmann, Die Menasstadt und das Nationalheiligtum der altchristlichen Aegypter in der westalexandrinischen Wüste, vol. 1 (Leipzig: Hiersemann, 1910), p. 5, archive.org scan",
    "url": "https://archive.org/details/ldpd_7138227_000",
    "quote": "als ein Beduinenknabe eine vollständige Ampulle mit griechischer Inschrift schenkte",
    "verified": true
  },
  {
    "id": "abm-k-begl",
    "citation": "Karl Maria Kaufmann, Die Menasstadt und das Nationalheiligtum der altchristlichen Aegypter in der westalexandrinischen Wüste, vol. 1 (Leipzig: Hiersemann, 1910), p. 3, archive.org scan",
    "url": "https://archive.org/details/ldpd_7138227_000",
    "quote": "unsere beduinischen Begleiter",
    "verified": true
  },
  {
    "id": "abm-k-junker",
    "citation": "Karl Maria Kaufmann, Die Menasstadt und das Nationalheiligtum der altchristlichen Aegypter in der westalexandrinischen Wüste, vol. 1 (Leipzig: Hiersemann, 1910), p. 4, note 2, archive.org scan",
    "url": "https://archive.org/details/ldpd_7138227_000",
    "quote": "die er als Medina Kiffari, d. i. alte Stadt, auf seiner Karte",
    "verified": true
  },
  {
    "id": "abm-k-pacho",
    "citation": "Karl Maria Kaufmann, Die Menasstadt und das Nationalheiligtum der altchristlichen Aegypter in der westalexandrinischen Wüste, vol. 1 (Leipzig: Hiersemann, 1910), p. 4, archive.org scan",
    "url": "https://archive.org/details/ldpd_7138227_000",
    "quote": "Pacho, der Erforscher der Cyrenaika, war 1825 an dem",
    "verified": true
  },
  {
    "id": "abm-k-arab",
    "citation": "Karl Maria Kaufmann, Die Menasstadt und das Nationalheiligtum der altchristlichen Aegypter in der westalexandrinischen Wüste, vol. 1 (Leipzig: Hiersemann, 1910), p. 12, archive.org scan",
    "url": "https://archive.org/details/ldpd_7138227_000",
    "quote": "sah ein anonymer arabischer Reisender das Menasheiligtum",
    "verified": true
  },
  {
    "id": "abm-k-arabquelle",
    "citation": "Karl Maria Kaufmann, Die Menasstadt und das Nationalheiligtum der altchristlichen Aegypter in der westalexandrinischen Wüste, vol. 1 (Leipzig: Hiersemann, 1910), p. 12, archive.org scan",
    "url": "https://archive.org/details/ldpd_7138227_000",
    "quote": "Sie war eine der wenigen literarischen Quellen, an welche die Entdeckungsexpedition sich halten konnte",
    "verified": true
  },
  {
    "id": "abm-k-ent",
    "citation": "Karl Maria Kaufmann, Die Menasstadt und das Nationalheiligtum der altchristlichen Aegypter in der westalexandrinischen Wüste, vol. 1 (Leipzig: Hiersemann, 1910), p. 3, archive.org scan",
    "url": "https://archive.org/details/ldpd_7138227_000",
    "quote": "Der Tag der glücklichen Wiederauffindung jener christlichen Tempelstadt Ägyptens",
    "verified": true
  },
  {
    "id": "abm-k-zauja",
    "citation": "Karl Maria Kaufmann, Die Menasstadt und das Nationalheiligtum der altchristlichen Aegypter in der westalexandrinischen Wüste, vol. 1 (Leipzig: Hiersemann, 1910), p. 112, note 1, archive.org scan",
    "url": "https://archive.org/details/ldpd_7138227_000",
    "quote": "dorten eine Zauja und Moschee für die Beduinen zu bauen",
    "verified": true
  },
  {
    "id": "abm-k-afrid",
    "citation": "Karl Maria Kaufmann, Die Menasstadt und das Nationalheiligtum der altchristlichen Aegypter in der westalexandrinischen Wüste, vol. 1 (Leipzig: Hiersemann, 1910), p. 112, note 1, archive.org scan",
    "url": "https://archive.org/details/ldpd_7138227_000",
    "quote": "Afrid Bumna d. i. der Geist der antiken Stadt",
    "verified": true
  },
  {
    "id": "abm-egy",
    "citation": "Egyptian Ministry of Tourism and Antiquities, \"Abu Mina\" (egymonuments.gov.eg)",
    "url": "https://egymonuments.gov.eg/en/archaeological-sites/abu-mina-1",
    "quote": "until they were discovered by the German archaeologist C.M. Kaufmann in the early 20th century",
    "verified": true
  },
  {
    "id": "abm-nadv",
    "citation": "Catholic Encyclopedia, \"Menas\" (1911), New Advent",
    "url": "https://www.newadvent.org/cathen/10178d.htm",
    "quote": "the sanctuary was neglected and ultimately forgotten",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "mir-es-name",
    "citation": "Wikipedia (Spanish), \"El Mirador (ciudad maya)\", opening of the article",
    "url": "https://es.wikipedia.org/wiki/El_Mirador_(ciudad_maya)",
    "quote": "El Mirador debe su nombre a los chicleros quienes observaron desde la cima de algunos edificios la vista y paisaje de la densa selva petenera",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "mir-es-formal",
    "citation": "Wikipedia (Spanish), \"El Mirador (ciudad maya)\", same passage",
    "url": "https://es.wikipedia.org/wiki/El_Mirador_(ciudad_maya)",
    "quote": "los primeros reportes formales del sitio corresponden a las fotos que Percy Madeira publicó en 1930",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "mir-soy-name",
    "citation": "Gustavo Montenegro, \"Este 2026 se cumple un siglo del hallazgo del sitio maya El Mirador en Petén, Guatemala\", Soy Migrante, 13 Feb 2026",
    "url": "https://soymigrante.com/revista/este-2026-se-cumple-un-siglo-del-hallazgo-del-sitio-maya-el-mirador-en-peten-guatemala/",
    "quote": "El Mirador debe su actual nombre a los madereros y extractores de chicle",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "mir-sm-urrutia",
    "citation": "Smithsonian Magazine, May 2011, \"El Mirador, the Lost City of the Maya\" (copy hosted by Idaho State University, anthropology)",
    "url": "https://www.isu.edu/media/libraries/anthropology/Mirador-Smithsonian52011-copy-2.pdf",
    "quote": "an engineer who noted the presence of ruinas grandes",
    "verified": true
  },
  {
    "id": "mir-sm-official",
    "citation": "Smithsonian Magazine, May 2011, \"El Mirador, the Lost City of the Maya\" (copy hosted by Idaho State University, anthropology)",
    "url": "https://www.isu.edu/media/libraries/anthropology/Mirador-Smithsonian52011-copy-2.pdf",
    "quote": "officially reported until",
    "verified": true
  },
  {
    "id": "mir-cmi-madeira",
    "citation": "Carnegie Institution of Washington, Maya Research Program volumes I-IV (compiled history of CIW fieldwork; Ruppert and Denison expedition of 1933), archive.org scan",
    "url": "https://archive.org/details/carnegie-maya-i-iv",
    "quote": "is perhaps that seen by Percy Madeira during his aerial survey in 1931",
    "verified": true
  },
  {
    "id": "mir-cmi-water",
    "citation": "Carnegie Institution of Washington, Maya Research Program volumes I-IV (compiled history of CIW fieldwork; Ruppert and Denison expedition of 1933), archive.org scan",
    "url": "https://archive.org/details/carnegie-maya-i-iv",
    "quote": "As there was no water, it was only possible to spend one day exploring.",
    "verified": true
  },
  {
    "id": "mir-cmi-bounty",
    "citation": "Carnegie Institution of Washington, Maya Research Program volumes I-IV (compiled history of CIW fieldwork; Ruppert and Denison expedition of 1933), archive.org scan, on Sylvanus Morley's Petén search (citing Coe 1993)",
    "url": "https://archive.org/details/carnegie-maya-i-iv",
    "quote": "Morley advertised a bounty of $25 in gold to any chiclero (chicle tapper) who reported to him an unknown site with inscribed monuments",
    "verified": true
  },
  {
    "id": "mir-pari-graham",
    "citation": "David Stuart, \"Ian Graham and the Maya\", The PARI Journal 18(1), 2017",
    "url": "https://www.mesoweb.com/pari/publications/journal/1801/IanGraham.pdf",
    "quote": "first (even amateur) archaeologist to survey El Mirador",
    "verified": true
  },
  {
    "id": "mir-rramw",
    "citation": "Richard D. Hansen, \"An Early Maya Text from El Mirador, Guatemala\", Research Reports on Ancient Maya Writing 37, 1991",
    "url": "https://www.mesoweb.com/bearc/cmr/RRAMW37.pdf",
    "quote": "EL MIRADOR STELA 2 was discovered by Ian Graham in 1962",
    "verified": true
  },
  {
    "id": "mir-natgeo",
    "citation": "National Geographic, \"Facts About the Holy Cities of El Mirador and Tikal, Guatemala\" (2016)",
    "url": "https://www.nationalgeographic.com/travel/article/el-mirador-tikal-fast-facts-holy-city",
    "quote": "The ruins of El Mirador were initially discovered in 1926",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "mir-abt",
    "citation": "Amazing Bible Timeline, \"El Mirador (Guatemala): Early Maya City\"",
    "url": "https://amazingbibletimeline.com/blog/el-mirador-guatemala-early-maya-city/",
    "quote": "Although it was first discovered in 1926.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "mir-tmrw",
    "citation": "The Mayan Ruins Website, \"El Mirador\"",
    "url": "https://www.themayanruinswebsite.com/el-mirador.html",
    "quote": "The first serious exploration was in 1962 by renowned researcher Ian Graham",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "nem-pu-entdeckt",
    "citation": "K. Preuss. Akademie der Wissenschaften zu Berlin, Sitzungsberichte 1882 (Jan.-Mai 1883), Otto Puchstein, \"Bericht über eine Reise in Kurdistan\" (read 19 Oct. 1882; Gesammtsitzung 11 Jan. 1883), archive.org scan",
    "url": "https://archive.org/details/sitzungsberichte1883deut",
    "quote": "ein Monument zu untersuchen, welches derselbe auf früheren Reisen im Taurus, diesseits des Euphrat, entdeckt hatte",
    "verified": true
  },
  {
    "id": "nem-pu-kurden",
    "citation": "K. Preuss. Akademie der Wissenschaften zu Berlin, Sitzungsberichte 1882 (Jan.-Mai 1883), Otto Puchstein, \"Bericht über eine Reise in Kurdistan\" (read 19 Oct. 1882; Gesammtsitzung 11 Jan. 1883), archive.org scan",
    "url": "https://archive.org/details/sitzungsberichte1883deut",
    "quote": "Nach kurzer Rast vertrauten wir uns der Führung einiger Kurden an und stiegen zu Fuss in dem rauhen kahlen Gebirge weiter hinauf",
    "verified": true
  },
  {
    "id": "nem-pu-arbeiter",
    "citation": "K. Preuss. Akademie der Wissenschaften zu Berlin, Sitzungsberichte 1882 (Jan.-Mai 1883), Otto Puchstein, \"Bericht über eine Reise in Kurdistan\" (read 19 Oct. 1882; Gesammtsitzung 11 Jan. 1883), archive.org scan",
    "url": "https://archive.org/details/sitzungsberichte1883deut",
    "quote": "siedelte ich mit den wenigen kurdischen Arbeitern in eine Felshöhle über",
    "verified": true
  },
  {
    "id": "nem-pu-sesynk",
    "citation": "K. Preuss. Akademie der Wissenschaften zu Berlin, Sitzungsberichte 1882 (Jan.-Mai 1883), Otto Puchstein, \"Bericht über eine Reise in Kurdistan\" (read 19 Oct. 1882; Gesammtsitzung 11 Jan. 1883), archive.org scan",
    "url": "https://archive.org/details/sitzungsberichte1883deut",
    "quote": "Ein auf dem Felde arbeitender Bauer nannte das räthselhafte Monument Sesynk und wusste von wunderbaren Schriften zu erzählen",
    "verified": true
  },
  {
    "id": "nem-pu-name",
    "citation": "K. Preuss. Akademie der Wissenschaften zu Berlin, Sitzungsberichte 1882 (Jan.-Mai 1883), Otto Puchstein, \"Bericht über eine Reise in Kurdistan\" (read 19 Oct. 1882; Gesammtsitzung 11 Jan. 1883), archive.org scan",
    "url": "https://archive.org/details/sitzungsberichte1883deut",
    "quote": "konnte mir Hr. Sester voller Freude zum ersten Male den alles überragenden Nemrüddagh",
    "verified": true
  },
  {
    "id": "nem-pu-urik",
    "citation": "K. Preuss. Akademie der Wissenschaften zu Berlin, Sitzungsberichte 1882 (Jan.-Mai 1883), Otto Puchstein, \"Bericht über eine Reise in Kurdistan\" (read 19 Oct. 1882; Gesammtsitzung 11 Jan. 1883), archive.org scan",
    "url": "https://archive.org/details/sitzungsberichte1883deut",
    "quote": "mussten wir in Urik wieder bei unserem alten Wirthe absteigen",
    "verified": true
  },
  {
    "id": "nem-sb1882-gesehen",
    "citation": "K. Preuss. Akademie der Wissenschaften zu Berlin, Sitzungsberichte 1882, session report of Puchstein's letter from Diarbekr of 26 May 1882 (communicated by Conze), archive.org scan",
    "url": "https://archive.org/details/sitzungsbericht00unkngoog",
    "quote": "gesehenes Monument auf dem Nimrud-dagh unweit Gerger",
    "verified": true
  },
  {
    "id": "nem-versluys-bako",
    "citation": "M. J. Versluys, Visual Style and Constructing Identity in the Hellenistic World: Nemrud Dağ and Commagene under Antiochos I (Cambridge University Press, 2017), archive.org scan; the passage reviews Humann and Puchstein, Reisen in Kleinasien und Nordsyrien (1890), p. 233",
    "url": "https://archive.org/details/m-john-versluys-visual-style-and-constructing-identity-in-the-hellenistic-world-2017",
    "quote": "Sester owed his discovery of the monument to the Kurdish workman Bakó",
    "verified": true
  },
  {
    "id": "nem-versluys-moltke",
    "citation": "M. J. Versluys, Visual Style and Constructing Identity in the Hellenistic World: Nemrud Dağ and Commagene under Antiochos I (Cambridge University Press, 2017), archive.org scan, footnote on the 1830s Moltke survey",
    "url": "https://archive.org/details/m-john-versluys-visual-style-and-constructing-identity-in-the-hellenistic-world-2017",
    "quote": "used extensively as a point of reference but apparently without being inspected",
    "verified": true
  },
  {
    "id": "nem-ao-bako",
    "citation": "Ancient Origins, \"Mount Nemrut\" (ancient-origins.net; no sources named)",
    "url": "https://www.ancient-origins.net/articles/mount-nemrut",
    "quote": "he hired a Kurdish man named Bâko to show him the site",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "nem-ao-told",
    "citation": "Ancient Origins, \"Mount Nemrut\" (ancient-origins.net; no sources named)",
    "url": "https://www.ancient-origins.net/articles/mount-nemrut",
    "quote": "they told him about some monumental statues that lay in ruins on Mount Nemrut or Nemrut Dag",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "nem-natgeo-locals",
    "citation": "National Geographic, \"The eighth wonder of the ancient world may have an untouched tomb\" (nationalgeographic.com)",
    "url": "https://www.nationalgeographic.com/history/article/mount-nemrut-dag-wonder-of-the-ancient-world",
    "quote": "Although locals always knew of the existence of the Nemrut ruins",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "nem-natgeo-nimrod",
    "citation": "National Geographic, \"The eighth wonder of the ancient world may have an untouched tomb\" (nationalgeographic.com)",
    "url": "https://www.nationalgeographic.com/history/article/mount-nemrut-dag-wonder-of-the-ancient-world",
    "quote": "According to local tradition, Nimrod once hunted on the slopes of Mount Nemrut.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "nem-natgeo-first",
    "citation": "National Geographic, \"The eighth wonder of the ancient world may have an untouched tomb\" (nationalgeographic.com)",
    "url": "https://www.nationalgeographic.com/history/article/mount-nemrut-dag-wonder-of-the-ancient-world",
    "quote": "The first European to visit the site was German engineer Karl Sester.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "nem-dewiki-name",
    "citation": "Wikipedia (German), \"Nemrut Dağı (Adıyaman)\", introduction",
    "url": "https://de.wikipedia.org/wiki/Nemrut_Da%C4%9F%C4%B1_(Ad%C4%B1yaman)",
    "quote": "Der heutige, türkische Name des Berges bezieht sich auf den sagenhaften, in Bibel und Koran vorkommenden König Nimrod",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "nem-dewiki-sester",
    "citation": "Wikipedia (German), \"Nemrut Dağı (Adıyaman)\", history of research",
    "url": "https://de.wikipedia.org/wiki/Nemrut_Da%C4%9F%C4%B1_(Ad%C4%B1yaman)",
    "quote": "1881 berichtete der Straßenbauingenieur Karl Sester in einem Brief an die Königlich-Preußische Akademie der Wissenschaften in Berlin von assyrischen Monumenten auf dem Berg",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "nem-dewiki-rediscovered",
    "citation": "Wikipedia (German), \"Nemrut Dağı (Adıyaman)\", introduction",
    "url": "https://de.wikipedia.org/wiki/Nemrut_Da%C4%9F%C4%B1_(Ad%C4%B1yaman)",
    "quote": "Die Kultstätte wurde 1881 vom deutschen Ingenieur Karl Sester wiederentdeckt",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "nem-gac-discovered",
    "citation": "Directorate General of Cultural Assets and Museums of Türkiye, \"A Majestic Mountaintop Sanctuary of Ancient Gods\", Google Arts & Culture",
    "url": "https://artsandculture.google.com/story/qAXhBnA8A6xqyg",
    "quote": "was discovered by Karl Sester in 1881",
    "verified": true
  },
  {
    "id": "nem-gac-sester-info",
    "citation": "Directorate General of Cultural Assets and Museums of Türkiye, \"A Majestic Mountaintop Sanctuary of Ancient Gods\", Google Arts & Culture",
    "url": "https://artsandculture.google.com/story/qAXhBnA8A6xqyg",
    "quote": "attracted the attention of German authorities",
    "verified": true
  },
  {
    "id": "nem-gac-humann",
    "citation": "Directorate General of Cultural Assets and Museums of Türkiye, \"A Majestic Mountaintop Sanctuary of Ancient Gods\", Google Arts & Culture",
    "url": "https://artsandculture.google.com/story/qAXhBnA8A6xqyg",
    "quote": "Karl Humann and Otto Puchstein came to Nemrut",
    "verified": true
  },
  {
    "id": "nem-gac-hamdi",
    "citation": "Directorate General of Cultural Assets and Museums of Türkiye, \"A Majestic Mountaintop Sanctuary of Ancient Gods\", Google Arts & Culture",
    "url": "https://artsandculture.google.com/story/qAXhBnA8A6xqyg",
    "quote": "the first archaeological research conducted by the Ottomans",
    "verified": true
  },
  {
    "id": "nem-leiden",
    "citation": "L. W. Kruijer and M. J. Versluys, on whether Antiochos I's monument at Nemrut Dağı is a cenotaph, Asia Minor Studien 107 (2025), pp. 17–27 (Leiden University repository)",
    "url": "https://scholarlypublications.universiteitleiden.nl/access/item%3A4294438/view",
    "quote": "From Karl Sester’s discovery of the monument of Nemrut Dağı at the end of the nineteenth century onwards",
    "verified": true
  },
  {
    "id": "nem-bibleplaces",
    "citation": "BiblePlaces.com, \"Nemrut Dag\"",
    "url": "https://www.bibleplaces.com/nemrut-dag/",
    "quote": "Nemrut Dag was discovered by Karl Sester in 1881.",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "nem-wiki-excavated",
    "citation": "Wikipedia, \"Mount Nemrut\"",
    "url": "https://en.wikipedia.org/wiki/Mount_Nemrut",
    "quote": "a German engineer assessing transport routes for the Ottomans",
    "verified": true,
    "tertiary": true
  },
  {
    "id": "nem-dewiki-moltke",
    "citation": "Wikipedia (German), \"Nemrut Dağı (Adıyaman)\", history of research",
    "url": "https://de.wikipedia.org/wiki/Nemrut_Da%C4%9F%C4%B1_(Ad%C4%B1yaman)",
    "quote": "war ihm das Heiligtum auf dem Gipfel entgangen",
    "verified": true,
    "tertiary": true
  },
];

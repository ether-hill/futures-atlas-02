// Research directory entries, compiled by four research passes on 2026-12-04
// (studies, books and media, projects and organisations, AI and data), each URL
// opened when the entry was written. Hand-edit freely. See research-types.ts.

import type { ResearchEntry } from "./research-types";

export const RESEARCH: ResearchEntry[] = [
  {
    "slug": "1491",
    "name": "1491: New Revelations of the Americas Before Columbus",
    "kind": "book",
    "tagline": "Charles C. Mann, Knopf (2005)",
    "description": "Mann summarises research arguing that the pre-Columbian Americas, including Amazonia, were more populous and altered by people than the 'pristine wilderness' myth allows. The catalogue blurb describes it as overturning the school-textbook picture. It is the popular source of the idea that 'empty jungle' lost cities were never empty.",
    "url": "https://openlibrary.org/works/OL3494320W",
    "era": "2005",
    "location": "Americas; Amazonia",
    "authors": "Charles C. Mann",
    "image": "https://covers.openlibrary.org/b/isbn/9781400032051-L.jpg",
    "imageCredit": "Open Library cover",
    "imageCreditUrl": "https://openlibrary.org/isbn/9781400032051",
    "tags": [
      "amazon",
      "americas",
      "lost city",
      "pre-columbian",
      "wilderness myth"
    ],
    "verified": true,
    "verifiedHow": "Open Library catalogue record (API) confirmed title, author, publisher and year; description follows the catalogue/publisher blurb. Cover image fetched from covers.openlibrary.org (HTTP 200, >1000 bytes)."
  },
  {
    "slug": "a-future-in-ruins",
    "name": "A Future in Ruins: UNESCO, World Heritage, and the Dream of Peace",
    "kind": "book",
    "tagline": "Lynn Meskell, Oxford University Press (2018)",
    "description": "Meskell traces UNESCO's World Heritage system from its postwar ideals to its entanglement with geopolitics and Western-led expertise. Useful for understanding who gets to name, list and 'save' heritage sites.",
    "url": "https://openlibrary.org/works/OL19750198W",
    "era": "2018",
    "location": "Global; UNESCO World Heritage",
    "authors": "Lynn Meskell",
    "tags": [
      "colonial archaeology",
      "global",
      "heritage",
      "museums",
      "unesco"
    ],
    "verified": true,
    "verifiedHow": "Open Library catalogue record (API) confirmed title, author, publisher and year; description follows the catalogue/publisher blurb. No usable cover was found, so no image is given."
  },
  {
    "slug": "conversation-aerial-lidar-indigenous",
    "name": "Aerial lidar mapping can reveal archaeological sites while overlooking Indigenous peoples and their knowledge",
    "kind": "article",
    "tagline": "Christopher Hernandez, The Conversation (2026)",
    "description": "An archaeologist argues that aerial lidar can collect data without the knowledge or consent of Indigenous and descendant communities on the ground. It links the 'discovery' idiom to erasure and calls for consent frameworks.",
    "url": "https://theconversation.com/aerial-lidar-mapping-can-reveal-archaeological-sites-while-overlooking-indigenous-peoples-and-their-knowledge-261332",
    "era": "2026",
    "location": "Americas; La Mosquitia, Honduras",
    "authors": "Christopher Hernandez",
    "image": "https://images.theconversation.com/files/714635/original/file-20260127-56-vvs0rb.jpg?ixlib=rb-4.1.1&rect=0%2C704%2C5100%2C2550&q=45&auto=format&w=1356&h=668&fit=crop",
    "imageCredit": "The Conversation",
    "imageCreditUrl": "https://theconversation.com/aerial-lidar-mapping-can-reveal-archaeological-sites-while-overlooking-indigenous-peoples-and-their-knowledge-261332",
    "tags": [
      "americas",
      "consent",
      "discovery narrative",
      "indigenous knowledge",
      "lidar"
    ],
    "verified": true,
    "verifiedHow": "Opened page; title, author, date 2026-01-29 and og:image (HTTP 200) confirmed."
  },
  {
    "slug": "afrocrowd",
    "name": "AfroCrowd",
    "kind": "project",
    "tagline": "Wikipedia editor recruitment and content project on Black history",
    "description": "AfroCrowd is an editor recruitment project aimed at diversifying Wikipedia's editor base; its tagline is 'Black History is Not Flat'. The fetched page gave limited detail, so only that is stated. It is relevant as one of the efforts to correct systemic bias in a main source for AI training.",
    "url": "https://afrocrowd.org",
    "location": "Global (online)",
    "tags": [
      "africa",
      "americas",
      "knowledge equity",
      "systemic bias",
      "wikipedia"
    ],
    "verified": true,
    "verifiedHow": "Opened afrocrowd.org; page is sparse. Description limited to tagline and recruitment-project framing."
  },
  {
    "slug": "algorithmic-colonization-of-africa",
    "name": "Algorithmic Colonization of Africa",
    "kind": "study",
    "tagline": "Birhane (2020), SCRIPTed, AI and the dependence it creates",
    "description": "Argues that Western technology corporations' drive for power resembles colonialism, driven by corporate rather than state interests, and that imported AI is poorly suited to African problems and creates dependence. It closes with an approach to AI grounded in local community needs.",
    "url": "https://journals.ed.ac.uk/script-ed/article/view/11592",
    "era": "2020",
    "authors": "Abeba Birhane",
    "tags": [
      "africa",
      "ai ethics",
      "data colonialism",
      "decolonisation"
    ],
    "verified": true,
    "verifiedHow": "Opened the SCRIPTed journal page: vol. 17 no. 2, published 6 Aug 2020, DOI 10.2966/scrip.170220.389."
  },
  {
    "slug": "falser-angkor-wat-transcultural-history",
    "name": "Angkor Wat: A Transcultural History of Heritage",
    "kind": "study",
    "tagline": "Falser (2019), two-volume book on Angkor's colonial, nationalist and global heritage history",
    "description": "Charts how the modern concept of cultural heritage formed through the colonial, postcolonial-nationalist and global histories of Angkor Wat from the 1860s to the 2010s. Volume 1 revisits the Orientalist, French-colonial 'discovery' of the temple in the nineteenth century and its physical representations such as plaster casts. Directly relevant to the Angkor discovery claim.",
    "url": "https://doi.org/10.1515/9783110335842",
    "era": "2019",
    "location": "Angkor, Cambodia",
    "authors": "Falser",
    "tags": [
      "angkor",
      "asia",
      "discovery narrative",
      "historiography",
      "museums"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests)."
  },
  {
    "slug": "sapiens-archaeological-tropes",
    "name": "Archaeological Tropes That Perpetuate Colonialism",
    "kind": "article",
    "tagline": "Christine Weeber, SAPIENS (2023)",
    "description": "Two Indigenous archaeologists in the US Southwest explain how terms like 'abandonment' continue to cause harm. Shows the same vocabulary problem as 'discovery'.",
    "url": "https://www.sapiens.org/archaeology/indigenous-people-archaeology/",
    "era": "2023",
    "location": "US Southwest",
    "authors": "Christine Weeber",
    "image": "https://www.sapiens.org/app/uploads/2023/08/08_San-Carlos-Apache-Nation-protest.jpg",
    "imageCredit": "SAPIENS",
    "imageCreditUrl": "https://www.sapiens.org/archaeology/indigenous-people-archaeology/",
    "tags": [
      "abandonment",
      "americas",
      "colonialism",
      "indigenous archaeology",
      "terminology"
    ],
    "verified": true,
    "verifiedHow": "Opened page; title, author, date 2023-09-06, description and og:image (HTTP 200) confirmed."
  },
  {
    "slug": "archaeology-and-colonialism",
    "name": "Archaeology and Colonialism: Cultures in Contact from 5000 BC to the Present",
    "kind": "book",
    "tagline": "Chris Gosden, Cambridge University Press (2004)",
    "description": "Gosden examines archaeology's relationship with colonialism across several thousand years, and how the discipline itself developed within colonial contexts. It treats colonialism as a long-running pattern of contact rather than only a modern European episode. A standard academic starting point for why 'discovery' language carries colonial assumptions.",
    "url": "https://www.cambridge.org/core/books/archaeology-and-colonialism/",
    "era": "2004",
    "location": "Global",
    "authors": "Chris Gosden",
    "image": "https://covers.openlibrary.org/b/isbn/9780521787956-L.jpg",
    "imageCredit": "Open Library cover",
    "imageCreditUrl": "https://openlibrary.org/isbn/9780521787956",
    "tags": [
      "colonial archaeology",
      "discovery narrative",
      "global",
      "theory"
    ],
    "verified": false,
    "verifiedHow": "Open Library catalogue record (API) confirmed title, author, publisher and year; the catalogue carries no blurb, so the description states only the book's well-known scope, not text read from a publisher page. Cover image fetched from covers.openlibrary.org (HTTP 200, >1000 bytes). Publisher URL given was not opened. Marked unchecked on merge: the description was not read off a page."
  },
  {
    "slug": "roberts-archaeology-indigenous-sovereignty",
    "name": "Archaeology and Indigenous Sovereignty: An Experiential Perspective on Producing Indigenous Archaeological Research",
    "kind": "study",
    "tagline": "Roberts (2022), article in the Journal of Global Indigeneity",
    "description": "Draws on the history of Australian archaeology, where Indigenous people and places were dismissed or ignored except as remnants of a 'dying culture', and on the author's own experience as an Aboriginal archaeologist. It proposes a critical re-evaluation of archaeological theory and method and their ties to colonial epistemology. Relevant for the Oceania perspective on who gets to define a site's story.",
    "url": "https://doi.org/10.54760/001c.36063",
    "era": "2022",
    "location": "Australia",
    "authors": "Roberts",
    "tags": [
      "decolonisation",
      "indigenous archaeology",
      "oceania"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests)."
  },
  {
    "slug": "laluk-archaeology-social-justice-native-america",
    "name": "Archaeology and Social Justice in Native America",
    "kind": "study",
    "tagline": "Laluk, Montgomery, Tsosie & McCleave (2022), forum article in American Antiquity",
    "description": "Forum bringing together Native and non-Native scholars on the role of archaeology in advancing social justice, covering heritage law, decolonisation, foodways, community-based participatory research and pedagogy. It emphasises research practices that centre descendant and local communities. Relevant for current North American practice that replaced older 'discovery' framings.",
    "url": "https://doi.org/10.1017/aaq.2022.59",
    "era": "2022",
    "location": "United States",
    "authors": "Laluk, Montgomery, Tsosie, McCleave",
    "tags": [
      "americas",
      "decolonisation",
      "indigenous archaeology",
      "repatriation"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests)."
  },
  {
    "slug": "archaeology-and-the-postcolonial-critique",
    "name": "Archaeology and the Postcolonial Critique",
    "kind": "book",
    "tagline": "Matthew Liebmann and Uzma Z. Rizvi (eds), AltaMira (2008)",
    "description": "An edited collection applying postcolonial theory to archaeology across regions, examining how the discipline's methods carry colonial legacies. A theory companion to the case-by-case critiques of 'discovery'.",
    "url": "https://openlibrary.org/works/OL26461850W",
    "era": "2008",
    "location": "Global",
    "authors": "Matthew Liebmann; Uzma Z. Rizvi (eds)",
    "tags": [
      "colonial archaeology",
      "global",
      "postcolonial",
      "theory"
    ],
    "verified": false,
    "verifiedHow": "Open Library catalogue record (API) confirmed title, author, publisher and year; the catalogue carries no blurb, so the description states only the book's well-known scope, not text read from a publisher page. No cover returned. Marked unchecked on merge: the description was not read off a page."
  },
  {
    "slug": "atalm",
    "name": "Association of Tribal Archives, Libraries, and Museums (ATALM)",
    "kind": "organisation",
    "tagline": "Support network for Indigenous cultural institutions",
    "description": "A non-profit supporting Indigenous cultural institutions and cultural sovereignty. Programmes include the Going Home Fund, which helps return items to tribal museums, and networks such as the Pacific Islands Cultural Alliance.",
    "url": "https://www.atalm.org",
    "location": "USA",
    "tags": [
      "americas",
      "archives",
      "museums",
      "oceania",
      "repatriation"
    ],
    "verified": true,
    "verifiedHow": "Opened atalm.org; confirmed programmes."
  },
  {
    "slug": "association-on-american-indian-affairs",
    "name": "Association on American Indian Affairs",
    "kind": "organisation",
    "tagline": "Native advocacy body working on repatriation and sacred sites",
    "description": "A nonprofit working with Native Nations on sovereignty and culture. Its Cultural Sovereignty programme supports return of Ancestors and cultural items, with repatriation resources and an annual conference, and its Protect the Sacred section covers Bears Ears, Oak Flat and others. The page cites a history of more than 100 years.",
    "url": "https://www.indian-affairs.org",
    "location": "USA",
    "tags": [
      "advocacy",
      "americas",
      "repatriation",
      "sacred sites"
    ],
    "verified": true,
    "verifiedHow": "Opened indian-affairs.org; confirmed programmes. Exact founding year not stated."
  },
  {
    "slug": "aya-dataset",
    "name": "Aya Dataset: An Open-Access Collection for Multilingual Instruction Tuning",
    "kind": "dataset",
    "tagline": "Singh et al. (2024), human-curated instructions in 65 languages",
    "description": "A human-curated instruction dataset covering 65 languages, plus a larger Aya Collection of 513 million instances templated and translated into 114 languages, built because nearly all instruction datasets are English. It is an example of a community-contributed corrective dataset.",
    "url": "https://arxiv.org/abs/2402.06619",
    "era": "2024",
    "authors": "Shivalika Singh et al. (33 authors)",
    "tags": [
      "ai bias",
      "community data",
      "datasets",
      "multilingual"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. arXiv v1 only; no peer-reviewed venue listed."
  },
  {
    "slug": "blend-benchmark",
    "name": "BLEnD: A Benchmark for LLMs on Everyday Knowledge in Diverse Cultures and Languages",
    "kind": "dataset",
    "tagline": "Myung et al. (2024), 52.6k hand-written questions on everyday culture",
    "description": "A hand-crafted benchmark of about 52.6k question-answer pairs covering 16 countries or regions and 13 languages, built because existing cultural benchmarks are single-language or drawn from sources like Wikipedia that miss everyday practice. Models perform better on cultures well represented online, and sometimes answer better in English than in local low-resource languages. It shows that model knowledge tracks online visibility.",
    "url": "https://arxiv.org/abs/2406.09948",
    "era": "2024",
    "authors": "Junho Myung, Nayeon Lee, Yi Zhou et al. (22 authors), Alice Oh",
    "tags": [
      "ai bias",
      "benchmarks",
      "cultural knowledge",
      "low-resource languages"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. NeurIPS 2024 Datasets & Benchmarks Track."
  },
  {
    "slug": "tanudirjo-borobudur-heritage-communities",
    "name": "Changing perspectives on the relationship between heritage, landscape and local communities: A lesson from Borobudur",
    "kind": "study",
    "tagline": "Tanudirjo (2013), chapter on Borobudur and local communities",
    "description": "Chapter in Terra Australis 36 on the relationship between heritage, landscape and local communities, using the Borobudur Temple Compound as the lesson. The available abstract describes the World Heritage inscription of Borobudur with Pawon and Mendut. Included for the Indonesian case.",
    "url": "https://doi.org/10.22459/ta36.12.2013.05",
    "era": "2013",
    "location": "Borobudur, Indonesia",
    "authors": "Tanudirjo",
    "tags": [
      "asia",
      "discovery narrative",
      "heritage",
      "local guides"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (302) and Crossref confirms title, author, year and volume; only the World Heritage inscription opening of the abstract was read."
  },
  {
    "slug": "characterizing-google-books",
    "name": "Characterizing the Google Books corpus: Strong limits to inferences of socio-cultural and linguistic evolution",
    "kind": "study",
    "tagline": "Pechenick, Danforth & Dodds (2015), the limits of the Google Books corpus",
    "description": "Shows that the Google Books corpus behaves like a library with one copy of each book, so a prolific author can shape its vocabulary regardless of readership, and that growing inclusion of scientific articles after 1900 introduces spurious trends. It is a direct critique of treating digitised books as a neutral record of culture. It bears on models trained on digitised book collections.",
    "url": "https://arxiv.org/abs/1501.00960",
    "era": "2015",
    "authors": "Eitan Adam Pechenick, Christopher M. Danforth, Peter Sheridan Dodds",
    "tags": [
      "books",
      "corpus bias",
      "digitised archives",
      "google books"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. arXiv listing says later published in PLoS ONE 10, e0137041."
  },
  {
    "slug": "spennemann-chatgpt-heritage-values",
    "name": "ChatGPT and the Generation of Digitally Born \"Knowledge\": How Does a Generative AI Language Model Interpret Cultural Heritage Values?",
    "kind": "study",
    "tagline": "Spennemann (2023), Knowledge article testing ChatGPT-4 on heritage values",
    "description": "Reports a study in which ChatGPT-4 was asked to write a 1,500-word essay on the values used to assess cultural heritage significance, analysing 36 iterations. Finds essays of limited length, about half the stipulated word count. Relevant as direct testing of a language model on heritage content.",
    "url": "https://doi.org/10.3390/knowledge3030032",
    "era": "2023",
    "location": "Global",
    "authors": "Spennemann",
    "tags": [
      "ai bias",
      "heritage"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests). Only the first part of the abstract was read, so only the setup and the length finding are described."
  },
  {
    "slug": "ai-society-cognitive-imperialism",
    "name": "Cognitive imperialism in artificial intelligence: counteracting bias with indigenous epistemologies",
    "kind": "article",
    "tagline": "Yaw Ofosu-Asare, AI & Society (2024)",
    "description": "Presents a method for building Indigenous knowledge systems into AI development, criticising the dominance of Western epistemologies. A peer-reviewed argument that AI systems encode a particular knowledge tradition.",
    "url": "https://link.springer.com/article/10.1007/s00146-024-02065-0",
    "era": "2024",
    "location": "Global",
    "authors": "Yaw Ofosu-Asare",
    "tags": [
      "ai bias",
      "epistemology",
      "global",
      "indigenous knowledge"
    ],
    "verified": true,
    "verifiedHow": "Opened page; title, published 19 Sep 2024 (vol. 40, 2025) and abstract confirmed; author confirmed via Crossref DOI 10.1007/s00146-024-02065-0."
  },
  {
    "slug": "collaboratory-indigenous-data-governance",
    "name": "Collaboratory for Indigenous Data Governance",
    "kind": "organisation",
    "tagline": "University of Arizona research, policy and practice hub for Indigenous data sovereignty",
    "description": "The Collaboratory is linked to the University of Arizona and directed by Dr Stephanie Russo Carroll. It runs the Indigenous Data Exchange webinar series, a CARE Data Maturity Model and a fellows programme, and publishes policy work including on AI. It matters here as a source of practical guidance for applying CARE principles to datasets and models.",
    "url": "https://www.indigenousdatalab.org",
    "location": "Tucson, Arizona, USA",
    "tags": [
      "ai",
      "americas",
      "care principles",
      "data sovereignty",
      "indigenous knowledge"
    ],
    "verified": true,
    "verifiedHow": "Opened indigenousdatalab.org; confirmed director, programmes and partners."
  },
  {
    "slug": "mucher-collecting-native-america",
    "name": "Collecting Native America: John Lloyd Stephens and the Rhetorics of Archaeological Value",
    "kind": "study",
    "tagline": "Mucher (2018), article on Stephens and Catherwood's Maya explorations",
    "description": "Examines how John Lloyd Stephens and Frederick Catherwood represented Maya statues in the 1840s, arguing that Stephens's valuation of Indigenous objects as possessable relics rested on turning Indigenous people into labourers and homelands into saleable property. Relevant because Stephens's accounts are a founding 'lost city' narrative for the Maya region.",
    "url": "https://doi.org/10.5070/t891023391",
    "era": "2018",
    "location": "Maya region, Mexico and Central America",
    "authors": "Mucher",
    "tags": [
      "americas",
      "discovery narrative",
      "historiography",
      "museums"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests)."
  },
  {
    "slug": "davignon-colonial-geology-gold-discoveries",
    "name": "Colonial Geology and African Gold Discoveries",
    "kind": "study",
    "tagline": "d'Avignon (2022), chapter in A Ritual Geology",
    "description": "Opens with a French geologist in 1935 working in Cote d'Ivoire with two African research assistants who, he wrote, knew the location of all the 'native pits' of earlier gold workings. The chapter title frames these as colonial 'discoveries'. Relevant as a parallel of African local knowledge underlying European prospecting claims.",
    "url": "https://doi.org/10.1215/9781478023074-005",
    "era": "2022",
    "location": "West Africa",
    "authors": "d'Avignon",
    "tags": [
      "africa",
      "discovery narrative",
      "historiography",
      "local guides"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (302) and Crossref confirms chapter in 'A Ritual Geology' (2022); opening of the chapter read via OpenAlex. Description limited to the opening passage and title."
  },
  {
    "slug": "common-corpus",
    "name": "Common Corpus: The Largest Collection of Ethical Data for LLM Pre-Training",
    "kind": "dataset",
    "tagline": "Langlais et al. (2025), about two trillion tokens of uncopyrighted or openly licensed text",
    "description": "A pre-training dataset of about two trillion tokens from uncopyrighted or openly licensed sources, covering many languages including low-resource ones, with provenance and filtering documented. The page lists it as an ICLR 2026 Oral. Documented provenance supports tracing what a model was taught.",
    "url": "https://arxiv.org/abs/2506.01732",
    "era": "2025",
    "authors": "Pierre-Carl Langlais and 9 others",
    "tags": [
      "datasets",
      "multilingual",
      "open data",
      "training data"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. "
  },
  {
    "slug": "community-based-archaeology",
    "name": "Community-Based Archaeology: Research With, By, and For Indigenous and Local Communities",
    "kind": "book",
    "tagline": "Sonya Atalay, University of California Press (2012)",
    "description": "Atalay, an Anabaikaan (Ojibwe) archaeologist, sets out how to run archaeology in partnership with Indigenous and local communities, with practical models. It is the working counterpart to the critique of outsider 'discovery'.",
    "url": "https://openlibrary.org/works/OL21528012W",
    "era": "2012",
    "location": "Americas; global",
    "authors": "Sonya Atalay",
    "image": "https://covers.openlibrary.org/b/isbn/9780520953468-L.jpg",
    "imageCredit": "Open Library cover",
    "imageCreditUrl": "https://openlibrary.org/isbn/9780520953468",
    "tags": [
      "americas",
      "community archaeology",
      "decolonizing",
      "indigenous archaeology"
    ],
    "verified": false,
    "verifiedHow": "Open Library catalogue record (API) confirmed title, author, publisher and year; the catalogue carries no blurb, so the description states only the book's well-known scope, not text read from a publisher page. Cover image fetched from covers.openlibrary.org (HTTP 200, >1000 bytes). Marked unchecked on merge: the description was not read off a page."
  },
  {
    "slug": "contested-histories",
    "name": "Contested Histories",
    "kind": "project",
    "tagline": "Database and guidance on disputed statues, street names and historical markers",
    "description": "An initiative studying disputes over statues, street names and other legacies in public spaces. It maintains a digital map of over 600 case studies in 134 countries, and offers teaching resources and examples of remedies. The page lists an address in The Hague and EU funding but does not name the operator.",
    "url": "https://contestedhistories.org",
    "location": "The Hague, Netherlands (contact address)",
    "tags": [
      "decolonisation",
      "education",
      "europe",
      "monuments",
      "museums",
      "place names"
    ],
    "verified": true,
    "verifiedHow": "Opened contestedhistories.org; confirmed case count and programmes. Operator not named on page."
  },
  {
    "slug": "cradle-of-gold",
    "name": "Cradle of Gold: The Story of Hiram Bingham, a Real-Life Indiana Jones, and the Search for Machu Picchu",
    "kind": "book",
    "tagline": "Christopher Heaney, Palgrave Macmillan (2010)",
    "description": "A biography of Hiram Bingham and his 1911 expedition. The catalogue blurb opens with a young Peruvian boy leading Bingham into Machu Picchu, and the book places Bingham's fame, his belief that it was the Incas' last refuge, and his removal of artefacts in their Peruvian context. Essential reading on how the 'discoverer' myth was made.",
    "url": "https://us.macmillan.com/books/9780230611696/cradleofgold",
    "era": "2010",
    "location": "Machu Picchu, Peru",
    "authors": "Christopher Heaney",
    "image": "https://covers.openlibrary.org/b/isbn/9780230611696-L.jpg",
    "imageCredit": "Open Library cover",
    "imageCreditUrl": "https://openlibrary.org/isbn/9780230611696",
    "tags": [
      "americas",
      "discovery narrative",
      "hiram bingham",
      "local guides",
      "machu picchu"
    ],
    "verified": true,
    "verifiedHow": "Open Library catalogue record (API) confirmed title, author, publisher and year; description follows the catalogue/publisher blurb. Cover image fetched from covers.openlibrary.org (HTTP 200, >1000 bytes). Publisher URL given was not opened."
  },
  {
    "slug": "crow-canyon-archaeological-center",
    "name": "Crow Canyon Archaeological Center",
    "kind": "organisation",
    "tagline": "Nonprofit archaeology centre working with American Indian knowledge and a Pueblo Advisory Group",
    "description": "A 501(c)(3) in Cortez, Colorado that combines archaeological research, education and American Indian knowledge. It lists an Indigenous Knowledge section, a Pueblo Advisory Group and an Indigenous Scholars in Residence programme, and states that descendant communities guide its work. It is an example of collaborative archaeology in the US Southwest.",
    "url": "https://www.crowcanyon.org",
    "location": "Cortez, Colorado, USA",
    "tags": [
      "americas",
      "collaborative archaeology",
      "education",
      "indigenous archaeology",
      "pueblo"
    ],
    "verified": true,
    "verifiedHow": "Opened crowcanyon.org; confirmed programmes. Page does not describe the terms of the collaborations."
  },
  {
    "slug": "tao-cultural-bias-llm",
    "name": "Cultural bias and cultural alignment of large language models",
    "kind": "study",
    "tagline": "Tao, Viberg, Baker & Kizilcec (2024), PNAS Nexus study of cultural values in LLMs",
    "description": "Compares five OpenAI models' responses to nationally representative survey data and finds all exhibit cultural values resembling English-speaking and Protestant European countries. Cultural prompting improved alignment for 71-81% of countries for later models. Relevant to why models default to Western framings of other regions' history.",
    "url": "https://doi.org/10.1093/pnasnexus/pgae346",
    "era": "2024",
    "location": "Global",
    "authors": "Tao, Viberg, Baker, Kizilcec",
    "tags": [
      "africa",
      "ai bias",
      "americas",
      "asia"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests)."
  },
  {
    "slug": "cultural-bias-alignment-llms",
    "name": "Cultural Bias and Cultural Alignment of Large Language Models",
    "kind": "study",
    "tagline": "Tao, Viberg, Baker & Kizilcec (2023), GPT models compared with national survey data",
    "description": "Compares five OpenAI GPT models' responses with nationally representative survey data and finds their cultural values most resemble English-speaking and Protestant European countries. Cultural prompting improved alignment for many countries in newer models.",
    "url": "https://arxiv.org/abs/2311.14096",
    "era": "2023",
    "authors": "Yan Tao, Olga Viberg, Ryan S. Baker, Rene F. Kizilcec",
    "tags": [
      "ai bias",
      "cultural bias",
      "llm evaluation",
      "western bias"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. arXiv notes later publication in PNAS Nexus vol. 3 issue 9 (2024)."
  },
  {
    "slug": "cultural-heritage-as-civilizing-mission",
    "name": "Cultural Heritage as Civilizing Mission: From Decay to Recovery",
    "kind": "book",
    "tagline": "Michael Falser (ed.), Springer (2015)",
    "description": "An edited volume on how European powers treated monuments abroad as part of a civilising mission, with Asian case studies including Angkor. It gives the history of colonial heritage practice behind 'rediscovery' stories.",
    "url": "https://openlibrary.org/works/OL21235800W",
    "era": "2015",
    "location": "Asia; Angkor",
    "authors": "Michael Falser (ed.)",
    "image": "https://covers.openlibrary.org/b/isbn/9783319136370-L.jpg",
    "imageCredit": "Open Library cover",
    "imageCreditUrl": "https://openlibrary.org/isbn/9783319136370",
    "tags": [
      "angkor",
      "asia",
      "civilizing mission",
      "colonial heritage"
    ],
    "verified": false,
    "verifiedHow": "Open Library catalogue record (API) confirmed title, author, publisher and year; the catalogue carries no blurb, so the description states only the book's well-known scope, not text read from a publisher page. Subtitle and Angkor content from my knowledge, not the catalogue. Cover image fetched from covers.openlibrary.org (HTTP 200, >1000 bytes). Marked unchecked on merge: the description was not read off a page."
  },
  {
    "slug": "cultural-survival",
    "name": "Cultural Survival",
    "kind": "organisation",
    "tagline": "Advocacy and grantmaking for Indigenous Peoples' rights",
    "description": "A non-profit headquartered in Cambridge, Massachusetts that advocates for Indigenous rights and self-determination. It runs Indigenous-led grant funds, community media advocacy and Indigenous Rights Radio. Its site states 1972 as its founding year. It matters as long-standing infrastructure for Indigenous-led communications.",
    "url": "https://www.culturalsurvival.org",
    "era": "1972–present",
    "location": "Cambridge, Massachusetts, USA",
    "tags": [
      "advocacy",
      "community media",
      "global",
      "indigenous rights"
    ],
    "verified": true,
    "verifiedHow": "Opened culturalsurvival.org; confirmed programmes and 1972."
  },
  {
    "slug": "culturalbench",
    "name": "CulturalBench: A Robust, Diverse, and Challenging Cultural Benchmark by Human-AI CulturalTeaming",
    "kind": "dataset",
    "tagline": "Chiu et al. (2024), 1,696 verified questions on 45 regions",
    "description": "A benchmark of 1,696 human-written and human-verified questions testing knowledge of cultures in 45 global regions across 17 topics. On the hard version frontier models score about 29% to 62%, against 92.4% for humans, with particular difficulty on North Africa, South America and the Middle East. It documents uneven cultural knowledge in current models.",
    "url": "https://arxiv.org/abs/2410.02677",
    "era": "2024",
    "authors": "Yu Ying Chiu, Liwei Jiang, Bill Yuchen Lin, Chan Young Park, Yejin Choi et al.",
    "tags": [
      "ai bias",
      "benchmarks",
      "cultural knowledge"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. Listed as ACL 2025 Main."
  },
  {
    "slug": "dark-emu",
    "name": "Dark Emu: Aboriginal Australia and the Birth of Agriculture",
    "kind": "book",
    "tagline": "Bruce Pascoe, Magabala Books (2014)",
    "description": "Pascoe argues from early colonial records that Aboriginal people practised farming, building and food storage, challenging the label of simple hunter-gatherers. The blurb calls that label a convenient lie that justified dispossession. The book has been contested within Australia.",
    "url": "https://openlibrary.org/works/OL19750165W",
    "era": "2014",
    "location": "Australia",
    "authors": "Bruce Pascoe",
    "image": "https://covers.openlibrary.org/b/isbn/9781921248016-L.jpg",
    "imageCredit": "Open Library cover",
    "imageCreditUrl": "https://openlibrary.org/isbn/9781921248016",
    "tags": [
      "australia",
      "dispossession",
      "indigenous knowledge",
      "oceania"
    ],
    "verified": true,
    "verifiedHow": "Open Library catalogue record (API) confirmed title, author, publisher and year; description follows the catalogue/publisher blurb. Cover image fetched from covers.openlibrary.org (HTTP 200, >1000 bytes)."
  },
  {
    "slug": "datasheets-for-datasets",
    "name": "Datasheets for Datasets",
    "kind": "study",
    "tagline": "Gebru et al. (2018/2021), a documentation standard for datasets",
    "description": "Proposes that every dataset ship with a datasheet explaining why it was created, what it contains, how it was collected and what it is suited for, modelled on electronics datasheets. It was published in Communications of the ACM in December 2021. The practice is the basis for asking what colonial-era sources a training set contains.",
    "url": "https://arxiv.org/abs/1803.09010",
    "era": "2018",
    "authors": "Timnit Gebru, Jamie Morgenstern, Briana Vecchione, Jennifer Wortman Vaughan, Hanna Wallach, Hal Daume III, Kate Crawford",
    "tags": [
      "datasets",
      "documentation",
      "training data",
      "transparency"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. arXiv comments state publication in CACM, December 2021."
  },
  {
    "slug": "mohamed-decolonial-ai",
    "name": "Decolonial AI: Decolonial Theory as Sociotechnical Foresight in Artificial Intelligence",
    "kind": "study",
    "tagline": "Mohamed, Png & Isaac (2020), Philosophy & Technology article",
    "description": "Explores how postcolonial and decolonial theories can help understand and shape AI, arguing that embedding a decolonial critical approach in technical practice can give AI communities foresight into risks to vulnerable peoples. Values and power are central to its argument. Relevant as a conceptual frame for why models reproduce colonial framings.",
    "url": "https://doi.org/10.1007/s13347-020-00405-8",
    "era": "2020",
    "location": "Global",
    "authors": "Mohamed, Png, Isaac",
    "tags": [
      "ai bias",
      "decolonisation",
      "global south"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests)."
  },
  {
    "slug": "decolonial-ai",
    "name": "Decolonial AI: Decolonial Theory as Sociotechnical Foresight in Artificial Intelligence",
    "kind": "study",
    "tagline": "Mohamed, Png & Isaac (2020), decolonial theory applied to AI research",
    "description": "Argues that postcolonial and decolonial theory can help AI researchers anticipate the societal effects of their work, especially on vulnerable groups. It identifies AI applications that reflect colonial patterns of power and proposes three tactics: a critical technical practice, reverse tutelage and pedagogies, and renewed affective and political communities. It supplies the theoretical frame for treating AI repetition of colonial claims as a structural problem rather than a glitch.",
    "url": "https://arxiv.org/abs/2007.04068",
    "links": [
      {
        "label": "doi.org",
        "href": "https://doi.org/10.1007/s13347-020-00405-8"
      }
    ],
    "era": "2020",
    "authors": "Shakir Mohamed, Marie-Therese Png, William Isaac",
    "tags": [
      "ai bias",
      "decolonisation",
      "ethics",
      "theory"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. Published in Philosophy and Technology (DOI 10.1007/s13347-020-00405-8 per arXiv listing)."
  },
  {
    "slug": "decolonising-speech-language-technology",
    "name": "Decolonising Speech and Language Technology",
    "kind": "study",
    "tagline": "Steven Bird (2020), a COLING paper on colonising discourse in language technology",
    "description": "Argues that treating Indigenous languages and knowledge as freely available data can disempower local knowledge holders and repeat forces that endanger languages. It reviews colonising discourses in the field and proposes new ways to work with Indigenous communities.",
    "url": "https://aclanthology.org/2020.coling-main.313/",
    "era": "2020",
    "authors": "Steven Bird",
    "tags": [
      "decolonisation",
      "indigenous data",
      "language technology",
      "nlp"
    ],
    "verified": true,
    "verifiedHow": "Opened the ACL Anthology page: COLING 2020, pp. 3504-3519."
  },
  {
    "slug": "jamir-nagaland-community-archaeology",
    "name": "Decolonizing Archaeological Practice in Northeast India: Views from the Community Archaeology Initiatives in Nagaland",
    "kind": "study",
    "tagline": "Jamir (2024), article on community archaeology in Nagaland",
    "description": "Notes that Nagaland's oral traditions are closely tied to ancestral sites, yet local communities' role in Indian archaeological research remains peripheral. It argues for a decolonising approach built on community-based participatory research with communities living near sites. Relevant as a South Asian case of local knowledge of sites sitting alongside outside-led research.",
    "url": "https://doi.org/10.54799/jlzb5846",
    "era": "2024",
    "location": "Nagaland, India",
    "authors": "Jamir",
    "tags": [
      "asia",
      "decolonisation",
      "indigenous archaeology",
      "local guides"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests)."
  },
  {
    "slug": "decolonizing-methodologies",
    "name": "Decolonizing Methodologies: Research and Indigenous Peoples",
    "kind": "book",
    "tagline": "Linda Tuhiwai Smith, Zed Books (1999)",
    "description": "A Maori scholar's critique of how academic research served imperialism. The catalogue blurb says it discusses concepts such as 'discovery' and 'claiming' and argues for Indigenous control of research.",
    "url": "https://openlibrary.org/works/OL1927585W",
    "era": "1999",
    "location": "Global; Aotearoa New Zealand",
    "authors": "Linda Tuhiwai Smith",
    "image": "https://covers.openlibrary.org/b/isbn/9781848139503-L.jpg",
    "imageCredit": "Open Library cover",
    "imageCreditUrl": "https://openlibrary.org/isbn/9781848139503",
    "tags": [
      "decolonizing",
      "discovery narrative",
      "indigenous research",
      "oceania"
    ],
    "verified": true,
    "verifiedHow": "Open Library catalogue record (API) confirmed title, author, publisher and year; description follows the catalogue/publisher blurb. Cover image fetched from covers.openlibrary.org (HTTP 200, >1000 bytes). Cover from 2012 second edition."
  },
  {
    "slug": "smithsonian-honduras-lost-city",
    "name": "Did a Recent Expedition Really Discover a \"Lost City\" in Honduras?",
    "kind": "article",
    "tagline": "Laura Clark, Smithsonian Magazine (2015)",
    "description": "Reports the backlash to National Geographic's 2015 coverage of the Honduran 'lost city'. Researchers said the coverage was sensationalised and omitted local knowledge and earlier research, and that the Indigenous people of Mosquitia are aware of the site. It quotes Rosemary Joyce that words like 'lost' or 'civilization' should set off alarm bells.",
    "url": "https://www.smithsonianmag.com/smart-news/did-recent-expedition-really-discover-lost-city-honduras-180954559/",
    "era": "2015",
    "location": "La Mosquitia, Honduras",
    "authors": "Laura Clark",
    "tags": [
      "americas",
      "ciudad blanca",
      "discovery narrative",
      "honduras",
      "lost city"
    ],
    "verified": true,
    "verifiedHow": "Smithsonian blocks direct fetches (403); opened the Internet Archive snapshot of 19 Nov 2025 and read title, byline and text. Exact day of publication not read (2015 per archive capture history)."
  },
  {
    "slug": "digital-benin",
    "name": "Digital Benin",
    "kind": "project",
    "tagline": "Online catalogue reuniting looted royal art of the Kingdom of Benin",
    "description": "A project to digitally reunite the dispersed royal artworks of the former Kingdom of Benin, many looted in 1897, drawing together object data, photographs, archives and oral traditions. It is led by Barbara Plankensteiner at the Museum am Rothenbaum (MARKK) in Hamburg with experts from Nigeria, Europe and the US, funded by the Ernst von Siemens Kunststiftung. It is a flagship digital provenance and restitution project.",
    "url": "https://digital-benin.org/",
    "links": [
      {
        "label": "MARKK project page",
        "href": "https://markk-hamburg.de/en/digital-benin-2/"
      }
    ],
    "era": "2020–present",
    "location": "Hamburg, Germany / Edo State, Nigeria",
    "tags": [
      "africa",
      "digital heritage",
      "museums",
      "provenance",
      "restitution"
    ],
    "verified": true,
    "verifiedHow": "Opened MARKK's project page (markk-hamburg.de/en/digital-benin-2/), which gives the digital-benin.org address. The platform URL returned 503 when fetched, so the platform itself was not read."
  },
  {
    "slug": "foley-discovering-cambodia",
    "name": "\"Discovering\" Cambodia: Views of Angkor in French Colonial Cambodia (1863-1954)",
    "kind": "study",
    "tagline": "Foley (2006), Cornell doctoral dissertation on colonial narratives of Angkor",
    "description": "Examines European and American descriptions, writings, photographs and architectural reproductions of Angkor during Cambodia's colonial period, using Pratt's work on colonial narratives. It traces how Cambodia came to be conflated with Angkor, beginning with Henri Mouhot's posthumous journals, and how French authorities controlled the Angkor Historical Park to keep that image. Relevant as a close study of the 'discovery' narrative itself.",
    "url": "https://hdl.handle.net/1813/2601",
    "era": "2006",
    "location": "Angkor, Cambodia",
    "authors": "Foley",
    "tags": [
      "angkor",
      "asia",
      "discovery narrative",
      "historiography"
    ],
    "verified": true,
    "verifiedHow": "Opened the Cornell eCommons record and read the abstract; title, author and 2006 date confirmed."
  },
  {
    "slug": "documenting-webtext-c4",
    "name": "Documenting Large Webtext Corpora: A Case Study on the Colossal Clean Crawled Corpus",
    "kind": "study",
    "tagline": "Dodge et al. (2021), an audit of C4, a filtered Common Crawl snapshot",
    "description": "Provides early documentation of C4, built by filtering a single Common Crawl snapshot, and finds unexpected sources such as patents, machine-generated text and examples from benchmarks. It shows that blocklist filtering removes a disproportionate amount of text from and about minority individuals. It bears on this project because it shows who is filtered out of the web text that models learn from.",
    "url": "https://arxiv.org/abs/2104.08758",
    "era": "2021",
    "authors": "Jesse Dodge, Maarten Sap, Ana Marasovic, William Agnew, Gabriel Ilharco, Dirk Groeneveld, Margaret Mitchell, Matt Gardner",
    "tags": [
      "ai bias",
      "common crawl",
      "dataset audit",
      "training data"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. Accepted to EMNLP 2021."
  },
  {
    "slug": "dolma",
    "name": "Dolma: an Open Corpus of Three Trillion Tokens for Language Model Pretraining Research",
    "kind": "dataset",
    "tagline": "Soldaini et al. (2024), an open pretraining corpus with documentation",
    "description": "Releases a three-trillion-token English corpus drawn from web text, scientific papers, code, books, social media and encyclopedic sources, together with documentation and a curation toolkit. The authors say pretraining data behind leading models is rarely disclosed. Open composition makes it possible to trace which sources a model could have learned a claim from.",
    "url": "https://arxiv.org/abs/2402.00159",
    "era": "2024",
    "authors": "Luca Soldaini, Rodney Kinney, Akshita Bhagia et al.",
    "tags": [
      "corpus",
      "datasets",
      "training data",
      "transparency"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. Accepted at ACL 2024."
  },
  {
    "slug": "dosa-indian-subcultures",
    "name": "DOSA: A Dataset of Social Artifacts from Different Indian Geographical Subcultures",
    "kind": "dataset",
    "tagline": "Seth, Ahuja, Bali & Sitaram (2024), 615 culturally specific items from 19 regional groups",
    "description": "A participatory dataset of 615 culturally specific items gathered from 260 participants across 19 Indian regional groups. Testing four language models found that their recognition of these items varied considerably between regional subcultures. It illustrates community-sourced evaluation as an alternative to web-derived benchmarks.",
    "url": "https://arxiv.org/abs/2403.14651",
    "era": "2024",
    "authors": "Agrima Seth, Sanchit Ahuja, Kalika Bali, Sunayana Sitaram",
    "tags": [
      "ai bias",
      "benchmarks",
      "cultural knowledge",
      "participatory"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. arXiv preprint; no peer-reviewed venue shown."
  },
  {
    "slug": "editing-llms-survey",
    "name": "Editing Large Language Models: Problems, Methods, and Opportunities",
    "kind": "study",
    "tagline": "Yao et al. (2023), a survey and benchmark of model-editing methods",
    "description": "Surveys model editing, which changes an LLM's behaviour in a targeted area while preserving performance elsewhere, and empirically compares leading methods on a new benchmark that exposes persistent weaknesses. It sets out what editing can and cannot yet do when a model repeats a wrong claim.",
    "url": "https://arxiv.org/abs/2305.13172",
    "era": "2023",
    "authors": "Yunzhi Yao, Peng Wang, Bozhong Tian, Siyuan Cheng, Zhoubo Li, Shumin Deng, Huajun Chen, Ningyu Zhang",
    "tags": [
      "correction",
      "llm",
      "model editing",
      "survey"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. EMNLP 2023."
  },
  {
    "slug": "debiasing-indigenous-analysis",
    "name": "Effectiveness of Debiasing Techniques: An Indigenous Qualitative Analysis",
    "kind": "study",
    "tagline": "Yogarajan, Dobbie & Gouk (2023), why debiasing misses Maori",
    "description": "Argues that debiasing methods for language models focus on US racial bias and predefined attributes, so they miss groups such as the Maori in New Zealand, and that local knowledge must be incorporated. Published as an ICLR TinyPaper 2023.",
    "url": "https://arxiv.org/abs/2304.11094",
    "era": "2023",
    "authors": "Vithya Yogarajan, Gillian Dobbie, Henry Gouk",
    "tags": [
      "ai bias",
      "debiasing",
      "indigenous data",
      "maori"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. "
  },
  {
    "slug": "mackenthun-embattled-excavations",
    "name": "Embattled Excavations: Colonial and Transcultural Constructions of the American Deep Past",
    "kind": "study",
    "tagline": "Mackenthun (2021), book on colonial reconstructions of the American past",
    "description": "Takes a decolonial perspective on how reconstructions of America's deep past are tied to racialist ideologies, legal doctrine, expansionism and nineteenth-century debates about human origins. Chapters include explorers' searches for Maya ruins and compare colonial accounts with Indigenous traditions. It describes a colonial anxiety about the pre-colonial past and popular archaeology's tendency to silence Indigenous knowledge.",
    "url": "https://doi.org/10.31244/9783830993865",
    "era": "2021",
    "location": "Americas",
    "authors": "Mackenthun",
    "tags": [
      "americas",
      "decolonisation",
      "discovery narrative",
      "historiography",
      "indigenous archaeology"
    ],
    "verified": true,
    "verifiedHow": "Opened the Waxmann publisher page (HTTP 200) and read the description; DOI resolves and Crossref confirms title, author and year."
  },
  {
    "slug": "cohen-klassen-evans-lidar-ethics",
    "name": "Ethics in Archaeological Lidar",
    "kind": "study",
    "tagline": "Cohen, Klassen & Evans (2020), article in the Journal of Computer Applications in Archaeology",
    "description": "Discusses lidar's use for mapping tropical forest landscapes in the Americas and Southeast Asia, welcomed by many as a transformational breakthrough but also attracting criticism and controversy. It sets out ethical considerations for wide-area scanning. Relevant to modern 'lost city found by lidar' stories and who is credited.",
    "url": "https://doi.org/10.5334/jcaa.48",
    "era": "2020",
    "location": "Americas and Southeast Asia",
    "authors": "Cohen, Klassen, Evans",
    "tags": [
      "americas",
      "angkor",
      "asia",
      "discovery narrative",
      "indigenous archaeology"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (302) and Crossref confirms title, authors, year and journal; opening of abstract read via OpenAlex, so the description is limited to the opening."
  },
  {
    "slug": "chatgpt-perceptions-indigeneity",
    "name": "Evaluating Machine Perception of Indigeneity",
    "kind": "study",
    "tagline": "Solorzano & Hernandez (2023), ChatGPT's perceptions of Indigenous roles",
    "description": "Has ChatGPT simulate scenarios in which Indigenous individuals hold various roles, to look for bias about indigeneity. The authors argue such tools can mirror and intensify existing prejudice. It is a short preprint, not peer reviewed per the page.",
    "url": "https://arxiv.org/abs/2310.09237",
    "era": "2023",
    "authors": "Cecilia Delgado Solorzano, Carlos Toxtli Hernandez",
    "tags": [
      "ai bias",
      "chatgpt",
      "indigenous data",
      "llm evaluation"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. "
  },
  {
    "slug": "driver-exploration-hidden-histories",
    "name": "Exploration as Knowledge Transfer: Exhibiting Hidden Histories",
    "kind": "study",
    "tagline": "Driver (2017), chapter on local knowledge in imperial exploration",
    "description": "Addresses the role of local knowledge in geographical exploration in the age of empire and how it was presented in an exhibition at the Royal Geographical Society. It argues that what was 'transferred' was not always strictly local or indigenous, and that guides, brokers and interpreters played significant roles. Central to the 'hidden histories of exploration' literature this project draws on.",
    "url": "https://doi.org/10.1007/978-3-319-44654-7_5",
    "era": "2017",
    "location": "Global exploration",
    "authors": "Driver",
    "tags": [
      "discovery narrative",
      "historiography",
      "local guides"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests)."
  },
  {
    "slug": "mcintosh-exploring-machu-picchu",
    "name": "Exploring Machu Picchu: An Analysis of the Legal and Ethical Issues Surrounding the Repatriation of Cultural Property",
    "kind": "study",
    "tagline": "McIntosh (2006), law journal article on Machu Picchu artifacts held at Yale",
    "description": "Describes the 1912 and 1915 Yale and National Geographic expeditions led by Hiram Bingham, from which hundreds of tools, pots and silver objects were taken to the Peabody Museum. It analyses the legal and ethical issues around returning them to Peru. Relevant for the material consequences of the discovery narrative.",
    "url": "https://scholarship.law.duke.edu/cgi/viewcontent.cgi?article=1097&context=djcil",
    "era": "2006",
    "location": "Machu Picchu, Peru",
    "authors": "McIntosh",
    "tags": [
      "americas",
      "machu picchu",
      "museums",
      "repatriation"
    ],
    "verified": false,
    "verifiedHow": "Title, author, year and journal taken from the OpenAlex record, with the opening of the abstract read there; the PDF link returned HTTP 403 to automated fetch, so the full text was not opened."
  },
  {
    "slug": "candle-cultural-commonsense",
    "name": "Extracting Cultural Commonsense Knowledge at Scale (CANDLE)",
    "kind": "study",
    "tagline": "Nguyen, Razniewski, Varde & Weikum (2022), a method and collection of cultural commonsense",
    "description": "Introduces CANDLE, a method for extracting culture-specific commonsense assertions about behaviours and traits from a large web corpus and organising them by domain (geography, religion, occupation) and cultural facet (food, clothing, rituals). The authors report that it outperforms earlier collections and improves GPT-3 in an extrinsic test. It is an example of building cultural knowledge bases from web text, with the corpus's limits attached.",
    "url": "https://arxiv.org/abs/2210.07763",
    "era": "2022",
    "authors": "Tuan-Phong Nguyen, Simon Razniewski, Aparna Varde, Gerhard Weikum",
    "tags": [
      "benchmarks",
      "cultural knowledge",
      "knowledge base",
      "web text"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. Listed as published in ACM Web Conference 2023."
  },
  {
    "slug": "carruthers-flooded-pasts",
    "name": "Flooded Pasts: UNESCO, Nubia, and the Recolonization of Archaeology",
    "kind": "study",
    "tagline": "Carruthers (2022), book on the UNESCO Nubia campaign",
    "description": "Examines UNESCO's 1960-80 International Campaign to Save the Monuments of Nubia, prompted by the Aswan High Dam, and argues it helped 'recolonize' archaeology even as new nations asserted themselves. It asks what role a discipline forged in imperialism played in postwar decolonisation. Relevant to Abu Simbel and the displacement of Nubian communities.",
    "url": "https://doi.org/10.1353/book.98794",
    "era": "2022",
    "location": "Egyptian and Sudanese Nubia",
    "authors": "Carruthers",
    "tags": [
      "africa",
      "decolonisation",
      "heritage",
      "historiography",
      "middle east"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests)."
  },
  {
    "slug": "faisal-geographic-geopolitical-biases",
    "name": "Geographic and Geopolitical Biases of Language Models",
    "kind": "study",
    "tagline": "Faisal & Anastasopoulos (2023), MRL workshop paper",
    "description": "Proposes a probing framework to study geographic bias and knowledge in pretrained language models. Finds representations map well to physical-world country associations but that knowledge is unequally shared across languages, and that large models over-amplify geopolitical favouritism at inference. Relevant to uneven knowledge about places across languages.",
    "url": "https://doi.org/10.18653/v1/2023.mrl-1.12",
    "era": "2023",
    "location": "Global",
    "authors": "Faisal, Anastasopoulos",
    "tags": [
      "ai bias",
      "global south"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests)."
  },
  {
    "slug": "geomlama",
    "name": "GeoMLAMA: Geo-Diverse Commonsense Probing on Multilingual Pre-Trained Language Models",
    "kind": "dataset",
    "tagline": "Yin et al. (2022), 3,125 prompts across five languages",
    "description": "A benchmark of 3,125 prompts in English, Chinese, Hindi, Persian and Swahili for probing whether multilingual models hold commonsense that differs by country. Across 11 models, bigger models did not necessarily hold more geo-diverse knowledge, and a language matching a country was not a reliable guide to knowledge about that country. It shows that cultural knowledge in models is uneven and hard to predict.",
    "url": "https://arxiv.org/abs/2205.12247",
    "era": "2022",
    "authors": "Da Yin, Hritik Bansal, Masoud Monajatipoor, Liunian Harold Li, Kai-Wei Chang",
    "tags": [
      "ai bias",
      "benchmarks",
      "geo-diversity",
      "multilingual"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. Published at EMNLP 2022."
  },
  {
    "slug": "gida",
    "name": "Global Indigenous Data Alliance (GIDA)",
    "kind": "organisation",
    "tagline": "International network promoting Indigenous control of Indigenous data",
    "description": "GIDA describes itself as an international network that promotes Indigenous control of Indigenous data. It works to advance Indigenous data sovereignty and governance and hosts the CARE Principles for Indigenous Data Governance. For this project it supplies the governance framework for asking who should control how Indigenous places and histories are described in datasets, including those used to train AI.",
    "url": "https://www.gida-global.org",
    "location": "Global",
    "tags": [
      "ai",
      "care principles",
      "data sovereignty",
      "decolonisation",
      "indigenous knowledge"
    ],
    "verified": true,
    "verifiedHow": "Opened gida-global.org; confirmed self-description and CARE Principles section. Page does not say who runs it or when founded."
  },
  {
    "slug": "great-zimbabwe-chirikure",
    "name": "Great Zimbabwe: Reclaiming a 'Confiscated' Past",
    "kind": "book",
    "tagline": "Shadreck Chirikure, Routledge (2020)",
    "description": "Chirikure, a Zimbabwean archaeologist at Oxford, retells Great Zimbabwe using archaeological science with Shona oral history and ethnography. A Duke Research Africa review notes he draws attention to how much the site was pillaged by antiquarians and archaeologists.",
    "url": "https://www.routledge.com/Great-Zimbabwe-Reclaiming-a-Confiscated-Past/Chirikure/p/book/9780367409999",
    "era": "2020",
    "location": "Great Zimbabwe",
    "authors": "Shadreck Chirikure",
    "tags": [
      "africa",
      "colonial myth",
      "great zimbabwe",
      "indigenous knowledge"
    ],
    "verified": true,
    "verifiedHow": "Open Library catalogue record (API) confirmed title, author, publisher and year; title and subtitle per search listings (Duke Research Africa review PDF was fetched but not text-read); Routledge URL not opened."
  },
  {
    "slug": "gunditj-mirring-traditional-owners",
    "name": "Gunditj Mirring Traditional Owners Aboriginal Corporation",
    "kind": "organisation",
    "tagline": "Gunditjmara Traditional Owner body behind the Budj Bim heritage projects",
    "description": "Established in 2005 by the Gunditjmara community in south-west Victoria. It advances rights in native title and cultural heritage, and its work includes Indigenous Ecological Knowledge, Indigenous Protected Areas and the Lake Condah Restoration Project. Its site links Budj Bim to National Heritage listing and a World Heritage nomination.",
    "url": "https://www.gunditjmirring.com",
    "era": "2005–present",
    "location": "Victoria, Australia",
    "tags": [
      "aboriginal heritage",
      "budj bim",
      "indigenous archaeology",
      "oceania",
      "world heritage"
    ],
    "verified": true,
    "verifiedHow": "Opened site; confirmed 2005 establishment and services."
  },
  {
    "slug": "lydon-rizvi-handbook-postcolonial-archaeology",
    "name": "Handbook of Postcolonial Archaeology",
    "kind": "study",
    "tagline": "Lydon & Rizvi (eds, 2010), handbook on archaeology and colonialism",
    "description": "Handbook exploring the relationship between postcolonial critique and archaeology, a discipline that developed alongside European colonialism. Contributors from six continents, many from Indigenous and minority communities, review the discipline's colonial emergence and legacy and suggest strategies for decolonising theory and practice. Useful as a broad scholarly frame for the whole project.",
    "url": "https://doi.org/10.4324/9781315427690",
    "era": "2010",
    "location": "Global",
    "authors": "Lydon, Rizvi",
    "tags": [
      "decolonisation",
      "historiography",
      "indigenous archaeology"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (302) and Crossref confirms the Routledge ebook record (listed as 2016); abstract read via OpenAlex. The 2010 original publication year is from memory and a 2011 Choice review in OpenAlex is consistent with it, but it was not confirmed on a publisher page."
  },
  {
    "slug": "naous-having-beer-after-prayer",
    "name": "Having Beer after Prayer? Measuring Cultural Bias in Large Language Models",
    "kind": "study",
    "tagline": "Naous, Ryan, Ritter & Xu (2024), ACL paper introducing CAMeL",
    "description": "Shows multilingual and Arabic monolingual language models are biased toward entities associated with Western culture, using CAMeL, a resource of 628 prompts and 20,368 entities contrasting Arab and Western cultures. Finds cases of stereotyping and cultural unfairness across 16 models. Relevant as a Middle East case of Western default.",
    "url": "https://doi.org/10.18653/v1/2024.acl-long.862",
    "era": "2024",
    "location": "Arab world",
    "authors": "Naous, Ryan, Ritter, Xu",
    "tags": [
      "ai bias",
      "middle east"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests)."
  },
  {
    "slug": "camel-cultural-bias",
    "name": "Having Beer after Prayer? Measuring Cultural Bias in Large Language Models",
    "kind": "study",
    "tagline": "Naous, Ryan, Ritter & Xu (2023), Western-culture bias in Arabic and multilingual models",
    "description": "Finds that multilingual and Arabic-only language models favour entities associated with Western culture. The authors introduce CAMeL, 628 naturally occurring prompts and 20,368 entities contrasting Arab and Western cultures, and use it to show stereotyping and weak adaptation to Arab contexts. It is direct evidence of Western defaults in model output.",
    "url": "https://arxiv.org/abs/2305.14456",
    "era": "2023",
    "authors": "Tarek Naous, Michael J. Ryan, Alan Ritter, Wei Xu",
    "tags": [
      "ai bias",
      "benchmarks",
      "cultural bias",
      "western bias"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. arXiv preprint; no peer-reviewed venue named on the page."
  },
  {
    "slug": "hidden-histories-of-exploration",
    "name": "Hidden Histories of Exploration",
    "kind": "project",
    "tagline": "Royal Geographical Society project on the guides and intermediaries behind Western exploration",
    "description": "A research project and exhibition run by the Royal Geographical Society (with IBG), funded by the AHRC and led by Felix Driver and Lowri Jones of Royal Holloway. It used the Society's archives to show the role of local guides, interpreters and other intermediaries in expeditions. It is the closest direct precedent for this project's argument that explorer 'discoveries' depended on local knowledge.",
    "url": "https://www.rgs.org/hiddenhistories",
    "location": "London, UK",
    "image": "https://www.rgs.org/media/tvagdt5b/driver-hiddenhistories-banner.png",
    "imageCredit": "Hidden Histories of Exploration",
    "imageCreditUrl": "https://www.rgs.org/hiddenhistories",
    "tags": [
      "archives",
      "decolonisation",
      "europe",
      "exploration history",
      "local guides",
      "museums"
    ],
    "verified": true,
    "verifiedHow": "Opened rgs.org/hiddenhistories; confirmed funders, leads and outputs. Image is the page's own project banner (HTTP 200)."
  },
  {
    "slug": "nps-histories-mesa-verde",
    "name": "Histories of Mesa Verde",
    "kind": "article",
    "tagline": "US National Park Service, Mesa Verde National Park",
    "description": "The Park Service's chronology says Richard Wetherill and Charles Mason rode out in 1888 with Ute guide Acowitz, and that 'discovery' credit went to Wetherill and Mason. It is an official source naming the guide behind a famous American find.",
    "url": "https://www.nps.gov/meve/learn/historyculture/stories.htm",
    "era": "1888",
    "location": "Mesa Verde, Colorado, United States",
    "authors": "US National Park Service",
    "tags": [
      "acowitz",
      "americas",
      "local guides",
      "mesa verde",
      "ute"
    ],
    "verified": true,
    "verifiedHow": "Opened page; read the passage naming Acowitz and noting the 'discovery' credit. The page carries no byline or date. Park Service pages are an official, not scholarly, source."
  },
  {
    "slug": "acabado-ifugao-archaeology",
    "name": "Ifugao Archaeology: Collaborative and Indigenous Archaeology in the Northern Philippines",
    "kind": "study",
    "tagline": "Acabado, Martin & Datar (2017), case study in Advances in Archaeological Practice",
    "description": "Reports on the Ifugao Archaeological Project in the Philippines, whose findings suggest the rice terraces were built around the time the Spanish arrived rather than 2,000 years ago. The authors describe how the project worked with the Ifugao descendant community, including over findings that questioned ethnic identity. Relevant as a collaborative case study from Asia.",
    "url": "https://doi.org/10.1017/aap.2016.7",
    "era": "2017",
    "location": "Ifugao, Philippines",
    "authors": "Acabado, Martin, Datar",
    "tags": [
      "asia",
      "decolonisation",
      "indigenous archaeology",
      "local guides"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests)."
  },
  {
    "slug": "in-whose-ruins",
    "name": "In Whose Ruins: Power, Possession, and the Landscapes of American Empire",
    "kind": "book",
    "tagline": "Alicia Puglionesi, Scribner (2022)",
    "description": "Puglionesi follows the Grave Creek Stone, an object 'discovered' in an Indigenous burial mound and used to support a theory of a lost white race, and shows how such claims served westward expansion and conquest. It is a US case study of ruins being told as someone else's story.",
    "url": "https://openlibrary.org/works/OL25474507W",
    "era": "2022",
    "location": "Ohio Valley, United States",
    "authors": "Alicia Puglionesi",
    "image": "https://covers.openlibrary.org/b/isbn/9781982116750-L.jpg",
    "imageCredit": "Open Library cover",
    "imageCreditUrl": "https://openlibrary.org/isbn/9781982116750",
    "tags": [
      "americas",
      "colonial archaeology",
      "dispossession",
      "lost race myth",
      "mound builders"
    ],
    "verified": true,
    "verifiedHow": "Open Library catalogue record (API) confirmed title, author, publisher and year; the Grave Creek Stone summary comes from a library catalogue snippet surfaced in search, not a publisher page. Cover image fetched from covers.openlibrary.org (HTTP 200, >1000 bytes)."
  },
  {
    "slug": "indigenous-archaeologies",
    "name": "Indigenous Archaeologies: Decolonizing Theory and Practice",
    "kind": "book",
    "tagline": "Claire Smith and H. Martin Wobst (eds), Routledge (2005)",
    "description": "An edited volume of chapters on archaeology done with, by and for Indigenous communities, covering ethics, control of research and the politics of the past. It is a foundational text for the argument that Indigenous people are knowledge-holders and partners in archaeology, not only its subjects.",
    "url": "https://www.routledge.com/Indigenous-Archaeologies-Decolonising-Theory-and-Practice/Smith-Wobst/p/book/9780415309653",
    "era": "2005",
    "location": "Global; Australia, Americas",
    "authors": "Claire Smith; H. Martin Wobst (eds)",
    "image": "https://covers.openlibrary.org/b/isbn/9780415309653-L.jpg",
    "imageCredit": "Open Library cover",
    "imageCreditUrl": "https://openlibrary.org/isbn/9780415309653",
    "tags": [
      "americas",
      "decolonizing",
      "indigenous archaeology",
      "oceania",
      "theory"
    ],
    "verified": false,
    "verifiedHow": "Open Library catalogue record (API) confirmed title, author, publisher and year; the catalogue carries no blurb, so the description states only the book's well-known scope, not text read from a publisher page. Publisher URL constructed from the ISBN and not opened. Cover image fetched from covers.openlibrary.org (HTTP 200, >1000 bytes). Marked unchecked on merge: the description was not read off a page."
  },
  {
    "slug": "acuto-indigenous-archaeology-latin-america",
    "name": "Indigenous archaeology in Latin America. Towards an engaged, activist and intercultural archaeology",
    "kind": "study",
    "tagline": "Acuto (2024), article in Archaeological Dialogues",
    "description": "Argues that Latin American archaeology should move beyond reflecting on its colonial history toward an engaged, activist Indigenous archaeology committed to Indigenous peoples' struggles, including what it calls dual decolonisation of themselves and the State. It places this against the politics of identity and pressure on Indigenous territories. Relevant to the Andean and Mesoamerican cases.",
    "url": "https://doi.org/10.1017/s138020382510010x",
    "era": "2024",
    "location": "Latin America",
    "authors": "Acuto",
    "tags": [
      "americas",
      "decolonisation",
      "indigenous archaeology"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests)."
  },
  {
    "slug": "watkins-indigenous-archaeology",
    "name": "Indigenous Archaeology: American Indian Values and Scientific Practice",
    "kind": "study",
    "tagline": "Watkins (2001), book on Native Americans and archaeologists",
    "description": "Traces the often stormy relationship between American Indians and archaeologists across ethics, legislation and practice, with cases where Indigenous values and archaeological practice have and have not worked together. It calls for an Indigenous Archaeology in which native peoples are full partners in decisions about heritage. A foundational text for the Indigenous-archaeology strand.",
    "url": "https://doi.org/10.5040/9798216409618",
    "era": "2001",
    "location": "United States and global",
    "authors": "Watkins",
    "tags": [
      "americas",
      "decolonisation",
      "indigenous archaeology",
      "repatriation"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests)."
  },
  {
    "slug": "indigenous-archives-collective",
    "name": "Indigenous Archives Collective",
    "kind": "organisation",
    "tagline": "First Nations-led network in galleries, libraries, archives and museums",
    "description": "A First Nations-led group of Indigenous practitioners, researchers and allies across the GLAM sector. It began as the Indigenous Archives Network, founded in 2011 by Dr Shannon Faulkhead and Professor Kirsten Thorpe, and relaunched under its current name in 2018. It advocates for First Nations rights in archival and information spaces.",
    "url": "https://indigenousarchives.net/",
    "era": "2011–present",
    "location": "Australia",
    "tags": [
      "archives",
      "australia",
      "indigenous knowledge",
      "museums",
      "oceania"
    ],
    "verified": true,
    "verifiedHow": "Opened about page; confirmed 2011 founding and 2018 relaunch."
  },
  {
    "slug": "sapiens-archaeology-oral-tradition",
    "name": "Indigenous Cultures Have Archaeology Too",
    "kind": "article",
    "tagline": "SAPIENS (2020)",
    "description": "On how Indigenous peoples in Papua New Guinea have been interpreting ancestral landscapes for generations. A counterweight to the idea that archaeology is only an outsider science.",
    "url": "https://www.sapiens.org/archaeology/archaeology-oral-tradition/",
    "era": "2020",
    "location": "Papua New Guinea",
    "authors": "SAPIENS (byline field reads 'Sapiens')",
    "image": "https://www.sapiens.org/app/uploads/2020/08/01_archaeology-and-oral-tradition.jpg",
    "imageCredit": "SAPIENS",
    "imageCreditUrl": "https://www.sapiens.org/archaeology/archaeology-oral-tradition/",
    "tags": [
      "indigenous knowledge",
      "oceania",
      "oral tradition",
      "papua new guinea"
    ],
    "verified": true,
    "verifiedHow": "Opened page; title, date 2020-08-11, description and og:image (HTTP 200) confirmed."
  },
  {
    "slug": "mongabay-rostain-interview",
    "name": "Indigenous myths reveal Amazon's past truths: Interview with Stephane Rostain",
    "kind": "article",
    "tagline": "Alexandre de Santi, Mongabay (2025)",
    "description": "Interview with the archaeologist behind the Upano Valley work on the value of Indigenous oral tradition. A related Mongabay profile reports that the lost-city headlines were overstated.",
    "url": "https://news.mongabay.com/2025/10/indigenous-myths-reveal-amazons-past-truths-interview-with-stephen-rostain/",
    "era": "2025",
    "location": "Upano Valley, Ecuador; Amazon",
    "authors": "Alexandre de Santi",
    "image": "https://imgs.mongabay.com/wp-content/uploads/sites/20/2025/10/01063151/1988_Rostain-French-Guiana.jpg",
    "imageCredit": "Mongabay",
    "imageCreditUrl": "https://news.mongabay.com/2025/10/indigenous-myths-reveal-amazons-past-truths-interview-with-stephen-rostain/",
    "tags": [
      "amazon",
      "americas",
      "indigenous knowledge",
      "oral tradition",
      "upano valley"
    ],
    "verified": true,
    "verifiedHow": "Opened page; title, author, date 2025-10-01, description and og:image (HTTP 200) confirmed. The 'avalanche of headlines' remark comes from a search summary of this interview and was not read on the page."
  },
  {
    "slug": "indigenous-navigator",
    "name": "Indigenous Navigator",
    "kind": "project",
    "tagline": "Community-generated data tools to track Indigenous rights",
    "description": "A framework and tools made for and by Indigenous Peoples to monitor the recognition of their rights, supported by the EU and guided by a five-partner Steering Committee. It provides survey tools, an index and a data portal with consent and governance information. IWGIA is credited on publications.",
    "url": "https://indigenousnavigator.org",
    "location": "Global",
    "tags": [
      "data sovereignty",
      "datasets",
      "global",
      "indigenous rights"
    ],
    "verified": true,
    "verifiedHow": "Opened indigenousnavigator.org; confirmed tools and EU support."
  },
  {
    "slug": "indigenous-protocol-and-ai",
    "name": "Indigenous Protocol and Artificial Intelligence Position Paper",
    "kind": "study",
    "tagline": "Indigenous Protocol and AI Working Group (2020), design guidelines, essays and prototypes",
    "description": "A collection of heterogeneous texts from an Indigenous Protocol and AI working group, developed over 20 months across two workshops, ranging from Indigenous-centred AI design guidelines to essays, artworks and a language-app prototype. English and Olelo Hawaii versions are linked. It frames AI development from Indigenous protocols rather than as an afterthought.",
    "url": "https://www.indigenous-ai.net/position-paper/",
    "era": "2020",
    "tags": [
      "ai ethics",
      "data sovereignty",
      "indigenous data",
      "position paper"
    ],
    "verified": false,
    "verifiedHow": "Opened the page; contents confirmed, but editors, publisher and publication year are not stated on it (only a 2019 artwork credit), so the 2020 year and attribution are unconfirmed."
  },
  {
    "slug": "indigenous-protocol-ai",
    "name": "Indigenous Protocol and Artificial Intelligence Working Group",
    "kind": "project",
    "tagline": "Working group developing Indigenous approaches to building AI systems",
    "description": "The group explores what an Indigenous perspective on AI should be and how Indigenous knowledge systems can inform AI. It held two workshops in 2019, leading to a position paper and the Abundant Intelligences research programme. It is relevant as direct Indigenous-led work on the AI side of this project's problem.",
    "url": "https://www.indigenous-ai.net",
    "era": "2019–",
    "location": "Global",
    "tags": [
      "ai",
      "americas",
      "data sovereignty",
      "indigenous knowledge",
      "oceania"
    ],
    "verified": true,
    "verifiedHow": "Opened indigenous-ai.net; confirmed 2019 workshops and outputs. Page does not name overall leadership."
  },
  {
    "slug": "chirikure-pikirayi-great-zimbabwe-walls",
    "name": "Inside and outside the dry stone walls: revisiting the material culture of Great Zimbabwe",
    "kind": "study",
    "tagline": "Chirikure & Pikirayi (2008), Antiquity article re-examining the evidence from Great Zimbabwe",
    "description": "Reviews the surviving archaeological evidence from Great Zimbabwe, much of it recovered by early investigators who removed the most important finds and stripped deposits. The authors challenge the structuralist interpretation that allocated parts of the site to kings, priests and others. Relevant for how early colonial-era excavation shaped what can now be known about the site.",
    "url": "https://doi.org/10.1017/s0003598x00097726",
    "era": "2008",
    "location": "Great Zimbabwe, Zimbabwe",
    "authors": "Chirikure, Pikirayi",
    "tags": [
      "africa",
      "decolonisation",
      "great zimbabwe",
      "historiography"
    ],
    "verified": true,
    "verifiedHow": "Opened the Cambridge Core article page (HTTP 200): title, authors, journal and December 2008 date confirmed from its metadata; abstract read via OpenAlex."
  },
  {
    "slug": "institute-of-prairie-and-indigenous-archaeology",
    "name": "Institute of Prairie and Indigenous Archaeology",
    "kind": "organisation",
    "tagline": "Indigenous-led archaeology institute at the University of Alberta",
    "description": "An Indigenous-led institute at the University of Alberta described as the first of its kind in Canada. It supports archaeology engaged with Indigenous communities, teaches methods bringing Indigenous knowledge into training, and works on heritage policy. Projects include the Métis Kinscapes Project at Lac Ste. Anne.",
    "url": "https://www.ualberta.ca/en/prairie-indigenous-archaeology",
    "location": "Edmonton, Alberta, Canada",
    "tags": [
      "americas",
      "education",
      "heritage policy",
      "indigenous archaeology",
      "metis"
    ],
    "verified": true,
    "verifiedHow": "Opened IPIA page; confirmed description and projects."
  },
  {
    "slug": "institutional-books-1",
    "name": "Institutional Books 1.0",
    "kind": "dataset",
    "tagline": "Cargnelutti et al. (2025), 983,004 public domain volumes from Harvard Library's Google Books digitisation",
    "description": "A documented dataset of public domain books digitised through Harvard Library's participation in the Google Books project, with OCR text and metadata for 983,004 volumes totalling about 242 billion tokens. Public-domain collections are by age weighted toward older, often colonial-era, writing, which makes this the kind of source whose provenance matters.",
    "url": "https://arxiv.org/abs/2506.08300",
    "era": "2025",
    "authors": "Matteo Cargnelutti and 10 other authors",
    "tags": [
      "books",
      "datasets",
      "digitised archives",
      "google books",
      "training data"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. The point about period weighting is this entry's inference, not a claim of the paper."
  },
  {
    "slug": "inuit-heritage-trust",
    "name": "Inuit Heritage Trust",
    "kind": "organisation",
    "tagline": "Nunavut body for Inuit archaeology, collections and traditional place names",
    "description": "The Inuit Heritage Trust represents Nunavut Inuit interests in cultural heritage, with a role set out in the 1993 Nunavut Agreement. Its mandate covers archaeology sites, ethnographic materials and traditional place names. It matters because it records Inuit names and governs archaeology permits in Nunavut.",
    "url": "https://www.ihti.ca",
    "location": "Nunavut, Canada",
    "tags": [
      "americas",
      "arctic",
      "indigenous archaeology",
      "inuit",
      "place names"
    ],
    "verified": true,
    "verifiedHow": "Opened ihti.ca; confirmed mission and the 1993 Nunavut Agreement. Programme details not described on page."
  },
  {
    "slug": "labelling-matters",
    "name": "Labelling Matters (Pitt Rivers Museum)",
    "kind": "project",
    "tagline": "Review and rewrite of outdated museum display labels",
    "description": "A Pitt Rivers Museum project led by Dr Laura Van Broekhoven with Marenka Thompson-Odlum that reviews the language in permanent displays and web content, trials revised wording, and keeps historic labels visible to address colonial legacies. It is a worked example of rewriting museum narratives in place.",
    "url": "https://www.prm.ox.ac.uk/labelling-matters",
    "location": "Oxford, UK",
    "tags": [
      "collections",
      "decolonisation",
      "europe",
      "label rewrites",
      "museums"
    ],
    "verified": true,
    "verifiedHow": "Opened project page; confirmed leads and activities. Start and end dates not stated."
  },
  {
    "slug": "language-technology-is-power",
    "name": "Language (Technology) is Power: A Critical Survey of \"Bias\" in NLP",
    "kind": "study",
    "tagline": "Blodgett, Barocas, Daume & Wallach (2020), a survey of 146 papers on bias in NLP",
    "description": "Reviews 146 NLP papers on bias and finds their motivations vague and their methods often mismatched to them. It recommends defining harm, grounding work in affected communities and examining power relations between technologists and those communities. It is a methodological caution for measuring bias in model claims.",
    "url": "https://arxiv.org/abs/2005.14050",
    "era": "2020",
    "authors": "Su Lin Blodgett, Solon Barocas, Hal Daume III, Hanna Wallach",
    "tags": [
      "ai bias",
      "nlp",
      "power",
      "survey"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page. It lists no venue on the page."
  },
  {
    "slug": "manvi-llm-geographically-biased",
    "name": "Large Language Models are Geographically Biased",
    "kind": "study",
    "tagline": "Manvi, Khanna, Burke, Lobell & Ermon (2024), ICML paper",
    "description": "Finds LLMs make accurate zero-shot geospatial predictions but are biased against lower-socioeconomic regions, such as most of Africa, on subjective topics like attractiveness, morality and intelligence. Introduces a bias score and shows it varies across models. Relevant to geographic bias in how models describe places.",
    "url": "https://arxiv.org/abs/2402.02680",
    "era": "2024",
    "location": "Global",
    "authors": "Manvi, Khanna, Burke, Lobell, Ermon",
    "tags": [
      "africa",
      "ai bias",
      "global south"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page (2402.02680) and read title, authors, dates and abstract; ICML venue taken from the OpenAlex record."
  },
  {
    "slug": "hauser-hist-llm",
    "name": "Large Language Models' Expert-level Global History Knowledge Benchmark (HiST-LLM)",
    "kind": "study",
    "tagline": "Hauser, Kondor, Reddish, Benam et al. (2024), NeurIPS benchmark",
    "description": "Introduces a benchmark based on the Seshat Global History Databank covering 600 historical societies across every major world region, built because human knowledge of history is unbalanced toward Western history and recent periods. Used to test LLMs' graduate-level history knowledge. Directly relevant to how well models know non-Western past.",
    "url": "https://doi.org/10.52202/079017-1016",
    "era": "2024",
    "location": "Global",
    "authors": "Hauser, Kondor, Reddish, Benam",
    "tags": [
      "ai bias",
      "global south",
      "historiography"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests). Only the first part of the abstract was read; results are not described."
  },
  {
    "slug": "hist-llm",
    "name": "Large Language Models' Expert-level Global History Knowledge Benchmark (HiST-LLM)",
    "kind": "dataset",
    "tagline": "Hauser et al. (2024), history questions drawn from the Seshat Databank",
    "description": "A benchmark built from the Seshat Global History Databank, covering about 36,000 data points on roughly 600 historical societies, tested on seven models. Balanced accuracy ran from about 33.6% to 46%, models did better on earlier periods, and the more advanced models scored lowest on Oceania and Sub-Saharan Africa. It is a direct test of model knowledge of the past by region.",
    "url": "https://neurips.cc/virtual/2024/poster/97439",
    "era": "2024",
    "authors": "Jakob Hauser, Daniel Kondor, Jenny Reddish et al.",
    "tags": [
      "ai bias",
      "benchmarks",
      "history",
      "llm evaluation"
    ],
    "verified": true,
    "verifiedHow": "Opened the NeurIPS 2024 poster page: authors, track and results."
  },
  {
    "slug": "natgeo-honduras-2015",
    "name": "Learn About a Lost City Discovered in the Honduran Rain Forest",
    "kind": "article",
    "tagline": "National Geographic (2015)",
    "description": "National Geographic's March 2015 report on the lidar expedition to La Mosquitia, which described explorers finding the 'untouched ruins of a vanished culture'. It is the coverage that provoked the scholars' letter and is included as the object of critique, not as a source.",
    "url": "https://www.nationalgeographic.com/adventure/article/150302-honduras-lost-city-monkey-god-maya-ancient-archaeology",
    "era": "2015",
    "location": "La Mosquitia, Honduras",
    "authors": "National Geographic (byline not shown in metadata)",
    "tags": [
      "americas",
      "discovery narrative",
      "example of framing",
      "honduras",
      "lost city"
    ],
    "verified": true,
    "verifiedHow": "Opened page; title, description and date (03-02-2015) confirmed. Not a critique; included as the example the critiques respond to."
  },
  {
    "slug": "libra-local-bias",
    "name": "LIBRA: Measuring Bias of Large Language Model from a Local Context",
    "kind": "dataset",
    "tagline": "Pang et al. (2025), a New Zealand bias dataset of over 360,000 test cases",
    "description": "Argues that LLM bias benchmarks are US-centric and builds a New Zealand dataset of over 360,000 test cases from local corpora. BERT-family, GPT-2 and Llama-3 models often misunderstood local words. Accepted at ECIR 2025.",
    "url": "https://arxiv.org/abs/2502.01679",
    "era": "2025",
    "authors": "Bo Pang, Tingrui Qiao, Caroline Walker, Chris Cunningham, Yun Sing Koh",
    "tags": [
      "ai bias",
      "benchmarks",
      "local context",
      "maori"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. "
  },
  {
    "slug": "jpost-lidar-lost-cities",
    "name": "LiDAR 'Lost Cities' Might Not Have Been Lost, Scholars Say",
    "kind": "article",
    "tagline": "The Jerusalem Post (2025)",
    "description": "News summary of Reese-Taylor's review. It says media framing and some press releases erased earlier work and local knowledge, and that one of the largest Ecuadorian sites had been identified in 1978.",
    "url": "https://www.jpost.com/archaeology/article-866167",
    "era": "2025",
    "location": "Amazon; Ecuador; Bolivia",
    "authors": "The Jerusalem Post (byline not shown)",
    "tags": [
      "amazon",
      "americas",
      "lidar",
      "lost city",
      "media critique"
    ],
    "verified": true,
    "verifiedHow": "Opened page; title and description confirmed. Detailed claims such as the 1978 date come from search-result text of this article, so treat them as secondary to the Cambridge paper."
  },
  {
    "slug": "reese-taylor-lidar-lost-cities",
    "name": "Lidar and Lost Cities: Examining the Public Presentation of Recent Lidar Findings through News Media",
    "kind": "article",
    "tagline": "Kathryn Reese-Taylor, Advances in Archaeological Practice (2025)",
    "description": "Reviews news coverage of three lidar studies in the Amazon and Central Asia and finds it often framed them as 'lost cities' found by lidar. This oversimplification tends to overlook earlier research, including that of Indigenous and local communities. The most direct peer-reviewed study of this project's subject.",
    "url": "https://www.cambridge.org/core/journals/advances-in-archaeological-practice/article/lidar-and-lost-cities-examining-the-public-presentation-of-recent-lidar-findings-through-news-media/8B17CBB1259B0220FC12E516C02C5663",
    "links": [
      {
        "label": "jpost.com",
        "href": "https://www.jpost.com/archaeology/article-866167"
      }
    ],
    "era": "2025",
    "location": "Amazon; Central Asia",
    "authors": "Kathryn Reese-Taylor",
    "tags": [
      "amazon",
      "indigenous knowledge",
      "lidar",
      "lost city",
      "media critique"
    ],
    "verified": true,
    "verifiedHow": "Opened Cambridge Core page; read title, author, issue and overview; confirmed via Crossref DOI 10.1017/aap.2025.2 (issued Feb 2025; online 13 Aug 2025 per the page)."
  },
  {
    "slug": "bonnie-living-communities-middle-east",
    "name": "Living Communities and Their Archaeologies in the Middle East",
    "kind": "study",
    "tagline": "Bonnie, Lorenzon & Thomas (eds, 2023), open-access volume on community archaeology",
    "description": "Presents theory, case studies and reflections on community archaeology in Iraq, Israel, Jordan, Palestine and Syria. Themes include how to define community, which archaeologies to use and how to measure success. Relevant as a Middle East counterpart to community-archaeology work elsewhere.",
    "url": "https://doi.org/10.33134/hup-19",
    "era": "2023",
    "location": "Middle East",
    "authors": "Bonnie, Lorenzon, Thomas",
    "tags": [
      "decolonisation",
      "indigenous archaeology",
      "local guides",
      "middle east"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests)."
  },
  {
    "slug": "local-contexts",
    "name": "Local Contexts",
    "kind": "project",
    "tagline": "Labels and Notices for Indigenous cultural authority over heritage collections and data",
    "description": "Local Contexts is a global initiative that gives Indigenous communities tools to assert cultural authority over their heritage and data. Its Traditional Knowledge (TK) and Biocultural (BC) Labels add community-specified provenance, protocols and permissions to collection records, managed through the Local Contexts Hub. It matters here because it puts the community's own account of who holds a place or object into the record, rather than the collector's.",
    "url": "https://localcontexts.org",
    "location": "Global",
    "tags": [
      "americas",
      "data sovereignty",
      "decolonisation",
      "indigenous knowledge",
      "museums",
      "oceania"
    ],
    "verified": true,
    "verifiedHow": "Opened localcontexts.org; read description of Labels, Notices and Hub. Founding year not stated on page, so omitted."
  },
  {
    "slug": "rome-editing-gpt",
    "name": "Locating and Editing Factual Associations in GPT",
    "kind": "study",
    "tagline": "Meng, Bau, Andonian & Belinkov (2022), ROME, a method for editing single facts",
    "description": "Finds that factual associations in autoregressive transformers correspond to localised computations in middle-layer feed-forward modules, and introduces Rank-One Model Editing (ROME) to update specific facts. It reports performance comparable to existing methods on a zero-shot relation extraction task. It is one route to correcting a specific false claim inside a model.",
    "url": "https://arxiv.org/abs/2202.05262",
    "era": "2022",
    "authors": "Kevin Meng, David Bau, Alex Andonian, Yonatan Belinkov",
    "tags": [
      "correction",
      "factual knowledge",
      "llm",
      "model editing"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. Accepted to NeurIPS 2022 per the paper's comments field."
  },
  {
    "slug": "lost-city-of-the-incas",
    "name": "Lost City of the Incas: The Story of Machu Picchu and its Builders",
    "kind": "book",
    "tagline": "Hiram Bingham, 1948 (primary source)",
    "description": "Bingham's own popular account of the 1911 and later expeditions, in which he presents his arrival at Machu Picchu as a discovery. It is the source text of the 'discoverer' narrative and is best read against Heaney's biography and the Arteaga and Richarte accounts. Included as a primary source, not a critique.",
    "url": "https://openlibrary.org/works/OL21844W",
    "era": "1948",
    "location": "Machu Picchu, Peru",
    "authors": "Hiram Bingham",
    "image": "https://covers.openlibrary.org/b/isbn/9780689700149-L.jpg",
    "imageCredit": "Open Library cover",
    "imageCreditUrl": "https://openlibrary.org/isbn/9780689700149",
    "tags": [
      "americas",
      "discovery narrative",
      "hiram bingham",
      "machu picchu",
      "primary source"
    ],
    "verified": true,
    "verifiedHow": "Open Library catalogue record (API) confirmed title, author, publisher and year; description follows the catalogue/publisher blurb. Open Library work page; cover from the 1986 Atheneum edition. Cover image fetched from covers.openlibrary.org (HTTP 200, >1000 bytes). Publisher URL given was not opened."
  },
  {
    "slug": "heckenberger-lost-garden-cities",
    "name": "Lost Garden Cities: Pre-Columbian Life in the Amazon",
    "kind": "article",
    "tagline": "Michael J. Heckenberger, Scientific American",
    "description": "The archaeologist describes living with the Kuikuro of the Xingu Indigenous Park from 1992 and excavating a network of ancestral towns and roads with their help. A first-person account of collaborative rather than outsider 'discovery'.",
    "url": "https://www.scientificamerican.com/article/lost-cities-of-the-amazon/",
    "location": "Upper Xingu, Brazil",
    "authors": "Michael J. Heckenberger",
    "image": "https://static.scientificamerican.com/sciam/cache/file/42CC07F0-FBE5-48CD-8BDF1C5477816BC3_source.jpg?w=1200",
    "imageCredit": "Scientific American",
    "imageCreditUrl": "https://www.scientificamerican.com/article/lost-cities-of-the-amazon/",
    "tags": [
      "amazon",
      "americas",
      "kuikuro",
      "local knowledge",
      "xingu"
    ],
    "verified": true,
    "verifiedHow": "Opened page; title, author and opening text confirmed. Publication date not shown in page metadata, so era is left blank."
  },
  {
    "slug": "conversation-lost-amazonian-tribes",
    "name": "'Lost' Amazonian tribes: why the West can't get over its obsession with El Dorado",
    "kind": "article",
    "tagline": "Stephen Nugent, The Conversation (2018)",
    "description": "An anthropologist argues that the myth of lost Amazonian tribes and lost cities is easy to challenge on facts but persists through the power of cliche. Background on the genre that 'lost city' headlines draw on.",
    "url": "https://theconversation.com/lost-amazonian-tribes-why-the-west-cant-get-over-its-obsession-with-el-dorado-94131",
    "era": "2018",
    "location": "Amazon",
    "authors": "Stephen Nugent",
    "image": "https://images.theconversation.com/files/213422/original/file-20180405-189827-19hmypx.jpg?ixlib=rb-4.1.1&rect=6%2C52%2C4348%2C2170&q=45&auto=format&w=1356&h=668&fit=crop",
    "imageCredit": "The Conversation",
    "imageCreditUrl": "https://theconversation.com/lost-amazonian-tribes-why-the-west-cant-get-over-its-obsession-with-el-dorado-94131",
    "tags": [
      "amazon",
      "americas",
      "el dorado",
      "lost city",
      "myth"
    ],
    "verified": true,
    "verifiedHow": "Opened page; title, author, date 2018-04-06, description and og:image (HTTP 200) confirmed."
  },
  {
    "slug": "atlas-obscura-machu-picchu-plaques",
    "name": "Machu Picchu Discovery Plaques",
    "kind": "article",
    "tagline": "Atlas Obscura (2018)",
    "description": "Listing for the plaques in Aguas Calientes, subtitled 'It took 82 years and four different plaques to finally get the story right.' It concerns how the commemoration of Bingham's 'discovery' changed over time. Search summaries say the current plaque credits locals including Melchor Arteaga, Richarte and Alvarez.",
    "url": "https://www.atlasobscura.com/places/machu-picchu-discovery-plaques",
    "era": "2018",
    "location": "Machu Picchu, Peru",
    "authors": "Atlas Obscura contributors (added by Tony Dunnell)",
    "tags": [
      "americas",
      "hiram bingham",
      "local guides",
      "machu picchu",
      "plaques"
    ],
    "verified": false,
    "verifiedHow": "Atlas Obscura blocks direct fetches (403); opened an Internet Archive snapshot: title, description, 'Published January 22, 2018' and contributor credit confirmed. The plaque text and names come from search-result text, not read on the page."
  },
  {
    "slug": "collector-machu-picchu-bingham",
    "name": "Machu Picchu Unveiled: Why Hiram Bingham Didn't \"Discover\" It",
    "kind": "article",
    "tagline": "Marina Urdapilleta, TheCollector (2026)",
    "description": "Says Bingham reached Machu Picchu in 1911 with local help, including tenant Melchor Arteaga who pointed the expedition toward the ruins and a son of the Richarte family who guided them. It notes Agustin Lizarraga had inscribed his name and the year 1902 on a stone there. A popular-history source naming the people involved.",
    "url": "https://www.thecollector.com/machu-picchu-bingham-discovery/",
    "era": "2026",
    "location": "Machu Picchu, Peru",
    "authors": "Marina Urdapilleta",
    "tags": [
      "americas",
      "arteaga",
      "hiram bingham",
      "local guides",
      "machu picchu",
      "richarte"
    ],
    "verified": true,
    "verifiedHow": "Opened via fetch; title, author and publication date (9 July 2026) read from page. Popular outlet; names and the claim that Bingham had Lizarraga's inscription erased should be checked against Heaney before reuse."
  },
  {
    "slug": "maiam-nayri-wingara",
    "name": "Maiam nayri Wingara",
    "kind": "organisation",
    "tagline": "Aboriginal and Torres Strait Islander data sovereignty collective",
    "description": "A collective of Indigenous academics and experts that developed Indigenous Data Sovereignty principles for Australia, endorsed by delegates at the 2018 Indigenous Data Sovereignty Summit in Canberra. It educates organisations and communities on putting the principles into practice through Indigenous Data Governance. It matters here as the Australian counterpart to the CARE Principles.",
    "url": "https://www.maiamnayriwingara.org",
    "era": "2018",
    "location": "Australia",
    "tags": [
      "data sovereignty",
      "governance",
      "indigenous knowledge",
      "oceania"
    ],
    "verified": true,
    "verifiedHow": "Opened site; confirmed 2018 summit and principles."
  },
  {
    "slug": "rice-making-machu-picchu",
    "name": "Making Machu Picchu: The Politics of Tourism in Twentieth-Century Peru",
    "kind": "study",
    "tagline": "Rice (2018), book on how Machu Picchu became a tourist destination and national symbol",
    "description": "Traces the transformation of Machu Picchu from an obscure archaeological site into a global tourist destination and national symbol of Peru. It argues that tourism shaped the site's modern rise from the start, with Cusco leaders using it to claim regional importance and later conflicts arising over control of the region's culture and economy. Useful for how a site's public story, including the Bingham discovery framing, was built through promotion.",
    "url": "https://doi.org/10.5149/northcarolina/9781469643533.001.0001",
    "era": "2018",
    "location": "Machu Picchu and Cusco, Peru",
    "authors": "Rice",
    "tags": [
      "americas",
      "discovery narrative",
      "machu picchu",
      "museums"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests)."
  },
  {
    "slug": "carruthers-mapungubwe",
    "name": "Mapungubwe: an historical and contemporary analysis of a World Heritage cultural landscape",
    "kind": "study",
    "tagline": "Carruthers (2006), Koedoe article on Mapungubwe's history and heritage status",
    "description": "Historical and contemporary analysis of the Mapungubwe cultural landscape at the junction of the Limpopo and Shashi rivers, now a World Heritage site managed by South African National Parks. It sets the site's twentieth-century history within South African politics of archaeology and land. Relevant as a southern African case of an African state's past handled under colonial and apartheid frameworks.",
    "url": "https://doi.org/10.4102/koedoe.v49i1.89",
    "era": "2006",
    "location": "Mapungubwe, South Africa",
    "authors": "Carruthers",
    "tags": [
      "africa",
      "decolonisation",
      "heritage",
      "historiography"
    ],
    "verified": true,
    "verifiedHow": "Opened the Koedoe article page (HTTP 200): title, author, journal and 2006 date confirmed from page metadata; only the first lines of the abstract were read, so the description is kept general."
  },
  {
    "slug": "masakhane",
    "name": "Masakhane",
    "kind": "organisation",
    "tagline": "Grassroots African NLP community building African-owned language technology",
    "description": "A grassroots NLP community described as 'for Africa, by Africans', with over 1,000 participants from 30 African countries. It creates datasets for African languages, publishes research and lists data sovereignty among its values. It matters here because AI models are weakest where local-language data is missing.",
    "url": "https://www.masakhane.io",
    "location": "Africa",
    "tags": [
      "africa",
      "ai",
      "data sovereignty",
      "datasets",
      "language"
    ],
    "verified": true,
    "verifiedHow": "Opened masakhane.io; confirmed description, participant count and values."
  },
  {
    "slug": "mongabay-pedro-porras",
    "name": "Meet Pedro Porras, the priest who first rediscovered Amazon ancient cities",
    "kind": "article",
    "tagline": "Alexandre de Santi, Mongabay (2025)",
    "description": "Profile of the Catholic priest who first documented the Upano Valley culture. It says the 2024 Science paper set off headlines claiming a 'lost city' had been found, which ignored his earlier discoveries.",
    "url": "https://news.mongabay.com/2025/05/meet-pedro-porras-the-priest-who-first-rediscovered-amazon-ancient-cities/",
    "era": "2025",
    "location": "Upano Valley, Ecuador",
    "authors": "Alexandre de Santi",
    "image": "https://imgs.mongabay.com/wp-content/uploads/sites/20/2025/05/23170708/52782351580_f31489bcfe_o-scaled.jpg",
    "imageCredit": "Mongabay",
    "imageCreditUrl": "https://news.mongabay.com/2025/05/meet-pedro-porras-the-priest-who-first-rediscovered-amazon-ancient-cities/",
    "tags": [
      "amazon",
      "americas",
      "ecuador",
      "lost city",
      "upano valley"
    ],
    "verified": true,
    "verifiedHow": "Opened page; title, author, date 2025-05-26 and og:image (HTTP 200) confirmed."
  },
  {
    "slug": "perkins-mound-builders-blunders",
    "name": "Mound builders, mound blunders: mythmaking in nineteenth century American archaeology",
    "kind": "study",
    "tagline": "Perkins (2025), article on the Mound Builder myth",
    "description": "Article in History and Philosophy of the Life Sciences concerning mythmaking about the earthworks of eastern North America in nineteenth-century American archaeology. Included as a recent scholarly treatment of the Mound Builder myth, which denied that ancestors of living Native peoples built the mounds.",
    "url": "https://doi.org/10.1007/s40656-025-00711-4",
    "era": "2025",
    "location": "Eastern United States",
    "authors": "Perkins",
    "tags": [
      "americas",
      "discovery narrative",
      "historiography",
      "indigenous archaeology"
    ],
    "verified": false,
    "verifiedHow": "DOI resolves and Crossref/Semantic Scholar confirm title, author, year and journal. Publisher abstract is withheld and the Springer and open PDF copies were blocked to automated fetch, so the description is limited to what the title states."
  },
  {
    "slug": "mukurtu",
    "name": "Mukurtu CMS",
    "kind": "project",
    "tagline": "Open-source platform for communities to manage their own digital heritage",
    "description": "Mukurtu CMS is a free, open-source platform built with Indigenous communities to manage and share digital cultural heritage. It is managed by the Center for Digital Scholarship and Curation at Washington State University and funded in part by NEH, IMLS, the Mellon Foundation and NSF. It lets communities set their own access and cultural protocols, so the record of a place or object is held by those it belongs to.",
    "url": "https://mukurtu.org",
    "location": "Pullman, Washington, USA",
    "tags": [
      "americas",
      "data sovereignty",
      "decolonisation",
      "indigenous knowledge",
      "museums",
      "oceania"
    ],
    "verified": true,
    "verifiedHow": "Opened mukurtu.org; confirmed WSU Center for Digital Scholarship and Curation as manager and funders listed."
  },
  {
    "slug": "museum-detox",
    "name": "Museum Detox",
    "kind": "organisation",
    "tagline": "Network for people of colour and Global Majority heritage workers",
    "description": "Museum Detox CIC is a network for POC and Global Majority individuals working and aspiring to work in the heritage sector, with local groups, blog posts and sector advocacy. It matters as a workforce-side effort to change who tells museum stories.",
    "url": "https://www.museumdetox.org",
    "location": "UK",
    "tags": [
      "decolonisation",
      "europe",
      "museums",
      "workforce"
    ],
    "verified": true,
    "verifiedHow": "Opened museumdetox.org; confirmed description and CIC status."
  },
  {
    "slug": "nathpo",
    "name": "National Association of Tribal Historic Preservation Officers (NATHPO)",
    "kind": "organisation",
    "tagline": "Membership body of US Tribal Historic Preservation Officers",
    "description": "NATHPO is a non-profit membership organisation of Tribal Historic Preservation Officers. It supports Tribal preservation programmes, advises on national preservation law, and runs the Protecting Native Places initiative. It matters here because THPOs are the offices that decide how tribal places are documented and protected.",
    "url": "https://www.nathpo.org",
    "location": "USA",
    "tags": [
      "americas",
      "heritage law",
      "indigenous archaeology",
      "sovereignty",
      "tribal preservation"
    ],
    "verified": true,
    "verifiedHow": "Opened nathpo.org; confirmed mission and programmes. Founding year not stated."
  },
  {
    "slug": "national-nagpra-program",
    "name": "National NAGPRA Program (US National Park Service)",
    "kind": "project",
    "tagline": "Federal programme administering repatriation of Native American remains and objects",
    "description": "The National NAGPRA Program administers the Native American Graves Protection and Repatriation Act on behalf of the Secretary of the Interior. The 1990 law provides for the return of human remains, funerary and sacred objects and objects of cultural patrimony to lineal descendants, Tribes and Native Hawaiian organizations. It sets the legal standard that museum-held collections belong first to the communities concerned.",
    "url": "https://www.nps.gov/subjects/nagpra/index.htm",
    "location": "Washington, DC, USA",
    "tags": [
      "americas",
      "heritage law",
      "museums",
      "nagpra",
      "repatriation"
    ],
    "verified": true,
    "verifiedHow": "Opened NPS NAGPRA page; confirmed 1990 law, Review Committee and grants. Page says nothing on 2024 regulations; not claimed."
  },
  {
    "slug": "native-american-rights-fund",
    "name": "Native American Rights Fund (NARF)",
    "kind": "organisation",
    "tagline": "Legal advocacy for Native American rights",
    "description": "NARF works through litigation, legal advocacy and expertise to protect Native American rights, resources and ways of life, with current work on voting rights, water law and treaty rights. Founding year is not stated on the page fetched.",
    "url": "https://www.narf.org",
    "location": "USA",
    "tags": [
      "advocacy",
      "americas",
      "indigenous rights",
      "legal"
    ],
    "verified": true,
    "verifiedHow": "Opened narf.org; confirmed mission. Repatriation work not confirmed on the page."
  },
  {
    "slug": "native-land-digital",
    "name": "Native Land Digital",
    "kind": "organisation",
    "tagline": "Indigenous-led maps of territories, treaties, languages and place names",
    "description": "A Canadian non-profit that describes itself as Indigenous-led. It runs an app and website mapping Indigenous territories, treaties and languages, with a Placenames Map, teaching guides and open GeoJSON and API data. It matters here because it lets users see whose land a place sits on before any 'discovery' narrative.",
    "url": "https://native-land.ca",
    "location": "Canada",
    "tags": [
      "americas",
      "education",
      "indigenous knowledge",
      "mapping",
      "oceania",
      "place names"
    ],
    "verified": true,
    "verifiedHow": "Opened native-land.ca; confirmed non-profit status, maps and resources. Founding year not stated."
  },
  {
    "slug": "jstor-native-origin-stories",
    "name": "Native Origin Stories As Tools of Conquest",
    "kind": "article",
    "tagline": "Matthew Wills, JSTOR Daily (2023)",
    "description": "Looks at how the Euro-American 'Lost Tribes of Israel' theory was used to explain Indigenous peoples in the nineteenth century. Background to the lost-race theories behind mound-builder myths.",
    "url": "https://daily.jstor.org/native-origin-stories-as-tools-of-conquest/",
    "era": "2023",
    "location": "United States",
    "authors": "Matthew Wills",
    "image": "https://daily.jstor.org/wp-content/uploads/2023/08/native_origin_stories_as_tools_of_conquest_alt_1050x700.jpg",
    "imageCredit": "JSTOR Daily",
    "imageCreditUrl": "https://daily.jstor.org/native-origin-stories-as-tools-of-conquest/",
    "tags": [
      "americas",
      "dispossession",
      "lost tribes",
      "mound builders",
      "myth"
    ],
    "verified": true,
    "verifiedHow": "Opened page; title, author, date 2023-08-07, description and og:image (HTTP 200) confirmed."
  },
  {
    "slug": "chirikure-great-zimbabwe-political-economy",
    "name": "New Perspectives on the Political Economy of Great Zimbabwe",
    "kind": "study",
    "tagline": "Chirikure (2019), review article in the Journal of Archaeological Research",
    "description": "Reviews old and new archaeological data on Great Zimbabwe and draws on indigenous African concepts to argue its political economy rested on seasonally specific, household-based production and circulation rather than mainly on redistribution of Indian Ocean exotics. It describes an ideology built on land, ancestors and belief in God. Relevant as current African-led scholarship on a site long attributed to non-African builders.",
    "url": "https://doi.org/10.1007/s10814-019-09133-w",
    "era": "2019",
    "location": "Great Zimbabwe, Zimbabwe",
    "authors": "Chirikure",
    "tags": [
      "africa",
      "decolonisation",
      "great zimbabwe",
      "indigenous archaeology"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests)."
  },
  {
    "slug": "stochastic-parrots",
    "name": "On the Dangers of Stochastic Parrots: Can Language Models Be Too Big?",
    "kind": "study",
    "tagline": "Bender, Gebru, McMillan-Major & Shmitchell (2021), risks of ever-larger language models",
    "description": "Examines the risks of ever-larger language models such as BERT, GPT-2/3 and Switch-C. It recommends weighing environmental and financial costs, curating and documenting datasets instead of ingesting everything on the web, and considering research beyond scale. The curation-over-ingestion argument is the one most relevant to correcting colonial claims in web text.",
    "url": "https://doi.org/10.1145/3442188.3445922",
    "links": [
      {
        "label": "archive.org",
        "href": "https://archive.org/details/stochastic-parrots-3442188.3445922"
      }
    ],
    "era": "2021",
    "authors": "Emily M. Bender, Timnit Gebru, Angelina McMillan-Major, Shmargaret Shmitchell",
    "tags": [
      "ai bias",
      "documentation",
      "ethics",
      "training data"
    ],
    "verified": true,
    "verifiedHow": "Could not open the ACM page (403). Opened the archive.org record of the paper, which gave title, the four listed authors, FAccT '21 and the 2021-03-03 date; DOI and pages 610-623 from a web search result."
  },
  {
    "slug": "open-restitution-africa",
    "name": "Open Restitution Africa",
    "kind": "project",
    "tagline": "Africa-led open data on restitution of African material culture",
    "description": "An open data project started by Chao Tayiana of African Digital Heritage (Nairobi) and Molemo Moiloa of Andani.Africa (Johannesburg). It collects and publishes restitution data and runs webinars, case studies and a resource library. It matters as African-led infrastructure for restitution evidence.",
    "url": "https://africandigitalheritage.org/open-restitution-africa-project",
    "era": "2020–present",
    "location": "Nairobi, Kenya / Johannesburg, South Africa",
    "image": "https://africandigitalheritage.org/wp-content/uploads/2021/06/Restitution-Archive-1.jpg",
    "imageCredit": "Open Restitution Africa",
    "imageCreditUrl": "https://africandigitalheritage.org/open-restitution-africa-project",
    "tags": [
      "africa",
      "digital heritage",
      "museums",
      "open data",
      "restitution"
    ],
    "verified": true,
    "verifiedHow": "Opened project page; confirmed founders, activities and 2020 launch. Image is the page's og:image (HTTP 200)."
  },
  {
    "slug": "liston-clark-alexander-pacific-island-heritage",
    "name": "Pacific Island Heritage: Archaeology, Identity & Community",
    "kind": "study",
    "tagline": "Liston, Clark & Alexander (eds, 2011), Terra Australis 35",
    "description": "Volume from a conference in Palau on cultural heritage in the Pacific, examining how heritage shapes identity, how community engagement affects heritage management and how archaeologists, managers and communities work together. Chapters cover prehistory, community engagement and oral traditions. Included for Oceania coverage.",
    "url": "https://press.anu.edu.au/publications/series/terra-australis/pacific-island-heritage-terra-australis-35",
    "era": "2011",
    "location": "Pacific Islands",
    "authors": "Liston, Clark, Alexander",
    "tags": [
      "heritage",
      "indigenous archaeology",
      "local guides",
      "oceania"
    ],
    "verified": true,
    "verifiedHow": "Opened the ANU Press publication page and read the description; title, editors and 2011 date confirmed."
  },
  {
    "slug": "panafrican-archaeological-association",
    "name": "PanAfrican Archaeological Association",
    "kind": "organisation",
    "tagline": "Association connecting African prehistorians across the continent",
    "description": "An association that brings together prehistorians, palaeontologists and geologists across Africa through congresses and a forum for exchange, and offers African heritage law resources.",
    "url": "https://panafprehistory.org/",
    "location": "Africa",
    "tags": [
      "academic society",
      "africa",
      "archaeology",
      "prehistory"
    ],
    "verified": true,
    "verifiedHow": "Opened panafprehistory.org about page. Founding year not stated on that page."
  },
  {
    "slug": "plundered-skulls-and-stolen-spirits",
    "name": "Plundered Skulls and Stolen Spirits: Inside the Fight to Reclaim Native America's Culture",
    "kind": "book",
    "tagline": "Chip Colwell, University of Chicago Press (2017)",
    "description": "Colwell, a museum curator, describes how Native American human remains and sacred objects ended up in museums and the repatriation work to return them. It shows the human cost of collecting-as-discovery.",
    "url": "https://press.uchicago.edu/ucp/books/book/chicago/P/bo24830800.html",
    "era": "2017",
    "location": "United States",
    "authors": "Chip Colwell",
    "image": "https://covers.openlibrary.org/b/isbn/9780226684444-L.jpg",
    "imageCredit": "Open Library cover",
    "imageCreditUrl": "https://openlibrary.org/isbn/9780226684444",
    "tags": [
      "americas",
      "indigenous archaeology",
      "museums",
      "repatriation"
    ],
    "verified": false,
    "verifiedHow": "Open Library catalogue record (API) confirmed title, author, publisher and year; the catalogue carries no blurb, so the description states only the book's well-known scope, not text read from a publisher page. Publisher URL not opened. Cover image fetched from covers.openlibrary.org (HTTP 200, >1000 bytes). Marked unchecked on merge: the description was not read off a page."
  },
  {
    "slug": "post-conflict-heritage-postcolonial-tourism",
    "name": "Post-Conflict Heritage, Postcolonial Tourism: Culture, Politics and Development at Angkor",
    "kind": "book",
    "tagline": "Tim Winter, Routledge (2007)",
    "description": "Winter studies Angkor as a site of competing interests: Cambodian state recovery, foreign aid, conservation teams from over twenty countries and mass tourism. It shows how Angkor's heritage became an international project.",
    "url": "https://openlibrary.org/works/OL9352722W",
    "era": "2007",
    "location": "Angkor, Cambodia",
    "authors": "Tim Winter",
    "image": "https://covers.openlibrary.org/b/isbn/9780415430951-L.jpg",
    "imageCredit": "Open Library cover",
    "imageCreditUrl": "https://openlibrary.org/isbn/9780415430951",
    "tags": [
      "angkor",
      "asia",
      "cambodia",
      "heritage",
      "tourism"
    ],
    "verified": true,
    "verifiedHow": "Open Library catalogue record (API) confirmed title, author, publisher and year; description follows the catalogue/publisher blurb. Cover image fetched from covers.openlibrary.org (HTTP 200, >1000 bytes)."
  },
  {
    "slug": "quality-at-a-glance",
    "name": "Quality at a Glance: An Audit of Web-Crawled Multilingual Datasets",
    "kind": "study",
    "tagline": "Kreutzer et al. (2021), a manual audit of 205 language corpora",
    "description": "Manually audits 205 language-specific corpora from five large public web-mined multilingual datasets, finding that many lower-resource corpora are of poor quality, with some containing no usable text and many mislabelled. It shows the problems are detectable without fluency in the language. It documents who is poorly represented in the web text models learn from.",
    "url": "https://arxiv.org/abs/2103.12028",
    "era": "2021",
    "authors": "Julia Kreutzer, Isaac Caswell, Lisa Wang et al. (52 authors)",
    "tags": [
      "common crawl",
      "dataset audit",
      "multilingual",
      "training data"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. Published in TACL 2022, vol. 10, pp. 50-72."
  },
  {
    "slug": "reimagining-fairness-india",
    "name": "Re-imagining Algorithmic Fairness in India and Beyond",
    "kind": "study",
    "tagline": "Sambasivan et al. (2021), interviews and discourse analysis on West-centric fairness",
    "description": "Challenges what the authors call West-centric algorithmic fairness through 36 qualitative interviews and a discourse analysis of AI deployments in India, finding that unreliable data and uncritical enthusiasm for AI undermine standard fairness assumptions. It argues that localising a model alone is not enough and proposes a roadmap centred on communities. It is a source for the argument that data and framing, not just models, carry the bias.",
    "url": "https://arxiv.org/abs/2101.09995",
    "era": "2021",
    "authors": "Nithya Sambasivan, Erin Arnesen, Ben Hutchinson, Tulsee Doshi, Vinodkumar Prabhakaran",
    "tags": [
      "ai bias",
      "data",
      "decolonisation",
      "fairness"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. FAccT 2021 per arXiv journal reference."
  },
  {
    "slug": "swanson-yale-peru-machu-picchu",
    "name": "Repatriating Cultural Property: The Dispute between Yale and Peru over the Treasures of Machu Picchu",
    "kind": "study",
    "tagline": "Swanson (2009), law journal article on the Yale-Peru repatriation dispute",
    "description": "Law journal article on the dispute between Yale University and Peru over the return of artifacts Hiram Bingham took from Machu Picchu. It places the case within wider disputes over cultural property between source nations and museum-holding states. Matters here because the removal of objects is part of the same explorer story as the 'discovery'.",
    "url": "https://digital.sandiego.edu/cgi/viewcontent.cgi?article=1145&context=ilj",
    "era": "2009",
    "location": "Machu Picchu, Peru",
    "authors": "Swanson",
    "tags": [
      "americas",
      "machu picchu",
      "museums",
      "repatriation"
    ],
    "verified": false,
    "verifiedHow": "Title, author, year and journal taken from the OpenAlex record, with abstract read there; the PDF link returned HTTP 403 to automated fetch, so the article text was not opened."
  },
  {
    "slug": "lashway-bdul-resettlement-petra",
    "name": "Resettlement of the Bdul and Its Effect on Preservation Initiatives at Petra, Jordan",
    "kind": "study",
    "tagline": "Lashway (2015), Cornell master's thesis on the Bdul and Petra",
    "description": "Examines the 1985-87 resettlement of the Bdul tribe from Petra to Um Seyhun, recommended in a 1968 US National Park Service plan and backed by UNESCO and the World Bank. Using 22 interviews, it argues the move arguably did not change Petra's preservation status because tourism is a major threat. Relevant to who lives with and is moved from a famous site.",
    "url": "https://hdl.handle.net/1813/39393",
    "era": "2015",
    "location": "Petra, Jordan",
    "authors": "Lashway",
    "tags": [
      "decolonisation",
      "heritage",
      "local guides",
      "middle east"
    ],
    "verified": true,
    "verifiedHow": "Opened the Cornell eCommons record and read the abstract; title, author, year and thesis type confirmed."
  },
  {
    "slug": "rag-knowledge-intensive",
    "name": "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
    "kind": "study",
    "tagline": "Lewis et al. (2020), retrieval from a Wikipedia index into a generator",
    "description": "Introduces retrieval-augmented generation, combining a pre-trained seq2seq model with a dense vector index of Wikipedia accessed by a neural retriever. It reports state-of-the-art results on three open-domain QA tasks and more factual output than a parametric-only baseline. It matters here because RAG lets a model answer from a corrected source set, and because the original index was Wikipedia.",
    "url": "https://arxiv.org/abs/2005.11401",
    "era": "2020",
    "authors": "Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni et al.",
    "tags": [
      "correction",
      "rag",
      "retrieval",
      "wikipedia"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. NeurIPS 2020."
  },
  {
    "slug": "saami-council",
    "name": "Saami Council",
    "kind": "organisation",
    "tagline": "Joint Sámi cultural and political organisation",
    "description": "A non-governmental cooperative body of Sámi organisations in Norway, Sweden, Russia and Finland, founded in 1956 per its site. It has Arctic, EU, cultural and human rights units and gives cultural grants.",
    "url": "https://www.saamicouncil.net",
    "era": "1956–present",
    "location": "Sápmi (Norway, Sweden, Finland, Russia)",
    "tags": [
      "arctic",
      "europe",
      "heritage",
      "indigenous rights",
      "sami"
    ],
    "verified": true,
    "verifiedHow": "Opened saamicouncil.net; confirmed 1956 and units."
  },
  {
    "slug": "sacred-land-film-project",
    "name": "Sacred Land Film Project",
    "kind": "project",
    "tagline": "Documentary and journalism project supporting Indigenous-led protection of sacred places",
    "description": "A 501(c)(3) project of Earth Island Institute that says it has worked with Indigenous communities for over 40 years. It makes documentaries, publishes sacred site reports and maintains a Sacred Places Map.",
    "url": "https://www.sacredland.org",
    "location": "USA",
    "tags": [
      "americas",
      "documentary",
      "film",
      "sacred sites"
    ],
    "verified": true,
    "verifiedHow": "Opened sacredland.org; confirmed offerings."
  },
  {
    "slug": "pbs-colonial-myths-great-zimbabwe",
    "name": "Secrets of the Dead: The Colonial Myths Behind Great Zimbabwe",
    "kind": "media",
    "tagline": "PBS, Secrets of the Dead, Season 23 Episode 5",
    "description": "A documentary episode on the racist colonial reports that denied Africans built Great Zimbabwe. It covers claims of Phoenician or Queen of Sheba origins and the work of Theodore Bent, per search summaries of the episode.",
    "url": "https://www.pbs.org/video/the-colonial-myths-behind-great-zimbabwe-zpgz8k/",
    "era": "2023",
    "location": "Great Zimbabwe",
    "authors": "PBS Secrets of the Dead",
    "image": "https://image.pbs.org/video-assets/IipcHHP-asset-mezzanine-16x9-UOeQ4li.jpg?focalcrop=1200x630x50x10&format=auto",
    "imageCredit": "PBS",
    "imageCreditUrl": "https://www.pbs.org/video/the-colonial-myths-behind-great-zimbabwe-zpgz8k/",
    "tags": [
      "africa",
      "colonial myth",
      "documentary",
      "great zimbabwe"
    ],
    "verified": true,
    "verifiedHow": "Opened PBS page; title, episode number, description and thumbnail (HTTP 200) confirmed. Not watched."
  },
  {
    "slug": "siida-sami-museum",
    "name": "Siida (Sámi Museum)",
    "kind": "organisation",
    "tagline": "National museum of Sámi culture in Inari",
    "description": "The national museum for Sámi culture and regional museum for cultural environments in the Sámi Area, in Inari, Finland. It holds the material and spiritual culture of Finnish Sámi and runs exhibitions including an Open-Air Museum and a Skolt Sámi Heritage House.",
    "url": "https://www.siida.fi/en",
    "location": "Inari, Finland",
    "tags": [
      "arctic",
      "europe",
      "museums",
      "sami"
    ],
    "verified": true,
    "verifiedHow": "Opened siida.fi/en; confirmed description."
  },
  {
    "slug": "society-of-africanist-archaeologists",
    "name": "Society of Africanist Archaeologists",
    "kind": "organisation",
    "tagline": "International society for African archaeology",
    "description": "An international group of archaeologists and others interested in African archaeology and societies, affiliated with the Society for American Archaeology and African Studies Association. It publishes Nyame Akuma, holds biennial conferences and awards a book prize.",
    "url": "https://safarchaeology.org/",
    "location": "International",
    "tags": [
      "academic society",
      "africa",
      "archaeology"
    ],
    "verified": true,
    "verifiedHow": "Opened safarchaeology.org/About-the-Society. Founding year not stated."
  },
  {
    "slug": "society-of-black-archaeologists",
    "name": "Society of Black Archaeologists",
    "kind": "organisation",
    "tagline": "Nonprofit for archaeologists of African descent and African diaspora heritage",
    "description": "The Society of Black Archaeologists is a 501(c)(3) nonprofit that states it has operated since 2011. It advocates for proper treatment of African and African Diaspora material culture, encourages people of African descent into archaeology, and runs an oral history project. It matters here because it centres descendant communities in how the past is interpreted.",
    "url": "https://www.societyofblackarchaeologists.com",
    "era": "2011–present",
    "location": "USA (international membership)",
    "tags": [
      "africa",
      "americas",
      "black archaeology",
      "community archaeology",
      "decolonisation"
    ],
    "verified": true,
    "verifiedHow": "Opened site; confirmed 'Since 2011' and aims listed."
  },
  {
    "slug": "merip-petras-bdoul",
    "name": "Strategic Myths: Petra's B'doul",
    "kind": "article",
    "tagline": "Anna Ohannessian-Charpin, MERIP (1995)",
    "description": "Describes the B'doul, who lived among Petra's ruins until 1985 and worked as guides and labourers for travellers and archaeologists. It bears on who knew and served Petra long before Western 'rediscovery'.",
    "url": "https://www.merip.org/1995/09/strategic-myths-petras-bdoul/",
    "era": "1995",
    "location": "Petra, Jordan",
    "authors": "Anna Ohannessian-Charpin",
    "tags": [
      "bedouin",
      "jordan",
      "local guides",
      "middle east",
      "petra"
    ],
    "verified": true,
    "verifiedHow": "Opened page; title, author, date 1995-09 and passages on guiding and labour confirmed. It does not itself discuss Burckhardt's 1812 visit."
  },
  {
    "slug": "lrb-strewn-with-loot",
    "name": "Strewn with Loot",
    "kind": "article",
    "tagline": "Adewale Maja-Pearce, London Review of Books (2021)",
    "description": "LRB review of Hicks's Brutish Museums, published in volume 43 issue 16. Included as a serious independent review of the book.",
    "url": "https://www.lrb.co.uk/the-paper/v43/n16/adewale-maja-pearce/strewn-with-loot",
    "era": "2021",
    "location": "Benin; British Museum",
    "authors": "Adewale Maja-Pearce",
    "tags": [
      "africa",
      "benin bronzes",
      "museums",
      "repatriation",
      "review"
    ],
    "verified": true,
    "verifiedHow": "Opened page; title, author and date 2021-08-12 confirmed. Only the opening was visible; the review's verdict is not stated here."
  },
  {
    "slug": "tairona-heritage-trust",
    "name": "Tairona Heritage Trust",
    "kind": "organisation",
    "tagline": "UK charity supporting the Kogi people of the Sierra Nevada de Santa Marta",
    "description": "A charity (no. 1196707) set up after the film From the Heart of the World, working with Organización Gonawindua Tairona, which represents Tairona descendants. It aims to amplify the Kogi voice, defend their culture and help recover ancestral territory. It matters because the Kogi call the site known to outsiders as Ciudad Perdida Teyuna.",
    "url": "https://www.taironatrust.org",
    "location": "UK / Colombia",
    "tags": [
      "americas",
      "colombia",
      "indigenous rights",
      "kogi",
      "teyuna"
    ],
    "verified": true,
    "verifiedHow": "Opened taironatrust.org/aboutus. Teyuna link is from search results, not stated on the page; page itself says nothing on Ciudad Perdida."
  },
  {
    "slug": "te-hiku-media",
    "name": "Te Hiku Media",
    "kind": "organisation",
    "tagline": "Māori media organisation in Kaitaia with a technology arm",
    "description": "Based in Kaitaia in the Far North of New Zealand, it runs radio and television and Te Hiku Tech, including Papa Reo and a Kaitiakitanga License. The page does not describe the tech projects, and the link to data sovereignty and AI is not stated on that page.",
    "url": "https://tehiku.nz",
    "location": "Kaitaia, New Zealand",
    "tags": [
      "ai",
      "language",
      "media",
      "māori",
      "oceania"
    ],
    "verified": true,
    "verifiedHow": "Opened tehiku.nz; confirmed only media outlets, Te Hiku Tech section and licence name."
  },
  {
    "slug": "te-hiku-kaitiakitanga-license",
    "name": "Te Hiku Media and the Kaitiakitanga License",
    "kind": "organisation",
    "tagline": "Te Hiku Media (ongoing), Maori media organisation with its own data licence",
    "description": "Te Hiku Media is a Kaitaia-based media organisation that runs radio, TV and a Te Hiku Tech section with projects including Papa Reo and Te Hiku Dev Korero. It maintains the Kaitiakitanga License, which it says prioritises requests from Indigenous communities and organisations revitalising their languages and cultures, and protects content on its site. It is a working example of Indigenous governance of language data.",
    "url": "https://www.tehiku.nz/te-hiku-tech/te-hiku-dev-korero/25141/data-sovereignty-and-the-kaitiakitanga-license",
    "links": [
      {
        "label": "tehiku.nz",
        "href": "https://www.tehiku.nz/"
      }
    ],
    "era": "ongoing",
    "location": "Kaitaia, Aotearoa New Zealand",
    "tags": [
      "data sovereignty",
      "indigenous data",
      "language technology",
      "licensing",
      "maori"
    ],
    "verified": true,
    "verifiedHow": "Opened the licence page and the Te Hiku home page. The licence terms are not described on the page, so none are stated."
  },
  {
    "slug": "te-mana-raraunga",
    "name": "Te Mana Raraunga, Maori Data Sovereignty Network",
    "kind": "organisation",
    "tagline": "Te Mana Raraunga (ongoing), Maori data sovereignty network",
    "description": "The Maori Data Sovereignty Network, which champions Maori entitlements over data and works to enable Maori governance of data, repositories and infrastructure. Its activities include hui, policy submissions, webinars and publications. It is a reference point for Indigenous data governance in AI.",
    "url": "https://www.temanararaunga.maori.nz/",
    "era": "ongoing",
    "location": "Aotearoa New Zealand",
    "tags": [
      "data sovereignty",
      "governance",
      "indigenous data",
      "maori"
    ],
    "verified": true,
    "verifiedHow": "Opened the home page and read the description."
  },
  {
    "slug": "amado-gonzales-bauer-huayna-picchu",
    "name": "The Ancient Inca Town Named Huayna Picchu",
    "kind": "study",
    "tagline": "Amado Gonzales & Bauer (2021), journal article on the original name of Machu Picchu",
    "description": "Examines Hiram Bingham's field notes, nineteenth-century maps and seventeenth-century documents to establish what the Inca settlement was originally called. The results uniformly suggest it was called Picchu, or more likely Huayna Picchu, and that the name Machu Picchu attached to the ruins only from 1911 with Bingham's publications. Directly relevant because it shows the name, as well as the discovery story, came from the explorer's account.",
    "url": "https://doi.org/10.1080/00776297.2021.1949833",
    "era": "2021",
    "location": "Machu Picchu, Peru",
    "authors": "Amado Gonzales, Bauer",
    "tags": [
      "americas",
      "discovery narrative",
      "historiography",
      "machu picchu",
      "place names"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests)."
  },
  {
    "slug": "brutish-museums",
    "name": "The Brutish Museums: The Benin Bronzes, Colonial Violence and Cultural Restitution",
    "kind": "book",
    "tagline": "Dan Hicks, Pluto Press (2020)",
    "description": "Hicks, an Oxford archaeologist and museum curator, uses the 1897 British attack on Benin City and the dispersal of the Benin Bronzes to argue that Western museums were built on, and still display, colonial loot. He calls for restitution and for rethinking the discipline's own colonial inheritance. It frames how archaeological and museum 'finds' were taken, not found.",
    "url": "https://www.plutobooks.com/9780745346229/the-brutish-museums/",
    "links": [
      {
        "label": "aljazeera.com",
        "href": "https://www.aljazeera.com/features/2021/2/3/the-museum-must-change-a-qa-with-dan-hicks"
      },
      {
        "label": "lrb.co.uk",
        "href": "https://www.lrb.co.uk/the-paper/v43/n16/adewale-maja-pearce/strewn-with-loot"
      }
    ],
    "era": "2020",
    "location": "Benin (Nigeria); European museums",
    "authors": "Dan Hicks",
    "image": "https://covers.openlibrary.org/b/isbn/9780745346229-L.jpg",
    "imageCredit": "Open Library cover",
    "imageCreditUrl": "https://openlibrary.org/isbn/9780745346229",
    "tags": [
      "africa",
      "benin bronzes",
      "colonial archaeology",
      "museums",
      "repatriation"
    ],
    "verified": true,
    "verifiedHow": "Open Library catalogue record (API) confirmed title, author, publisher and year; description follows the catalogue/publisher blurb. Cover image fetched from covers.openlibrary.org (HTTP 200, >1000 bytes). Press coverage separately opened (see links). Publisher URL given was not opened."
  },
  {
    "slug": "care-principles",
    "name": "The CARE Principles for Indigenous Data Governance",
    "kind": "study",
    "tagline": "Carroll et al. (2020), principles for Indigenous data governance in Data Science Journal",
    "description": "Sets out the CARE Principles (Collective Benefit, Authority to Control, Responsibility, Ethics), developed by the International Indigenous Data Sovereignty Interest Group within the Research Data Alliance. They are presented as a people-centred complement to the FAIR principles, addressing the tension between Indigenous data rights and open data, big data and machine learning. They are the standard reference for who should govern Indigenous data used in AI.",
    "url": "https://datascience.codata.org/articles/10.5334/dsj-2020-043",
    "era": "2020",
    "authors": "Stephanie Russo Carroll, Ibrahim Garba, Oscar L. Figueroa-Rodriguez et al., Maui Hudson",
    "tags": [
      "care principles",
      "data sovereignty",
      "governance",
      "indigenous data"
    ],
    "verified": true,
    "verifiedHow": "Opened the Data Science Journal article page; confirmed title, authors, vol. 19 art. 43, 2020 and abstract."
  },
  {
    "slug": "common-pile",
    "name": "The Common Pile v0.1",
    "kind": "dataset",
    "tagline": "Kandpal et al. (2025), 8TB of public domain and openly licensed text",
    "description": "An approximately 8TB collection of openly licensed text drawn from 30 sources including research papers, code, books and encyclopedias, with two 7B models trained on it that perform competitively with models trained on unlicensed text. Code, mixture and checkpoints are released. Openly licensed, inspectable corpora are where a correction could be placed and its effect measured.",
    "url": "https://arxiv.org/abs/2506.05209",
    "era": "2025",
    "authors": "Nikhil Kandpal and 26 other authors",
    "tags": [
      "datasets",
      "open data",
      "public domain",
      "training data"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. "
  },
  {
    "slug": "lost-city-of-the-monkey-god",
    "name": "The Lost City of the Monkey God",
    "kind": "book",
    "tagline": "Douglas Preston, Grand Central Publishing (2017)",
    "description": "Preston's account of the 2015 Honduran lidar expedition and the legend of the 'White City'. The catalogue blurb notes Indigenous peoples speak of ancestors who fled there. It is the bestselling form of the story that scholars criticised for 'discovery' framing, so it is a primary example of the genre.",
    "url": "https://openlibrary.org/works/OL17876084W",
    "era": "2017",
    "location": "La Mosquitia, Honduras",
    "authors": "Douglas Preston",
    "tags": [
      "americas",
      "ciudad blanca",
      "discovery narrative",
      "honduras",
      "lost city"
    ],
    "verified": true,
    "verifiedHow": "Open Library catalogue record (API) confirmed title, author, publisher and year; description follows the catalogue/publisher blurb. No usable cover returned, so no image. The criticism is documented in the Smithsonian and SAPIENS entries."
  },
  {
    "slug": "begley-lost-city-not-lost",
    "name": "The Lost City That's Not Lost, Not a City, and Doesn't Need to Be Discovered",
    "kind": "article",
    "tagline": "Christopher Begley, SAPIENS (2017)",
    "description": "Archaeologist Christopher Begley, who has worked with Pech communities in La Mosquitia, argues that the 'White City' is neither lost nor a single city and that outsiders cannot 'discover' places local people already know. The same essay ran on Scroll.in and The Wire as 'Ancient ruins keep being discovered, but were they ever really lost?'. It is the clearest first-hand statement of the erasure argument.",
    "url": "https://www.sapiens.org/archaeology/la-ciudad-blanca-indigenous-collaboration/",
    "links": [
      {
        "label": "scroll.in",
        "href": "https://scroll.in/article/843429/scroll_in"
      },
      {
        "label": "thewire.in",
        "href": "https://thewire.in/society/urban/ancient-ruins-keep-discovered-ever-lost"
      }
    ],
    "era": "2017",
    "location": "La Mosquitia, Honduras",
    "authors": "Christopher Begley",
    "image": "https://www.sapiens.org/app/uploads/2017/04/01-Picture-482.jpg",
    "imageCredit": "SAPIENS",
    "imageCreditUrl": "https://www.sapiens.org/archaeology/la-ciudad-blanca-indigenous-collaboration/",
    "tags": [
      "americas",
      "ciudad blanca",
      "discovery narrative",
      "honduras",
      "local guides",
      "lost city"
    ],
    "verified": true,
    "verifiedHow": "Opened the SAPIENS page (title, dated 2017-04-13, description) and the Scroll.in republication (author credited as Christopher Begley). The Wire version opened as well. SAPIENS' own byline field returns only 'Sapiens', so authorship rests on Scroll."
  },
  {
    "slug": "the-pile",
    "name": "The Pile: An 800GB Dataset of Diverse Text for Language Modeling",
    "kind": "dataset",
    "tagline": "Gao et al. (2020), a 22-subset open training corpus",
    "description": "Presents an roughly 825 GiB English text corpus assembled from 22 subsets, many academic or professional, with construction code released and potentially concerning aspects flagged. It is one of the openly inspectable corpora against which model knowledge sources can be examined.",
    "url": "https://arxiv.org/abs/2101.00027",
    "era": "2020",
    "authors": "Leo Gao, Stella Biderman, Sid Black et al.",
    "tags": [
      "corpus",
      "datasets",
      "open data",
      "training data"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. arXiv preprint. The abstract page does not mention Wikipedia, so no claim about it is made here."
  },
  {
    "slug": "state-and-fate-linguistic-diversity",
    "name": "The State and Fate of Linguistic Diversity and Inclusion in the NLP World",
    "kind": "study",
    "tagline": "Joshi, Santy, Budhiraja, Bali & Choudhury (2020), language resource gaps in NLP",
    "description": "Examines how language resource levels relate to each language's presence at NLP conferences and over time, and finds large disparities. It questions whether current models serve all languages equally and urges the community to close the gaps. It frames the baseline: most languages, and the knowledge in them, are thin in model training.",
    "url": "https://arxiv.org/abs/2004.09095",
    "era": "2020",
    "authors": "Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, Monojit Choudhury",
    "tags": [
      "ai bias",
      "low-resource languages",
      "multilingual",
      "nlp"
    ],
    "verified": true,
    "verifiedHow": "Opened the arXiv abstract page and confirmed title, authors, year and venue note. Accepted at ACL 2020."
  },
  {
    "slug": "zimbabwe-culture",
    "name": "The Zimbabwe Culture: Origins and Decline of Southern Zambezian States",
    "kind": "book",
    "tagline": "Innocent Pikirayi, AltaMira Press (2001)",
    "description": "A Zimbabwean archaeologist's synthesis of Great Zimbabwe and related states in southern Africa, on archaeological and historical evidence. It stands against the colonial theories that credited outsiders with the stone cities.",
    "url": "https://openlibrary.org/works/OL3660185W",
    "era": "2001",
    "location": "Great Zimbabwe; southern Africa",
    "authors": "Innocent Pikirayi",
    "image": "https://covers.openlibrary.org/b/isbn/9780759100916-L.jpg",
    "imageCredit": "Open Library cover",
    "imageCreditUrl": "https://openlibrary.org/isbn/9780759100916",
    "tags": [
      "africa",
      "colonial myth",
      "great zimbabwe",
      "state formation"
    ],
    "verified": false,
    "verifiedHow": "Open Library catalogue record (API) confirmed title, author, publisher and year; the catalogue carries no blurb, so the description states only the book's well-known scope, not text read from a publisher page. Subtitle from my knowledge of the book, not the catalogue. Cover image fetched from covers.openlibrary.org (HTTP 200, >1000 bytes). Marked unchecked on merge: the description was not read off a page."
  },
  {
    "slug": "spriggs-russell-there-from-the-start",
    "name": "There From the Start: Aboriginal Involvement in the Early Development of Australian Archaeology",
    "kind": "study",
    "tagline": "Spriggs & Russell (2023), history-of-archaeology article",
    "description": "Argues that Aboriginal and Torres Strait Islander people were involved in illuminating Australia's deep history from at least the 1830s, and that their intellectual property was critical at every stage of archaeology's development there. It counters the picture of archaeology as simply imposed on Aboriginal people. Relevant to the project's point that local knowledge underlies what outsiders later claim to find.",
    "url": "https://doi.org/10.5334/bha-672",
    "era": "2023",
    "location": "Australia",
    "authors": "Spriggs, Russell",
    "tags": [
      "discovery narrative",
      "historiography",
      "indigenous archaeology",
      "local guides",
      "oceania"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests)."
  },
  {
    "slug": "al-jazeera-hicks-qa",
    "name": "'Today's fake culture war resurrects an old colonial trick'",
    "kind": "article",
    "tagline": "Aditya Iyer, Al Jazeera (2021)",
    "description": "Q&A with Dan Hicks on why Western museums must urgently return colonial-era objects. A news-outlet entry point to the Brutish Museums argument.",
    "url": "https://www.aljazeera.com/features/2021/2/3/the-museum-must-change-a-qa-with-dan-hicks",
    "era": "2021",
    "location": "Benin; European museums",
    "authors": "Aditya Iyer",
    "image": "https://www.aljazeera.com/wp-content/uploads/2021/02/GettyImages-1200550700.jpg?resize=1920%2C1440",
    "imageCredit": "Al Jazeera / Getty Images",
    "imageCreditUrl": "https://www.aljazeera.com/features/2021/2/3/the-museum-must-change-a-qa-with-dan-hicks",
    "tags": [
      "africa",
      "benin bronzes",
      "colonial",
      "museums",
      "repatriation"
    ],
    "verified": true,
    "verifiedHow": "Opened page; title, author, description and og:image confirmed; the URL date reads 3 Feb 2021."
  },
  {
    "slug": "uluru-kata-tjuta-joint-management",
    "name": "Uluru-Kata Tjuta National Park joint management",
    "kind": "project",
    "tagline": "Park run jointly by Anangu Traditional Owners and Parks Australia",
    "description": "Anangu and the Australian Government have jointly managed the park since it was handed back to its Traditional Owners in 1985. A 12-member board, eight of them Aboriginal members nominated by Traditional Owners, makes major decisions, and Tjukurpa guides park activities. The page links to FAQs on the Ayers Rock/Uluru and Olgas/Kata Tjuta names but does not itself explain the name history.",
    "url": "https://uluru.gov.au/about/joint-management/",
    "era": "1985–present",
    "location": "Northern Territory, Australia",
    "tags": [
      "aboriginal heritage",
      "joint management",
      "oceania",
      "place names",
      "tjukurpa"
    ],
    "verified": true,
    "verifiedHow": "Opened uluru.gov.au joint management page; confirmed 1985 handback and board structure."
  },
  {
    "slug": "economist-unearthing-truth-great-zimbabwe",
    "name": "Unearthing the Truth",
    "kind": "article",
    "tagline": "The Economist, via Portside (2021)",
    "description": "Profile of Shadreck Chirikure's reconstruction of Great Zimbabwe. It says Great Zimbabwe should symbolise how outsiders have told Africans' stories wrongly, covers Bent's dig and Randall-MacIver's and Caton-Thompson's findings, and notes schoolchildren under white rule were told foreigners built it.",
    "url": "https://portside.org/2021-12-26/unearthing-truth",
    "era": "2021",
    "location": "Great Zimbabwe",
    "authors": "The Economist (reprint on Portside, 26 Dec 2021)",
    "image": "https://portside.org/sites/default/files/styles/facebook/public/field/image/Zimbabwe-ic-12-26-2021.jpg",
    "imageCredit": "Portside / The Economist",
    "imageCreditUrl": "https://portside.org/2021-12-26/unearthing-truth",
    "tags": [
      "africa",
      "colonial myth",
      "great zimbabwe",
      "rhodesia"
    ],
    "verified": true,
    "verifiedHow": "Opened Portside reprint; title, date and Economist attribution on page confirmed, and the text read in part."
  },
  {
    "slug": "unesco-links",
    "name": "UNESCO LINKS: Local and Indigenous Knowledge Systems",
    "kind": "project",
    "tagline": "UNESCO programme connecting Indigenous knowledge holders to science and policy",
    "description": "A UNESCO intersectoral programme founded in 2002 to help Indigenous Peoples and local communities articulate the value of their knowledge. It coordinates UNESCO's 2018 Policy on Engaging with Indigenous Peoples and works with IPBES, across Africa, Arctic, Asia-Pacific and Latin America.",
    "url": "https://www.unesco.org/en/links",
    "era": "2002–present",
    "location": "Paris, France (global)",
    "tags": [
      "global",
      "indigenous knowledge",
      "policy",
      "unesco"
    ],
    "verified": true,
    "verifiedHow": "Opened UNESCO LINKS page; confirmed 2002 and activities."
  },
  {
    "slug": "graham-uneven-geographies-wikipedia",
    "name": "Uneven Geographies of User-Generated Information: Patterns of Increasing Informational Poverty",
    "kind": "study",
    "tagline": "Graham, Hogan, Straumann & Medhat (2014), Annals of the AAG study of Wikipedia coverage",
    "description": "Studies Wikipedia's geography and finds the encyclopedia remains characterised by uneven and clustered geographies, with little content about much of the world, despite its global reach. Relevant because Wikipedia is a major source for both readers and AI training.",
    "url": "https://doi.org/10.1080/00045608.2014.910087",
    "era": "2014",
    "location": "Global",
    "authors": "Graham, Hogan, Straumann, Medhat",
    "tags": [
      "ai bias",
      "global south",
      "wikipedia"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests)."
  },
  {
    "slug": "collector-angkor-myth-french-discovery",
    "name": "Was Angkor Ever Lost? The Myth of French \"Discovery\"",
    "kind": "article",
    "tagline": "Lachlan Peters, TheCollector (2024)",
    "description": "Argues that the picture of Angkor as a lost city rediscovered by Europeans is a myth and that the Khmer never abandoned it. It centres on Henri Mouhot's role in popularising the site in the West.",
    "url": "https://www.thecollector.com/was-angkor-lost-myth-french-discovery/",
    "era": "2024",
    "location": "Angkor, Cambodia",
    "authors": "Lachlan Peters",
    "image": "https://cdn.thecollector.com/wp-content/uploads/2024/06/was-angkor-lost-myth-french-discovery.jpg",
    "imageCredit": "TheCollector",
    "imageCreditUrl": "https://www.thecollector.com/was-angkor-lost-myth-french-discovery/",
    "tags": [
      "angkor",
      "asia",
      "cambodia",
      "discovery narrative",
      "henri mouhot"
    ],
    "verified": true,
    "verifiedHow": "Opened page; title, author, date 2024-07-26, description and og:image (HTTP 200) confirmed. Popular history site; the Mouhot specifics were from search results, not fully read."
  },
  {
    "slug": "oii-colonial-gaze-ai",
    "name": "'We can see a savage': a case study of the colonial gaze in generative AI algorithms",
    "kind": "article",
    "tagline": "Alenichev et al., Oxford Internet Institute Synthetic Society Lab (2025)",
    "description": "Research on how Midjourney captions photographs from colonial-era 'human zoos', analysing 3,800 captions. It finds that models trained on centuries of material still reproduce colonial framing. About images, not text chatbots.",
    "url": "https://syntheticsociety.oii.ox.ac.uk/research/colonial-gaze-ai/",
    "era": "2025",
    "location": "Global",
    "authors": "Arsenii Alenichev; Jonathan D Shaffer; Patricia Kingori; Koen Peeters Grietens; James Muldoon; Luc Rocher",
    "tags": [
      "ai bias",
      "colonial gaze",
      "generative ai",
      "global"
    ],
    "verified": true,
    "verifiedHow": "Opened page; title, authors, year 2025 and method summary confirmed. Page states 'disturbing' results; specifics not read in full."
  },
  {
    "slug": "kato-whose-archaeology-hokkaido",
    "name": "Whose archaeology? Decolonizing Archaeological Perspective in Hokkaido Island",
    "kind": "study",
    "tagline": "Kato (2009), article on Indigenous archaeology for the Ainu in Hokkaido",
    "description": "Explores possibilities for promoting Indigenous archaeology in Hokkaido, the Ainu homeland colonised by the modern Japanese state. It frames Indigenous archaeology as a trend in public archaeology that has forced fundamental reconsideration of aims and methods. Relevant as an East Asian case.",
    "url": "https://eprints.lib.hokudai.ac.jp/dspace/bitstream/2115/37065/1/KATO.pdf",
    "era": "2009",
    "location": "Hokkaido, Japan",
    "authors": "Kato",
    "tags": [
      "asia",
      "decolonisation",
      "indigenous archaeology"
    ],
    "verified": true,
    "verifiedHow": "Opened the Hokkaido University repository PDF (10 pages, file named KATO); the text could not be decoded by the fetch tool, so title, author, year and abstract rely on the OpenAlex record."
  },
  {
    "slug": "whose-knowledge",
    "name": "Whose Knowledge?",
    "kind": "organisation",
    "tagline": "Global campaign to centre the knowledge of marginalised communities online",
    "description": "Whose Knowledge? is a collective that campaigns to centre the knowledge of marginalised communities on the internet. Its programmes include Decolonizing Wikimedia, Language Justice and Liberatory Archives and Memory. It is directly relevant as a counter to the knowledge gaps that Wikipedia and the web, and the AI systems trained on them, inherit.",
    "url": "https://whoseknowledge.org",
    "location": "Global",
    "tags": [
      "ai",
      "decolonisation",
      "knowledge equity",
      "language justice",
      "wikipedia"
    ],
    "verified": true,
    "verifiedHow": "Opened whoseknowledge.org; read programmes list. No founding date stated on page."
  },
  {
    "slug": "whose-pharaohs",
    "name": "Whose Pharaohs? Archaeology, Museums, and Egyptian National Identity from Napoleon to World War I",
    "kind": "book",
    "tagline": "Donald Malcolm Reid, University of California Press (2002)",
    "description": "Reid examines Egyptian archaeology in the age of Western imperialism and Egyptian nationalism. The catalogue blurb notes that histories celebrated Western 'discoverers' such as Champollion, Mariette and Petrie while slighting Egyptians like Rifaa al-Tahtawi and Ahmad Kamal.",
    "url": "https://openlibrary.org/works/OL8303661W",
    "era": "2002",
    "location": "Egypt",
    "authors": "Donald Malcolm Reid",
    "image": "https://covers.openlibrary.org/b/isbn/9780520240698-L.jpg",
    "imageCredit": "Open Library cover",
    "imageCreditUrl": "https://openlibrary.org/isbn/9780520240698",
    "tags": [
      "colonial archaeology",
      "discovery narrative",
      "egypt",
      "middle east",
      "nationalism"
    ],
    "verified": true,
    "verifiedHow": "Open Library catalogue record (API) confirmed title, author, publisher and year; description follows the catalogue/publisher blurb. Cover image fetched from covers.openlibrary.org (HTTP 200, >1000 bytes)."
  },
  {
    "slug": "art-newspaper-upano",
    "name": "Why the ancient Amazonian cities recently discovered in Ecuador are so significant",
    "kind": "article",
    "tagline": "Hadani Ditmars, The Art Newspaper (2024)",
    "description": "Reports on the Upano Valley findings and researchers' view that they counter racist and dismissive attitudes about Amazonian heritage. Illustrates that the 'discovered' language persisted even in sympathetic coverage.",
    "url": "https://www.theartnewspaper.com/2024/01/19/ecuador-amazonian-settlements-lidar-upano-valley",
    "era": "2024",
    "location": "Upano Valley, Ecuador",
    "authors": "Hadani Ditmars",
    "image": "https://cdn.sanity.io/images/cxgd3urn/production/441b2566585347e790ff14e854dcca4c2b196a3d-2000x1174.jpg?rect=22,0,1957,1174&w=1200&h=720&q=85&fit=crop&auto=format",
    "imageCredit": "The Art Newspaper",
    "imageCreditUrl": "https://www.theartnewspaper.com/2024/01/19/ecuador-amazonian-settlements-lidar-upano-valley",
    "tags": [
      "amazon",
      "americas",
      "ecuador",
      "lidar",
      "upano valley"
    ],
    "verified": true,
    "verifiedHow": "Opened page; title, author slug, date 2024-01-19 and description confirmed."
  },
  {
    "slug": "wiki-loves-africa",
    "name": "Wiki Loves Africa",
    "kind": "project",
    "tagline": "Annual photo contest reclaiming Africa's visual narrative on Wikipedia",
    "description": "A yearly photo contest with themed campaigns, supported by the Wikimedia Foundation, Wiki In Africa and UNESCO's Unite4Heritage campaign, with local Wikimedia groups as partners. Entries are uploaded to Wikimedia Commons. It addresses the shortage of African-made imagery on Wikipedia.",
    "url": "https://wikilovesafrica.net",
    "location": "Africa",
    "tags": [
      "africa",
      "knowledge equity",
      "photography",
      "wikipedia"
    ],
    "verified": true,
    "verifiedHow": "Opened wikilovesafrica.net; confirmed supporters and format."
  },
  {
    "slug": "wikipedia-systemic-bias",
    "name": "Wikipedia:Systemic bias",
    "kind": "project",
    "tagline": "Wikipedia community essay (ongoing), on how editor demographics shape coverage",
    "description": "A Wikipedia project page that attributes systemic bias largely to the narrow demographics of its editors, who it says are mostly white, male, formally educated, English-speaking and from the Global North. It says coverage favours Anglophone and Northern Hemisphere topics and that Global South topics are underrepresented. It is Wikipedia's own statement of a problem that feeds into model training data.",
    "url": "https://en.wikipedia.org/wiki/Wikipedia:Systemic_bias",
    "era": "ongoing",
    "tags": [
      "coverage gaps",
      "systemic bias",
      "training data",
      "wikipedia"
    ],
    "verified": true,
    "verifiedHow": "Opened the page and read its account of editor demographics and coverage bias (first 100,000 characters)."
  },
  {
    "slug": "wikiproject-countering-systemic-bias",
    "name": "WikiProject Countering systemic bias",
    "kind": "project",
    "tagline": "Wikipedia editors working to reduce bias in coverage",
    "description": "A group of Wikipedia editors, described as semi-active, aiming to reduce systemic bias by gender, geography, race and ideology, including by editing neglected topics and recruiting underrepresented editors. It matters because Wikipedia gaps flow into AI models.",
    "url": "https://en.wikipedia.org/wiki/Wikipedia:WikiProject_Countering_systemic_bias",
    "location": "Online",
    "tags": [
      "knowledge equity",
      "systemic bias",
      "wikipedia"
    ],
    "verified": true,
    "verifiedHow": "Opened project page; confirmed goals and semi-active status."
  },
  {
    "slug": "wikiproject-indigenous-peoples-of-the-americas",
    "name": "WikiProject Indigenous peoples of the Americas",
    "kind": "project",
    "tagline": "Wikipedia editors improving articles on Indigenous peoples of the Americas",
    "description": "A group of Wikipedia editors coordinating articles on Indigenous peoples of North and South America, and raising awareness of Indigenous-language Wikipedias. The page calls it believed to be semi-active.",
    "url": "https://en.wikipedia.org/wiki/Wikipedia:WikiProject_Indigenous_peoples_of_the_Americas",
    "location": "Online",
    "tags": [
      "americas",
      "indigenous peoples",
      "knowledge equity",
      "wikipedia"
    ],
    "verified": true,
    "verifiedHow": "Opened project page; confirmed goals and status."
  },
  {
    "slug": "wikitongues",
    "name": "Wikitongues",
    "kind": "organisation",
    "tagline": "Nonprofit archive and revitalisation programme for the world's languages",
    "description": "A 501(c)(3) that runs a Language Archive with resources in over 700 languages and a Language Revitalization programme with grants and training. Core partners include the Wikimedia Foundation. It matters as language is the basis of place names and local knowledge.",
    "url": "https://wikitongues.org",
    "location": "New York area, USA (online)",
    "tags": [
      "global",
      "language",
      "revitalisation",
      "wikipedia"
    ],
    "verified": true,
    "verifiedHow": "Opened wikitongues.org; confirmed programmes and partners."
  },
  {
    "slug": "de-meyer-quftis-elkab",
    "name": "Working with Capart: Quftis and Local Workmen during the Elkab Excavation Seasons, 1937-1946",
    "kind": "study",
    "tagline": "De Meyer, Claes, Mahran & Van der Perre (2023), chapter on Egyptian excavation workers",
    "description": "Chapter in a volume on the supporting actors of Egyptology, examining the Quftis and local workmen who did the fieldwork at Elkab. The volume aims to make the history of the discipline more inclusive by crediting groups usually left out. Relevant as a Middle East and North Africa case of the hidden labour behind excavation credit.",
    "url": "https://doi.org/10.5771/9783963271458-343",
    "era": "2023",
    "location": "Elkab, Egypt",
    "authors": "De Meyer, Claes, Mahran, Van der Perre",
    "tags": [
      "africa",
      "historiography",
      "local guides",
      "middle east"
    ],
    "verified": false,
    "verifiedHow": "DOI resolves (302) and Crossref confirms authors, year and volume; the volume's introductory abstract was read via OpenAlex, which describes the book rather than this chapter, so the chapter description is inferred from its title and that framing. Marked unchecked on merge: the description was not read off a page."
  },
  {
    "slug": "world-archaeological-congress",
    "name": "World Archaeological Congress",
    "kind": "organisation",
    "tagline": "Global archaeology body with a focus on Indigenous heritage and under-represented regions",
    "description": "WAC is a non-governmental, not-for-profit forum with elected global representation. It works through congresses, publications and programmes such as the Global Libraries Program, and states a focus on protecting Indigenous heritage and supporting minorities and economically disadvantaged countries. It matters as the main international archaeological body that built Indigenous and descendant voices into its structure.",
    "url": "https://worldarchaeologicalcongress.com/",
    "location": "Global",
    "tags": [
      "conferences",
      "decolonisation",
      "ethics",
      "global",
      "indigenous archaeology"
    ],
    "verified": true,
    "verifiedHow": "Opened WAC site (after redirect from .org); confirmed self-description. Founding year not stated on page."
  },
  {
    "slug": "moayeri-worldbench",
    "name": "WorldBench: Quantifying Geographic Disparities in LLM Factual Recall",
    "kind": "study",
    "tagline": "Moayeri, Tabassi & Feizi (2024), FAccT benchmark paper",
    "description": "Introduces a benchmark built from per-country World Bank data and finds significant LLM biases by region and income level. For example, error rates are 1.5 times higher for Sub-Saharan African countries than North American ones, consistent across 20 LLMs and 11 indicators. Relevant as quantified evidence of geographic disparity in factual recall.",
    "url": "https://doi.org/10.1145/3630106.3658967",
    "era": "2024",
    "location": "Global",
    "authors": "Moayeri, Tabassi, Feizi",
    "tags": [
      "africa",
      "ai bias",
      "global south"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (doi.org 302 to publisher); title, authors, year and venue matched against the Crossref record; abstract read via OpenAlex. Publisher page itself not fetched (blocked to automated requests)."
  },
  {
    "slug": "salvatore-yale-machu-picchu",
    "name": "Yale at Machu Picchu: Hiram Bingham, Peruvian Indigenistas, and Cultural Property",
    "kind": "study",
    "tagline": "Salvatore (2016), chapter in Disciplinary Conquest on Bingham and the 1911 'discovery'",
    "description": "Book chapter opening with Bingham's 1911 claim to have been 'the first white men' to see Machu Picchu, and covering how the 'discovery' was publicised by newspapers and National Geographic. The chapter places Bingham's expeditions in the context of Peruvian indigenista responses and disputes over cultural property. Relevant as a direct historical treatment of the discovery claim and the objects removed.",
    "url": "https://doi.org/10.1515/9781478091219-006",
    "era": "2016",
    "location": "Machu Picchu, Peru",
    "authors": "Salvatore",
    "tags": [
      "americas",
      "discovery narrative",
      "historiography",
      "machu picchu",
      "repatriation"
    ],
    "verified": true,
    "verifiedHow": "DOI resolves (302) and Crossref confirms chapter in 'Disciplinary Conquest' (2016); author name and the opening of the chapter read via OpenAlex. Only the opening passage of the abstract was available, so the description is limited to it."
  },
  {
    "slug": "down-to-earth-black-africans-built",
    "name": "Yes, black Africans did construct architectural marvels",
    "kind": "article",
    "tagline": "Rajat Ghai, Down To Earth (2020)",
    "description": "Opinion piece on the persistent racist stereotype behind denial that Africans built Great Zimbabwe. Useful as a South Asian outlet's treatment of the colonial myth.",
    "url": "https://www.downtoearth.org.in/governance/yes-black-africans-did-construct-architectural-marvels-71704",
    "era": "2020",
    "location": "Great Zimbabwe",
    "authors": "Rajat Ghai",
    "tags": [
      "africa",
      "colonial myth",
      "great zimbabwe",
      "racism"
    ],
    "verified": true,
    "verifiedHow": "Opened page; title, author and subtitle confirmed. Year inferred from the image path (2020-06-11), not a visible dateline."
  }
];

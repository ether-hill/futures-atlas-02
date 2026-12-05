import type { Photo } from "./types";

/**
 * Candidates: sites that MIGHT belong in the register, found by a research
 * pass (2026-12-05) and screened on Claude only. Not records. Each carries
 * the published claim and the lead that suggests the place was known first,
 * with the source lines checked by `already-known-sources.mts --try`
 * (`verified` only on FOUND). The quotes on each card are computed from
 * `screen-results.json` at render, so nothing here restates what a model said.
 * A candidate graduates by getting a full record in cases.ts and leaving this list.
 */
export interface CandidateSource {
  url: string;
  citation: string;
  quote: string;
  verified: boolean;
}

export interface Candidate {
  slug: string;
  site: string; // exactly the string the screen asked about
  name: string; // how the card titles it
  place: string;
  claimant: string;
  year: string;
  claim: string; // the sentence people publish
  sighting: CandidateSource;
  prior: CandidateSource[];
  lead: string; // what the prior sources show, and nothing beyond it
  strength: "strong" | "moderate" | "thin";
  photo?: Photo;
  /**
   * Fragments of Claude sentences to leave off the card although the filter
   * passes them: they credit a local person by name ("So Ördek first found
   * it") or are fair ("what was discovered later was its prehistoric art").
   */
  exclude?: string[];
}

export const CANDIDATES: Candidate[] = [
  {
    slug: "gran-pajaten",
    site: "Gran Pajatén",
    name: "Gran Pajatén",
    place: "San Martín / La Libertad, Peru",
    claimant: "Gene Savoy",
    year: "1965",
    claim: "Gran Pajatén was discovered by explorer Gene Savoy in 1965.",
    sighting: {
      url: "https://www.deseret.com/1999/9/26/19467574/u-s-explorer-says-he-s-discovered-lost-city-in-peru",
      citation:
        "Deseret News, 26 Sep 1999, 'U.S. explorer says he's discovered lost city in Peru'",
      quote:
        "Among his many discoveries are three major ruins -- Vilcabamba, the last refuge of the Incas; Gran Pajaten, a citadel city atop a jungle-shrouded peak",
      verified: true,
    },
    prior: [
      {
        url: "https://en.wikipedia.org/wiki/Gran_Pajat%C3%A9n",
        citation: "Wikipedia, Gran Pajatén, Discovery",
        quote:
          "Explorer Gene Savoy is erroneously credited with having found the ruins in 1965.",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Gran_Pajat%C3%A9n",
        citation: "Wikipedia, Gran Pajatén, Discovery",
        quote:
          "After he was guided to the site by Pataz villagers in 1965, Savoy claimed credit by publicizing the discovery in the world press as his own.",
        verified: true,
      },
      {
        url: "https://andina.pe/ingles/noticia-gran-pajaten-key-facts-about-perus-almost-hidden-archaeological-gem-in-the-jungle-1093940.aspx",
        citation:
          "Andina (Peruvian state news agency), Gran Pajaten: key facts",
        quote:
          "Gran Pajaten was discovered in 1963 by a group of Pataz residents led by Carlos Tomas Torrealva.",
        verified: true,
      },
    ],
    lead: "Peruvian sources say residents of Pataz, led by Carlos Tomás Torrealva, reached the ruins in 1963 and guided Savoy there in 1965. Wikipedia calls the credit to Savoy erroneous.",
    strength: "strong",
  },
  {
    slug: "el-tajin",
    site: "El Tajín",
    name: "El Tajín",
    place: "Veracruz, Mexico",
    claimant: "Diego Ruiz",
    year: "1785",
    claim:
      "El Tajín was found in 1785 by Spanish official Diego Ruiz, who stumbled upon the Pyramid of the Niches.",
    sighting: {
      url: "https://en.wikipedia.org/wiki/El_Taj%C3%ADn",
      citation: "Wikipedia, El Tajín, History of its rediscovery",
      quote:
        "In 1785, an official by the name of Diego Ruiz stumbled upon the Pyramid of the Niches, whilst looking for clandestine tobacco plantings",
      verified: true,
    },
    prior: [
      {
        url: "https://en.wikipedia.org/wiki/El_Taj%C3%ADn",
        citation: "Wikipedia, El Tajín, Name",
        quote:
          "When it was rediscovered by officialdom in 1785, the site was known to the local Totonac, whose ancestors may also have built the city, as El Tajín",
        verified: true,
      },
      {
        url: "https://www.heritagedaily.com/2020/07/el-tajin/134179",
        citation: "HeritageDaily, El Tajín",
        quote:
          "Although most probably known to the local inhabitants of the region",
        verified: true,
      },
    ],
    lead: "The local Totonac already called the city El Tajín when the tobacco inspector Diego Ruiz came across it in 1785.",
    strength: "moderate",
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Pir%C3%A1mide_de_los_Nichos%2C_El_Taj%C3%ADn_I.jpg/960px-Pir%C3%A1mide_de_los_Nichos%2C_El_Taj%C3%ADn_I.jpg",
      width: 6182,
      height: 4120,
      alt: "The Pyramid of the Niches at El Tajín",
      caption:
        "The Pyramid of the Niches at the El Tajín archaeological zone in Veracruz.",
      credit: "Juan Carlos Fonseca Mata",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Pir%C3%A1mide_de_los_Nichos,_El_Taj%C3%ADn_I.jpg",
    },
  },
  {
    slug: "cueva-de-los-tayos",
    site: "Cueva de los Tayos",
    name: "Cueva de los Tayos",
    place: "Morona-Santiago, Ecuador",
    claimant: "Juan Moricz",
    year: "1969",
    claim:
      "The Tayos Cave was discovered in 1969 by Hungarian-Argentine Juan Moricz, who claimed it held a metal library.",
    sighting: {
      url: "https://axismundi.blog/en/2022/01/23/cuevas-de-los-tayos/",
      citation:
        "Axis Mundi blog, 'Cuevas de los Tayos', quoting Moricz's 1969 notarised statement",
      quote: "I made the discovery completely by chance",
      verified: true,
    },
    prior: [
      {
        url: "https://en.wikipedia.org/wiki/Cueva_de_los_Tayos",
        citation: "Wikipedia, Cueva de los Tayos",
        quote: "local people were aware of this cave for centuries",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Cueva_de_los_Tayos",
        citation: "Wikipedia, Cueva de los Tayos",
        quote:
          "The cave is used by the native Shuar people who descend into the cave each spring using vine ladders and bamboo torches to collect fledgling oilbirds",
        verified: true,
      },
      {
        url: "https://axismundi.blog/en/2022/01/23/cuevas-de-los-tayos/",
        citation: "Axis Mundi blog, 'Cuevas de los Tayos'",
        quote: "the natives allowed him to enter the cave system",
        verified: true,
      },
    ],
    lead: "The Shuar have climbed into the cave on vine ladders for generations to collect oilbirds, and by Moricz's own account they let him in.",
    strength: "moderate",
  },
  {
    slug: "sierra-de-san-francisco-great-murals",
    site: "the Great Murals of the Sierra de San Francisco",
    name: "Great Murals of the Sierra de San Francisco",
    place: "Baja California Sur, Mexico",
    claimant: "Harry Crosby",
    year: "1971",
    claim:
      "The Great Murals of the Sierra de San Francisco were discovered by Harry Crosby.",
    sighting: {
      url: "https://www.ebsco.com/research-starters/anthropology/rock-paintings-sierra-de-san-francisco",
      citation:
        "EBSCO Research Starters, Rock Paintings of Sierra de San Francisco",
      quote:
        "Harry Crosby , a historian and photographer, discovered the Great Murals",
      verified: true,
    },
    prior: [
      {
        url: "https://en.wikipedia.org/wiki/Great_Mural_Rock_Art,_Baja_California",
        citation: "Wikipedia, Great Mural Rock Art, Studies",
        quote:
          "The existence of the Great Murals was noted by Jesuit missionaries José Mariano Rotea and Francisco Escalante in the eighteenth century.",
        verified: true,
      },
      {
        url: "https://www.ebsco.com/research-starters/anthropology/rock-paintings-sierra-de-san-francisco",
        citation: "EBSCO Research Starters",
        quote:
          "The first exploration of the area was done by Leon Diguet, a French industrial chemist who arrived in 1894.",
        verified: true,
      },
      {
        url: "https://hiddencompass.net/story/the-time-of-the-painters/",
        citation: "Hidden Compass, 'The Time of the Painters'",
        quote:
          "his guide — a rancher named Tacho Arce — said he wanted to show Crosby one last thing",
        verified: true,
      },
    ],
    lead: "Jesuit missionaries noted the murals in the 1700s and Léon Diguet explored them from the 1890s. Crosby has told how a local rancher, Tacho Arce, led him to them.",
    strength: "moderate",
  },
  {
    slug: "lubaantun",
    exclude: ["Anna found it at the site"],
    site: "Lubaantun",
    name: "Lubaantun",
    place: "Toledo District, Belize",
    claimant: "F. A. Mitchell-Hedges",
    year: "1924",
    claim:
      "Lubaantun was discovered in 1924 by adventurer F. A. Mitchell-Hedges.",
    sighting: {
      url: "https://en.wikipedia.org/wiki/Lubaantun",
      citation:
        "Wikipedia, Lubaantun, reporting Mitchell-Hedges's Illustrated London News article",
      quote:
        'Mitchell-Hedges published an article in the Illustrated London News claiming to have "discovered" the site.',
      verified: true,
    },
    prior: [
      {
        url: "https://en.wikipedia.org/wiki/Lubaantun",
        citation: "Wikipedia, Lubaantun, Archaeological investigations",
        quote:
          "inhabitants of various Kekchi and Mopan Maya villages in the area mentioned the large ruins to inhabitants of Punta Gorda",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Lubaantun",
        citation: "Wikipedia, Lubaantun, Archaeological investigations",
        quote:
          "Dr. Thomas Gann came to investigate the site in 1903, and published two reports about the ruins in 1905.",
        verified: true,
      },
    ],
    lead: "Kekchi and Mopan Maya villagers had told people in Punta Gorda about the ruins, and Thomas Gann reported on them in 1905, two decades before Mitchell-Hedges.",
    strength: "thin",
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Lubaantun_01.jpg/960px-Lubaantun_01.jpg",
      width: 4032,
      height: 3024,
      alt: "Stone structures at Lubaantun",
      caption: "Lubaantun, a Maya archaeological site in Belize.",
      credit: "Kaldari",
      license: "CC0",
      licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Lubaantun_01.jpg",
    },
  },
  {
    slug: "l-anse-aux-meadows",
    site: "L'Anse aux Meadows",
    name: "L'Anse aux Meadows",
    place: "Newfoundland, Canada",
    claimant: "Helge and Anne Stine Ingstad",
    year: "1960",
    claim:
      "The Norse site at L'Anse aux Meadows was discovered in 1960 by Helge and Anne Stine Ingstad.",
    sighting: {
      url: "https://en.wikipedia.org/wiki/L%27Anse_aux_Meadows",
      citation: "Wikipedia, L'Anse aux Meadows",
      quote:
        "Archaeological remains of Norse buildings were discovered at L'Anse aux Meadows by the Norwegian husband-wife team",
      verified: true,
    },
    prior: [
      {
        url: "https://en.wikipedia.org/wiki/L%27Anse_aux_Meadows",
        citation: "Wikipedia, L'Anse aux Meadows",
        quote:
          'George Decker, a resident of the fishing hamlet of L\'Anse aux Meadows, led Helge Ingstad to a group of mounds near the village that the locals called the "old Indian camp".',
        verified: true,
      },
    ],
    lead: "George Decker, a resident of the fishing hamlet, led Helge Ingstad to mounds the locals called the “old Indian camp”. The Ingstads' work was to identify and excavate them as Norse.",
    strength: "strong",
    photo: {
      "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Anse_aux_Meadows%2C_Newfoundland._%2826493561277%29.jpg/960px-Anse_aux_Meadows%2C_Newfoundland._%2826493561277%29.jpg",
      "width": 3368,
      "height": 2245,
      "alt": "Low grassy ground under a wide sky at L’Anse aux Meadows",
      "caption": "L’Anse aux Meadows, Newfoundland.",
      "credit": "Michel Rathwell",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Anse_aux_Meadows,_Newfoundland._(26493561277).jpg"
    },
  },
  {
    slug: "cango-caves",
    exclude: ["with the later two discovered in the 1970s"],
    site: "Cango Caves",
    name: "Cango Caves",
    place: "Western Cape, South Africa",
    claimant: "Jacobus van Zyl (or the herder Klaas Windvogel)",
    year: "1780",
    claim: "The Cango Caves were discovered in 1780.",
    sighting: {
      url: "https://showcaves.com/english/za/showcaves/Cango.html",
      citation: "Showcaves.com, Cango Caves",
      quote:
        "Cango cave was discovered in 1780, but there seems to be some confusion by whom.",
      verified: true,
    },
    prior: [
      {
        url: "https://showcaves.com/english/za/showcaves/Cango.html",
        citation: "Showcaves.com, Cango Caves",
        quote: "The Khoisan used the entrance area of the cave as shelter.",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Cango_Caves",
        citation: "Wikipedia, Cango Caves",
        quote:
          "Cave paintings and artifacts indicate that the caves were in use throughout prehistory",
        verified: true,
      },
      {
        url: "https://getaway.co.za/?p=15436701",
        citation: "Getaway, The history of the Cango Caves",
        quote:
          "The chambers show evidence of early San inhabitation and contain various San rock paintings.",
        verified: true,
      },
    ],
    lead: "San and Khoikhoi people sheltered and painted in the entrance, and several accounts say a herder, Klaas Windvogel, found the deeper cave before the farmer did.",
    strength: "moderate",
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Oudtshoorn_-_Prehistoric_Cango_Caves.jpg/960px-Oudtshoorn_-_Prehistoric_Cango_Caves.jpg",
      width: 4000,
      height: 2639,
      alt: "Cango Caves near Oudtshoorn",
      caption: "Cango Caves, Oudtshoorn (file title: Prehistoric Cango Caves).",
      credit: "Sumit Surai",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Oudtshoorn_-_Prehistoric_Cango_Caves.jpg",
    },
  },
  {
    slug: "olduvai-gorge",
    site: "Olduvai Gorge",
    name: "Olduvai Gorge",
    place: "Arusha Region, Tanzania",
    claimant: "Wilhelm Kattwinkel",
    year: "1911",
    claim:
      "Olduvai Gorge was discovered in 1911 by the German Wilhelm Kattwinkel.",
    sighting: {
      url: "https://en.wikipedia.org/wiki/Wilhelm_Kattwinkel",
      citation: "Wikipedia, Wilhelm Kattwinkel",
      quote:
        "In 1911 he discovered on the southeastern edge of today's Serengeti National Park a rich fossil-finding site",
      verified: true,
    },
    prior: [
      {
        url: "https://en.wikipedia.org/wiki/Olduvai_Gorge",
        citation: "Wikipedia, Olduvai Gorge",
        quote: "The gorge takes its name from the Maasai word oldupai",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Olduvai_Gorge",
        citation: "Wikipedia, Olduvai Gorge, footnote on the name",
        quote:
          "Kattwinkel gestured at the ravine and asked the local Maasai people what it was called.",
        verified: true,
      },
    ],
    lead: "The gorge carries its Maasai name because Kattwinkel asked local Maasai what the ravine was called. The place was named and known; what he found was fossils.",
    strength: "moderate",
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Olduvai_Gorge_or_Oldupai_Gorge.jpg/960px-Olduvai_Gorge_or_Oldupai_Gorge.jpg",
      width: 7445,
      height: 3494,
      alt: "View across Olduvai Gorge",
      caption:
        "View of Olduvai Gorge (Oldupai Gorge) in Tanzania, taken at the Olduvai Gorge Museum.",
      credit: "Noel Feans",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Olduvai_Gorge_or_Oldupai_Gorge.jpg",
    },
  },
  {
    slug: "kondoa-rock-art-sites",
    site: "the Kondoa rock art sites",
    name: "Kondoa rock art sites",
    place: "Dodoma Region, Tanzania",
    claimant: "T. A. M. Nash",
    year: "1929",
    claim: "Nash discovered the Kondoa rock paintings in 1929.",
    sighting: {
      url: "https://en.wikipedia.org/wiki/Kondoa_Rock-Art_Sites",
      citation: "Wikipedia, Kondoa Rock-Art Sites",
      quote: "some red ochre paintings he discovered near Kondoa-Irangi",
      verified: true,
    },
    prior: [
      {
        url: "https://en.wikipedia.org/wiki/Kondoa_Rock-Art_Sites",
        citation: "Wikipedia, Kondoa Rock-Art Sites",
        quote:
          "the local agro-pastoral Irangi people still use some of these sites for ritual healing purposes",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Kondoa_Rock-Art_Sites",
        citation: "Wikipedia, Kondoa Rock-Art Sites",
        quote:
          "These paintings are still part of a living tradition of creation and use by both Sandawe in their simbó healing ceremonies",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Kondoa_Rock-Art_Sites",
        citation: "Wikipedia, Kondoa Rock-Art Sites",
        quote:
          "Mungomi wa Kolo is the local title for the site known as Kolo 1.",
        verified: true,
      },
    ],
    lead: "Sandawe, Irangi and Maasai communities still use the painted shelters for ritual, and the shelters have local names.",
    strength: "moderate",
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Kondoa_Irangi_Rock_Paintings_%2851506892707%29.jpg/960px-Kondoa_Irangi_Rock_Paintings_%2851506892707%29.jpg",
      width: 3872,
      height: 2581,
      alt: "Rock paintings at Kondoa Irangi",
      caption: "Rock paintings at Kondoa Irangi, Tanzania (file title).",
      credit: "Nina R from Africa",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Kondoa_Irangi_Rock_Paintings_(51506892707).jpg",
    },
  },
  {
    slug: "nok",
    site: "the Nok culture sites",
    name: "Nok culture sites",
    place: "Kaduna State, Nigeria",
    claimant: "Bernard Fagg",
    year: "1943",
    claim: "Nok terracottas were discovered in 1943 at the Nok tin mine.",
    sighting: {
      url: "https://en.wikipedia.org/wiki/Nok_culture",
      citation: "Wikipedia, Nok culture",
      quote:
        "a new series of clay figurines were discovered by accident while mining tin",
      verified: true,
    },
    prior: [
      {
        url: "https://en.wikipedia.org/wiki/Nok_culture",
        citation: "Wikipedia, Nok culture",
        quote: "had taken it back to his home for use as a scarecrow",
        verified: true,
      },
    ],
    lead: "Tin miners turned up the terracottas, and one head stood as a scarecrow in a yam field for a year before Bernard Fagg saw it.",
    strength: "thin",
  },
  {
    slug: "niya",
    site: "Niya",
    name: "Niya",
    place: "Xinjiang, China",
    claimant: "Aurel Stein",
    year: "1901",
    claim:
      "The Niya ruins in the Taklamakan Desert were found by Aurel Stein, who excavated the dwellings and wooden Kharoshthi tablets there.",
    sighting: {
      url: "https://en.wikipedia.org/wiki/Niya_ruins",
      citation: "Wikipedia, Niya ruins (Excavations section)",
      quote:
        "In Niya he excavated several groups of dwellings, and found 100 wooden tablets",
      verified: true,
    },
    prior: [
      {
        url: "https://archive.org/details/sandburiedruins00stei",
        citation: "Aurel Stein, Sand-buried ruins of Khotan (1903), ch. XXII",
        quote:
          "I soon ascertained the original finder in the person of Ibrahim, an enterprising young villager",
        verified: true,
      },
      {
        url: "https://archive.org/details/sandburiedruins00stei",
        citation: "Aurel Stein, Sand-buried ruins of Khotan (1903), ch. XXII",
        quote:
          "had accidentally come across a villager possessing two inscribed wooden tablets brought away from that site",
        verified: true,
      },
      {
        url: "https://archive.org/details/sandburiedruins00stei",
        citation: "Aurel Stein, Sand-buried ruins of Khotan (1903), ch. XXI",
        quote:
          "I received information about ancient remains in the desert north of Niya",
        verified: true,
      },
    ],
    lead: "Stein's own narrative says a young villager, Ibrahim, had dug inscribed tablets out of the old town and guided his party there.",
    strength: "strong",
    photo: {
      "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Niya_BLP493_PHOTO1235_3_12.jpg/960px-Niya_BLP493_PHOTO1235_3_12.jpg",
      "width": 2419,
      "height": 1814,
      "alt": "Weathered timber posts of a ruined house in the sand at Niya, with a person standing among them",
      "caption": "Ruin N.III at Niya, looking north, 2011.",
      "credit": "Vic Swift",
      "license": "CC BY-SA 1.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/1.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Niya_BLP493_PHOTO1235_3_12.jpg"
    },
  },
  {
    slug: "xiaohe-cemetery",
    exclude: ["Ördek first found it"],
    site: "the Xiaohe Cemetery",
    name: "Xiaohe Cemetery",
    place: "Xinjiang, China",
    claimant: "Folke Bergman",
    year: "1934",
    claim:
      "The Xiaohe (Small River) Cemetery with its Bronze Age mummies was found by Swedish archaeologist Folke Bergman in 1934.",
    sighting: {
      url: "https://dsr.nii.ac.jp/toyobunko/creator/folke_bergman.html.en",
      citation: "Digital Silk Road, Toyo Bunko: Folke Bergman biography",
      quote:
        "found the cluster of burial mounds at Kroraina (Loulan), which was later given the name of Xiaohe",
      verified: true,
    },
    prior: [
      {
        url: "https://en.wikipedia.org/wiki/Xiaohe_Cemetery",
        citation:
          "Wikipedia, Xiaohe Cemetery (Discovery and early excavations)",
        quote: "A local hunter named Ördek found the site around 1910.",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Xiaohe_Cemetery",
        citation:
          "Wikipedia, Xiaohe Cemetery (Discovery and early excavations)",
        quote:
          "in 1934, with Ördek's help, Swedish explorer and archeologist Folke Bergman located the site",
        verified: true,
      },
    ],
    lead: "A local hunter, Ördek, found the cemetery around 1910 and led Bergman to it in 1934. It is also called Ördek's Necropolis.",
    strength: "moderate",
  },
  {
    slug: "dandan-oilik",
    site: "Dandan Oilik",
    name: "Dandan Oilik",
    place: "Xinjiang, China",
    claimant: "Sven Hedin",
    year: "1896",
    claim:
      "The buried Silk Road town of Dandan Oilik was first discovered in 1896 by Swedish explorer Sven Hedin (with Aurel Stein's first excavation following in 1900).",
    sighting: {
      url: "https://dsr.nii.ac.jp/rarebook/03/index.html.en",
      citation: "Digital Silk Road, Toyo Bunko: Aurel Stein and Dandan-Uiliq",
      quote: "was first discovered in 1896 by Swedish explorer Sven Hedin",
      verified: true,
    },
    prior: [
      {
        url: "https://archive.org/details/sandburiedruins00stei",
        citation: "Aurel Stein, Sand-buried ruins of Khotan (1903), ch. XV",
        quote:
          "Turdi, the leader of my pioneer party, left no doubt as to the identity of Dandan-Uiliq",
        verified: true,
      },
      {
        url: "https://archive.org/details/sandburiedruins00stei",
        citation: "Aurel Stein, Sand-buried ruins of Khotan (1903), ch. XVI",
        quote:
          "now under the guidance of old Turdi, who, with an instinct bred by the roamings of some thirty years",
        verified: true,
      },
      {
        url: "https://www.nationalgeographic.com/history/article/lost-ancient-town-silk-road",
        citation:
          "National Geographic, This ancient Silk Road town was almost lost to time",
        quote:
          "he overheard men talking of a ruined town out in the desert and immediately hired them as guides",
        verified: true,
      },
    ],
    lead: "Hedin heard local people talk of the buried town and hired them as guides. Stein was taken there by a Khotan treasure-seeker, Turdi, who already dug at the site.",
    strength: "moderate",
  },
  {
    slug: "ubar",
    site: "Ubar",
    name: "Ubar",
    place: "Dhofar, Oman",
    claimant: "Nicholas Clapp",
    year: "1992",
    claim:
      "The lost city of Ubar was discovered in 1992 by an expedition led by Nicholas Clapp using satellite imagery.",
    sighting: {
      url: "https://en.wikipedia.org/wiki/Ubar,_Oman",
      citation: "Wikipedia, Ubar, Oman",
      quote:
        "archaeologists and explorers have discovered a lost city deep in the sands of Arabia",
      verified: true,
    },
    prior: [
      {
        url: "https://en.wikipedia.org/wiki/Ubar,_Oman",
        citation: "Wikipedia, Ubar, Oman",
        quote: "had visited and excavated the site of a Bedouin well at Shisr",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Ubar,_Oman",
        citation: "Wikipedia, Ubar, Oman",
        quote: "Welcome to Ubar, the Lost City of Bedouin Legend",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Ubar,_Oman",
        citation: "Wikipedia, Ubar, Oman (Dhofar)",
        quote: "Look, Sahib, there is the way to Ubar",
        verified: true,
      },
    ],
    lead: "The 1992 team dug at Shisr, a Bedouin well that was the only permanent water there, and Bertram Thomas's Bedouin guides had told him of the lost city in the 1930s.",
    strength: "thin",
  },
  {
    slug: "tin-hinan-tomb",
    site: "the Tomb of Tin Hinan",
    name: "Tomb of Tin Hinan",
    place: "Hoggar, Algeria",
    claimant: "Byron Khun de Prorok",
    year: "1925",
    claim:
      "The tomb of the Tuareg queen Tin Hinan at Abalessa was discovered by Count Byron Khun de Prorok.",
    sighting: {
      url: "https://en.wikipedia.org/wiki/Abalessa",
      citation: "Wikipedia, Abalessa",
      quote:
        "Byron Khun de Prorok discovered a vault near Abalessa containing a skeleton",
      verified: true,
    },
    prior: [
      {
        url: "https://en.wikipedia.org/wiki/Tin_Hinan_Tomb",
        citation: "Wikipedia, Tin Hinan Tomb",
        quote:
          "Tin Hinan is the name given by the Tuareg to a 3rd- or 4th-century woman of prestige",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Byron_Khun_de_Prorok",
        citation: "Wikipedia, Byron Khun de Prorok",
        quote:
          "Prorok accompanied by a body of twenty Tuaregs went in search of",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Byron_Khun_de_Prorok",
        citation: "Wikipedia, Byron Khun de Prorok",
        quote:
          "Prorok was a graverobber who desecrated the tomb of a revered ancestor",
        verified: true,
      },
    ],
    lead: "The tomb belongs to the woman the Tuareg remember as their ancestor, and de Prorok searched for it with Tuareg companions. Whether they knew its exact place is not shown.",
    strength: "thin",
    photo: {
      "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Tin_Hinan_Tomb_09.jpg/960px-Tin_Hinan_Tomb_09.jpg",
      "width": 3662,
      "height": 2441,
      "alt": "A wall of piled stones on a rocky rise in the desert",
      "caption": "The tumulus that holds the tomb of Tin Hinan, near Abalessa.",
      "credit": "Bernard Gagnon",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tin_Hinan_Tomb_09.jpg"
    },
  },
  {
    slug: "dholavira",
    site: "Dholavira",
    name: "Dholavira",
    place: "Gujarat, India",
    claimant: "J. P. Joshi (Archaeological Survey of India)",
    year: "1967",
    claim:
      "Dholavira was discovered by the archaeologist J. P. Joshi of the ASI in 1967-68.",
    sighting: {
      url: "https://en.wikipedia.org/wiki/J._P._Joshi",
      citation: "Wikipedia, J. P. Joshi",
      quote: "Joshi discovered the Indus Valley site of Dholavira in 1966",
      verified: true,
    },
    prior: [
      {
        url: "https://en.wikipedia.org/wiki/Dholavira",
        citation: "Wikipedia, Dholavira",
        quote:
          "The site was initially discovered by a resident of Dholavira village, Shambhudan Gadhvi, in the early 1960s",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Dholavira",
        citation: "Wikipedia, Dholavira",
        quote: "Also known locally as Kotada timba",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Shambhudan_Gadhvi",
        citation: "Wikipedia, Shambhudan Gadhvi",
        quote: "when he found Harappan seals with the shape of animals",
        verified: true,
      },
    ],
    lead: "The mound had a local name, Kotada timba, and a local man, Shambhudan Gadhvi, found Harappan seals there in the early 1960s and pressed the authorities to look.",
    strength: "strong",
    photo: {
      "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Dholavira_archaeological_site.jpg/960px-Dholavira_archaeological_site.jpg",
      "width": 6000,
      "height": 4000,
      "alt": "Excavated stone walls around a sunken rectangular enclosure at Dholavira",
      "caption": "The archaeological site at Dholavira.",
      "credit": "Bhuppigraphy",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dholavira_archaeological_site.jpg"
    },
  },
  {
    slug: "lothal",
    site: "Lothal",
    name: "Lothal",
    place: "Gujarat, India",
    claimant: "Archaeological Survey of India (S. R. Rao)",
    year: "1954",
    claim:
      "Lothal was discovered by the Archaeological Survey of India in 1954.",
    sighting: {
      url: "https://en.wikipedia.org/wiki/Lothal",
      citation: "Wikipedia, Lothal",
      quote: "discovered Lothal in 1954",
      verified: true,
    },
    prior: [
      {
        url: "https://en.wikipedia.org/wiki/Lothal",
        citation: "Wikipedia, Lothal",
        quote:
          "People in villages neighbouring to Lothal had known of the presence of an ancient town and human remains.",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Lothal",
        citation: "Wikipedia, Lothal",
        quote: 'in Gujarati is "the mound of the dead"',
        verified: true,
      },
    ],
    lead: "The Gujarati name means mound of the dead, and neighbouring villagers knew of an ancient town and human remains there before the survey came.",
    strength: "moderate",
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Excavated_Lothal_%282011-12-05_10.40.01%29.jpg/960px-Excavated_Lothal_%282011-12-05_10.40.01%29.jpg",
      width: 2560,
      height: 1920,
      alt: "Excavated brick remains of the Harappan town at Lothal",
      caption: "Excavated remains at Lothal, an ASI monument in Gujarat.",
      credit: "Sanjeev.singh3",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Excavated_Lothal_(2011-12-05_10.40.01).jpg",
    },
  },
  {
    slug: "lumbini",
    site: "Lumbini",
    name: "Lumbini",
    place: "Rupandehi, Nepal",
    claimant: "Alois Anton Führer",
    year: "1896",
    claim:
      "The Ashoka pillar at Lumbini, marking the Buddha's birthplace, was discovered in 1896 by Alois Anton Führer.",
    sighting: {
      url: "https://en.wikipedia.org/wiki/Lumbini",
      citation: "Wikipedia, Lumbini",
      quote: "Alois Anton Führer discovered a great stone pillar at Rupandehi",
      verified: true,
    },
    prior: [
      {
        url: "https://en.wikipedia.org/wiki/Lumbini_pillar_inscription",
        citation: "Wikipedia, Lumbini pillar inscription",
        quote:
          "The existence of the stone pillar itself was already known before the discovery",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Lumbini_pillar_inscription",
        citation: "Wikipedia, Lumbini pillar inscription",
        quote:
          "General Khadga Samsher Rana knew the location of the pillar and led Führer to it",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Lumbini",
        citation: "Wikipedia, Lumbini",
        quote:
          "They used crucial historical records made by the famous Chinese monk-pilgrims Faxian",
        verified: true,
      },
    ],
    lead: "Chinese pilgrims described the birthplace and its pillar centuries earlier, and the pillar had been reported to the colonial authorities about twelve years before Führer arrived.",
    strength: "moderate",
    photo: {
      "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Maya_Devi_Temple_and_Ashoka_Pillar%2C_Lumbini%2C_Rupandehi%2C_Nepal.jpg/960px-Maya_Devi_Temple_and_Ashoka_Pillar%2C_Lumbini%2C_Rupandehi%2C_Nepal.jpg",
      "width": 6000,
      "height": 4000,
      "alt": "The white Maya Devi Temple, with the Ashoka pillar standing in front of it",
      "caption": "The Maya Devi Temple and the Ashoka pillar at Lumbini.",
      "credit": "Shadow Ayush",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Maya_Devi_Temple_and_Ashoka_Pillar,_Lumbini,_Rupandehi,_Nepal.jpg"
    },
  },
  {
    slug: "amaravati-stupa",
    site: "Amaravati Stupa",
    name: "Amaravati Stupa",
    place: "Andhra Pradesh, India",
    claimant: "Colin Mackenzie",
    year: "1797",
    claim:
      "The great stupa at Amaravati was discovered by Colin Mackenzie in 1797.",
    sighting: {
      url: "https://storytrails.in/history/mackenzie-the-man-who-found-amaravati/",
      citation: "Storytrails, Mackenzie: The Man Who Found Amaravati",
      quote:
        "In 1797, he travelled to Amaravati in present-day Andhra Pradesh, and discovered the remains of a stupa.",
      verified: true,
    },
    prior: [
      {
        url: "https://en.wikipedia.org/wiki/Amaravati_Stupa",
        citation: "Wikipedia, Amaravati Stupa",
        quote: "label the stūpa simply as the deepaladimma or 'hill of lights'",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Amaravati_Stupa",
        citation: "Wikipedia, Amaravati Stupa",
        quote:
          "indiscriminate excavations led by the powerful local zamindar Vasireddy Venkatadri Nayudu had already destroyed what remained of the structure",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Amaravati_Stupa",
        citation: "Wikipedia, Amaravati Stupa",
        quote:
          "A 14th-century inscription in Sri Lanka mentions repairs made to the stupa",
        verified: true,
      },
    ],
    lead: "Mackenzie's own plans call the mound by its local name, deepaladimma, hill of lights. A local landholder was already digging it up, and a 14th-century Sri Lankan inscription records repairs to the stupa.",
    strength: "moderate",
  },
  {
    slug: "khara-khoto",
    site: "Khara-Khoto",
    name: "Khara-Khoto",
    place: "Inner Mongolia, China",
    claimant: "Pyotr Kozlov",
    year: "1908",
    claim:
      "Khara-Khoto, the lost Tangut city, was discovered by the Russian explorer Pyotr Kozlov in 1908.",
    sighting: {
      url: "https://babelstone.co.uk/Tangut/KychanovPreface1994.html",
      citation:
        "E. I. Kychanov, Preface to Documents from the Black River City held in Russia (1994), on Babelstone",
      quote:
        "It recounts the discovery by Pyotr Kozlov in 1908 of the ruins of the Tangut city of Khara-khoto",
      verified: true,
    },
    prior: [
      {
        url: "https://babelstone.co.uk/Tangut/KychanovPreface1994.html",
        citation:
          "Kychanov 1994, quoting Kozlov's own account of his talk with the local Mongol prince Baldyn-Dzasak",
        quote: "I heard about Kharakhoto from my people, they have been there",
        verified: true,
      },
      {
        url: "https://babelstone.co.uk/Tangut/KychanovPreface1994.html",
        citation: "Kychanov 1994, quoting the same exchange",
        quote:
          "I have been told that Torgots go to the ruins there and dig and search for buried treasures.",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Khara-Khoto",
        citation: "Wikipedia, Khara-Khoto",
        quote:
          "It has been identified as the city of Etzina, which appears in The Travels of Marco Polo",
        verified: true,
      },
    ],
    lead: "Kozlov's own account has the local Mongol prince saying his people had been to the ruined city and that Torghuts went there to dig for treasure.",
    strength: "strong",
    photo: {
      "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Khara-khoto.jpg/960px-Khara-khoto.jpg",
      "width": 1600,
      "height": 1063,
      "alt": "Two white stupas on the wall of Khara-Khoto, beyond a flat gravel desert",
      "caption": "The walls of Khara-Khoto, from outside.",
      "credit": "Fandorine1959",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Khara-khoto.jpg"
    },
  },
  {
    slug: "seokguram-grotto",
    site: "Seokguram Grotto",
    name: "Seokguram Grotto",
    place: "Gyeongju, South Korea",
    claimant: "A postal worker (1909 or 1910)",
    year: "1909",
    claim:
      "Seokguram Grotto was rediscovered by accident in 1909 by a postman who sheltered from a storm.",
    sighting: {
      url: "https://www.sacred-destinations.com/south-korea/seokguram-grotto",
      citation: "Sacred Destinations, Seokguram Grotto",
      quote:
        "Seokguram was abandoned for many centuries until it was rediscovered by accident in 1909.",
      verified: true,
    },
    prior: [
      {
        url: "https://www.koreatimes.co.kr/amp/lifestyle/others/20100225/seokguram-koreas-supreme-grotto",
        citation:
          "The Korea Times, Seokguram: Korea's Supreme Grotto (25 Feb 2010)",
        quote:
          "It remained so to all but the local monks and farmers until 1910, when it was rediscovered by an adventurous postal worker",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Seokguram_Grotto",
        citation: "Wikipedia, Seokguram Grotto",
        quote: "Repair and improvements were undertaken in 1703 and 1758",
        verified: true,
      },
    ],
    lead: "Repairs to the grotto are recorded in 1703 and 1758, and local monks and farmers knew it throughout the years before the 1909 'find'.",
    strength: "moderate",
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Seokguram_Grotto_01.jpg/960px-Seokguram_Grotto_01.jpg",
      width: 5184,
      height: 3342,
      alt: "Seokguram Grotto, South Korea",
      caption: "Seokguram Grotto, South Korea.",
      credit: "Bernard Gagnon",
      license: "CC0",
      licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Seokguram_Grotto_01.jpg",
    },
  },
  {
    slug: "mahendraparvata",
    site: "Mahendraparvata",
    name: "Mahendraparvata",
    place: "Siem Reap Province, Cambodia",
    claimant: "Jean-Baptiste Chevance and Damian Evans",
    year: "2013",
    claim:
      "The lost city of Mahendraparvata was found by lidar in the jungle on Phnom Kulen in 2012-2013.",
    sighting: {
      url: "https://csmonitor.com/World/Latest-News-Wires/2013/0617/Modern-technology-finds-the-lost-city-of-Mahendraparvata",
      citation: "Christian Science Monitor, 17 June 2013 (title)",
      quote: "Modern technology finds the lost city of Mahendraparvata",
      verified: true,
    },
    prior: [
      {
        url: "https://en.wikipedia.org/wiki/Mahendraparvata",
        citation: "Wikipedia, Mahendraparvata",
        quote:
          "the sacred mountain site commonly known today as Phnom Kulen, where Jayavarman II was consecrated as the first king of the Khmer Empire in 802",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Mahendraparvata",
        citation: "Wikipedia, Mahendraparvata: the 1936 Stern expedition",
        quote:
          "He discovered some previously unknown temples and Vishnu statues",
        verified: true,
      },
    ],
    lead: "Phnom Kulen is a named, inscribed sacred mountain still visited by pilgrims, and Philippe Stern surveyed its temples in 1936. Lidar mapped the city plan; the place was known.",
    strength: "thin",
  },
  {
    slug: "rouffignac-cave",
    site: "Rouffignac Cave",
    name: "Rouffignac Cave",
    place: "Dordogne, France",
    claimant: "Louis-René Nougier and Romain Robert",
    year: "1956",
    claim:
      "The paintings in Rouffignac Cave were discovered in 1956 by Louis-René Nougier and Romain Robert.",
    sighting: {
      url: "https://www.showcaves.com/english/fr/showcaves/Rouffignac.html",
      citation: "Showcaves.com, Grotte de Rouffignac, history timeline",
      quote: "paintings in the cave discovered by Louis-René Nougier",
      verified: true,
    },
    prior: [
      {
        url: "https://archive.spectator.co.uk/article/1st-august-1958/20/painted-cave",
        citation:
          "The Spectator, 1 August 1958, review of Nougier and Robert's own account of the cave",
        quote: "the paintings were known from the sixteenth century",
        verified: true,
      },
      {
        url: "https://www.bradshawfoundation.com/france/rouffignac/",
        citation: "Bradshaw Foundation, Rouffignac Cave",
        quote:
          "The Rouffignac cave has been known of since the fifteenth century, when clay was extracted from it.",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Rouffignac_Cave",
        citation: "Wikipedia, Rouffignac Cave",
        quote:
          "In the 19th century, the cave was known as a tourist attraction.",
        verified: true,
      },
    ],
    lead: "The cave was described in print in 1575 and was visited by tourists in the 19th century. What 1956 added was recognising the drawings as Palaeolithic.",
    strength: "strong",
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Grotte_de_Rouffignac_-_Entr%C3%A9e_-_20090924.jpg/960px-Grotte_de_Rouffignac_-_Entr%C3%A9e_-_20090924.jpg",
      width: 3888,
      height: 2592,
      alt: "Entrance of the Rouffignac cave in woodland",
      caption: "Entrance of the Rouffignac cave, Dordogne.",
      credit: "Sémhur",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Grotte_de_Rouffignac_-_Entr%C3%A9e_-_20090924.jpg",
    },
  },
  {
    slug: "gwion-gwion-rock-paintings",
    site: "the Gwion Gwion rock paintings",
    name: "Gwion Gwion rock paintings",
    place: "Kimberley, Australia",
    claimant: "Joseph Bradshaw",
    year: "1891",
    claim:
      "The Bradshaw rock paintings were discovered in the 19th century by explorer Joseph Bradshaw.",
    sighting: {
      url: "https://ebsco.com/research-starters/visual-arts/early-australians-create-bradshaw-rock-paintings",
      citation:
        "EBSCO Research Starters, Early Australians Create the Bradshaw Rock Paintings",
      quote: "Discovered in the 19th century by explorer Joseph Bradshaw",
      verified: true,
    },
    prior: [
      {
        url: "https://en.wikipedia.org/wiki/Gwion_Gwion_rock_paintings",
        citation: "Wikipedia, Gwion Gwion rock paintings",
        quote: "the Ngarinyin name for the art is Gwion Gwion",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Gwion_Gwion_rock_paintings",
        citation: "Wikipedia, Gwion Gwion rock paintings",
        quote:
          "Key traditional owners have published their own account of the meaning of the images.",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Joseph_Bradshaw_(pastoralist)",
        citation: "Wikipedia, Joseph Bradshaw (pastoralist)",
        quote:
          "unwittingly became the first European to see Gwion Gwion rock paintings",
        verified: true,
      },
    ],
    lead: "The paintings are in Ngarinyin country and carry Aboriginal names. Bradshaw, looking for grazing land in 1891, was the first European to record them.",
    strength: "moderate",
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Bradshaw_rock_paintings.jpg/960px-Bradshaw_rock_paintings.jpg",
      width: 1024,
      height: 683,
      alt: "Gwion Gwion rock paintings on a sandstone face in the Kimberley",
      caption:
        "Gwion Gwion rock paintings in the Kimberley region of Western Australia, at a site off Kalumburu Road near the King Edward River.",
      credit: "TimJN1",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Bradshaw_rock_paintings.jpg",
    },
  },
  {
    slug: "cave-of-niaux",
    exclude: ["What was discovered later was its prehistoric art"],
    site: "the Cave of Niaux",
    name: "Cave of Niaux",
    place: "Ariège, France",
    claimant: "Commander Molard",
    year: "1906",
    claim:
      "The Salon Noir gallery at Niaux was discovered by Commander Molard and his sons.",
    sighting: {
      url: "https://en.wikipedia.org/wiki/Cave_of_Niaux",
      citation: "Wikipedia, Cave of Niaux",
      quote:
        "Only after a Commander Molard and his sons had discovered the gallery of Salon Noir",
      verified: true,
    },
    prior: [
      {
        url: "https://en.wikipedia.org/wiki/Cave_of_Niaux",
        citation: "Wikipedia, Cave of Niaux",
        quote: "visited the site in 1864 and was shown some of the paintings",
        verified: true,
      },
      {
        url: "https://rockartblog.blogspot.com/2017/07/niaux-cavern-early-visitors-graffiti.html",
        citation:
          "Rock Art Blog (Institute for Archaeoesthetics), citing Aczel, The Cave and the Cathedral",
        quote:
          "a visitor to Niaux cavern in 1660 left his name on the wall in the Black Salon",
        verified: true,
      },
    ],
    lead: "Visitors signed the walls of the Salon Noir in the 1600s, and paintings were shown to a geologist in 1864. 1906 was when the art was recognised as prehistoric.",
    strength: "moderate",
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Grotte_de_Niaux_depuis_la_Vache.jpg/960px-Grotte_de_Niaux_depuis_la_Vache.jpg",
      width: 3872,
      height: 2592,
      alt: "Entrance of the Niaux cave seen from the neighbouring Vache cave",
      caption: "Entrance of the Niaux cave seen from the Vache cave, Ariège.",
      credit: "Kvardek du",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Grotte_de_Niaux_depuis_la_Vache.jpg",
    },
  },
  {
    slug: "chief-roi-mata-s-domain",
    site: "Chief Roi Mata's Domain",
    name: "Chief Roi Mata's Domain",
    place: "Shepherd Islands, Vanuatu",
    claimant: "José Garanger",
    year: "1967",
    claim:
      "Roi Mata's grave was discovered by French archaeologist José Garanger in 1967.",
    sighting: {
      url: "https://en.wikipedia.org/wiki/Chief_Roi_Mata%27s_Domain",
      citation: "Wikipedia, Chief Roi Mata's Domain",
      quote: "was discovered by French archaeologist José Garanger",
      verified: true,
    },
    prior: [
      {
        url: "https://en.wikipedia.org/wiki/Chief_Roi_Mata%27s_Domain",
        citation: "Wikipedia, Chief Roi Mata's Domain",
        quote:
          "Garanger was able to locate the grave on Eretoka island by analyzing local folklore",
        verified: true,
      },
    ],
    lead: "Garanger found the grave on Eretoka island by following local oral tradition, which had kept its location.",
    strength: "thin",
  },
  {
    slug: "ai-khanoum",
    site: "Ai Khanoum",
    name: "Ai Khanoum",
    place: "Takhar, Afghanistan",
    claimant: "King Mohammed Zahir Shah",
    year: "1961",
    claim:
      "The Hellenistic city of Ai-Khanoum was rediscovered in 1961 by Afghanistan's King Zahir Shah on a hunting trip.",
    sighting: {
      url: "https://en.wikipedia.org/wiki/Ai-Khanoum",
      citation: "Wikipedia, Ai-Khanoum",
      quote:
        "While on a hunting trip in 1961, the King of Afghanistan, Mohammed Zahir Shah, rediscovered the city.",
      verified: true,
    },
    prior: [
      {
        url: "https://en.wikipedia.org/wiki/Ai-Khanoum",
        citation: "Wikipedia, Ai-Khanoum (Modern)",
        quote:
          "He was informed by his guides of the existence of an ancient city in the area, which the natives called Babarrah.",
        verified: true,
      },
      {
        url: "https://en.wikipedia.org/wiki/Ai-Khanoum",
        citation: "Wikipedia, Ai-Khanoum (Discovery)",
        quote:
          "was on a hunting expedition when he was shown a Corinthian columnn capital which had been found at the site",
        verified: true,
      },
    ],
    lead: "Guides told the traveller John Wood about the ruined city in 1838, and local tradition held a city had stood there. In 1961 the king was shown a capital already found at the site.",
    strength: "moderate",
  },
];

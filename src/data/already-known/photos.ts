import type { Photo } from "./types";

/**
 * Photographs, all from Wikimedia Commons under a free licence, HOT-LINKED from
 * upload.wikimedia.org (same rule as Standing Waves: \`crossOrigin="anonymous"\`
 * on the <img> so Wikimedia's tracking cookie is not stored). \`credit\` and
 * \`license\` are rendered wherever the photo is: removing the line is a licence
 * breach, not a tidy-up.
 *
 * Captions say only what the file page and the record support. The Ajanta
 * photo is Cave 26 because the "Cave 10" candidate's description did not match
 * what it showed; Lascaux is a replica and says so.
 *
 * \`src\` is the 960px thumbnail; \`srcFor(photo, w)\` swaps in 500 / 1280 / 1920,
 * which are standard Wikimedia thumbnail steps (others are refused).
 */
export const PHOTOS: Record<string, Photo> = {
  "angkor-wat": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/20171126_Angkor_Wat_4712_DxO.jpg/960px-20171126_Angkor_Wat_4712_DxO.jpg",
    width: 3784,
    height: 2506,
    alt: "Angkor Wat's towers reflected in the pond in front of the west entrance",
    caption: "The western approach, across the reflecting pond.",
    credit: "Jakub Hałun",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:20171126_Angkor_Wat_4712_DxO.jpg",
  },
  "terracotta-army": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/51714-Terracota-Army.jpg/960px-51714-Terracota-Army.jpg",
    width: 3000,
    height: 1987,
    alt: "Rows of terracotta soldiers standing in an excavated pit near Xi'an",
    caption: "The excavated pits, near Xi'an.",
    credit: "xiquinhosilva",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:51714-Terracota-Army.jpg",
  },
  "cliff-palace": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Cliff_Palace-Colorado-Mesa_Verde_NP.jpg/960px-Cliff_Palace-Colorado-Mesa_Verde_NP.jpg",
    width: 4000,
    height: 2279,
    alt: "Cliff Palace: stone rooms and round towers built under a sandstone overhang, with a line of visitors in front",
    caption: "Cliff Palace, Mesa Verde National Park, built between 1190 and 1280 CE.",
    credit: "Tobi 87",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Cliff_Palace-Colorado-Mesa_Verde_NP.jpg",
  },
  "abu-simbel": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Abu_Simbel_Temple_May_30_2007.jpg/960px-Abu_Simbel_Temple_May_30_2007.jpg",
    width: 3264,
    height: 2448,
    alt: "The facade of the Great Temple at Abu Simbel: four seated colossal statues of Ramesses II cut from the rock, one broken",
    caption: "The Great Temple, as rebuilt on higher ground in the 1960s.",
    credit: "Than217",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Abu_Simbel_Temple_May_30_2007.jpg",
  },
  "espiritu-pampa": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Espiritu_Pampa_Archaeological_site_-_overgrown_house.jpg/960px-Espiritu_Pampa_Archaeological_site_-_overgrown_house.jpg",
    width: 2592,
    height: 1944,
    alt: "The moss-covered stone walls of a house at Espíritu Pampa, overgrown by forest",
    caption: "A house at Espíritu Pampa, 2007.",
    credit: "AgainErick",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Espiritu_Pampa_Archaeological_site_-_overgrown_house.jpg",
  },
  "espiritu-pampa-1911": {
    src: "https://upload.wikimedia.org/wikipedia/commons/c/c4/Hiram_Bingham_at_Espiritu_Pampa_ruins_1911.jpg",
    width: 501,
    height: 750,
    alt: "Hand-coloured 1911 photograph: Hiram Bingham standing on a stone bridge in the forest, and in front of it a second man in a hat holding a staff",
    caption: "Espíritu Pampa, 1911: Bingham on the bridge, and in front of him a man the photograph's record does not name.",
    credit: "Harry Ward Foote (Yale)",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Hiram_Bingham_at_Espiritu_Pampa_ruins_1911.jpg",
  },
  "petra": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Al_Deir_Petra.JPG/960px-Al_Deir_Petra.JPG",
    width: 6000,
    height: 4000,
    alt: "Ad Deir, the Monastery, a temple facade cut into a sandstone cliff at Petra",
    caption: "Ad Deir, the Monastery.",
    credit: "Azurfrog",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Al_Deir_Petra.JPG",
  },
  "banteay-srei": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Banteay_Srei_32a.jpg/960px-Banteay_Srei_32a.jpg",
    width: 4248,
    height: 3188,
    alt: "The central sanctuary towers of Banteay Srei, carved in pink sandstone",
    caption: "The central sanctuaries, carved in pink sandstone.",
    credit: "Olaf Tausch",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Banteay_Srei_32a.jpg",
  },
  "ajanta": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Cave_26%2C_Ajanta.jpg/960px-Cave_26%2C_Ajanta.jpg",
    width: 4100,
    height: 2662,
    alt: "The pillared interior of Cave 26 at Ajanta, a rock-cut prayer hall with a stupa at the far end",
    caption: "Cave 26, a rock-cut prayer hall.",
    credit: "Dey.sandip",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Cave_26,_Ajanta.jpg",
  },
  "great-zimbabwe": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Conical_Tower_-_Great_Enclosure_III_%2833736918448%29.jpg/960px-Conical_Tower_-_Great_Enclosure_III_%2833736918448%29.jpg",
    width: 5472,
    height: 3648,
    alt: "The conical tower inside the Great Enclosure at Great Zimbabwe, built of dry-stacked granite blocks",
    caption: "The conical tower in the Great Enclosure, which the Karanga called Mumbahuru.",
    credit: "Andrew Moore from Johannesburg, South Africa",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Conical_Tower_-_Great_Enclosure_III_(33736918448).jpg",
  },
  "lascaux": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Lascaux%2C_replica_03.JPG/960px-Lascaux%2C_replica_03.JPG",
    width: 2816,
    height: 2112,
    alt: "A replica of a Lascaux cave painting: a red horse and other animals outlined in black on pale rock",
    caption: "A replica of Lascaux paintings, in the Anthropos museum, Brno. Not the original cave.",
    credit: "HTO",
    license: "Public domain",
    licenseUrl: undefined,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Lascaux,_replica_03.JPG",
  },
  "machu-picchu": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Machu_Picchu%2C_Per%C3%BA%2C_2015-07-30%2C_DD_41.JPG/960px-Machu_Picchu%2C_Per%C3%BA%2C_2015-07-30%2C_DD_41.JPG",
    width: 5598,
    height: 4346,
    alt: "Machu Picchu's terraces and stone buildings on a ridge, with the peak of Huayna Picchu behind",
    caption: "The site, with Huayna Picchu behind: probably the name the Incas used for all of it.",
    credit: "Diego Delso",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Machu_Picchu,_Per%C3%BA,_2015-07-30,_DD_41.JPG",
  },
  "mound-builders": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Monks_Mound_-_Summer_2024.jpg/960px-Monks_Mound_-_Summer_2024.jpg",
    width: 6550,
    height: 4367,
    alt: "Monks Mound at Cahokia, a vast grass-covered earthen platform mound",
    caption: "Monks Mound, at Cahokia.",
    credit: "Skubasteve834",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Monks_Mound_-_Summer_2024.jpg",
  },
  "yang-zhifa": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Zhifa_Yang_2011.jpg/960px-Zhifa_Yang_2011.jpg",
    width: 4320,
    height: 3240,
    alt: "Yang Zhifa, an elderly man in glasses, seated at a table with his hands clasped",
    caption: "Yang Zhifa, one of the farmers who found the army, photographed in 2011.",
    credit: "Rose Abrams",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Zhifa_Yang_2011.jpg",
  },
};

export function srcFor(p: Photo, w: 500 | 960 | 1280 | 1920): string {
  return p.src.replace(/\/960px-/, `/${w}px-`);
}

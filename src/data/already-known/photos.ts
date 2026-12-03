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
  "khajuraho": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/0121821_Matangeshwar_Mahadev_Temple%2C_Khajuraho_Madhya_Pradesh_001.jpg/960px-0121821_Matangeshwar_Mahadev_Temple%2C_Khajuraho_Madhya_Pradesh_001.jpg",
    width: 1280,
    height: 960,
    alt: "A flight of stone steps up to a temple with a pyramidal spire and a saffron flag, people sitting on the steps, a larger carved temple at the right",
    caption: "The Matangeshvara temple, Khajuraho, which its Commons file page describes as an active temple of Hindu worship.",
    credit: "Ms Sarah Welch",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:0121821_Matangeshwar_Mahadev_Temple,_Khajuraho_Madhya_Pradesh_001.jpg",
  },
  "jerash": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Jerash_-_colonnaded_street.JPG/960px-Jerash_-_colonnaded_street.JPG",
    width: 3000,
    height: 1993,
    alt: "A long paved Roman street at Jerash lined on both sides with tall stone columns",
    caption: "The colonnaded street, Jerash, 2009.",
    credit: "Jim Greenhill, U.S. Army",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Jerash_-_colonnaded_street.JPG",
  },
  "jerash-modern": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Ancient_and_Modern_jerash.jpg/960px-Ancient_and_Modern_jerash.jpg",
    width: 3264,
    height: 2448,
    alt: "Ruined stone gateways and a column in the foreground, the modern town of Jerash on the slope behind",
    caption: "Ancient Jerash against the modern city.",
    credit: "ZaBanker",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Ancient_and_Modern_jerash.jpg",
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

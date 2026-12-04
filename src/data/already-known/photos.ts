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
 * what it showed.
 *
 * \`src\` is the 960px thumbnail; \`srcFor(photo, w)\` swaps in 500 / 1280 / 1920,
 * which are standard Wikimedia thumbnail steps (others are refused).
 */
export const PHOTOS: Record<string, Photo> = {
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

  "edakkal": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Edakal_prehistoric_cave_site.jpg/960px-Edakal_prehistoric_cave_site.jpg",
    width: 4032,
    height: 3024,
    alt: "Rock wall covered in scraped and incised lines: a spiral at lower right, radiating strokes, angular patterns and a face-like figure at left",
    caption: "Carvings on a granite rock face at the Edakkal site, Wayanad, February 2021.",
    credit: "Monument hunter",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Edakal_prehistoric_cave_site.jpg",
  },
  "edakkal-view": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Kerala_-_Eddekal_Caves_%2815944292016%29.jpg/960px-Kerala_-_Eddekal_Caves_%2815944292016%29.jpg",
    width: 4608,
    height: 3456,
    alt: "Forested hills and valley seen from a rocky slope, with a rounded hill on the horizon under a blue sky",
    caption: "The view from the Edakkal Caves site, Kerala, November 2014.",
    credit: "Dumphasizer",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Kerala_-_Eddekal_Caves_(15944292016).jpg",
  },

  loulan: {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/%E6%A5%BC%E5%85%B0%E5%8F%A4%E5%9F%8E_Loulan_city_China_Xinjiang_Urumqi_Welcome_you_to_tour_the_-_panoramio.jpg/960px-%E6%A5%BC%E5%85%B0%E5%8F%A4%E5%9F%8E_Loulan_city_China_Xinjiang_Urumqi_Welcome_you_to_tour_the_-_panoramio.jpg",
    width: 1600,
    height: 1200,
    alt: "Bleached, splintered timbers lying across wind-scoured sand at the Loulan site, with low earthen ruins on the skyline under a pale grey sky",
    caption: "Weathered timbers on the sand at the Loulan site, March 2005.",
    credit: "罗布泊",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:%E6%A5%BC%E5%85%B0%E5%8F%A4%E5%9F%8E_Loulan_city_China_Xinjiang_Urumqi_Welcome_you_to_tour_the_-_panoramio.jpg",
  },

  "qusayr-amra": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Qasr_Amra_in_Jordan%2C_2009.jpg/960px-Qasr_Amra_in_Jordan%2C_2009.jpg",
    width: 2790,
    height: 1515,
    alt: "A low sandstone building with three side-by-side barrel-vaulted roofs, a domed room in front and a ruined wall to the right, on flat stony desert under a blue sky",
    caption: "Qusayr 'Amra, Jordan, 2009.",
    credit: "High Contrast",
    license: "CC BY 3.0 DE",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/de/deed.en",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Qasr_Amra_in_Jordan,_2009.jpg",
  },
  "qusayr-amra-mielich": {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Alphons_Leopold_Mielich_-_Das_W%C3%BCstenschloss_Qusair_%27Amra_-_3640_-_Kunsthistorisches_Museum.jpg/960px-Alphons_Leopold_Mielich_-_Das_W%C3%BCstenschloss_Qusair_%27Amra_-_3640_-_Kunsthistorisches_Museum.jpg",
    width: 3508,
    height: 2076,
    alt: "An oil painting of a flat desert plain with low green scrub, a broken stone pillar in the foreground and a small ruin on the horizon under a pale blue sky",
    caption: "“Das Wüstenschloss Qusair 'Amra” (The Desert Castle Qusair 'Amra), an oil painting by Alphons Leopold Mielich, dated 1901 on its Commons file page.",
    credit: "Alphons Leopold Mielich (Belvedere, Vienna, via Wikimedia Commons)",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Alphons_Leopold_Mielich_-_Das_W%C3%BCstenschloss_Qusair_'Amra_-_3640_-_Kunsthistorisches_Museum.jpg",
  },
};

export function srcFor(p: Photo, w: 500 | 960 | 1280 | 1920): string {
  return p.src.replace(/\/960px-/, `/${w}px-`);
}

/**
 * Where each site is, for the map on its page. Taken from the site's English
 * Wikipedia article (its primary coordinates), which `source` names; `note`
 * says where the point is approximate. Read once on 2026-12-05.
 */
export interface SiteCoords {
  lat: number;
  lon: number;
  source: string;
  note?: string;
}

export const COORDS: Record<string, SiteCoords> = {
  "banteay-srei": { lat: 13.5989, lon: 103.9628, source: "https://en.wikipedia.org/wiki/Banteay_Srei" },
  "ajanta": { lat: 20.5533, lon: 75.7003, source: "https://en.wikipedia.org/wiki/Ajanta_Caves" },
  "cliff-palace": { lat: 37.1667, lon: -108.4728, source: "https://en.wikipedia.org/wiki/Cliff_Palace" },
  "abu-simbel": { lat: 22.3369, lon: 31.6256, source: "https://en.wikipedia.org/wiki/Abu_Simbel" },
  "espiritu-pampa": { lat: -12.904, lon: -73.203, source: "https://en.wikipedia.org/wiki/Vilcabamba%2C_Peru", note: "The coordinates on Wikipedia’s Vilcabamba article, the Inca city at Espíritu Pampa." },
  "khajuraho": { lat: 24.85, lon: 79.925, source: "https://en.wikipedia.org/wiki/Khajuraho" },
  "jerash": { lat: 32.2806, lon: 35.8972, source: "https://en.wikipedia.org/wiki/Jerash" },
  "edakkal": { lat: 11.6247, lon: 76.2358, source: "https://en.wikipedia.org/wiki/Edakkal_caves" },
  "loulan": { lat: 40.5276, lon: 89.8406, source: "https://en.wikipedia.org/wiki/Loulan" },
  "qusayr-amra": { lat: 31.8017, lon: 36.5873, source: "https://en.wikipedia.org/wiki/Qusayr_'Amra" },
  "sigiriya": { lat: 7.9569, lon: 80.7597, source: "https://en.wikipedia.org/wiki/Sigiriya" },
  "laas-geel": { lat: 9.7809, lon: 44.4436, source: "https://en.wikipedia.org/wiki/Laas_Geel" },
  "timgad": { lat: 35.4842, lon: 6.4686, source: "https://en.wikipedia.org/wiki/Timgad" },
  "spruce-tree-house": { lat: 37.1838, lon: -108.4887, source: "https://en.wikipedia.org/wiki/Mesa_Verde_National_Park", note: "Mesa Verde National Park’s coordinates, on Chapin Mesa beside Spruce Tree House; the dwelling has none of its own on Wikipedia." },
  "keet-seel": { lat: 36.6783, lon: -110.541, source: "https://en.wikipedia.org/wiki/Navajo_National_Monument", note: "Navajo National Monument’s coordinates; Keet Seel is in the monument, about 13 km away." },
  "easter-island": { lat: -27.12, lon: -109.35, source: "https://en.wikipedia.org/wiki/Easter_Island" },
  "harappa": { lat: 30.6289, lon: 72.8639, source: "https://en.wikipedia.org/wiki/Harappa" },
  "mohenjo-daro": { lat: 27.3292, lon: 68.1389, source: "https://en.wikipedia.org/wiki/Mohenjo-daro" },
  "nimrud": { lat: 36.0981, lon: 43.3289, source: "https://en.wikipedia.org/wiki/Nimrud" },
  "tutankhamun": { lat: 25.7404, lon: 32.6014, source: "https://en.wikipedia.org/wiki/Tomb_of_Tutankhamun" },
  "altamira": { lat: 43.3825, lon: -4.1203, source: "https://en.wikipedia.org/wiki/Cave_of_Altamira" },
  "catalhoyuk": { lat: 37.6667, lon: 32.8281, source: "https://en.wikipedia.org/wiki/%C3%87atalh%C3%B6y%C3%BCk" },
  "hattusa": { lat: 40.0197, lon: 34.6153, source: "https://en.wikipedia.org/wiki/Hattusa" },
  "bagh": { lat: 22.3227, lon: 74.8062, source: "https://en.wikipedia.org/wiki/Bagh_Caves" },
  "bhimbetka": { lat: 22.9384, lon: 77.6131, source: "https://en.wikipedia.org/wiki/Bhimbetka_rock_shelters" },
  "sanchi": { lat: 23.4792, lon: 77.7397, source: "https://en.wikipedia.org/wiki/Sanchi_Stupa" },
  "calakmul": { lat: 18.1054, lon: -89.8108, source: "https://en.wikipedia.org/wiki/Calakmul" },
  "bonampak": { lat: 16.704, lon: -91.065, source: "https://en.wikipedia.org/wiki/Bonampak" },
  "ban-chiang": { lat: 17.4069, lon: 103.2414, source: "https://en.wikipedia.org/wiki/Ban_Chiang" },
  "my-son": { lat: 15.7667, lon: 108.1167, source: "https://en.wikipedia.org/wiki/M%E1%BB%B9_S%C6%A1n_Sanctuary" },
  "borobudur": { lat: -7.608, lon: 110.204, source: "https://en.wikipedia.org/wiki/Borobudur" },
  "sipan": { lat: -6.8014, lon: -79.6022, source: "https://en.wikipedia.org/wiki/Huaca_Rajada" },
  "dura-europos": { lat: 34.747, lon: 40.73, source: "https://en.wikipedia.org/wiki/Dura-Europos" },
  "abu-mena": { lat: 30.841, lon: 29.6635, source: "https://en.wikipedia.org/wiki/Abu_Mena" },
  "el-mirador": { lat: 17.755, lon: -89.9206, source: "https://en.wikipedia.org/wiki/El_Mirador" },
  "nemrut": { lat: 37.9806, lon: 38.7408, source: "https://en.wikipedia.org/wiki/Mount_Nemrut" },
};

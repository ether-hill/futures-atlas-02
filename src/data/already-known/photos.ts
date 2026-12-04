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

  "sigiriya": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Sigiriya_rock_from_a_distance.jpg/960px-Sigiriya_rock_from_a_distance.jpg",
    "width": 4000,
    "height": 3000,
    "alt": "A tall pale rock with a flat, tree-covered top rising above forest, seen across open grass under a blue sky",
    "caption": "Sigiriya rock seen from a distance across open ground.",
    "credit": "Yourusernamewillbepublic2",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sigiriya_rock_from_a_distance.jpg"
  },

  "laas-geel": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Laas_Geel%2C_2024.jpg/960px-Laas_Geel%2C_2024.jpg",
    "width": 7952,
    "height": 5304,
    "alt": "The curved underside of a granite overhang covered in faded painted figures in red, white and grey, including animals with long curved horns",
    "caption": "Rock paintings at Laas Geel, Somaliland (Commons file dated 2024).",
    "credit": "Mheidegger",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Laas_Geel,_2024.jpg"
  },

  "timgad": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Timgad_%2815847441606%29.jpg/960px-Timgad_%2815847441606%29.jpg",
    "width": 4725,
    "height": 3140,
    "alt": "A paved Roman street lined with broken stone columns leading to a standing triple-arched gateway under a blue sky with distant hills",
    "caption": "A paved street and the triumphal arch at Timgad, Algeria.",
    "credit": "Dan Sloan",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Timgad_(15847441606).jpg"
  },

  "spruce-tree-house": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Spruce_Tree_House_from_Spruce_Tree_Point%2C_Mesa_Verde_National_Park%2C_Mancos%2C_CO_-_28221009938.jpg/960px-Spruce_Tree_House_from_Spruce_Tree_Point%2C_Mesa_Verde_National_Park%2C_Mancos%2C_CO_-_28221009938.jpg",
    "width": 3264,
    "height": 2448,
    "alt": "A cliff dwelling of small stone rooms and towers tucked under a wide sandstone overhang, seen across a wooded canyon from the rim",
    "caption": "Spruce Tree House seen from Spruce Tree Point, Mesa Verde National Park, Colorado.",
    "credit": "w_lemay",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Spruce_Tree_House_from_Spruce_Tree_Point,_Mesa_Verde_National_Park,_Mancos,_CO_-_28221009938.jpg"
  },

  "keet-seel": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Keet_Seel_Village.jpg/960px-Keet_Seel_Village.jpg",
    "width": 4038,
    "height": 2692,
    "alt": "A huge red sandstone alcove with a long low row of stone rooms along its foot, blue sky above and shrubs on the slope below",
    "caption": "The Keet Seel ruin within Navajo National Monument, Arizona.",
    "credit": "PatrickRapps",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Keet_Seel_Village.jpg"
  },

  "easter-island": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Ahu_Tongariki.jpg/960px-Ahu_Tongariki.jpg",
    "width": 3008,
    "height": 2000,
    "alt": "Six weathered stone moai standing in a row on a stone platform against a blue sky with clouds, one wearing a red stone topknot, with round beach stones in the foreground",
    "caption": "Six of the fifteen moai of Ahu Tongariki, Easter Island.",
    "credit": "Rivi",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ahu_Tongariki.jpg"
  },

  "harappa": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Harappa_Ruins_-_VI_-_Mounds.jpg/960px-Harappa_Ruins_-_VI_-_Mounds.jpg",
    "width": 3072,
    "height": 1729,
    "alt": "Excavated low brick walls and foundations in a pale sandy hollow, with a high bank of earth behind them and trees on the horizon",
    "caption": "Excavated brick structures and mounds at Harappa, Punjab, Pakistan, photographed 11 September 2014.",
    "credit": "Hassan Nasir",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Harappa_Ruins_-_VI_-_Mounds.jpg"
  },

  "mohenjo-daro": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Mohenjodaro_-_view_of_the_stupa_mound.JPG/960px-Mohenjodaro_-_view_of_the_stupa_mound.JPG",
    "width": 3648,
    "height": 2736,
    "alt": "Brick walls and foundations of excavated streets in the foreground, rising to a mound at the back crowned by a round brick drum, under a hazy sky",
    "caption": "The ruins of Mohenjo-daro with the Buddhist stupa on the citadel mound in the background, March 2014.",
    "credit": "Saqib Qayyum",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mohenjodaro_-_view_of_the_stupa_mound.JPG"
  },

  "nimrud": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Iraq%3B_Nimrud_-_Assyria%2C_Lamassu%27s_Guarding_Palace_Entrance.jpg",
    "width": 792,
    "height": 510,
    "alt": "A winged human-headed bull in profile on the right, and two standing figures in relief flanking a doorway with a modern concrete arch, at an excavated palace entrance",
    "caption": "Lamassu guardian figures at the North-West Palace of Ashurnasirpal II, Nimrud, photographed 8 August 2007, before the site's destruction in 2015.",
    "credit": "M.chohan",
    "license": "Public domain",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Iraq;_Nimrud_-_Assyria,_Lamassu's_Guarding_Palace_Entrance.jpg"
  },

  "nimrud-bull": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/5/5e/Procession_of_the_bull_beneath_the_mound_of_Nimrud.jpeg",
    "width": 909,
    "height": 438,
    "alt": "Lithograph: a crowd of workmen hauling a large sculpture on a wheeled cart across a plain, with a steep mound behind them and robed onlookers in the foreground",
    "caption": "\"Procession of the bull beneath the mound of Nimrud\": frontispiece of Layard's Nineveh and its Remains, 1849, showing the transport of a lamassu.",
    "credit": "Austen Henry Layard (frontispiece, 1849); uploaded to Commons by User:oncenawhile",
    "license": "Public domain",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Procession_of_the_bull_beneath_the_mound_of_Nimrud.jpeg"
  },

  "tutankhamun": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Tourists_outside_Tutankhamun%27s_tomb%2C_February_1923.jpg/960px-Tourists_outside_Tutankhamun%27s_tomb%2C_February_1923.jpg",
    "width": 3072,
    "height": 2306,
    "alt": "Crowds of men and women in hats and fezzes stand along a dry-stone retaining wall around a pit, with a tent behind them and a few people seated on chairs in the pit",
    "caption": "Visitors around the retaining wall of the pit holding the entrance to KV62 in late February 1923, when the tomb was first opened for public viewing. From a May 1923 National Geographic article.",
    "credit": "Maynard Owen Williams, National Geographic, May 1923",
    "license": "Public domain",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tourists_outside_Tutankhamun%27s_tomb,_February_1923.jpg"
  },

  "altamira": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Entrada_cueva_altamira.jpg/960px-Entrada_cueva_altamira.jpg",
    "width": 1200,
    "height": 900,
    "alt": "A grassy slope with young trees in the foreground and a stand of taller trees and bushes behind, with a farmhouse roof at the right",
    "caption": "The grounds at Altamira, Cantabria, August 2009. The file description says the cave entrance lies among the trees and bushes in the background.",
    "credit": "jofial",
    "license": "CC BY-SA 2.5",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Entrada_cueva_altamira.jpg"
  },

  "catalhoyuk": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/%C3%87atalh%C3%B6y%C3%BCk%2C_7400_BC%2C_Konya%2C_Turkey_-_UNESCO_World_Heritage_Site%2C_08.jpg/960px-%C3%87atalh%C3%B6y%C3%BCk%2C_7400_BC%2C_Konya%2C_Turkey_-_UNESCO_World_Heritage_Site%2C_08.jpg",
    "width": 3648,
    "height": 1680,
    "alt": "Excavated mud-brick walls and rooms seen from above, under a pale steel-framed roof, with a group of visitors standing on a walkway at the back",
    "caption": "Excavated mud-brick buildings at Çatalhöyük under the site's protective roof, November 2019.",
    "credit": "Murat Özsoy 1958",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Çatalhöyük,_7400_BC,_Konya,_Turkey_-_UNESCO_World_Heritage_Site,_08.jpg"
  },

  "hattusa": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Reconstructed_City_Wall%2C_Hattusa%2C_Bo%C4%9Fazkale%2C_%C3%87orum%2C_Turkey_01.jpg/960px-Reconstructed_City_Wall%2C_Hattusa%2C_Bo%C4%9Fazkale%2C_%C3%87orum%2C_Turkey_01.jpg",
    "width": 3648,
    "height": 2736,
    "alt": "A reconstructed mud-brick city wall with battlements and two towers on a grassy rise, a gravel road in front and a signpost pointing to Yazılıkaya and Boğazkale",
    "caption": "The reconstructed section of the Hittite city wall at Hattusa, with a signpost to Yazılıkaya and Boğazkale in front, March 2013.",
    "credit": "Murat Özsoy 1958",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Reconstructed_City_Wall,_Hattusa,_Boğazkale,_Çorum,_Turkey_01.jpg"
  },

  "bagh": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Bagh_caves_from_outside.jpg/960px-Bagh_caves_from_outside.jpg",
    "width": 6016,
    "height": 4016,
    "alt": "A long red sandstone cliff overhang above a row of rock-cut cave fronts, with square doorways, a window, carved pilasters and low rock-cut blocks on the ground in front",
    "caption": "The rock-cut cave fronts at Bagh, Dhar district, Madhya Pradesh.",
    "credit": "Abhinandan Shukla",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bagh_caves_from_outside.jpg"
  },

  "bhimbetka": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Bhimbetka_rock_caves.jpg/960px-Bhimbetka_rock_caves.jpg",
    "width": 3968,
    "height": 2976,
    "alt": "Black and white view from inside a sandstone rock shelter, with smooth overhanging walls either side and a person silhouetted at the opening against trees",
    "caption": "A sandstone rock shelter at the Bhimbetka site, Raisen district, Madhya Pradesh.",
    "credit": "Nupur",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bhimbetka_rock_caves.jpg"
  },

  "sanchi": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Stupa_1%2C_Sanchi_02.jpg/960px-Stupa_1%2C_Sanchi_02.jpg",
    "width": 4953,
    "height": 3302,
    "alt": "A large rounded brick-and-stone dome with a railed square platform and parasol finial on top, seen through the carved crossbars of a gateway, with a paved path in front and a tree to the left",
    "caption": "Stupa 1 (the Great Stupa) at Sanchi, seen through its west gateway, as restored in the early 20th century.",
    "credit": "Bernard Gagnon",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Stupa_1,_Sanchi_02.jpg"
  },

  "calakmul": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Calakmul%2C_Structure_II_%2814386305393%29.jpg/960px-Calakmul%2C_Structure_II_%2814386305393%29.jpg",
    "width": 5184,
    "height": 3456,
    "alt": "A tall stepped stone pyramid under a pale sky, with a row of stone stelae at its foot and trees to either side",
    "caption": "Structure II at Calakmul, Campeche, May 2013.",
    "credit": "Arian Zwegers",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Calakmul,_Structure_II_(14386305393).jpg"
  },

  "bonampak": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Bonampak_2009_02.jpg/960px-Bonampak_2009_02.jpg",
    "width": 2048,
    "height": 1536,
    "alt": "Moss-covered stone steps in the foreground, a carved stela on a platform and a thatched shelter beyond, among tall forest",
    "caption": "Steps, a stela and a thatched shelter at the Bonampak ruins, Chiapas, July 2009.",
    "credit": "Joaquin Bravo Contreras",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bonampak_2009_02.jpg"
  },

  "ban-chiang": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Ban_Chiang_excavations.jpg/960px-Ban_Chiang_excavations.jpg",
    "width": 2362,
    "height": 1257,
    "alt": "Painted red-on-buff pots of several shapes standing and lying on raised blocks of earth in an excavation pit, some broken, with spiral designs visible on the nearest jars",
    "caption": "Painted pottery in an excavation pit at the Ban Chiang archaeological site, Udon Thani, Thailand, April 2009.",
    "credit": "Steve from Bangkok, Thailand",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ban_Chiang_excavations.jpg"
  },

  "my-son": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/My_Son_Sanctuary_-_MySon10260.jpg/960px-My_Son_Sanctuary_-_MySon10260.jpg",
    "width": 4765,
    "height": 3408,
    "alt": "Ruined brick Cham temple towers with weathered upper tiers, green vegetation growing from the walls, set against a forested mountain under cloud",
    "caption": "Ruined Cham temple towers of Group B at My Son Sanctuary beneath Hon Quap mountain.",
    "credit": "lumoplank",
    "license": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:My_Son_Sanctuary_-_MySon10260.jpg"
  },

  "my-son-stele": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Ancient_Writings_%28148483745%29.jpeg/960px-Ancient_Writings_%28148483745%29.jpeg",
    "width": 2048,
    "height": 1365,
    "alt": "The rounded top of a dark stone stele covered in lines of carved Cham script, with trees and visitors blurred behind",
    "caption": "A stele with a Cham inscription at Mỹ Sơn. The Commons file page places it at My Son and in the category of Cham inscriptions in Vietnam; it does not say which stele.",
    "credit": "Alexandre Ultré",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ancient_Writings_(148483745).jpeg"
  },

  "borobudur": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Borobudur-Nothwest-view.jpg/960px-Borobudur-Nothwest-view.jpg",
    "width": 2816,
    "height": 1108,
    "alt": "Wide view of the stepped stone monument of Borobudur from the northwest, with its terraces and bell-shaped stupas, a central dome on top, visitors on the lawn and trees at either side under a blue sky",
    "caption": "Borobudur temple viewed from the northwest plateau, Central Java.",
    "credit": "Gunawan Kartapranata",
    "license": "Public domain",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Borobudur-Nothwest-view.jpg"
  },

  "sipan": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Site_of_Huaca_Rajada.jpg/960px-Site_of_Huaca_Rajada.jpg",
    "width": 5184,
    "height": 3456,
    "alt": "A low adobe mound under a lattice of pale canopies on a sandy plain, with two thorny trees and a marked-off pit in the foreground",
    "caption": "The Huaca Rajada mound complex near Sipán, Peru, with the protective canopies over the excavated platform.",
    "credit": "Bernard Gagnon",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Site_of_Huaca_Rajada.jpg"
  },

  "dura-europos": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Dura_Europos_Panorama_-_GAR_-_1-01.jpg/960px-Dura_Europos_Panorama_-_GAR_-_1-01.jpg",
    "width": 2272,
    "height": 1704,
    "alt": "Low ruined mud-brick and stone walls of excavated houses on a bluff, with the Euphrates and a green floodplain with villages beyond, under a hazy sky",
    "caption": "General view of the excavated ruins of Dura-Europos above the Euphrates, in 2006.",
    "credit": "Ilario Di Nardo",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dura_Europos_Panorama_-_GAR_-_1-01.jpg"
  },

  "abu-mena": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Landscape_at_Abu_Mena_%28I%29.jpg/960px-Landscape_at_Abu_Mena_%28I%29.jpg",
    "width": 3296,
    "height": 2472,
    "alt": "Low stone foundations of excavated ruins in dry reed grass on a flat desert plain, with a dirt road in the foreground and the towers of a modern church among trees on the horizon",
    "caption": "Excavated foundations on the plain at Abu Mena, with the modern church complex on the horizon.",
    "credit": "isawnyu (Institute for the Study of the Ancient World)",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Landscape_at_Abu_Mena_(I).jpg"
  },

  "el-mirador": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Guatemala_1828_-_La_Danta_at_the_Mayan_site_of_El_Mirador_%284272305705%29.jpg/960px-Guatemala_1828_-_La_Danta_at_the_Mayan_site_of_El_Mirador_%284272305705%29.jpg",
    "width": 4288,
    "height": 2848,
    "alt": "The stepped stone summit of a large pyramid rising above an unbroken green forest canopy, with a flat forested horizon behind",
    "caption": "The top of La Danta, the great pyramid at El Mirador, standing above the forest canopy.",
    "credit": "Dennis G. Jarvis",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Guatemala_1828_-_La_Danta_at_the_Mayan_site_of_El_Mirador_(4272305705).jpg"
  },

  "nemrut": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Nemrut_Mountain_Peak.JPG/960px-Nemrut_Mountain_Peak.JPG",
    "width": 6133,
    "height": 2229,
    "alt": "A broad conical mound of grey-brown stone chippings rising against a blue sky, with a terrace of statue bases and fallen heads at its left foot and rocky ground in front",
    "caption": "The artificial summit mound of Nemrut Dağı, with the east-facing row of statues at left, shortly before sunset, August 2009.",
    "credit": "Bjørn Christian Tørrissen",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nemrut_Mountain_Peak.JPG"
  },
};

export function srcFor(p: Photo, w: 500 | 960 | 1280 | 1920): string {
  return p.src.replace(/\/960px-/, `/${w}px-`);
}

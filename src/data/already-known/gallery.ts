import type { Photo } from "./types";

/**
 * Extra photographs for a register page's "Evidence it was already known"
 * and "What complicates our account" sections. Wikimedia Commons, freely
 * licensed, hot-linked like every other photo here; each was looked at, so
 * `alt` describes what is visible, and `caption` claims only what the file
 * page supports. `illustrates` names the line it goes with (the opening
 * words of that evidence or complication line). Gathered 2026-12-05.
 */
export interface GalleryPhoto extends Photo {
  illustrates: string;
}

export const GALLERY: Record<string, { evidence: GalleryPhoto[]; complications: GalleryPhoto[] }> = {
  "abu-mena": {
    "evidence": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Ampulla_%28Flask%29_of_Saint_Menas_MET_sf27-94-27s1.jpeg/960px-Ampulla_%28Flask%29_of_Saint_Menas_MET_sf27-94-27s1.jpeg",
        "width": 1752,
        "height": 2044,
        "alt": "A two-handled clay pilgrim flask with a round body stamped with a standing figure, arms outstretched, between two animals, ringed by a border of dots.",
        "caption": "Pilgrim flask (ampulla) of Saint Menas, late 6th to mid 8th century, in the Metropolitan Museum of Art. Not the flask Kaufmann was given; it shows the kind of object the line describes.",
        "credit": "The Metropolitan Museum of Art",
        "license": "CC0",
        "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ampulla_(Flask)_of_Saint_Menas_MET_sf27-94-27s1.jpeg",
        "illustrates": "Kaufmann's party reached the ruins on 7 July"
      }
    ],
    "complications": []
  },
  "abu-simbel": {
    "evidence": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Colossal_statues_excavated_at_Abu_Simbel%2C_seen_from_the_Nile_Wellcome_V0049352.jpg/960px-Colossal_statues_excavated_at_Abu_Simbel%2C_seen_from_the_Nile_Wellcome_V0049352.jpg",
        "width": 3141,
        "height": 2258,
        "alt": "Sepia lithograph of the Abu Simbel temple facades cut into sandstone cliffs, with a long sand drift sloping down between them to the Nile, where a sailing boat lies.",
        "caption": "Coloured lithograph by Louis Haghe after David Roberts, 1849: the colossal statues at Abu Simbel, with the sand drift covering part of the facade.",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Colossal_statues_excavated_at_Abu_Simbel,_seen_from_the_Nile_Wellcome_V0049352.jpg",
        "illustrates": "The temple he describes as in use was the small temple",
        "credit": "Louis Haghe after David Roberts, Wellcome Collection"
      }
    ],
    "complications": []
  },
  "ajanta": {
    "evidence": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/%2APlate_3%2A_%3D%3D_Ajunta--_Interior_of_Chaitya_Cave%2C_No._10.jpg/960px-%2APlate_3%2A_%3D%3D_Ajunta--_Interior_of_Chaitya_Cave%2C_No._10.jpg",
        "width": 1086,
        "height": 774,
        "alt": "Hand-tinted lithograph of the interior of a rock-cut Buddhist hall with a domed stupa at the far end, fallen columns on the floor and a few robed figures.",
        "caption": "Interior of Chaitya Cave No. 10 at Ajanta, from James Fergusson's Illustrations of the Rock-Cut Temples of India (1845); the cave Smith entered.",
        "credit": "James Fergusson",
        "license": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:%2APlate_3%2A_%3D%3D_Ajunta--_Interior_of_Chaitya_Cave,_No._10.jpg",
        "illustrates": "The Archaeological Survey of India's own account says"
      }
    ],
    "complications": []
  },
  "altamira": {
    "evidence": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Entrada_a_la_cueva_de_Altamira%2C_Santillana_del_Mar.jpg/960px-Entrada_a_la_cueva_de_Altamira%2C_Santillana_del_Mar.jpg",
        "width": 4032,
        "height": 2268,
        "alt": "A grassy hollow in a green field with a small dark opening at the far end among bushes and trees, a farmhouse roof at right.",
        "caption": "The entrance to the Altamira cave, Santillana del Mar, as photographed in recent years.",
        "credit": "Alonso de Mendoza",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Entrada_a_la_cueva_de_Altamira,_Santillana_del_Mar.jpg",
        "illustrates": "The English and Spanish encyclopaedias both give"
      }
    ],
    "complications": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/7_Dibujo_del_techo_de_Pol%C3%ADcromos_publicado_por_Marcelino_Sanz_de_Sautuola.jpg/960px-7_Dibujo_del_techo_de_Pol%C3%ADcromos_publicado_por_Marcelino_Sanz_de_Sautuola.jpg",
        "width": 2362,
        "height": 1433,
        "alt": "Lithograph plate headed 'Objetos prehistóricos en la provincia de Santander, Lámina 3a': bison and other animals across a cracked cave ceiling, captioned 'Pinturas en la bóveda de una cueva en el Ayuntamiento de Santillana de la Mar'.",
        "caption": "Drawing of the polychrome ceiling published by Marcelino Sanz de Sautuola in 1880 (photograph by the Museo de Altamira).",
        "credit": "Marcelino Sanz de Sautuola; photograph by the Museo de Altamira",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:7_Dibujo_del_techo_de_Pol%C3%ADcromos_publicado_por_Marcelino_Sanz_de_Sautuola.jpg",
        "illustrates": "For the paintings, the claim holds, as far as"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/M-cueva-altamiran-monumento-marcelino-sanz-abril-2021.jpg/960px-M-cueva-altamiran-monumento-marcelino-sanz-abril-2021.jpg",
        "width": 1258,
        "height": 1900,
        "alt": "Bronze relief on a stone plinth showing a standing bearded man above a girl in boots; the plaque below reads 'A D. Marcelino Sanz de Sautuola, descubridor en Altamira (1879) de una de las primeras obras de arte de la humanidad'.",
        "caption": "Monument near the cave to the discoverers of Altamira, Marcelino Sanz de Sautuola and his daughter María (sculptor Julio López Hernández, 1999), Santillana del Mar.",
        "credit": "MottaW",
        "license": "CC0",
        "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:M-cueva-altamiran-monumento-marcelino-sanz-abril-2021.jpg",
        "illustrates": "Who saw the paintings first is also in"
      }
    ]
  },
  "ban-chiang": {
    "evidence": [],
    "complications": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Pots_and_sherds_Steve_took_back_to_Bangkok.jpg/960px-Pots_and_sherds_Steve_took_back_to_Bangkok.jpg",
        "width": 2873,
        "height": 1922,
        "alt": "Colour slide of a wooden table with a broken pot decorated in red concentric swirls, a small pedestal cup, and two painted sherds with red line patterns.",
        "caption": "Pottery sherds from Ban Chiang, Thailand, that Stephen B. Young discovered in 1966 (Commons file title: pots and sherds Steve took back to Bangkok).",
        "credit": "Barondare",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pots_and_sherds_Steve_took_back_to_Bangkok.jpg",
        "illustrates": "Young did the part that mattered. In"
      }
    ]
  },
  "bonampak": {
    "evidence": [],
    "complications": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Reproduction_of_Bonampak_murals_%28center%29_1.JPG/960px-Reproduction_of_Bonampak_murals_%28center%29_1.JPG",
        "width": 2736,
        "height": 3648,
        "alt": "Full-colour painted reproduction of part of the Bonampak battle mural: warriors in jaguar-pelt headdresses with spears, and captives, on a blue ground, in two registers.",
        "caption": "Reproduction of Maya frescoes from Bonampak, Museo Nacional de Antropologia, Mexico City (2009).",
        "credit": "El Comandante",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Reproduction_of_Bonampak_murals_(center)_1.JPG",
        "illustrates": "The outsiders did real work. Frey told INAH"
      }
    ]
  },
  "calakmul": {
    "evidence": [],
    "complications": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/b/be/Stellae_at_base_of_Estructura_II_-_Calakmul.jpg",
        "width": 960,
        "height": 1280,
        "alt": "Several tall weathered stone stelae standing in a row on a plaza at the foot of a stepped pyramid, with forest behind.",
        "caption": "Stelae at the base of Structure II, Calakmul.",
        "credit": "CHeitz",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Stellae_at_base_of_Estructura_II_-_Calakmul.jpg",
        "illustrates": "Lundell did real work and the record does"
      }
    ]
  },
  "catalhoyuk": {
    "evidence": [],
    "complications": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/%C3%87atalh%C3%B6y%C3%BCk_with_surroundings..jpg/960px-%C3%87atalh%C3%B6y%C3%BCk_with_surroundings..jpg",
        "width": 1799,
        "height": 1199,
        "alt": "Excavated mud-brick walls and rooms on the mound top, with flat farmland stretching to the horizon behind and a few people at the upper right.",
        "caption": "Çatalhöyük at the time of the first excavations, with the surrounding plain.",
        "credit": "Omar Hoftun",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:%C3%87atalh%C3%B6y%C3%BCk_with_surroundings..jpg",
        "illustrates": "What Mellaart and his two colleagues did is"
      }
    ]
  },
  "cliff-palace": {
    "evidence": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Mesa_Verde_-_Cliff_Palace_in_1891.jpg/960px-Mesa_Verde_-_Cliff_Palace_in_1891.jpg",
        "width": 2126,
        "height": 1543,
        "alt": "Black-and-white photograph of Cliff Palace under its large sandstone overhang, with the ruined walls and towers half-buried in fallen rubble.",
        "caption": "Cliff Palace photographed by Gustaf Nordenskiöld in 1891, the year he excavated in the park.",
        "credit": "Gustaf Nordenskiöld",
        "license": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mesa_Verde_-_Cliff_Palace_in_1891.jpg",
        "illustrates": "Gustaf Nordenskiöld, hosted by the Wetherills, excavated"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Capt._John_Moss_and_Ernest_Ingersoll_in_the_Canyon_of_the_Mancos%2C_Colorado_LCCN95514168.jpg/960px-Capt._John_Moss_and_Ernest_Ingersoll_in_the_Canyon_of_the_Mancos%2C_Colorado_LCCN95514168.jpg",
        "width": 1024,
        "height": 813,
        "alt": "Old photograph of a two-storey masonry cliff dwelling tucked under an overhang, with one man standing and another seated and writing in front of it.",
        "caption": "William Henry Jackson's 1874 photograph of Capt. John Moss and Ernest Ingersoll at a cliff ruin in the Canyon of the Mancos.",
        "credit": "Jackson, William Henry, 1843-1942, photographer",
        "license": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Capt._John_Moss_and_Ernest_Ingersoll_in_the_Canyon_of_the_Mancos,_Colorado_LCCN95514168.jpg",
        "illustrates": "Other people had been guided into the Mesa Verde"
      }
    ],
    "complications": []
  },
  "dura-europos": {
    "evidence": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Wolfe_Expedition%2C_Dura_Europos%2C_Palmyra_Gate.jpg/960px-Wolfe_Expedition%2C_Dura_Europos%2C_Palmyra_Gate.jpg",
        "width": 1024,
        "height": 626,
        "alt": "Sepia photograph of a ruined mud-brick gateway with an arched opening, and a rider on a white horse at its foot, on open ground.",
        "caption": "The Palmyrene Gate at Dura-Europos, photographed in 1885 by John Henry Haynes on the Wolfe Expedition (Cornell University Library stamp).",
        "credit": "John Henry Haynes",
        "license": "CC0",
        "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Wolfe_Expedition,_Dura_Europos,_Palmyra_Gate.jpg",
        "illustrates": "Gertrude Bell passed it in 1909 and"
      }
    ],
    "complications": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Cumont_-_Fouilles_Plate_XLIX.jpg/960px-Cumont_-_Fouilles_Plate_XLIX.jpg",
        "width": 3227,
        "height": 2687,
        "alt": "Black-and-white line drawing of a painted wall in registers: a row of small figures with a Greek alphabet strip below, and larger scenes of standing figures and soldiers, captioned in French.",
        "caption": "Drawing published by Franz Cumont (Fouilles de Doura-Europos, 1926) of the north wall of the pronaos of the Temple of Bel at Dura-Europos, with the fresco of Julius Terentius making a sacrifice. Plate XLIX.",
        "credit": "Franz Cumont",
        "license": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Cumont_-_Fouilles_Plate_XLIX.jpg",
        "illustrates": "What the soldiers found was genuinely new. The"
      }
    ]
  },
  "easter-island": {
    "evidence": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Hodges_easter-island.jpg/960px-Hodges_easter-island.jpg",
        "width": 960,
        "height": 590,
        "alt": "Painting of Easter Island under a stormy sky: four tall standing stone figures, three with red topknots, on a stone platform beside a skull and bones, and a row of more figures along the shore in the distance.",
        "caption": "William Hodges, painting of Easter Island monuments, between 1774 and 1777, from Cook's second voyage, 52 years after Roggeveen. The stone images in the line are the same kind of object; Hodges did not see what Roggeveen saw.",
        "credit": "William Hodges",
        "license": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hodges_easter-island.jpg",
        "illustrates": "The journal notes that before certain tall"
      }
    ],
    "complications": []
  },
  "edakkal": {
    "evidence": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Edakkal_Caves_-_Petroglyphs_-_9.jpg/960px-Edakkal_Caves_-_Petroglyphs_-_9.jpg",
        "width": 4764,
        "height": 2496,
        "alt": "Carved marks and figures on a weathered rock wall, with rows of small signs that look like lettering.",
        "caption": "Petroglyphs carved on a wall in the Edakkal Caves, Wayanad, Kerala.",
        "credit": "Ingo Mehling",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Edakkal_Caves_-_Petroglyphs_-_9.jpg",
        "illustrates": "The site carries its own writing."
      }
    ],
    "complications": []
  },
  "hattusa": {
    "evidence": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/YazilikayaTexier3.jpg/960px-YazilikayaTexier3.jpg",
        "width": 2097,
        "height": 1337,
        "alt": "Engraved plate of rock-cut figures in two rows: a file of men in pointed caps striding in step above, and robed figures in tall caps below. Plate caption: 'Bas-reliefs taillés dans le roc à Pterium'.",
        "caption": "Reliefs of the Hittite sanctuary of Yazılıkaya near Hattusa, drawing by Charles Texier (plate from his Asie Mineure, labelled 'Pterium').",
        "credit": "Charles Texier",
        "license": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:YazilikayaTexier3.jpg",
        "illustrates": "Of Yazılıkaya, Texier writes that he learned"
      }
    ],
    "complications": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/YazilikayaTexier2.jpg/960px-YazilikayaTexier2.jpg",
        "width": 2060,
        "height": 1376,
        "alt": "Engraved plate with three relief panels: a winged goddess in a pointed cap, a robed figure carrying a winged-sun standard, and two smaller figures with crowns. Caption: 'Bas-reliefs taillés dans le roc à Pterium'.",
        "caption": "Reliefs from Yazılıkaya near Hattusa, drawing by Charles Texier; the plate is captioned 'Pterium', the name Texier gave the ruins.",
        "credit": "Charles Texier",
        "license": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:YazilikayaTexier2.jpg",
        "illustrates": "Texier did not know what he had found."
      }
    ]
  },
  "jerash": {
    "evidence": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/1822_Burckhardt_map_of_Jerash.jpg/960px-1822_Burckhardt_map_of_Jerash.jpg",
        "width": 2598,
        "height": 3690,
        "alt": "Engraved plan of the ruins of Djerash, showing the town walls, the colonnaded street, the river running through, and marked buildings.",
        "caption": "Plan of the Ruins of Djerash drawn by J. L. Burckhardt, from his Travels in Syria and the Holy Land, published 1822.",
        "credit": "Johann Ludwig Burckhardt",
        "license": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:1822_Burckhardt_map_of_Jerash.jpg",
        "illustrates": "Burckhardt, six years later, set out for Djerash"
      }
    ],
    "complications": []
  },
  "keet-seel": {
    "evidence": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Navajo_National_Monument_hogan.jpg/960px-Navajo_National_Monument_hogan.jpg",
        "width": 960,
        "height": 720,
        "alt": "An earth-covered log hogan with a dark doorway, seen from the front on red ground among juniper and sage.",
        "caption": "Hogan at Navajo National Monument, northern Arizona (Commons description), photographed 2017. A modern view of a Navajo dwelling form; it is not evidence of who lived near Keet Seel before 1895.",
        "credit": "Burley Packwood",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Navajo_National_Monument_hogan.jpg",
        "illustrates": "The park service's administrative history says that"
      }
    ],
    "complications": []
  },
  "khajuraho": {
    "evidence": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Khajuraho%3B_Annual_Report_of_the_Archaeological_Survey_of_India_Vol_10_Plate_VIII_%28page_157_crop%29.jpg/960px-Khajuraho%3B_Annual_Report_of_the_Archaeological_Survey_of_India_Vol_10_Plate_VIII_%28page_157_crop%29.jpg",
        "width": 1364,
        "height": 2160,
        "alt": "Printed architectural plan of the Ghantai Jain temple above and the temple of Jinanath below, with scale bars in feet.",
        "caption": "Plan of the Ghantai temple from Alexander Cunningham's Archaeological Survey of India report, vol. 10 (tours of 1874-77).",
        "credit": "Alexander Cunningham",
        "license": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Khajuraho;_Annual_Report_of_the_Archaeological_Survey_of_India_Vol_10_Plate_VIII_(page_157_crop).jpg",
        "illustrates": "Cunningham writes that he could not clear the interior"
      }
    ],
    "complications": []
  },
  "loulan": {
    "evidence": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Loulan_kharosthi_document.jpg/960px-Loulan_kharosthi_document.jpg",
        "width": 1403,
        "height": 481,
        "alt": "Photograph of a narrow wooden tablet covered in lines of cursive Kharosthi script.",
        "caption": "A wooden Kharosthi document found at Loulan by Aurel Stein (L.A. VI ii 0234). Hedin's own finds were Kharosthi and Chinese documents of the same site.",
        "credit": "Unknown authorUnknown author Vasudeva?",
        "license": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Loulan_kharosthi_document.jpg",
        "illustrates": "The documents Hedin's party dug up named the place"
      }
    ],
    "complications": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/The_Ruins_of_Lou-lan.jpg/960px-The_Ruins_of_Lou-lan.jpg",
        "width": 1392,
        "height": 1031,
        "alt": "Map of the Lop Nor area showing Loulan's Chinese garrison, forts, old irrigation channels and graves, with the Ruins of Merdek at left.",
        "caption": "'The Ruins of Lou-lan according to Sv. Hedin & A. Stein', inset map by Albert Herrmann and Georg Westermann, from The Western Tsin Dynasty map.",
        "credit": "Albert Herrmann &amp; Georg Westermann",
        "license": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:The_Ruins_of_Lou-lan.jpg",
        "illustrates": "Hedin did find a town himself."
      }
    ]
  },
  "my-son": {
    "evidence": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Inscriptions_on_a_stone_slab_amidst_the_ruin_%2830992139363%29.jpg/960px-Inscriptions_on_a_stone_slab_amidst_the_ruin_%2830992139363%29.jpg",
        "width": 6000,
        "height": 4000,
        "alt": "An upright stone slab covered in lines of Cham script, with a ruined brick temple tower and a group of visitors behind it.",
        "caption": "Inscriptions on a stone slab amidst the ruins of the Cham temples at My Son (2016). The photographer's description notes the Champa wrote in Sanskrit and Old Cham, and carved inscriptions in stone. The slab is not identified as any of the steles in the record.",
        "credit": "shankar s. from Dubai, united arab emirates",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Inscriptions_on_a_stone_slab_amidst_the_ruin_(30992139363).jpg",
        "illustrates": "The site records itself. Wikipedia says scholars have"
      }
    ],
    "complications": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Henri_Parmentier%2C_1909._Mi_Son%2C_A1._Face_principale_restaur%C3%A9e.jpg/960px-Henri_Parmentier%2C_1909._Mi_Son%2C_A1._Face_principale_restaur%C3%A9e.jpg",
        "width": 1212,
        "height": 1772,
        "alt": "Engraved plate of the restored west face of the tall tiered brick sanctuary A1 at My Son, captioned in French, with a small standing figure for scale.",
        "caption": "Henri Parmentier, plate LXXII of the Inventaire descriptif des monuments cams de l'Annam (Paris, 1909): My Son, group A, sanctuary A1, restored principal face.",
        "credit": "Henri Parmentier (plate); scan uploaded by Ismoon",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Henri_Parmentier,_1909._Mi_Son,_A1._Face_principale_restaur%C3%A9e.jpg",
        "illustrates": "The French did real work, and the record does not"
      }
    ]
  },
  "nemrut": {
    "evidence": [],
    "complications": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/HamdiBeyNemrut.jpg/960px-HamdiBeyNemrut.jpg",
        "width": 3188,
        "height": 3363,
        "alt": "Black-and-white photograph of a bearded man in a fez and boots crouching among broken stone on a slope, brushing or examining a carved slab.",
        "caption": "The Turkish archaeologist Osman Hamdi Bey at excavations on Nemrut Dagi (Commons dates the photograph 1882; another Commons file dates his Nemrut excavation 1883).",
        "credit": "Unknown photographer",
        "license": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:HamdiBeyNemrut.jpg",
        "illustrates": "Sester's part is real, and the record does not"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/NemrutPlanHumann.jpg/960px-NemrutPlanHumann.jpg",
        "width": 2040,
        "height": 2985,
        "alt": "Engraved plan of the Nemrud-Dagh summit tumulus, with a profile of the cone above and the terraces marked on its east, west and north sides.",
        "caption": "Site plan and east-west section of Nemrud Dagi, from Humann and Puchstein, Reisen in Kleinasien und Nordsyrien (1890), plate XXI (reproduced in a later publication).",
        "credit": "Carl Humann and Otto Puchstein",
        "license": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:NemrutPlanHumann.jpg",
        "illustrates": "Sester's part is real, and the record does not"
      }
    ]
  },
  "nimrud": {
    "evidence": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Nimrood_from_the_North_%28The_Nestorians_and_their_Rituals_p86%29.jpg/960px-Nimrood_from_the_North_%28The_Nestorians_and_their_Rituals_p86%29.jpg",
        "width": 1595,
        "height": 1143,
        "alt": "Engraving of the flat-topped Nimrud mound with a tall conical peak at one end, seen across a plain; two riders, a standing figure and a seated man in the foreground.",
        "caption": "Sketch of the site of Nimrud (labelled 'Nimrood from the North'), from George Percy Badger's The Nestorians and their Rituals (1852), p. 86, based on a visit in 1842.",
        "credit": "George Percy Badger",
        "license": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nimrood_from_the_North_(The_Nestorians_and_their_Rituals_p86).jpg",
        "illustrates": "The place had a name and a village. Layard writes"
      }
    ],
    "complications": []
  },
  "qusayr-amra": {
    "evidence": [],
    "complications": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Qusayr_Amra_six_kings_DSCF4936.jpg/960px-Qusayr_Amra_six_kings_DSCF4936.jpg",
        "width": 960,
        "height": 761,
        "alt": "Part of the Six Kings wall painting at Qusayr 'Amra: standing figures in blue and white robes, with patches of plaster and bare wall where the paint has been lost.",
        "caption": "Fresco of the six kings in Qusayr 'Amra, Jordan (Commons description). The record cannot say who damaged which painting, and this photograph does not show the cause.",
        "credit": "R Prazeres",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Qusayr_Amra_six_kings_DSCF4936.jpg",
        "illustrates": "The damage is told two ways. Wikipedia's page"
      }
    ]
  },
  "sanchi": {
    "evidence": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/The_Bhilsa_Topes_-_Plate_1.png/960px-The_Bhilsa_Topes_-_Plate_1.png",
        "width": 3091,
        "height": 1818,
        "alt": "Engraved sketch map of the country around Bhilsa with hill shading, rivers and small marks for topes; the villages Sanchi and Kanakhera are labelled side by side near the top left.",
        "caption": "Sketch map of the country around Bhilsa, from Alexander Cunningham's The Bhilsa Topes (1854), showing Sanchi and Kanakhera.",
        "credit": "Alexander Cunningham",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:The_Bhilsa_Topes_-_Plate_1.png",
        "illustrates": "By the time of the first formal surveys the"
      }
    ],
    "complications": []
  },
  "sigiriya": {
    "evidence": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Prehistoric_%28and_modern%29_graffiti_%287567485206%29.jpg/960px-Prehistoric_%28and_modern%29_graffiti_%287567485206%29.jpg",
        "width": 960,
        "height": 720,
        "alt": "Close view of an ochre plastered wall scratched with lines of old Sinhala script and, among them, modern initials and scrawls.",
        "caption": "Graffiti at Sigiriya: old writing and modern scratching on the same wall, photographed June 2011. The uploader says a sheet of acrylic has since been fitted over the graffiti. The file page does not give the age of any one inscription.",
        "credit": "shankar s. from Dubai, united arab emirates",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Prehistoric_(and_modern)_graffiti_(7567485206).jpg",
        "illustrates": "The mirror wall at the foot of the"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Pidurangala_Vihara.jpg/960px-Pidurangala_Vihara.jpg",
        "width": 960,
        "height": 640,
        "alt": "Whitewashed temple buildings with a tiled roof stand in a shady clearing beneath an overhanging rock face.",
        "caption": "Pidurangala Vihara, the rock temple beside Sigiriya (Commons description), photographed 2023. Forbes's 'Pedurugalla' is this temple's name in his spelling; the buildings shown are recent, and his priest's cave-temple was in ruin in 1831.",
        "credit": "Chamixth",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pidurangala_Vihara.jpg",
        "illustrates": "Forbes was given copies of inscriptions"
      }
    ],
    "complications": []
  },
  "sipan": {
    "evidence": [],
    "complications": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Tomb_of_El_Se%C3%B1or_de_Sipan_reconstruction_at_Huaca_Rajada.jpg/960px-Tomb_of_El_Se%C3%B1or_de_Sipan_reconstruction_at_Huaca_Rajada.jpg",
        "width": 1280,
        "height": 848,
        "alt": "Looking down into a square mud-brick tomb pit at Huaca Rajada, with a central wooden coffin, smaller coffins and skeletons around it, burial pots and wooden beams.",
        "caption": "The original tomb of the Lord of Sipan, in situ at Huaca Rajada (2005). The ornaments and skeletons shown are reproductions; the originals are in the Tumbas Reales de Sipan museum in Lambayeque.",
        "credit": "Bruno Girin",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tomb_of_El_Se%C3%B1or_de_Sipan_reconstruction_at_Huaca_Rajada.jpg",
        "illustrates": "Alva's find is real and separate from the looters'."
      }
    ]
  },
  "spruce-tree-house": {
    "evidence": [],
    "complications": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/The_Cliff_dwellers_of_the_Mesa_Verde%2C_southwestern_Colorado_-_their_pottery_and_implements_%28IA_cliffdwellersofm00nord%29.pdf/page87-960px-The_Cliff_dwellers_of_the_Mesa_Verde%2C_southwestern_Colorado_-_their_pottery_and_implements_%28IA_cliffdwellersofm00nord%29.pdf.jpg",
        "width": 960,
        "height": 1430,
        "alt": "Plate X of Nordenskiöld's book, 'The Spruce Tree House': above, a photograph of the cliff and the ruin tucked under the overhang among trees; below, a closer photograph of the rubble-strewn wall fronts and a tall tower inside the alcove.",
        "caption": "Plate X of Gustaf Nordenskiöld, The Cliff Dwellers of the Mesa Verde (1893), photographs of Spruce Tree House from the opposite side of the canyon and from inside the alcove. Page 87 of the Internet Archive scan on Commons.",
        "credit": "Gustaf Nordenskiöld",
        "license": "Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:The_Cliff_dwellers_of_the_Mesa_Verde,_southwestern_Colorado_-_their_pottery_and_implements_(IA_cliffdwellersofm00nord).pdf",
        "illustrates": "The tellings differ on who did what"
      }
    ]
  },
  "tutankhamun": {
    "evidence": [],
    "complications": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Hussein_Abdel_Rassoul_a_water_carrier_on_Howard_Carter_Tutankhamun_tomb_excavation.jpg/960px-Hussein_Abdel_Rassoul_a_water_carrier_on_Howard_Carter_Tutankhamun_tomb_excavation.jpg",
        "width": 4095,
        "height": 2775,
        "alt": "An elderly man in a white turban and pale robe stands beside a younger man in a red cap, holding a framed historic photograph of a young man wearing a necklace; oleander bushes behind.",
        "caption": "Hussein Abdel Rassoul, described on Commons as a water carrier on Howard Carter's excavation, holding a framed historic photograph. The photograph is modern; the file page does not say he found the step, which the line above treats as disputed.",
        "credit": "Miroslaw Magola",
        "license": "CC0",
        "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hussein_Abdel_Rassoul_a_water_carrier_on_Howard_Carter_Tutankhamun_tomb_excavation.jpg",
        "illustrates": "The water-boy. A well-known retelling says"
      }
    ]
  }
};

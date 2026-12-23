Cours.lecon("thai", {
  id: "a1-u07-l02",
  titre: "Les jours et les dates",
  objectifs: ["Dire le jour", "Dire le mois", "Comprendre l'année bouddhique"],
  vocabulaire: [
    { id: "th.wan-jan", en: "วันจันทร์", rom: "wan jan", fr: "lundi", exemple: { en: "วันจันทร์ผมทำงาน", rom: "wan jan phǒm tham-ngaan", fr: "Le lundi, je travaille." } },
    { id: "th.wan-aa-thit", en: "วันอาทิตย์", rom: "wan aa-thít", fr: "dimanche", exemple: { en: "วันอาทิตย์ไปตลาดกัน", rom: "wan aa-thít pai tà-làat kan", fr: "Dimanche, allons au marché." } },
    { id: "th.duean", en: "เดือน", rom: "duean", fr: "mois", exemple: { en: "เดือนหน้าผมจะกลับบ้าน", rom: "duean nâa phǒm jà klàp bâan", fr: "Le mois prochain, je rentre chez moi." } },
    { id: "th.pii", en: "ปี", rom: "pii", fr: "année / an", exemple: { en: "ผมอยู่ที่นี่สามปีแล้ว", rom: "phǒm yùu thîi-nîi sǎam pii láew", fr: "Je vis ici depuis trois ans." } },
    { id: "th.wan-gooet", en: "วันเกิด", rom: "wan kòoet", fr: "anniversaire", exemple: { en: "สุขสันต์วันเกิดนะ", rom: "sùk-sǎn wan kòoet ná", fr: "Joyeux anniversaire !" } },
    { id: "th.aa-thit", en: "อาทิตย์", rom: "aa-thít", fr: "semaine", exemple: { en: "อาทิตย์ที่แล้วผมป่วย", rom: "aa-thít thîi-láew phǒm pùai", fr: "La semaine dernière, j'étais malade." } },
  ],
  grammaire: `## Un jour, une couleur
| Jour | | Couleur |
|---|---|---|
| lundi | *วันจันทร์* wan jan | jaune |
| mardi | *วันอังคาร* wan ang-khaan | rose |
| mercredi | *วันพุธ* wan phút | vert |
| jeudi | *วันพฤหัส* wan phá-rúe-hàt | orange |
| vendredi | *วันศุกร์* wan sùk | bleu clair |
| samedi | *วันเสาร์* wan sǎo | violet |
| dimanche | *วันอาทิตย์* wan aa-thít | rouge |

Beaucoup de Thaïs connaissent leur **jour de naissance** et sa couleur.

## Les mois : regardez la fin
| Fin | Jours |
|---|---|
| *-คม* (khom) | **31** : *มกราคม* janvier |
| *-ยน* (yon) | **30** : *เมษายน* avril |
| *-พันธ์* (phan) | février : *กุมภาพันธ์* |

## L'année bouddhique : + 543
2027 → **2570** (*พ.ศ. ๒๕๗๐*, phaaw sǎaw)

## Dernier, prochain
*ที่แล้ว* (thîi-láew) dernier, *นี้* ce, *หน้า* (nâa) prochain : *ปี**หน้า***`,
  romanisation: {"หน้า":"nâa","สุขสันต์วันเกิด":"sùk-sǎn wan kòoet","สุขสันต์วันเกิดนะ":"sùk-sǎn wan kòoet ná","สุขสันต์วันเกิดครับ":"sùk-sǎn wan kòoet khráp","สุขสันต์วันเกิดค่ะ":"sùk-sǎn wan kòoet khâ"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "2027 en année bouddhique", options: ["2570", "2027", "1484"], reponse: "2570" },
    { type: "paires", paires: [["วันจันทร์", "lundi"], ["วันอาทิตย์", "dimanche"], ["เดือน", "mois"], ["ปี", "année / an"], ["วันเกิด", "anniversaire"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Un mois en « -ยน » a", options: ["30 jours", "31 jours", "28 jours"], reponse: "30 jours" },
    { type: "ordre", question: "Le lundi, je travaille.", mots: ["วันจันทร์", "ผม", "ทำงาน"], reponses: ["วันจันทร์ ผม ทำงาน"] },
    { type: "trous", question: "เดือน___ผมจะกลับบ้าน", indice: "prochain", reponses: ["หน้า"] },
    { type: "dictee", audio: "วันอาทิตย์ไปตลาดกัน", traduction: "Dimanche, allons au marché.", reponses: ["วันอาทิตย์ไปตลาดกัน"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« วันศุกร์ »", options: ["vendredi", "mercredi", "samedi"], reponse: "vendredi" },
    { type: "ecoute", audio: "เดือนหน้าผมจะกลับบ้าน", traduction: "Le mois prochain, je rentre chez moi.", options: ["เดือนหน้าผมจะกลับบ้าน", "ผมอยู่ที่นี่สามปีแล้ว", "สุขสันต์วันเกิดนะ"], reponse: "เดือนหน้าผมจะกลับบ้าน" },
    { type: "traduction", sens: "fr-en", question: "Joyeux anniversaire !", reponses: ["สุขสันต์วันเกิด / สุขสันต์วันเกิดนะ / สุขสันต์วันเกิดครับ / สุขสันต์วันเกิดค่ะ"] },
    { type: "ordre", question: "La semaine dernière, j'étais malade.", mots: ["อาทิตย์", "ที่แล้ว", "ผม", "ป่วย"], reponses: ["อาทิตย์ ที่แล้ว ผม ป่วย"] },
    { type: "dictee", audio: "สุขสันต์วันเกิดนะ", traduction: "Joyeux anniversaire !", reponses: ["สุขสันต์วันเกิดนะ"] },
  ],
});

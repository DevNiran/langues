Cours.lecon("thai", {
  id: "a2-u07-l03",
  titre: "ฝนตก : la météo",
  objectifs: ["Parler du temps", "Nommer les trois saisons", "Dire qu'on a chaud ou froid"],
  vocabulaire: [
    { id: "th.aa-kaat", en: "อากาศ", rom: "aa-kàat", fr: "temps (météo) / air", exemple: { en: "วันนี้อากาศดีมาก", rom: "wan-níi aa-kàat dii mâak", fr: "Il fait très beau aujourd'hui." } },
    { id: "th.fon-tok", en: "ฝนตก", rom: "fǒn tòk", fr: "il pleut", note: "Mot à mot : la pluie tombe.", exemple: { en: "ตอนเย็นฝนตกหนัก", rom: "taawn yen fǒn tòk nàk", fr: "Le soir, il pleut fort." } },
    { id: "th.naao", en: "หนาว", rom: "nǎao", fr: "avoir froid / froid (temps)", exemple: { en: "ปิดแอร์หน่อยฉันหนาว", rom: "pìt aae nòi chǎn nǎao", fr: "Éteins un peu la clim, j'ai froid." } },
    { id: "th.daaet", en: "แดด", rom: "dàaet", fr: "soleil (rayons)", exemple: { en: "วันนี้แดดแรงมาก", rom: "wan-níi dàaet raaeng mâak", fr: "Le soleil tape fort aujourd'hui." } },
    { id: "th.naa-fon", en: "หน้าฝน", rom: "nâa fǒn", fr: "saison des pluies", exemple: { en: "หน้าฝนน้ำท่วมบ่อย", rom: "nâa fǒn náam thûam bàauy", fr: "À la saison des pluies, il y a souvent des inondations." } },
    { id: "th.lom", en: "ลม", rom: "lom", fr: "vent", exemple: { en: "ที่ทะเลลมแรง", rom: "thîi thá-lee lom raaeng", fr: "À la mer, le vent est fort." } },
  ],
  grammaire: `## Pas de « il fait »
*ร้อน* suffit : il fait chaud, ou j'ai chaud. Avec le mot *อากาศ*, c'est clairement la météo : *อากาศร้อน* (aa-kàat ráawn).

## Les trois saisons
| Thaï | Français | Mois |
|---|---|---|
| *หน้าร้อน* nâa ráawn | saison chaude | mars–mai |
| *หน้าฝน* nâa fǒn | saison des pluies | juin–octobre |
| *หน้าหนาว* nâa nǎao | saison fraîche | novembre–février |

À l'écrit : *ฤดู* (rúe-duu) au lieu de *หน้า*.

## Froid : deux mots
- *หนาว* : le temps, le corps
- *เย็น* (yen) : une boisson, un objet, l'air frais — *น้ำ**เย็น*** de l'eau fraîche

## Fort
*ฝนตก**หนัก*** (la pluie, « lourde ») ; *ลม**แรง*** , *แดด**แรง*** (vent, soleil)`,
  romanisation: {"ตก":"tòk","น้ำเย็น":"náam yen","น้ำหนาว":"náam nǎao","น้ำฝน":"náam fǒn","วันนี้อากาศดีมาก":"wan-níi aa-kàat dii mâak","วันนี้อากาศดีมากครับ":"wan-níi aa-kàat dii mâak khráp","วันนี้อากาศดีมากค่ะ":"wan-níi aa-kàat dii mâak khâ","แรง":"raaeng"},
  exercices: [
    { type: "trous", question: "ตอนเย็นฝน___หนัก", indice: "tombe", reponses: ["ตก"] },
    { type: "paires", paires: [["อากาศ", "temps (météo) / air"], ["ฝนตก", "il pleut"], ["หนาว", "avoir froid / froid (temps)"], ["แดด", "soleil (rayons)"], ["หน้าฝน", "saison des pluies"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« de l'eau fraîche »", options: ["น้ำเย็น", "น้ำหนาว", "น้ำฝน"], reponse: "น้ำเย็น" },
    { type: "ordre", question: "Il fait très beau aujourd'hui.", mots: ["วันนี้", "อากาศ", "ดี", "มาก"], reponses: ["วันนี้ อากาศ ดี มาก"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« หน้าหนาว »", options: ["la saison fraîche", "la saison chaude", "la saison des pluies"], reponse: "la saison fraîche" },
    { type: "dictee", audio: "ตอนเย็นฝนตกหนัก", traduction: "Le soir, il pleut fort.", reponses: ["ตอนเย็นฝนตกหนัก"] },
    { type: "traduction", sens: "fr-en", question: "Il fait très beau aujourd'hui.", reponses: ["วันนี้อากาศดีมาก / วันนี้อากาศดีมากครับ / วันนี้อากาศดีมากค่ะ"] },
    { type: "ecoute", audio: "ปิดแอร์หน่อยฉันหนาว", traduction: "Éteins un peu la clim, j'ai froid.", options: ["ปิดแอร์หน่อยฉันหนาว", "วันนี้แดดแรงมาก", "หน้าฝนน้ำท่วมบ่อย"], reponse: "ปิดแอร์หน่อยฉันหนาว" },
    { type: "trous", question: "ที่ทะเลลม___", indice: "fort", reponses: ["แรง"] },
    { type: "ordre", question: "À la mer, le vent est fort.", mots: ["ที่", "ทะเล", "ลม", "แรง"], reponses: ["ที่ ทะเล ลม แรง"] },
    { type: "dictee", audio: "หน้าฝนน้ำท่วมบ่อย", traduction: "À la saison des pluies, il y a souvent des inondations.", reponses: ["หน้าฝนน้ำท่วมบ่อย"] },
  ],
});

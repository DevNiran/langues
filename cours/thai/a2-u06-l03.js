Cours.lecon("thai", {
  id: "a2-u06-l03",
  titre: "Trains, bateaux et temples",
  objectifs: ["Acheter un billet", "Demander un horaire", "Visiter un temple sans impair"],
  vocabulaire: [
    { id: "th.tua-a2-u06-l01", en: "ตั๋ว", rom: "tǔa", fr: "billet", exemple: { en: "ตั๋วไปอยุธยาสองใบ", rom: "tǔa pai à-yút-thá-yaa sǎawng bai", fr: "Deux billets pour Ayutthaya." } },
    { id: "th.thiao", en: "เที่ยว", rom: "thîao", fr: "se promener / visiter", exemple: { en: "วันนี้ไปเที่ยวไหนดี", rom: "wan-níi pai thîao nǎi dii", fr: "Où va-t-on se promener aujourd'hui ?" } },
    { id: "th.aawk", en: "ออก", rom: "àawk", fr: "partir (transport) / sortir", exemple: { en: "รถออกกี่โมงครับ", rom: "rót àawk kìi moong khráp", fr: "À quelle heure part le car ?" } },
    { id: "th.thueng", en: "ถึง", rom: "thǔeng", fr: "arriver / jusqu'à", exemple: { en: "เราถึงเชียงใหม่แล้ว", rom: "rao thǔeng chiang-mài láew", fr: "Nous sommes arrivés à Chiang Mai." } },
    { id: "th.ruea", en: "เรือ", rom: "ruea", fr: "bateau", exemple: { en: "นั่งเรือไปเกาะนานไหม", rom: "nâng ruea pai kàw naan mái", fr: "C'est long, d'aller à l'île en bateau ?" } },
    { id: "th.wat", en: "วัด", rom: "wát", fr: "temple", exemple: { en: "วัดนี้เก่ามาก", rom: "wát níi kào mâak", fr: "Ce temple est très ancien." } },
    { id: "th.thaawt-raawng-thaao", en: "ถอดรองเท้า", rom: "thàawt raawng-tháao", fr: "enlever ses chaussures", exemple: { en: "ถอดรองเท้าก่อนเข้าวัด", rom: "thàawt raawng-tháao kàawn khâo wát", fr: "On enlève ses chaussures avant d'entrer au temple." } },
  ],
  grammaire: `## Les transports longue distance
| | |
|---|---|
| *รถไฟ* rót-fai | train |
| *รถทัวร์* rót-thua | car longue distance |
| *เรือ* ruea | bateau |
| *สองแถว* sǎawng-thǎaew | camionnette à deux bancs |

## Acheter son billet
**ตั๋วไป + ville + nombre + ใบ** : *ตั๋วไปเชียงใหม่หนึ่งใบ* — un billet pour Chiang Mai

| Thaï | Français |
|---|---|
| *ออกกี่โมง* àawk kìi moong | départ à quelle heure ? |
| *ถึงกี่โมง* thǔeng kìi moong | arrivée à quelle heure ? |
| *เที่ยวเดียว* thîao diao | aller simple |
| *ไปกลับ* pai klàp | aller-retour |

## Au temple
- Épaules et genoux **couverts**, chaussures **enlevées**.
- Ne pointez pas les pieds vers le Bouddha.
- Une femme ne touche pas un moine et ne lui tend rien directement.

En cas de problème, la police touristique répond au **1155**.`,
  romanisation: {"ออก":"àawk","ใบ":"bai","วัดนี้เก่ามาก":"wát níi kào mâak","วัดนี้เก่ามากครับ":"wát níi kào mâak khráp","วัดนี้เก่ามากค่ะ":"wát níi kào mâak khâ"},
  exercices: [
    { type: "trous", question: "รถ___กี่โมง", indice: "part", reponses: ["ออก"] },
    { type: "paires", paires: [["ตั๋ว", "billet"], ["เที่ยว", "se promener / visiter"], ["ออก", "partir (transport) / sortir"], ["ถึง", "arriver / jusqu'à"], ["เรือ", "bateau"]] },
    { type: "trous", question: "ตั๋วไปอยุธยาสอง___", indice: "(classificateur des billets)", reponses: ["ใบ"] },
    { type: "ordre", question: "Deux billets pour Ayutthaya.", mots: ["ตั๋ว", "ไป", "อยุธยา", "สอง", "ใบ"], reponses: ["ตั๋ว ไป อยุธยา สอง ใบ"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ไปกลับ »", options: ["aller-retour", "aller simple", "retour annulé"], reponse: "aller-retour" },
    { type: "dictee", audio: "วันนี้ไปเที่ยวไหนดี", traduction: "Où va-t-on se promener aujourd'hui ?", reponses: ["วันนี้ไปเที่ยวไหนดี"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Au temple, il faut", options: ["se déchausser", "garder son chapeau", "parler fort"], reponse: "se déchausser" },
    { type: "ecoute", audio: "รถออกกี่โมงครับ", traduction: "À quelle heure part le car ?", options: ["รถออกกี่โมงครับ", "เราถึงเชียงใหม่แล้ว", "นั่งเรือไปเกาะนานไหม"], reponse: "รถออกกี่โมงครับ" },
    { type: "traduction", sens: "fr-en", question: "Ce temple est très ancien.", reponses: ["วัดนี้เก่ามาก / วัดนี้เก่ามากครับ / วัดนี้เก่ามากค่ะ"] },
    { type: "ordre", question: "On enlève ses chaussures avant d'entrer au temple.", mots: ["ถอดรองเท้า", "ก่อน", "เข้า", "วัด"], reponses: ["ถอดรองเท้า ก่อน เข้า วัด"] },
    { type: "dictee", audio: "วัดนี้เก่ามาก", traduction: "Ce temple est très ancien.", reponses: ["วัดนี้เก่ามาก"] },
  ],
});

Cours.lecon("thai", {
  id: "a2-u07-l04",
  titre: "ตื่นนอน, อาบน้ำ : ma journée",
  objectifs: ["Raconter sa journée", "Donner l'heure d'une habitude", "Enchaîner les actions"],
  vocabulaire: [
    { id: "th.tuuen-naawn", en: "ตื่นนอน", rom: "tùuen naawn", fr: "se réveiller / se lever", exemple: { en: "ผมตื่นนอนหกโมงเช้า", rom: "phǒm tùuen naawn hòk moong cháao", fr: "Je me lève à six heures du matin." } },
    { id: "th.aap-naam", en: "อาบน้ำ", rom: "àap náam", fr: "se laver / se doucher", exemple: { en: "ฉันอาบน้ำวันละสองครั้ง", rom: "chǎn àap náam wan lá sǎawng khráng", fr: "Je me douche deux fois par jour." } },
    { id: "th.praaeng-fan", en: "แปรงฟัน", rom: "praaeng fan", fr: "se brosser les dents", exemple: { en: "แปรงฟันก่อนนอนนะ", rom: "praaeng fan kàawn naawn ná", fr: "Brosse-toi les dents avant de dormir." } },
    { id: "th.aawk-jaak-baan", en: "ออกจากบ้าน", rom: "àawk jàak bâan", fr: "sortir de chez soi", exemple: { en: "เขาออกจากบ้านเจ็ดโมง", rom: "khǎo àawk jàak bâan jèt moong", fr: "Il sort de chez lui à sept heures." } },
    { id: "th.klap-baan", en: "กลับบ้าน", rom: "klàp bâan", fr: "rentrer chez soi", exemple: { en: "แม่กลับบ้านตอนเย็น", rom: "mâae klàp bâan taawn-yen", fr: "Maman rentre à la maison le soir." } },
    { id: "th.khao-naawn", en: "เข้านอน", rom: "khâo naawn", fr: "aller se coucher", exemple: { en: "ปกติผมเข้านอนห้าทุ่ม", rom: "pòk-kà-tì phǒm khâo naawn hâa thûm", fr: "D'habitude, je me couche à onze heures du soir." } },
    { id: "th.thuk-wan", en: "ทุกวัน", rom: "thúk wan", fr: "tous les jours", exemple: { en: "เรากินข้าวด้วยกันทุกวัน", rom: "rao kin khâao dûai kan thúk wan", fr: "Nous mangeons ensemble tous les jours." } },
  ],
  grammaire: `## Pas de « se »
Les verbes de la routine n'ont pas de pronom : *อาบน้ำ* = se laver, mot à mot « baigner eau ».

## Combien de fois ?
| Thaï | Français |
|---|---|
| *วัน**ละ**ครั้ง* wan lá khráng | une fois par jour |
| *อาทิตย์**ละ**สองครั้ง* aa-thít lá sǎawng khráng | deux fois par semaine |
| *ทุกวัน* thúk wan | tous les jours |
| *บ่อยๆ* bàauy bàauy | souvent |
| *บางครั้ง* baang khráng | parfois |

## D'abord, puis, enfin
*อาบน้ำ **แล้วก็** กินข้าว* (àap náam láew kâaw kin khâao) — Je me lave, puis je mange.

## Les moments
*ตอนเช้า* (taawn cháao) matin, *ตอนบ่าย* (taawn bàai) après-midi, *ตอนเย็น* (taawn yen) fin de journée, *ตอนกลางคืน* (taawn klaang khuuen) nuit`,
  romanisation: {"ตื่นนอน":"tùuen naawn","ตื่น":"tùuen","นอน":"naawn","อาทิตย์ละสองครั้ง":"aa-thít lá sǎawng khráng","สองอาทิตย์ครั้ง":"sǎawng aa-thít khráng","ทุกสองอาทิตย์":"thúk sǎawng aa-thít","แม่กลับบ้านตอนเย็น":"mâae klàp bâan taawn-yen"},
  exercices: [
    { type: "trous", question: "ผม___หกโมงเช้า", indice: "me lève", reponses: ["ตื่นนอน / ตื่น"] },
    { type: "paires", paires: [["ตื่นนอน", "se réveiller / se lever"], ["อาบน้ำ", "se laver / se doucher"], ["แปรงฟัน", "se brosser les dents"], ["ออกจากบ้าน", "sortir de chez soi"], ["กลับบ้าน", "rentrer chez soi"]] },
    { type: "trous", question: "แปรงฟันก่อน___นะ", indice: "dormir", reponses: ["นอน"] },
    { type: "ordre", question: "Je me lève à six heures du matin.", mots: ["ผม", "ตื่นนอน", "หก", "โมง", "เช้า"], reponses: ["ผม ตื่นนอน หก โมง เช้า"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« deux fois par semaine »", options: ["อาทิตย์ละสองครั้ง", "สองอาทิตย์ครั้ง", "ทุกสองอาทิตย์"], reponse: "อาทิตย์ละสองครั้ง" },
    { type: "dictee", audio: "ฉันอาบน้ำวันละสองครั้ง", traduction: "Je me douche deux fois par jour.", reponses: ["ฉันอาบน้ำวันละสองครั้ง"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« เข้านอน »", options: ["aller se coucher", "se lever", "sortir"], reponse: "aller se coucher" },
    { type: "ecoute", audio: "แปรงฟันก่อนนอนนะ", traduction: "Brosse-toi les dents avant de dormir.", options: ["แปรงฟันก่อนนอนนะ", "เขาออกจากบ้านเจ็ดโมง", "แม่กลับบ้านตอนเย็น"], reponse: "แปรงฟันก่อนนอนนะ" },
    { type: "traduction", sens: "fr-en", question: "Maman rentre à la maison le soir.", reponses: ["แม่กลับบ้านตอนเย็น"] },
    { type: "ordre", question: "Nous mangeons ensemble tous les jours.", mots: ["เรา", "กิน", "ข้าว", "ด้วยกัน", "ทุกวัน"], reponses: ["เรา กิน ข้าว ด้วยกัน ทุกวัน"] },
    { type: "dictee", audio: "ปกติผมเข้านอนห้าทุ่ม", traduction: "D'habitude, je me couche à onze heures du soir.", reponses: ["ปกติผมเข้านอนห้าทุ่ม"] },
  ],
});

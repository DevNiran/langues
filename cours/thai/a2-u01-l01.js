Cours.lecon("thai", {
  id: "a2-u01-l01",
  titre: "เคย, เพิ่ง, ไม่ได้ : raconter le passé",
  objectifs: ["Parler de ses expériences", "Raconter dans l'ordre", "Dire depuis combien de temps"],
  vocabulaire: [
    { id: "th.khooei", en: "เคย", rom: "khooei", fr: "avoir déjà (fait)", exemple: { en: "คุณเคยไปภูเก็ตไหม", rom: "khun khooei pai phuu-kèt mái", fr: "Es-tu déjà allé à Phuket ?" } },
    { id: "th.mai-khooei", en: "ไม่เคย", rom: "mâi khooei", fr: "ne jamais avoir", exemple: { en: "ผมไม่เคยกินทุเรียน", rom: "phǒm mâi khooei kin thú-rian", fr: "Je n'ai jamais mangé de durian." } },
    { id: "th.mai-dai", en: "ไม่ได้", rom: "mâi dâi", fr: "ne pas avoir (fait)", exemple: { en: "เมื่อวานฉันไม่ได้ไป", rom: "mûea-waan chǎn mâi dâi pai", fr: "Hier, je n'y suis pas allée." } },
    { id: "th.phooeng", en: "เพิ่ง", rom: "phôoeng", fr: "venir de", exemple: { en: "ผมเพิ่งมาถึง", rom: "phǒm phôoeng maa thǔeng", fr: "Je viens d'arriver." } },
    { id: "th.laew-gaaw", en: "แล้วก็", rom: "láew kâaw", fr: "et puis", exemple: { en: "กินข้าวแล้วก็นอน", rom: "kin khâao láew kâaw naawn", fr: "On mange, et puis on dort." } },
    { id: "th.maa-laew", en: "มา…แล้ว", rom: "maa láew", fr: "depuis (durée)", exemple: { en: "ฉันเรียนมาสองปีแล้ว", rom: "chǎn rian maa sǎawng pii láew", fr: "J'étudie depuis deux ans." } },
  ],
  grammaire: `## Trois passés
| Mot | Idée | Exemple |
|---|---|---|
| *แล้ว* | c'est **fait** | *กิน**แล้ว*** |
| *เคย* | je l'ai **vécu** | ***เคย**กิน* |
| *เพิ่ง* | à l'**instant** | ***เพิ่ง**กิน* |

## Nier le passé
| | |
|---|---|
| ***ไม่ได้**ไป* | je n'y suis **pas allé** |
| ***ไม่เคย**ไป* | je n'y suis **jamais** allé |
| ***ยังไม่ได้**ไป* | pas **encore** |

*ไม่ไป* = je **ne veux pas** y aller, je n'irai pas !

## Répondre à เคย…ไหม
*เคย* — oui / *ไม่เคย* — jamais

## Raconter dans l'ordre
*ก่อน* (kàawn) d'abord, *แล้วก็* puis, *หลังจากนั้น* (lǎng-jàak nán) ensuite, *สุดท้าย* (sùt-tháai) enfin

## Bientôt
***จะ**ไป**แล้ว*** (jà pai láew) — Je suis sur le point de partir.`,
  romanisation: {"เคย":"khooei","เพิ่ง":"phôoeng","เมื่อวานผมไม่ได้ไป":"mûea-waan phǒm mâi dâi pai","เมื่อวานผมไม่ไปแล้ว":"mûea-waan phǒm mâi pai láew","เมื่อวานผมจะไป":"mûea-waan phǒm jà pai","ผมไม่เคยกินทุเรียน":"phǒm mâi khooei kin thú-rian","ผมไม่เคยกินทุเรียนครับ":"phǒm mâi khooei kin thú-rian khráp"},
  exercices: [
    { type: "trous", question: "คุณ___ไปภูเก็ตไหม", indice: "déjà (expérience)", reponses: ["เคย"] },
    { type: "paires", paires: [["เคย", "avoir déjà (fait)"], ["ไม่เคย", "ne jamais avoir"], ["ไม่ได้", "ne pas avoir (fait)"], ["เพิ่ง", "venir de"], ["แล้วก็", "et puis"]] },
    { type: "trous", question: "ผม___มาถึง", indice: "viens de", reponses: ["เพิ่ง"] },
    { type: "ordre", question: "Es-tu déjà allé à Phuket ?", mots: ["คุณ", "เคย", "ไป", "ภูเก็ต", "ไหม"], reponses: ["คุณ เคย ไป ภูเก็ต ไหม"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Hier, je n'y suis pas allé. »", options: ["เมื่อวานผมไม่ได้ไป", "เมื่อวานผมไม่ไปแล้ว", "เมื่อวานผมจะไป"], reponse: "เมื่อวานผมไม่ได้ไป" },
    { type: "dictee", audio: "ผมไม่เคยกินทุเรียน", traduction: "Je n'ai jamais mangé de durian.", reponses: ["ผมไม่เคยกินทุเรียน"] },
    { type: "traduction", sens: "fr-en", question: "Je n'ai jamais mangé de durian. (homme)", reponses: ["ผมไม่เคยกินทุเรียน / ผมไม่เคยกินทุเรียนครับ"] },
    { type: "ecoute", audio: "เมื่อวานฉันไม่ได้ไป", traduction: "Hier, je n'y suis pas allée.", options: ["เมื่อวานฉันไม่ได้ไป", "ผมเพิ่งมาถึง", "กินข้าวแล้วก็นอน"], reponse: "เมื่อวานฉันไม่ได้ไป" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« เรียนมาสองปีแล้ว »", options: ["étudier depuis deux ans", "avoir étudié il y a deux ans", "étudier dans deux ans"], reponse: "étudier depuis deux ans" },
    { type: "ordre", question: "J'étudie depuis deux ans.", mots: ["ฉัน", "เรียน", "มา", "สอง", "ปี", "แล้ว"], reponses: ["ฉัน เรียน มา สอง ปี แล้ว"] },
    { type: "dictee", audio: "กินข้าวแล้วก็นอน", traduction: "On mange, et puis on dort.", reponses: ["กินข้าวแล้วก็นอน"] },
  ],
});

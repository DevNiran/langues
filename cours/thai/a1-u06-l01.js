Cours.lecon("thai", {
  id: "a1-u06-l01",
  titre: "Passé, présent, futur",
  objectifs: ["Dire qu'une action est faite", "Annoncer le futur", "Dire qu'on est en train de faire"],
  vocabulaire: [
    { id: "th.laew", en: "แล้ว", rom: "láew", fr: "déjà / (action faite)", exemple: { en: "ผมกินข้าวแล้ว", rom: "phǒm gin khâao láew", fr: "J'ai déjà mangé." } },
    { id: "th.ja", en: "จะ", rom: "jà", fr: "(futur)", exemple: { en: "พรุ่งนี้ฉันจะไปทะเล", rom: "phrûng-níi chǎn jà pai thá-lee", fr: "Demain, j'irai à la mer." } },
    { id: "th.gam-lang", en: "กำลัง", rom: "gam-lang", fr: "être en train de", exemple: { en: "เขากำลังนอนอยู่", rom: "khǎo gam-lang naawn yùu", fr: "Il est en train de dormir." } },
    { id: "th.yang-mai", en: "ยังไม่", rom: "yang mâi", fr: "pas encore", exemple: { en: "ผมยังไม่หิว", rom: "phǒm yang mâi hǐw", fr: "Je n'ai pas encore faim." } },
    { id: "th.muea-waan", en: "เมื่อวาน", rom: "mûea-waan", fr: "hier", exemple: { en: "เมื่อวานฝนตก", rom: "mûea-waan fǒn tòk", fr: "Hier, il a plu." } },
    { id: "th.tham-ngaan", en: "ทำงาน", rom: "tham-ngaan", fr: "travailler", exemple: { en: "วันนี้ไม่ทำงาน", rom: "wan-níi mâi tham-ngaan", fr: "Je ne travaille pas aujourd'hui." } },
  ],
  grammaire: `## Le verbe ne change **jamais**
*ไป* = aller, je vais, il est allé, nous irons.

## De petits mots autour
| | Place | Exemple |
|---|---|---|
| *แล้ว* fait | **après** | *กิน**แล้ว*** |
| *จะ* futur | **avant** | ***จะ**กิน* |
| *กำลัง…อยู่* en cours | **autour** | ***กำลัง**กิน**อยู่*** |
| *ยังไม่* pas encore | avant | ***ยังไม่**กิน* |
| *ไม่ได้* mâi dâi n'a pas | avant | ***ไม่ได้**ไป* je n'y suis pas allé |

## Souvent, le moment suffit
*เมื่อวานผมไปตลาด* (mûea-waan phǒm pai tà-làat) — Hier, je suis allé au marché.

## Quand ?
| | |
|---|---|
| *วันนี้* wan-níi | aujourd'hui |
| *พรุ่งนี้* phrûng-níi | demain |
| *เมื่อวาน* | hier |
| *ตอนนี้* taawn-níi | maintenant |

## Hier soir, ce soir
*เมื่อคืน* (mûea-khuuen) hier soir, *คืนนี้* (khuuen níi) ce soir`,
  romanisation: {"แล้ว":"láew","จะ":"jà","กำลัง":"gam-lang","เมื่อวานฝนตก":"mûea-waan fǒn tòk","เมื่อวานนี้ฝนตก":"mûea-waan níi fǒn tòk"},
  exercices: [
    { type: "trous", question: "ผมกินข้าว___", indice: "déjà", reponses: ["แล้ว"] },
    { type: "paires", paires: [["แล้ว", "déjà / (action faite)"], ["จะ", "(futur)"], ["กำลัง", "être en train de"], ["ยังไม่", "pas encore"], ["เมื่อวาน", "hier"]] },
    { type: "trous", question: "พรุ่งนี้ฉัน___ไปทะเล", indice: "(futur)", reponses: ["จะ"] },
    { type: "ordre", question: "J'ai déjà mangé.", mots: ["ผม", "กิน", "ข้าว", "แล้ว"], reponses: ["ผม กิน ข้าว แล้ว"] },
    { type: "trous", question: "เขา___นอนอยู่", indice: "en train de", reponses: ["กำลัง"] },
    { type: "dictee", audio: "พรุ่งนี้ฉันจะไปทะเล", traduction: "Demain, j'irai à la mer.", reponses: ["พรุ่งนี้ฉันจะไปทะเล"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ยังไม่หิว »", options: ["pas encore faim", "déjà faim", "plus jamais faim"], reponse: "pas encore faim" },
    { type: "ecoute", audio: "เขากำลังนอนอยู่", traduction: "Il est en train de dormir.", options: ["เขากำลังนอนอยู่", "ผมยังไม่หิว", "เมื่อวานฝนตก"], reponse: "เขากำลังนอนอยู่" },
    { type: "traduction", sens: "fr-en", question: "Hier, il a plu.", reponses: ["เมื่อวานฝนตก / เมื่อวานนี้ฝนตก"] },
    { type: "ordre", question: "Je ne travaille pas aujourd'hui.", mots: ["วันนี้", "ไม่", "ทำงาน"], reponses: ["วันนี้ ไม่ ทำงาน"] },
    { type: "dictee", audio: "เมื่อวานฝนตก", traduction: "Hier, il a plu.", reponses: ["เมื่อวานฝนตก"] },
  ],
});

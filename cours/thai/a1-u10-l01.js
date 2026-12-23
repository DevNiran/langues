Cours.lecon("thai", {
  id: "a1-u10-l01",
  titre: "Les adjectifs",
  objectifs: ["Décrire sans verbe être", "Nuancer avec très, un peu", "Parler des sentiments avec ใจ"],
  vocabulaire: [
    { id: "th.suay", en: "สวย", rom: "sǔay", fr: "beau / belle", exemple: { en: "ทะเลที่นี่สวยมาก", rom: "thá-lee thîi-nîi sǔay mâak", fr: "La mer est très belle ici." } },
    { id: "th.yai", en: "ใหญ่", rom: "yài", fr: "grand", exemple: { en: "บ้านใหญ่หลังนั้นของใคร", rom: "bâan yài lǎng nán khǎawng khrai", fr: "À qui est cette grande maison ?" } },
    { id: "th.raawn", en: "ร้อน", rom: "ráawn", fr: "chaud", exemple: { en: "เดือนเมษาร้อนมาก", rom: "duean mee-sǎa ráawn mâak", fr: "Il fait très chaud en avril." } },
    { id: "th.jai-dii", en: "ใจดี", rom: "jai-dii", fr: "gentil", note: "« cœur bon ».", exemple: { en: "คนไทยใจดี", rom: "khon thai jai-dii", fr: "Les Thaïlandais sont gentils." } },
    { id: "th.lek", en: "เล็ก", rom: "lék", fr: "petit", exemple: { en: "ห้องนี้เล็กไปหน่อย", rom: "hâawng níi lék pai nòi", fr: "Cette chambre est un peu trop petite." } },
    { id: "th.mai", en: "ใหม่", rom: "mài", fr: "nouveau / neuf", exemple: { en: "ผมมีโทรศัพท์ใหม่", rom: "phǒm mii thoo-rá-sàp mài", fr: "J'ai un nouveau téléphone." } },
    { id: "th.mai-khaauy", en: "ไม่ค่อย", rom: "mâi khâauy", fr: "pas trop / pas tellement", exemple: { en: "วันนี้ไม่ค่อยร้อน", rom: "wan-níi mâi khâauy ráawn", fr: "Il ne fait pas trop chaud aujourd'hui." } },
  ],
  grammaire: `## Nom + adjectif, et c'est une phrase
*บ้านใหญ่* = « une grande maison » **ou** « la maison est grande ». Jamais *เป็น*.

## La négation
***ไม่*** + adjectif : *ไม่แพง* (mâi phaaeng) — pas cher

## L'intensité
| | |
|---|---|
| *มาก* | très |
| *จัง* jang | que c'est… ! |
| *นิดหน่อย* nít-nòi | un peu |
| *ไม่ค่อย* mâi khâauy + adj. | pas trop |

## Les contraires
| | |
|---|---|
| *ใหญ่* grand | *เล็ก* petit |
| *ใหม่* neuf | *เก่า* kào vieux (chose) |
| *ร้อน* chaud | *หนาว* nǎao froid (temps) |
| *ง่าย* ngâai facile | *ยาก* yâak difficile |

## Les mots en ใจ (cœur)
| | |
|---|---|
| *ดีใจ* dii-jai | content |
| *เสียใจ* sǐa-jai | triste |
| *ใจเย็น* jai-yen | calme (« cœur frais ») |
| *ใจร้อน* jai-ráawn | impatient (« cœur chaud ») |
| *เข้าใจ* khâo-jai | comprendre (« entrer dans le cœur ») |`,
  romanisation: {"บ้านใหญ่":"bâan yài","บ้านเป็นใหญ่":"bâan pen yài","บ้านคือใหญ่":"bâan khuue yài","ไม่ค่อย":"mâi khâauy","ยาก":"yâak","เก่า":"kào","เล็ก":"lék","ทะเลสวยมาก":"thá-lee sǔay mâak","ทะเลสวยมากครับ":"thá-lee sǔay mâak khráp","ทะเลสวยมากค่ะ":"thá-lee sǔay mâak khâ"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ใจเย็น »", options: ["calme", "froid", "triste"], reponse: "calme" },
    { type: "paires", paires: [["สวย", "beau / belle"], ["ใหญ่", "grand"], ["ร้อน", "chaud"], ["ใจดี", "gentil"], ["เล็ก", "petit"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« La maison est grande. »", options: ["บ้านใหญ่", "บ้านเป็นใหญ่", "บ้านคือใหญ่"], reponse: "บ้านใหญ่" },
    { type: "ordre", question: "La mer est très belle ici.", mots: ["ทะเล", "ที่นี่", "สวย", "มาก"], reponses: ["ทะเล ที่นี่ สวย มาก"] },
    { type: "trous", question: "วันนี้___ร้อน", indice: "pas trop", reponses: ["ไม่ค่อย"] },
    { type: "dictee", audio: "บ้านใหญ่หลังนั้นของใคร", traduction: "À qui est cette grande maison ?", reponses: ["บ้านใหญ่หลังนั้นของใคร"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "le contraire de « ง่าย »", options: ["ยาก", "เก่า", "เล็ก"], reponse: "ยาก" },
    { type: "ecoute", audio: "เดือนเมษาร้อนมาก", traduction: "Il fait très chaud en avril.", options: ["เดือนเมษาร้อนมาก", "คนไทยใจดี", "ห้องนี้เล็กไปหน่อย"], reponse: "เดือนเมษาร้อนมาก" },
    { type: "traduction", sens: "fr-en", question: "La mer est très belle.", reponses: ["ทะเลสวยมาก / ทะเลสวยมากครับ / ทะเลสวยมากค่ะ"] },
    { type: "ordre", question: "Il ne fait pas trop chaud aujourd'hui.", mots: ["วันนี้", "ไม่ค่อย", "ร้อน"], reponses: ["วันนี้ ไม่ค่อย ร้อน"] },
    { type: "dictee", audio: "ผมมีโทรศัพท์ใหม่", traduction: "J'ai un nouveau téléphone.", reponses: ["ผมมีโทรศัพท์ใหม่"] },
  ],
});

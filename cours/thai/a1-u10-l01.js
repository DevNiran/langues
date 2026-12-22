Cours.lecon("thai", {
  id: "a1-u10-l01",
  titre: "Les adjectifs",
  objectifs: ["Décrire sans verbe être", "Comparer", "Dire le plus"],
  vocabulaire: [
    { id: "th.suay", en: "สวย", rom: "sǔay", fr: "beau / belle", exemple: { en: "ทะเลที่นี่สวยมาก", rom: "thá-lee thîi-nîi sǔay mâak", fr: "La mer est très belle ici." } },
    { id: "th.gwaa", en: "กว่า", rom: "gwàa", fr: "plus… que", exemple: { en: "รถไฟเร็วกว่ารถเมล์", rom: "rót-fai rew gwàa rót-mee", fr: "Le train est plus rapide que le bus." } },
    { id: "th.thii-sut", en: "ที่สุด", rom: "thîi-sùt", fr: "le plus", exemple: { en: "อาหารจานนี้อร่อยที่สุด", rom: "aa-hǎan jaan níi à-ràauy thîi-sùt", fr: "Ce plat est le meilleur." } },
    { id: "th.yai", en: "ใหญ่", rom: "yài", fr: "grand", exemple: { en: "บ้านใหญ่หลังนั้นของใคร", rom: "bâan yài lǎng nán khǎawng khrai", fr: "À qui est cette grande maison ?" } },
    { id: "th.raawn", en: "ร้อน", rom: "ráawn", fr: "chaud", exemple: { en: "เดือนเมษาร้อนมาก", rom: "duean mee-sǎa ráawn mâak", fr: "Il fait très chaud en avril." } },
    { id: "th.jai-dii", en: "ใจดี", rom: "jai-dii", fr: "gentil", note: "« cœur bon ».", exemple: { en: "คนไทยใจดี", rom: "khon thai jai-dii", fr: "Les Thaïlandais sont gentils." } },
  ],
  grammaire: `## Nom + adjectif, et c'est une phrase
*บ้านใหญ่* = « une grande maison » **ou** « la maison est grande ». Jamais *เป็น*.

## Comparer
| | |
|---|---|
| plus que | A + adj. + ***กว่า*** + B |
| le plus | adj. + ***ที่สุด*** |
| aussi… que | adj. + ***เท่ากับ*** (thâo gàp) |
| pas aussi… que | ***ไม่**…**เท่า*** |

*ผมสูง**กว่า**คุณ* (phǒm sǔung gwàa khun) — Je suis plus grand que toi.

## L'intensité
| | |
|---|---|
| *มาก* | très |
| *จัง* jang | que c'est… ! |
| *นิดหน่อย* nít-nòi | un peu |
| *ไม่ค่อย* mâi khâauy + adj. | pas trop |

## Les mots en ใจ (cœur)
| | |
|---|---|
| *ดีใจ* dii-jai | content |
| *เสียใจ* sǐa-jai | triste |
| *ใจเย็น* jai-yen | calme (« cœur frais ») |
| *ใจร้อน* jai-ráawn | impatient (« cœur chaud ») |
| *เข้าใจ* khâo-jai | comprendre (« entrer dans le cœur ») |`,
  romanisation: {"กว่า":"gwàa","ที่สุด":"thîi-sùt","บ้านใหญ่":"bâan yài","บ้านเป็นใหญ่":"bâan pen yài","บ้านคือใหญ่":"bâan khuue yài","ทะเลสวยมาก":"thá-lee sǔay mâak","ทะเลสวยมากครับ":"thá-lee sǔay mâak khráp","ทะเลสวยมากค่ะ":"thá-lee sǔay mâak khâ"},
  exercices: [
    { type: "trous", question: "รถไฟเร็ว___รถเมล์", indice: "plus… que", reponses: ["กว่า"] },
    { type: "paires", paires: [["สวย", "beau / belle"], ["กว่า", "plus… que"], ["ที่สุด", "le plus"], ["ใหญ่", "grand"], ["ร้อน", "chaud"]] },
    { type: "trous", question: "อาหารจานนี้อร่อย___", indice: "le plus", reponses: ["ที่สุด"] },
    { type: "ordre", question: "La mer est très belle ici.", mots: ["ทะเล", "ที่นี่", "สวย", "มาก"], reponses: ["ทะเล ที่นี่ สวย มาก"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ใจเย็น »", options: ["calme", "froid", "triste"], reponse: "calme" },
    { type: "dictee", audio: "รถไฟเร็วกว่ารถเมล์", traduction: "Le train est plus rapide que le bus.", reponses: ["รถไฟเร็วกว่ารถเมล์"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« La maison est grande. »", options: ["บ้านใหญ่", "บ้านเป็นใหญ่", "บ้านคือใหญ่"], reponse: "บ้านใหญ่" },
    { type: "ecoute", audio: "อาหารจานนี้อร่อยที่สุด", traduction: "Ce plat est le meilleur.", options: ["อาหารจานนี้อร่อยที่สุด", "บ้านใหญ่หลังนั้นของใคร", "เดือนเมษาร้อนมาก"], reponse: "อาหารจานนี้อร่อยที่สุด" },
    { type: "traduction", sens: "fr-en", question: "La mer est très belle.", reponses: ["ทะเลสวยมาก / ทะเลสวยมากครับ / ทะเลสวยมากค่ะ"] },
    { type: "ordre", question: "Les Thaïlandais sont gentils.", mots: ["คน", "ไทย", "ใจดี"], reponses: ["คน ไทย ใจดี"] },
    { type: "dictee", audio: "เดือนเมษาร้อนมาก", traduction: "Il fait très chaud en avril.", reponses: ["เดือนเมษาร้อนมาก"] },
  ],
});

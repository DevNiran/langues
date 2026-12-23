Cours.lecon("thai", {
  id: "b1-u05-l01",
  titre: "สองคน สามตัว : les classificateurs",
  objectifs: ["Compter avec le bon classificateur", "Demander combien", "Dire une date"],
  vocabulaire: [
    { id: "th.khon-b1-u05-l01", en: "คน", rom: "khon", fr: "classificateur des personnes", exemple: { en: "ฉันมีลูกสองคน", rom: "chǎn mii lûuk sǎawng khon", fr: "J'ai deux enfants." } },
    { id: "th.tua-b1-u05-l01", en: "ตัว", rom: "tua", fr: "classificateur des animaux, vêtements", exemple: { en: "เขาเลี้ยงแมวสามตัว", rom: "khǎo líang maaeo sǎam tua", fr: "Il élève trois chats." } },
    { id: "th.khan", en: "คัน", rom: "khan", fr: "classificateur des véhicules, parapluies", exemple: { en: "บ้านนี้มีรถสองคัน", rom: "bâan níi mii rót sǎawng khan", fr: "Cette maison a deux voitures." } },
    { id: "th.lem", en: "เล่ม", rom: "lêm", fr: "classificateur des livres, couteaux", exemple: { en: "ผมอ่านหนังสือสองเล่ม", rom: "phǒm àan nǎng-sǔe sǎawng lêm", fr: "J'ai lu deux livres." } },
    { id: "th.bai", en: "ใบ", rom: "bai", fr: "classificateur des sacs, billets, tasses", exemple: { en: "ขอตั๋วสองใบค่ะ", rom: "khǎaw tǔua sǎawng bai khâ", fr: "Deux billets, s'il vous plaît." } },
    { id: "th.kii", en: "กี่", rom: "kìi", fr: "combien (petit nombre)", exemple: { en: "คุณมีพี่น้องกี่คน", rom: "khun mii phîi-náawng kìi khon", fr: "Combien de frères et sœurs avez-vous ?" } },
    { id: "th.phaaw-saaw", en: "พ.ศ.", rom: "phaaw-sǎaw", fr: "ère bouddhique", exemple: { en: "ปีนี้พ.ศ.อะไร", rom: "pii níi phaaw-sǎaw à-rai", fr: "En quelle année de l'ère bouddhique sommes-nous ?" } },
  ],
  grammaire: `## L'ordre : nom + nombre + classificateur
*แมว**สาม**ตัว* (maaeo sǎam tua) — trois chats

Avec *นี้* ou un adjectif, le classificateur sert encore : *แมวตัว**นี้*** ce chat-ci, *รถคัน**ใหญ่*** la grosse voiture, *เล่ม**ไหน*** lequel ?

## Les plus utiles
| Classificateur | Pour |
|---|---|
| *คน* | personnes |
| *ตัว* | animaux, vêtements, tables, chaises |
| *คัน* | véhicules, parapluies |
| *เล่ม* | livres, couteaux |
| *ใบ* | sacs, billets, tasses, chapeaux |
| *แก้ว, ขวด, จาน* | verre, bouteille, assiette |
| *หลัง* | maisons |
| *อัน* | petits objets (joker) |

## Un seul
*หนึ่ง* peut passer après, sans accent : *แมวตัว**หนึ่ง*** — un chat (dans une histoire).

## La date
**วันที่ + jour + mois + ปี** : *วันที่ห้า มกราคม*. L'année thaïlandaise est en ère bouddhique : **année + 543**. 2026 → *พ.ศ. 2569*.`,
  romanisation: {"ตัว":"tua","เล่ม":"lêm","แมวตัวนี้":"maaeo tua níi","นี้แมว":"níi maaeo","แมวคนนี้":"maaeo khon níi","ฉันมีลูกสองคน":"chǎn mii lûuk sǎawng khon","ผมมีลูกสองคน":"phǒm mii lûuk sǎawng khon"},
  exercices: [
    { type: "trous", question: "แมวสาม___", indice: "trois chats", reponses: ["ตัว"] },
    { type: "paires", paires: [["คน", "classificateur des personnes"], ["ตัว", "classificateur des animaux, vêtements"], ["คัน", "classificateur des véhicules, parapluies"], ["เล่ม", "classificateur des livres, couteaux"], ["ใบ", "classificateur des sacs, billets, tasses"]] },
    { type: "trous", question: "หนังสือสอง___", indice: "deux livres", reponses: ["เล่ม"] },
    { type: "ordre", question: "J'ai deux enfants.", mots: ["ฉัน", "มี", "ลูก", "สอง", "คน"], reponses: ["ฉัน มี ลูก สอง คน"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ce chat-ci »", options: ["แมวตัวนี้", "นี้แมว", "แมวคนนี้"], reponse: "แมวตัวนี้" },
    { type: "dictee", audio: "เขาเลี้ยงแมวสามตัว", traduction: "Il élève trois chats.", reponses: ["เขาเลี้ยงแมวสามตัว"] },
    { type: "traduction", sens: "fr-en", question: "J'ai deux enfants.", reponses: ["ฉันมีลูกสองคน / ผมมีลูกสองคน"] },
    { type: "ecoute", audio: "บ้านนี้มีรถสองคัน", traduction: "Cette maison a deux voitures.", options: ["บ้านนี้มีรถสองคัน", "ผมอ่านหนังสือสองเล่ม", "ขอตั๋วสองใบค่ะ"], reponse: "บ้านนี้มีรถสองคัน" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "L'an 2000 en ère bouddhique :", options: ["2543", "1457", "2500"], reponse: "2543" },
    { type: "ordre", question: "En quelle année de l'ère bouddhique sommes-nous ?", mots: ["ปี", "นี้", "พ.ศ.", "อะไร"], reponses: ["ปี นี้ พ.ศ. อะไร"] },
    { type: "dictee", audio: "คุณมีพี่น้องกี่คน", traduction: "Combien de frères et sœurs avez-vous ?", reponses: ["คุณมีพี่น้องกี่คน"] },
  ],
});

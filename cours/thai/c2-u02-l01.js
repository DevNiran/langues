Cours.lecon("thai", {
  id: "c2-u02-l01",
  titre: "Lire la littérature",
  objectifs: ["Situer les grandes œuvres", "Lire un vers de Sunthorn Phu", "Reconnaître la langue poétique"],
  vocabulaire: [
    { id: "th.wan-na-kha-dii", en: "วรรณคดี", rom: "wan-ná-khá-dii", fr: "littérature classique", exemple: { en: "นักเรียนอ่านวรรณคดีไทย", rom: "nák-rian àan wan-ná-khá-dii thai", fr: "Les élèves lisent la littérature classique thaïe." } },
    { id: "th.ga-wii", en: "กวี", rom: "kà-wii", fr: "poète", exemple: { en: "สุนทรภู่เป็นกวีเอก", rom: "sǔn-thaawn-phûu pen kà-wii èek", fr: "Sunthorn Phu est un poète majeur." } },
    { id: "th.raam-ma-gian", en: "รามเกียรติ์", rom: "raam-má-kian", fr: "le Ramakien", exemple: { en: "รามเกียรติ์มาจากอินเดีย", rom: "raam-má-kian maa jàak in-dia", fr: "Le Ramakien vient d'Inde." } },
    { id: "th.ni-thaan", en: "นิทาน", rom: "ní-thaan", fr: "conte", exemple: { en: "แม่เล่านิทานก่อนนอน", rom: "mâae lâo ní-thaan kàawn naawn", fr: "Maman raconte un conte avant le coucher." } },
    { id: "th.jan-thraa", en: "จันทรา", rom: "jan-thraa", fr: "lune (poétique)", note: "Courant : พระจันทร์.", exemple: { en: "จันทราส่องแสงงาม", rom: "jan-thraa sàawng sǎaeng ngaam", fr: "La lune brille d'une belle lumière." } },
    { id: "th.na-wa-ni-yaai", en: "นวนิยาย", rom: "ná-wá-ní-yaai", fr: "roman", exemple: { en: "เขาเขียนนวนิยายสามเรื่อง", rom: "khǎo khǐan ná-wá-ní-yaai sǎam rûeang", fr: "Il a écrit trois romans." } },
  ],
  grammaire: `## Quelques repères
| Œuvre | Auteur |
|---|---|
| *รามเกียรติ์* | version thaïe du Ramayana, dont celle du roi Rama Ier |
| *พระอภัยมณี* phrá à-phai-má-nii | *สุนทรภู่* Sunthorn Phu (1786–1855) |
| *ขุนช้างขุนแผน* khǔn cháang khǔn phǎaen | épopée populaire |
| *สี่แผ่นดิน* sìi phàaen-din (Quatre règnes) | *คึกฤทธิ์ ปราโมช* Kukrit Pramoj |

Le **26 juin** est le jour de Sunthorn Phu.

## Deux vers célèbres de Phra Aphai Mani
*แล้วสอนว่าอย่าไว้ใจมนุษย์ / มันแสนสุดลึกล้ำเหลือกำหนด*
(láew sǎawn wâa yàa wái-jai má-nút / man sǎaen sùt lúek lám lǔea kam-nòt)
« Et il l'instruisit : ne te fie pas aux hommes ; ils sont d'une profondeur insondable. »

## Le klon (*กลอน*)
Vers d'environ **huit** syllabes ; la rime **passe d'un vers au milieu du suivant** : *มนุ**ษย์*** → *สุ**ด***.

## Mots de poètes
| Poétique | Courant | |
|---|---|---|
| *จันทรา* | *พระจันทร์* | lune |
| *บุปผา* bùp-phǎa | *ดอกไม้* dàawk-mái | fleur |
| *นที* ná-thii | *แม่น้ำ* mâae-náam | fleuve |
| *นาง* naang | *ผู้หญิง* | dame |
| *ยล* yon | *ดู* | contempler |`,
  romanisation: {"สุนทรภู่":"sǔn-thaawn-phûu","คึกฤทธิ์":"khúek-rít","รามเกียรติ์":"raam-má-kian","ดอกไม้":"dàawk-mái","แม่น้ำ":"mâae-náam","พระจันทร์":"phrá-jan","นิทาน":"ní-thaan","เขาเขียนนวนิยายสามเรื่อง":"khǎo khǐan ná-wá-ní-yaai sǎam rûeang","เขาเขียนนิยายสามเรื่อง":"khǎo khǐan ní-yaai sǎam rûeang"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Auteur de « พระอภัยมณี »", options: ["สุนทรภู่", "คึกฤทธิ์", "รามเกียรติ์"], reponse: "สุนทรภู่" },
    { type: "paires", paires: [["วรรณคดี", "littérature classique"], ["กวี", "poète"], ["รามเกียรติ์", "le Ramakien"], ["นิทาน", "conte"], ["จันทรา", "lune (poétique)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« บุปผา » en langue courante", options: ["ดอกไม้", "แม่น้ำ", "พระจันทร์"], reponse: "ดอกไม้" },
    { type: "ordre", question: "Les élèves lisent la littérature classique thaïe.", mots: ["นักเรียน", "อ่าน", "วรรณคดี", "ไทย"], reponses: ["นักเรียน อ่าน วรรณคดี ไทย"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le Ramakien vient", options: ["d'Inde", "de Chine", "de Birmanie"], reponse: "d'Inde" },
    { type: "dictee", audio: "สุนทรภู่เป็นกวีเอก", traduction: "Sunthorn Phu est un poète majeur.", reponses: ["สุนทรภู่เป็นกวีเอก"] },
    { type: "trous", question: "แม่เล่า___ก่อนนอน", indice: "un conte", reponses: ["นิทาน"] },
    { type: "ecoute", audio: "รามเกียรติ์มาจากอินเดีย", traduction: "Le Ramakien vient d'Inde.", options: ["รามเกียรติ์มาจากอินเดีย", "แม่เล่านิทานก่อนนอน", "จันทราส่องแสงงาม"], reponse: "รามเกียรติ์มาจากอินเดีย" },
    { type: "traduction", sens: "fr-en", question: "Il a écrit trois romans.", reponses: ["เขาเขียนนวนิยายสามเรื่อง / เขาเขียนนิยายสามเรื่อง"] },
    { type: "ordre", question: "Il a écrit trois romans.", mots: ["เขา", "เขียน", "นวนิยาย", "สาม", "เรื่อง"], reponses: ["เขา เขียน นวนิยาย สาม เรื่อง"] },
    { type: "dictee", audio: "จันทราส่องแสงงาม", traduction: "La lune brille d'une belle lumière.", reponses: ["จันทราส่องแสงงาม"] },
  ],
});

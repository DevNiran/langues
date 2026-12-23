Cours.lecon("thai", {
  id: "a2-u07-l02",
  titre: "บน, ใต้, ใน : où est l'objet ?",
  objectifs: ["Situer un objet", "Demander où il est", "Placer le mot de position"],
  vocabulaire: [
    { id: "th.bon", en: "บน", rom: "bon", fr: "sur", exemple: { en: "กุญแจอยู่บนโต๊ะ", rom: "kun-jaae yùu bon tó", fr: "La clé est sur la table." } },
    { id: "th.taai", en: "ใต้", rom: "tâai", fr: "sous", exemple: { en: "แมวนอนอยู่ใต้เตียง", rom: "maaeo naawn yùu tâai tiang", fr: "Le chat dort sous le lit." } },
    { id: "th.nai", en: "ใน", rom: "nai", fr: "dans", exemple: { en: "นมอยู่ในตู้เย็น", rom: "nom yùu nai tûu-yen", fr: "Le lait est dans le réfrigérateur." } },
    { id: "th.khaang-naawk", en: "ข้างนอก", rom: "khâang nâawk", fr: "dehors", exemple: { en: "เด็กๆเล่นอยู่ข้างนอก", rom: "dèk dèk lên yùu khâang nâawk", fr: "Les enfants jouent dehors." } },
    { id: "th.khaang-khaang", en: "ข้างๆ", rom: "khâang khâang", fr: "à côté de", exemple: { en: "ธนาคารอยู่ข้างๆตลาด", rom: "thá-naa-khaan yùu khâang khâang tà-làat", fr: "La banque est à côté du marché." } },
    { id: "th.ra-waang", en: "ระหว่าง", rom: "rá-wàang", fr: "entre", exemple: { en: "ร้านอยู่ระหว่างโรงเรียนกับวัด", rom: "ráan yùu rá-wàang roong-rian kàp wát", fr: "Le magasin est entre l'école et le temple." } },
  ],
  grammaire: `## Objet + อยู่ + position + lieu
| Objet | อยู่ | Position | Lieu |
|---|---|---|---|
| *แมว* | *อยู่* | *บน* | *โต๊ะ* |

*อยู่* est obligatoire. Jamais *เป็น* pour dire où l'on est.

## Les positions
| Thaï | Français |
|---|---|
| *ข้างหน้า* khâang nâa | devant |
| *ข้างหลัง* khâang lǎng | derrière |
| *ข้างใน* khâang nai | à l'intérieur |
| *ข้างบน* khâang bon | en haut |
| *ข้างล่าง* khâang lâang | en bas |

## Il y a… sur
Avec *มี* : *บนโต๊ะ**มี**หนังสือ* (bon tó mii nǎng-sǔe) — Sur la table, il y a un livre.

## Entre A et B
*ระหว่าง A **กับ** B* (rá-wàang… kàp…)`,
  romanisation: {"บน":"bon","ใต้":"tâai","นมอยู่ในตู้เย็น":"nom yùu nai tûu-yen","นมเป็นในตู้เย็น":"nom pen nai tûu-yen","ตู้เย็นอยู่ในนม":"tûu-yen yùu nai nom","ธนาคารอยู่ข้างๆตลาด":"thá-naa-khaan yùu khâang khâang tà-làat","ธนาคารอยู่ข้างตลาด":"thá-naa-khaan yùu khâang tà-làat"},
  exercices: [
    { type: "trous", question: "กุญแจอยู่___โต๊ะ", indice: "sur", reponses: ["บน"] },
    { type: "paires", paires: [["บน", "sur"], ["ใต้", "sous"], ["ใน", "dans"], ["ข้างนอก", "dehors"], ["ข้างๆ", "à côté de"]] },
    { type: "trous", question: "แมวนอนอยู่___เตียง", indice: "sous", reponses: ["ใต้"] },
    { type: "ordre", question: "La clé est sur la table.", mots: ["กุญแจ", "อยู่", "บน", "โต๊ะ"], reponses: ["กุญแจ อยู่ บน โต๊ะ"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Le lait est dans le réfrigérateur. »", options: ["นมอยู่ในตู้เย็น", "นมเป็นในตู้เย็น", "ตู้เย็นอยู่ในนม"], reponse: "นมอยู่ในตู้เย็น" },
    { type: "dictee", audio: "แมวนอนอยู่ใต้เตียง", traduction: "Le chat dort sous le lit.", reponses: ["แมวนอนอยู่ใต้เตียง"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ข้างหลัง »", options: ["derrière", "devant", "en haut"], reponse: "derrière" },
    { type: "ecoute", audio: "นมอยู่ในตู้เย็น", traduction: "Le lait est dans le réfrigérateur.", options: ["นมอยู่ในตู้เย็น", "เด็กๆเล่นอยู่ข้างนอก", "ธนาคารอยู่ข้างๆตลาด"], reponse: "นมอยู่ในตู้เย็น" },
    { type: "traduction", sens: "fr-en", question: "La banque est à côté du marché.", reponses: ["ธนาคารอยู่ข้างๆตลาด / ธนาคารอยู่ข้างตลาด / ธนาคารอยู่ข้างๆ ตลาด"] },
    { type: "ordre", question: "Le magasin est entre l'école et le temple.", mots: ["ร้าน", "อยู่", "ระหว่าง", "โรงเรียน", "กับ", "วัด"], reponses: ["ร้าน อยู่ ระหว่าง โรงเรียน กับ วัด"] },
    { type: "dictee", audio: "ธนาคารอยู่ข้างๆตลาด", traduction: "La banque est à côté du marché.", reponses: ["ธนาคารอยู่ข้างๆตลาด"] },
  ],
});

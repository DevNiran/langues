// Le vocabulaire de cette leçon reste aussi dans les leçons de vocabulaire (voir outils/vocab.py).
Cours.lecon("laotien", {
  id: "b2-u05-l02",
  titre: "Le laotien de tous les jours, parlé vite",
  objectifs: ["Reconnaître les formes raccourcies", "Comprendre les particules familières", "Réagir naturellement"],
  vocabulaire: [
    { id: "lo.si", en: "ຊິ", rom: "si", fr: "(futur, à l'oral)" },
    { id: "lo.baaw-3", en: "ບໍ", rom: "bàaw", fr: "(question, à l'oral)" },
    { id: "lo.han-2", en: "ຫັ້ນ", rom: "hȁn", fr: "là / là-bas (familier)" },
    { id: "lo.phii", en: "ພີ້", rom: "phîi", fr: "ici (familier)" },
    { id: "lo.khak", en: "ຄັກ", rom: "khak", fr: "super / vraiment bien" },
    { id: "lo.maaen-laaeo", en: "ແມ່ນແລ້ວ", rom: "maaen lâaeo", fr: "c'est ça / tout à fait" },
    { id: "lo.thaae-thaae", en: "ແທ້ໆ", rom: "thâae thâae", fr: "vraiment" },
    { id: "lo.san-baaw", en: "ຊັ້ນບໍ", rom: "sân bàaw", fr: "ah bon ? / c'est vrai ?" },
    { id: "lo.buet-nueng", en: "ບຶດໜຶ່ງ", rom: "búet-nueng", fr: "un instant" },
    { id: "lo.jak-naawy", en: "ຈັກໜ້ອຍ", rom: "ják-nȁawy", fr: "un petit peu" },
    { id: "lo.khao-jao", en: "ເຂົາເຈົ້າ", rom: "khǎo-jâo", fr: "ils / elles" },
    { id: "lo.ka", en: "ກະ", rom: "ká", fr: "aussi / alors (forme orale de ກໍ)" },
  ],
  romanisation: {"ເຈົ້າຊິໄປໃສ": "jâo si pài sǎi", "ເຈົ້າ": "jâo", "ຊິ": "si", "ໄປ": "pài", "ໃສ": "sǎi", "ເຈົ້າ ຊິ ໄປ ໃສ": "jâo si pài sǎi", "ມາພີ້ແມະ": "máa phîi mae", "ມາ": "máa", "ພີ້": "phîi", "ແມະ": "mae", "ມາ ພີ້ ແມະ": "máa phîi mae", "ຄັກແທ້ໆ": "khak thâae thâae", "ຄັກ": "khak", "ແທ້ໆ": "thâae thâae", "ຄັກ ແທ້ໆ": "khak thâae thâae", "ລໍຖ້າບຶດໜຶ່ງເດີ": "láaw-thȁa búet-nueng dòoe", "ລໍຖ້າ": "láaw-thȁa", "ບຶດໜຶ່ງ": "búet-nueng", "ເດີ": "dòoe", "ລໍຖ້າ ບຶດໜຶ່ງ ເດີ": "láaw-thȁa búet-nueng dòoe", "ໄປບໍ": "pài bàaw"},
  grammaire: `## Ce qu'on écrit, ce qu'on entend
| Écrit soigné | À l'oral | Sens |
|---|---|---|
| *ຈະ* (já) | *ຊິ* (si) | futur |
| *ບໍ່* (baaw) en fin de phrase | *ບໍ* (bàaw) | question |
| *ກໍ* (kàaw) | *ກະ* (ká) | aussi, alors |
| *ຢູ່ນີ້* (yuu nîi) | *ຢູ່ພີ້* (yuu phîi) | ici |
| *ຢູ່ນັ້ນ* (yuu nân) | *ຢູ່ຫັ້ນ* (yuu hȁn) | là |
| *ແນວໃດ* (náaeo-dài) | *ຈັ່ງໃດ* (jang-dài) | comment |
| *ແນວນີ້* (náaeo-nîi) | *ຈັ່ງຊີ້* (jang-sîi) | comme ça |

## Réagir
- *ແມ່ນແລ້ວ* (maaen lâaeo) — exactement
- *ຊັ້ນບໍ* (sân bàaw) — ah bon ?
- *ຈັກແລ້ວ* (ják lâaeo) — aucune idée
- *ຊ່າງມັນ* (saang mán) — laisse tomber
- *ຕາຍແລ້ວ* (tàai lâaeo) — oh là là, mince !

## Petit dialogue
- *ໄປໃສມາ* (pài sǎi máa) — tu viens d'où ?
- *ໄປຕະຫຼາດມາ ເຈົ້າເດ* (pài tá-lȁat máa jâo dèe) — du marché, et toi ?
- *ຊິໄປກິນເຝີ ໄປນຳກັນບໍ* (si pài kìn fǒoe pài nám kàn bàaw) — je vais manger un pho, tu viens avec moi ?
- *ໄປໄປ ຫິວແລ້ວ* (pài pài hǐu lâaeo) — allez, j'ai faim`,
  exercices: [
    { type: "paires", paires: [["ພີ້", "ici (familier)"], ["ເຂົາເຈົ້າ", "ils"], ["ບຶດໜຶ່ງ", "un instant"], ["ກະ", "aussi"]] },
    { type: "qcm", consigne: "Un ami vous écrit « ໄປບໍ ». Que demande-t-il ?", question: "ໄປບໍ", options: ["Tu viens ?", "Je n'y vais pas.", "N'y va pas !"], reponse: "Tu viens ?", explication: "ບໍ, sans signe de ton : la question à l'oral. ບໍ່ໄປ : ne pas aller." },
    { type: "traduction", sens: "en-fr", question: "ເຈົ້າຊິໄປໃສ", reponses: ["Tu vas où ? / Où vas-tu ? / Où allez-vous ? / Vous allez où ?"] },
    { type: "ecoute", audio: "ມາພີ້ແມະ", traduction: "Viens ici !", options: ["ມາພີ້ແມະ", "ເຈົ້າຊິໄປໃສ", "ລໍຖ້າບຶດໜຶ່ງເດີ"], reponse: "ມາພີ້ແມະ" },
    { type: "traduction", sens: "fr-en", question: "C'est vraiment super.", reponses: ["ຄັກແທ້ໆ"] },
    { type: "paires", paires: [["ແມ່ນແລ້ວ", "c'est ça"], ["ແທ້ໆ", "vraiment"], ["ຫັ້ນ", "là"], ["ຄັກ", "super"]] },
    { type: "traduction", sens: "en-fr", question: "ລໍຖ້າບຶດໜຶ່ງເດີ", reponses: ["Attends un instant. / Attendez un instant. / Une seconde, s'il te plaît."] },
    { type: "ordre", question: "Tu vas où ?", mots: ["ເຈົ້າ", "ຊິ", "ໄປ", "ໃສ"], reponses: ["ເຈົ້າ ຊິ ໄປ ໃສ"] },
    { type: "traduction", sens: "fr-en", question: "Viens ici !", reponses: ["ມາພີ້ແມະ"] },
    { type: "dictee", audio: "ຄັກແທ້ໆ", traduction: "C'est vraiment super.", reponses: ["ຄັກແທ້ໆ"] },
    { type: "trous", question: "ເຈົ້າ___ໄປໃສ (Tu vas où ?)", indice: "(futur, à l'oral)", reponses: ["ຊິ"] },
    { type: "traduction", sens: "fr-en", question: "Attends un instant.", reponses: ["ລໍຖ້າບຶດໜຶ່ງເດີ"] },
  ],
});

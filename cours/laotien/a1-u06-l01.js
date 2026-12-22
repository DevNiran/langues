Cours.lecon("laotien", {
  id: "a1-u06-l01",
  titre: "Les verbes du quotidien",
  objectifs: ["Parler de ses habitudes", "Dire ce qu'on aime", "Dire non avec ບໍ່"],
  vocabulaire: [
    { id: "lo.kin", en: "ກິນ", rom: "kìn", fr: "manger", note: "ກິນເຂົ້າ (kìn khȁo), « manger du riz », veut dire prendre son repas." },
    { id: "lo.duuem", en: "ດື່ມ", rom: "duuem", fr: "boire" },
    { id: "lo.naawn", en: "ນອນ", rom: "náawn", fr: "dormir / se coucher" },
    { id: "lo.tuuen", en: "ຕື່ນ", rom: "tuuen", fr: "se réveiller / se lever" },
    { id: "lo.het-viak", en: "ເຮັດວຽກ", rom: "het-vîak", fr: "travailler" },
    { id: "lo.hian", en: "ຮຽນ", rom: "hían", fr: "étudier / apprendre" },
    { id: "lo.boeng", en: "ເບິ່ງ", rom: "boeng", fr: "regarder" },
    { id: "lo.fang", en: "ຟັງ", rom: "fáng", fr: "écouter" },
    { id: "lo.aan", en: "ອ່ານ", rom: "aan", fr: "lire" },
    { id: "lo.khian", en: "ຂຽນ", rom: "khǐan", fr: "écrire" },
    { id: "lo.mak", en: "ມັກ", rom: "mak", fr: "aimer / aimer bien" },
    { id: "lo.huu", en: "ຮູ້", rom: "hûu", fr: "savoir" },
    { id: "lo.khao-jai", en: "ເຂົ້າໃຈ", rom: "khȁo-jài", fr: "comprendre" },
  ],
  romanisation: {"ຂ້ອຍຮຽນພາສາລາວ": "khȁawy hían pháa-sǎa láao", "ຂ້ອຍ": "khȁawy", "ຮຽນ": "hían", "ພາສາ": "pháa-sǎa", "ລາວ": "láao", "ຂ້ອຍ ຮຽນ ພາສາ ລາວ": "khȁawy hían pháa-sǎa láao", "ເຈົ້າມັກກິນຫຍັງ": "jâo mak kìn nyǎng", "ເຈົ້າ": "jâo", "ມັກ": "mak", "ກິນ": "kìn", "ຫຍັງ": "nyǎng", "ເຈົ້າ ມັກ ກິນ ຫຍັງ": "jâo mak kìn nyǎng", "ຂ້ອຍບໍ່ເຂົ້າໃຈ": "khȁawy baaw khȁo-jài", "ບໍ່": "baaw", "ເຂົ້າໃຈ": "khȁo-jài", "ຂ້ອຍ ບໍ່ ເຂົ້າໃຈ": "khȁawy baaw khȁo-jài", "ລາວບໍ່ດື່ມກາເຟ": "láao baaw duuem kàa-fée", "ດື່ມ": "duuem", "ກາເຟ": "kàa-fée", "ລາວ ບໍ່ ດື່ມ ກາເຟ": "láao baaw duuem kàa-fée", "ຂ້ອຍມັກອ່ານປຶ້ມ": "khȁawy mak aan pûem", "ອ່ານ": "aan", "ປຶ້ມ": "pûem", "ຂ້ອຍ ມັກ ອ່ານ ປຶ້ມ": "khȁawy mak aan pûem", "ລາວເຮັດວຽກ": "láao het-vîak", "ລາວເປັນເຮັດວຽກ": "láao pèn het-vîak", "ແມ່ນລາວເຮັດວຽກ": "maaen láao het-vîak"},
  grammaire: `## Des verbes qui ne changent jamais
Pas de conjugaison : *ຂ້ອຍກິນ* (khȁawy kìn) je mange, *ລາວກິນ* (láao kìn) il mange, *ພວກເຮົາກິນ* (phûak-háo kìn) nous mangeons.

## L'ordre des mots
Comme en français : **sujet + verbe + objet**. *ຂ້ອຍດື່ມນ້ຳ* (khȁawy duuem nâm) — je bois de l'eau.

## Ne… pas : ບໍ່ devant le verbe
*ຂ້ອຍບໍ່ຮູ້* (khȁawy baaw hûu) — je ne sais pas.

## Aimer faire : ມັກ + verbe
*ຂ້ອຍມັກຟັງເພງ* (khȁawy mak fáng phéeng) — j'aime écouter de la musique.

## Les pronoms
| Laotien | Français |
|---|---|
| *ຂ້ອຍ* (khȁawy) | je |
| *ເຈົ້າ* (jâo) | tu, vous |
| *ລາວ* (láao) | il, elle |
| *ພວກເຮົາ* (phûak-háo) | nous |
| *ພວກເຈົ້າ* (phûak-jâo) | vous (plusieurs) |
| *ພວກເຂົາ* (phûak-khǎo) | ils, elles |`,
  exercices: [
    { type: "paires", paires: [["ຕື່ນ", "se réveiller"], ["ຮຽນ", "étudier"], ["ຮູ້", "savoir"], ["ດື່ມ", "boire"]] },
    { type: "qcm", consigne: "Comment dit-on « elle travaille » ?", question: "Le verbe change-t-il ?", options: ["ລາວເຮັດວຽກ", "ລາວເປັນເຮັດວຽກ", "ແມ່ນລາວເຮັດວຽກ"], reponse: "ລາວເຮັດວຽກ", explication: "Le verbe ne change jamais : une seule forme pour tout le monde." },
    { type: "traduction", sens: "en-fr", question: "ຂ້ອຍຮຽນພາສາລາວ", reponses: ["J'apprends le laotien. / J'étudie le laotien."] },
    { type: "ecoute", audio: "ເຈົ້າມັກກິນຫຍັງ", traduction: "Qu'aimez-vous manger ?", options: ["ເຈົ້າມັກກິນຫຍັງ", "ຂ້ອຍບໍ່ເຂົ້າໃຈ", "ຂ້ອຍມັກອ່ານປຶ້ມ"], reponse: "ເຈົ້າມັກກິນຫຍັງ" },
    { type: "ordre", question: "Je ne comprends pas.", mots: ["ຂ້ອຍ", "ບໍ່", "ເຂົ້າໃຈ"], reponses: ["ຂ້ອຍ ບໍ່ ເຂົ້າໃຈ"] },
    { type: "paires", paires: [["ກິນ", "manger"], ["ຟັງ", "écouter"], ["ຂຽນ", "écrire"], ["ເຂົ້າໃຈ", "comprendre"]] },
    { type: "traduction", sens: "en-fr", question: "ລາວບໍ່ດື່ມກາເຟ", reponses: ["Il ne boit pas de café. / Elle ne boit pas de café."] },
    { type: "ordre", question: "J'apprends le laotien.", mots: ["ຂ້ອຍ", "ຮຽນ", "ພາສາ", "ລາວ"], reponses: ["ຂ້ອຍ ຮຽນ ພາສາ ລາວ"] },
    { type: "traduction", sens: "fr-en", question: "Qu'aimez-vous manger ?", reponses: ["ເຈົ້າມັກກິນຫຍັງ"] },
    { type: "dictee", audio: "ຂ້ອຍບໍ່ເຂົ້າໃຈ", traduction: "Je ne comprends pas.", reponses: ["ຂ້ອຍບໍ່ເຂົ້າໃຈ"] },
    { type: "trous", question: "ຂ້ອຍ___ພາສາລາວ (J'apprends le laotien.)", indice: "étudier", reponses: ["ຮຽນ"] },
    { type: "traduction", sens: "fr-en", question: "Il ne boit pas de café.", reponses: ["ລາວບໍ່ດື່ມກາເຟ"] },
    { type: "ecoute", audio: "ຂ້ອຍມັກອ່ານປຶ້ມ", traduction: "J'aime lire.", options: ["ຂ້ອຍມັກອ່ານປຶ້ມ", "ເຈົ້າມັກກິນຫຍັງ", "ລາວບໍ່ດື່ມກາເຟ"], reponse: "ຂ້ອຍມັກອ່ານປຶ້ມ" },
    { type: "traduction", sens: "fr-en", question: "J'aime lire.", reponses: ["ຂ້ອຍມັກອ່ານປຶ້ມ"] },
  ],
});

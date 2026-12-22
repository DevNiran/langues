// Le vocabulaire de cette leçon reste aussi dans les leçons de vocabulaire (voir outils/vocab.py).
Cours.lecon("laotien", {
  id: "a2-u08-l01",
  titre: "Tout, chaque, rien, personne",
  objectifs: ["Dire tout et chaque", "Dire rien, personne, nulle part", "Donner une quantité approximative"],
  vocabulaire: [
    { id: "lo.thuk", en: "ທຸກ", rom: "thuk", fr: "chaque / tous ; pauvre, souffrir" },
    { id: "lo.thang-mot", en: "ທັງໝົດ", rom: "tháng-mót", fr: "tout / en tout" },
    { id: "lo.baaw-mii-phai", en: "ບໍ່ມີໃຜ", rom: "baaw míi phǎi", fr: "personne" },
    { id: "lo.baaw-mii-nyang", en: "ບໍ່ມີຫຍັງ", rom: "baaw míi nyǎng", fr: "rien" },
    { id: "lo.baang-thuea", en: "ບາງເທື່ອ", rom: "bàang thuea", fr: "parfois" },
    { id: "lo.pa-maan", en: "ປະມານ", rom: "pá-máan", fr: "environ" },
    { id: "lo.kueap", en: "ເກືອບ", rom: "kȕeap", fr: "presque" },
    { id: "lo.phiang-taae", en: "ພຽງແຕ່", rom: "phíang-taae", fr: "seulement" },
    { id: "lo.suan-nyai", en: "ສ່ວນໃຫຍ່", rom: "suan-nyai", fr: "la plupart" },
    { id: "lo.phaaw-2", en: "ພໍ", rom: "pháaw", fr: "assez / suffisant" },
    { id: "lo.naawy-2", en: "ໜ້ອຍ", rom: "nȁawy", fr: "peu" },
    { id: "lo.mot", en: "ໝົດ", rom: "mót", fr: "épuisé / tout" },
  ],
  romanisation: {"ບໍ່ມີໃຜຢູ່ເຮືອນ": "baaw míi phǎi yuu húean", "ບໍ່": "baaw", "ມີ": "míi", "ໃຜ": "phǎi", "ຢູ່": "yuu", "ເຮືອນ": "húean", "ບໍ່ ມີ ໃຜ ຢູ່ ເຮືອນ": "baaw míi phǎi yuu húean", "ຂ້ອຍບໍ່ໄດ້ເວົ້າຫຍັງ": "khȁawy baaw dâi vâo nyǎng", "ຂ້ອຍ": "khȁawy", "ໄດ້": "dâi", "ເວົ້າ": "vâo", "ຫຍັງ": "nyǎng", "ຂ້ອຍ ບໍ່ ໄດ້ ເວົ້າ ຫຍັງ": "khȁawy baaw dâi vâo nyǎng", "ທັງໝົດເທົ່າໃດ": "tháng-mót thao-dài", "ທັງໝົດ": "tháng-mót", "ເທົ່າໃດ": "thao-dài", "ທັງໝົດ ເທົ່າໃດ": "tháng-mót thao-dài", "ເຂົ້າໜຽວໝົດແລ້ວ": "khȁo-nǐau mót lâaeo", "ເຂົ້າໜຽວ": "khȁo-nǐau", "ໝົດ": "mót", "ແລ້ວ": "lâaeo", "ເຂົ້າໜຽວ ໝົດ ແລ້ວ": "khȁo-nǐau mót lâaeo", "ຄົນລາວສ່ວນໃຫຍ່ກິນເຂົ້າໜຽວ": "khón láao suan-nyai kìn khȁo-nǐau", "ຄົນ": "khón", "ລາວ": "láao", "ສ່ວນໃຫຍ່": "suan-nyai", "ກິນ": "kìn", "ຄົນ ລາວ ສ່ວນໃຫຍ່ ກິນ ເຂົ້າໜຽວ": "khón láao suan-nyai kìn khȁo-nǐau", "ບໍ່ມີໃຜຮູ້": "baaw míi phǎi hûu"},
  grammaire: `## Rien, personne : ບໍ່ + mot interrogatif
| Laotien | Français |
|---|---|
| *ບໍ່ມີໃຜມາ* (baaw míi phǎi máa) | personne n'est venu |
| *ບໍ່ກິນຫຍັງ* (baaw kìn nyǎng) | ne rien manger |
| *ບໍ່ໄປໃສ* (baaw pài sǎi) | n'aller nulle part |

## N'importe qui, tout le monde : + ກໍ
Le même mot interrogatif suivi de **ກໍ** veut dire « n'importe » : *ໃຜກໍຮູ້* (phǎi kàaw hûu) — tout le monde le sait. *ກິນຫຍັງກໍໄດ້* (kìn nyǎng kàaw dâi) — manger n'importe quoi, ça me va.

## Tous et chaque
- **ທຸກ + classificateur** : *ທຸກຄົນ* (thuk khón) tout le monde, *ທຸກມື້* (thuk mûue) tous les jours
- **ທັງໝົດ** à la fin : *ຫ້າຄົນທັງໝົດ* (hȁa khón tháng-mót) — cinq personnes en tout`,
  exercices: [
    { type: "paires", paires: [["ບໍ່ມີໃຜ", "personne"], ["ພຽງແຕ່", "seulement"], ["ພໍ", "assez"], ["ເກືອບ", "presque"]] },
    { type: "qcm", consigne: "« ໃຜ » dans « ບໍ່ມີໃຜ » veut dire…", question: "ບໍ່ມີໃຜຮູ້", options: ["personne", "qui", "tout le monde"], reponse: "personne", explication: "Négation + mot interrogatif = rien, personne, nulle part." },
    { type: "traduction", sens: "en-fr", question: "ບໍ່ມີໃຜຢູ່ເຮືອນ", reponses: ["Il n'y a personne à la maison. / Personne n'est à la maison."] },
    { type: "ecoute", audio: "ຂ້ອຍບໍ່ໄດ້ເວົ້າຫຍັງ", traduction: "Je n'ai rien dit.", options: ["ຂ້ອຍບໍ່ໄດ້ເວົ້າຫຍັງ", "ເຂົ້າໜຽວໝົດແລ້ວ", "ຄົນລາວສ່ວນໃຫຍ່ກິນເຂົ້າໜຽວ"], reponse: "ຂ້ອຍບໍ່ໄດ້ເວົ້າຫຍັງ" },
    { type: "traduction", sens: "fr-en", question: "Combien en tout ?", reponses: ["ທັງໝົດເທົ່າໃດ"] },
    { type: "paires", paires: [["ທຸກ", "chaque"], ["ບໍ່ມີຫຍັງ", "rien"], ["ໜ້ອຍ", "peu"], ["ບາງເທື່ອ", "parfois"]] },
    { type: "traduction", sens: "en-fr", question: "ເຂົ້າໜຽວໝົດແລ້ວ", reponses: ["Il n'y a plus de riz gluant. / Le riz gluant est fini. / Il ne reste plus de riz gluant."] },
    { type: "ordre", question: "Il n'y a personne à la maison.", mots: ["ບໍ່", "ມີ", "ໃຜ", "ຢູ່", "ເຮືອນ"], reponses: ["ບໍ່ ມີ ໃຜ ຢູ່ ເຮືອນ"] },
    { type: "traduction", sens: "fr-en", question: "Je n'ai rien dit.", reponses: ["ຂ້ອຍບໍ່ໄດ້ເວົ້າຫຍັງ"] },
    { type: "dictee", audio: "ທັງໝົດເທົ່າໃດ", traduction: "Combien en tout ?", reponses: ["ທັງໝົດເທົ່າໃດ"] },
    { type: "trous", question: "ຄົນລາວ___ກິນເຂົ້າໜຽວ (La plupart des Laotiens mangent du riz gluant.)", indice: "la plupart", reponses: ["ສ່ວນໃຫຍ່"] },
    { type: "traduction", sens: "fr-en", question: "Il n'y a plus de riz gluant.", reponses: ["ເຂົ້າໜຽວໝົດແລ້ວ"] },
    { type: "ecoute", audio: "ຄົນລາວສ່ວນໃຫຍ່ກິນເຂົ້າໜຽວ", traduction: "La plupart des Laotiens mangent du riz gluant.", options: ["ຄົນລາວສ່ວນໃຫຍ່ກິນເຂົ້າໜຽວ", "ຂ້ອຍບໍ່ໄດ້ເວົ້າຫຍັງ", "ທັງໝົດເທົ່າໃດ"], reponse: "ຄົນລາວສ່ວນໃຫຍ່ກິນເຂົ້າໜຽວ" },
    { type: "traduction", sens: "fr-en", question: "La plupart des Laotiens mangent du riz gluant.", reponses: ["ຄົນລາວສ່ວນໃຫຍ່ກິນເຂົ້າໜຽວ"] },
  ],
});

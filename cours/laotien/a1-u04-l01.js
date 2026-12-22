Cours.lecon("laotien", {
  id: "a1-u04-l01",
  titre: "De 1 à 100",
  objectifs: ["Compter jusqu'à 100", "Dire son âge", "Reconnaître les chiffres laotiens"],
  vocabulaire: [
    { id: "lo.nueng", en: "ໜຶ່ງ", rom: "nueng", fr: "un (1)", note: "Chiffre : ໑" },
    { id: "lo.saawng", en: "ສອງ", rom: "sǎawng", fr: "deux (2)", note: "Chiffre : ໒" },
    { id: "lo.saam", en: "ສາມ", rom: "sǎam", fr: "trois (3)", note: "Chiffre : ໓" },
    { id: "lo.sii", en: "ສີ່", rom: "sii", fr: "quatre (4)", note: "Chiffre : ໔" },
    { id: "lo.haa", en: "ຫ້າ", rom: "hȁa", fr: "cinq (5)", note: "Chiffre : ໕" },
    { id: "lo.hok", en: "ຫົກ", rom: "hók", fr: "six (6)", note: "Chiffre : ໖" },
    { id: "lo.jet", en: "ເຈັດ", rom: "jét", fr: "sept (7)", note: "Chiffre : ໗" },
    { id: "lo.paaet", en: "ແປດ", rom: "pȁaet", fr: "huit (8)", note: "Chiffre : ໘" },
    { id: "lo.kao", en: "ເກົ້າ", rom: "kâo", fr: "neuf (9)", note: "Chiffre : ໙" },
    { id: "lo.sip", en: "ສິບ", rom: "síp", fr: "dix (10)" },
    { id: "lo.saao", en: "ຊາວ", rom: "sáao", fr: "vingt (20)", note: "Un mot à part, pas « deux-dix »." },
    { id: "lo.haawy", en: "ຮ້ອຍ", rom: "hâawy", fr: "cent (100)" },
    { id: "lo.aa-nyu", en: "ອາຍຸ", rom: "àa-nyu", fr: "âge", exemple: { en: "ຂ້ອຍອາຍຸຊາວຫ້າປີ", rom: "khȁawy àa-nyu sáao-hȁa pìi", fr: "J'ai vingt-cinq ans." } },
    { id: "lo.pii", en: "ປີ", rom: "pìi", fr: "an / année" },
  ],
  romanisation: {"ເຈົ້າອາຍຸຈັກປີ": "jâo àa-nyu ják pìi", "ເຈົ້າ": "jâo", "ອາຍຸ": "àa-nyu", "ຈັກ": "ják", "ປີ": "pìi", "ເຈົ້າ ອາຍຸ ຈັກ ປີ": "jâo àa-nyu ják pìi", "ຂ້ອຍອາຍຸສາມສິບປີ": "khȁawy àa-nyu sǎam-síp pìi", "ຂ້ອຍ": "khȁawy", "ສາມສິບ": "sǎam-síp", "ຂ້ອຍ ອາຍຸ ສາມສິບ ປີ": "khȁawy àa-nyu sǎam-síp pìi", "ຊາວເອັດ": "sáao-ét", "ຫ້າສິບເກົ້າ": "hȁa-síp-kâo", "ສອງຮ້ອຍ": "sǎawng-hâawy", "ຊາວ": "sáao", "ສອງສິບ": "sǎawng-síp", "ສິບສອງ": "síp-sǎawng", "ສິບເອັດ": "síp-ét", "ສິບໜຶ່ງ": "síp-nueng", "ໜຶ່ງສິບ": "nueng-síp"},
  grammaire: `## Construire les nombres
- **11 à 19** : dix + unité. *ສິບສອງ* (síp-sǎawng) 12, *ສິບຫ້າ* (síp-hȁa) 15.
- **20** : *ຊາວ* (sáao), un mot à part. *ຊາວສາມ* (sáao-sǎam) 23.
- **30 à 90** : unité + dix. *ສາມສິບ* (sǎam-síp) 30, *ແປດສິບ* (pȁaet-síp) 80.

## Le « un » qui change
Après une dizaine, *ໜຶ່ງ* (nueng) devient **ເອັດ** : *ສິບເອັດ* (síp-ét) 11, *ຊາວເອັດ* (sáao-ét) 21, *ສາມສິບເອັດ* (sǎam-síp-ét) 31.

## L'âge
**Personne + ອາຍຸ + nombre + ປີ** : *ຂ້ອຍອາຍຸຊາວປີ* (khȁawy àa-nyu sáao pìi) — j'ai 20 ans.

## Les chiffres laotiens
| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| ໐ | ໑ | ໒ | ໓ | ໔ | ໕ | ໖ | ໗ | ໘ | ໙ |

On les voit sur les billets et les documents officiels, mais **1, 2, 3** sont les plus courants dans la rue.`,
  exercices: [
    { type: "paires", paires: [["ອາຍຸ", "âge"], ["ປີ", "an"], ["ສິບ", "dix (10)"], ["ຊາວ", "vingt (20)"]] },
    { type: "qcm", consigne: "Comment dit-on 20 ?", question: "20", options: ["ຊາວ", "ສອງສິບ", "ສິບສອງ"], reponse: "ຊາວ", explication: "ສິບສອງ, c'est 12." },
    { type: "traduction", sens: "en-fr", question: "ເຈົ້າອາຍຸຈັກປີ", reponses: ["Quel âge avez-vous ? / Quel âge as-tu ? / Tu as quel âge ? / Vous avez quel âge ?"] },
    { type: "ecoute", audio: "ຂ້ອຍອາຍຸສາມສິບປີ", traduction: "J'ai trente ans.", options: ["ຂ້ອຍອາຍຸສາມສິບປີ", "ຫ້າສິບເກົ້າ", "ຊາວເອັດ"], reponse: "ຂ້ອຍອາຍຸສາມສິບປີ" },
    { type: "traduction", sens: "fr-en", question: "vingt-et-un", reponses: ["ຊາວເອັດ"] },
    { type: "paires", paires: [["ຫົກ", "six (6)"], ["ຮ້ອຍ", "cent (100)"], ["ສີ່", "quatre (4)"], ["ສາມ", "trois (3)"]] },
    { type: "traduction", sens: "en-fr", question: "ຫ້າສິບເກົ້າ", reponses: ["cinquante-neuf / 59"] },
    { type: "ordre", question: "Quel âge avez-vous ?", mots: ["ເຈົ້າ", "ອາຍຸ", "ຈັກ", "ປີ"], reponses: ["ເຈົ້າ ອາຍຸ ຈັກ ປີ"] },
    { type: "qcm", consigne: "Comment dit-on 11 ?", question: "11", options: ["ສິບເອັດ", "ສິບໜຶ່ງ", "ໜຶ່ງສິບ"], reponse: "ສິບເອັດ", explication: "Après une dizaine, « un » devient ເອັດ." },
    { type: "traduction", sens: "fr-en", question: "J'ai trente ans.", reponses: ["ຂ້ອຍອາຍຸສາມສິບປີ"] },
    { type: "dictee", audio: "ຊາວເອັດ", traduction: "vingt-et-un", reponses: ["ຊາວເອັດ"] },
    { type: "trous", question: "ເຈົ້າ___ຈັກປີ (Quel âge avez-vous ?)", indice: "âge", reponses: ["ອາຍຸ"] },
    { type: "traduction", sens: "fr-en", question: "cinquante-neuf", reponses: ["ຫ້າສິບເກົ້າ"] },
    { type: "ecoute", audio: "ສອງຮ້ອຍ", traduction: "deux cents", options: ["ສອງຮ້ອຍ", "ຂ້ອຍອາຍຸສາມສິບປີ", "ຊາວເອັດ"], reponse: "ສອງຮ້ອຍ" },
    { type: "traduction", sens: "fr-en", question: "deux cents", reponses: ["ສອງຮ້ອຍ"] },
  ],
});

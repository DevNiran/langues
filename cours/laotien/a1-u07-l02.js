Cours.lecon("laotien", {
  id: "a1-u07-l02",
  titre: "Les jours et les dates",
  objectifs: ["Nommer les jours et les mois", "Dire une date", "Dire « la semaine prochaine »"],
  vocabulaire: [
    { id: "lo.van-jan", en: "ວັນຈັນ", rom: "ván-jàn", fr: "lundi" },
    { id: "lo.van-ang-khaan", en: "ວັນອັງຄານ", rom: "ván-àng-kháan", fr: "mardi" },
    { id: "lo.van-phut", en: "ວັນພຸດ", rom: "ván-phut", fr: "mercredi" },
    { id: "lo.van-pha-hat", en: "ວັນພະຫັດ", rom: "ván-pha-hát", fr: "jeudi" },
    { id: "lo.van-suk", en: "ວັນສຸກ", rom: "ván-súk", fr: "vendredi" },
    { id: "lo.van-sao", en: "ວັນເສົາ", rom: "ván-sǎo", fr: "samedi" },
    { id: "lo.van-aa-thit", en: "ວັນອາທິດ", rom: "ván-àa-thit", fr: "dimanche" },
    { id: "lo.muue", en: "ມື້", rom: "mûue", fr: "jour / journée" },
    { id: "lo.aa-thit", en: "ອາທິດ", rom: "àa-thit", fr: "semaine" },
    { id: "lo.duean", en: "ເດືອນ", rom: "dùean", fr: "mois / lune" },
    { id: "lo.van-thii", en: "ວັນທີ", rom: "ván-thíi", fr: "date / le (+ jour du mois)" },
    { id: "lo.naa", en: "ໜ້າ", rom: "nȁa", fr: "prochain ; visage", note: "ອາທິດໜ້າ (àa-thit nȁa) : la semaine prochaine." },
    { id: "lo.laaeo-nii", en: "ແລ້ວນີ້", rom: "lâaeo-nîi", fr: "dernier / passé", note: "ອາທິດແລ້ວນີ້ (àa-thit lâaeo-nîi) : la semaine dernière." },
  ],
  romanisation: {"ມື້ນີ້ແມ່ນວັນຫຍັງ": "mûue-nîi maaen ván-nyǎng", "ມື້ນີ້": "mûue-nîi", "ແມ່ນ": "maaen", "ວັນຫຍັງ": "ván-nyǎng", "ມື້ນີ້ ແມ່ນ ວັນຫຍັງ": "mûue-nîi maaen ván-nyǎng", "ມື້ນີ້ແມ່ນວັນສຸກ": "mûue-nîi maaen ván-súk", "ວັນສຸກ": "ván-súk", "ມື້ນີ້ ແມ່ນ ວັນສຸກ": "mûue-nîi maaen ván-súk", "ອາທິດໜ້າຂ້ອຍຈະໄປລາວ": "àa-thit nȁa khȁawy já pài láao", "ອາທິດ": "àa-thit", "ໜ້າ": "nȁa", "ຂ້ອຍ": "khȁawy", "ຈະ": "já", "ໄປ": "pài", "ລາວ": "láao", "ອາທິດ ໜ້າ ຂ້ອຍ ຈະ ໄປ ລາວ": "àa-thit nȁa khȁawy já pài láao", "ວັນທີສິບສີ່ເມສາ": "ván-thíi síp-sii mée-sǎa", "ວັນທີ": "ván-thíi", "ສິບສີ່": "síp-sii", "ເມສາ": "mée-sǎa", "ວັນທີ ສິບສີ່ ເມສາ": "ván-thíi síp-sii mée-sǎa", "ມັງກອນ": "máng-kàawn", "ຕຸລາ": "tú-láa"},
  grammaire: `## Les jours
Ils commencent tous par **ວັນ** (jour), comme « -di » en français. Dans la conversation : *ມື້* (mûue) — une journée.

## Les mois
| | | |
|---|---|---|
| *ມັງກອນ* (máng-kàawn) janvier | *ພຶດສະພາ* (phuet-sá-pháa) mai | *ກັນຍາ* (kàn-nyáa) septembre |
| *ກຸມພາ* (kùm-pháa) février | *ມິຖຸນາ* (mi-thú-náa) juin | *ຕຸລາ* (tú-láa) octobre |
| *ມີນາ* (míi-náa) mars | *ກໍລະກົດ* (kàaw-la-kót) juillet | *ພະຈິກ* (pha-jík) novembre |
| *ເມສາ* (mée-sǎa) avril | *ສິງຫາ* (sǐng-hǎa) août | *ທັນວາ* (thán-váa) décembre |

## Dire une date
**ວັນທີ + nombre + mois** : *ວັນທີຫ້າມີນາ* (ván-thíi hȁa míi-náa) — le 5 mars.

## Prochain, dernier
- *ເດືອນໜ້າ* (dùean nȁa) — le mois prochain
- *ປີແລ້ວນີ້* (pìi lâaeo-nîi) — l'année dernière`,
  exercices: [
    { type: "paires", paires: [["ວັນອັງຄານ", "mardi"], ["ວັນພະຫັດ", "jeudi"], ["ວັນອາທິດ", "dimanche"], ["ແລ້ວນີ້", "dernier"]] },
    { type: "qcm", consigne: "En quel mois tombe le Nouvel An laotien (ປີໃໝ່ລາວ) ?", question: "Mi-avril", options: ["ເມສາ", "ມັງກອນ", "ຕຸລາ"], reponse: "ເມສາ", explication: "On le fête à la mi-avril, en s'aspergeant d'eau." },
    { type: "traduction", sens: "en-fr", question: "ມື້ນີ້ແມ່ນວັນຫຍັງ", reponses: ["Quel jour sommes-nous ? / Quel jour on est ? / On est quel jour aujourd'hui ? / Quel jour sommes-nous aujourd'hui ?"] },
    { type: "ecoute", audio: "ມື້ນີ້ແມ່ນວັນສຸກ", traduction: "Aujourd'hui, c'est vendredi.", options: ["ມື້ນີ້ແມ່ນວັນສຸກ", "ອາທິດໜ້າຂ້ອຍຈະໄປລາວ", "ວັນທີສິບສີ່ເມສາ"], reponse: "ມື້ນີ້ແມ່ນວັນສຸກ" },
    { type: "ordre", question: "La semaine prochaine, je vais au Laos.", mots: ["ອາທິດ", "ໜ້າ", "ຂ້ອຍ", "ຈະ", "ໄປ", "ລາວ"], reponses: ["ອາທິດ ໜ້າ ຂ້ອຍ ຈະ ໄປ ລາວ"] },
    { type: "paires", paires: [["ເດືອນ", "mois"], ["ວັນເສົາ", "samedi"], ["ອາທິດ", "semaine"], ["ວັນຈັນ", "lundi"]] },
    { type: "traduction", sens: "en-fr", question: "ວັນທີສິບສີ່ເມສາ", reponses: ["le quatorze avril / le 14 avril"] },
    { type: "ordre", question: "Quel jour sommes-nous ?", mots: ["ມື້ນີ້", "ແມ່ນ", "ວັນຫຍັງ"], reponses: ["ມື້ນີ້ ແມ່ນ ວັນຫຍັງ"] },
    { type: "traduction", sens: "fr-en", question: "Aujourd'hui, c'est vendredi.", reponses: ["ມື້ນີ້ແມ່ນວັນສຸກ"] },
    { type: "dictee", audio: "ອາທິດໜ້າຂ້ອຍຈະໄປລາວ", traduction: "La semaine prochaine, je vais au Laos.", reponses: ["ອາທິດໜ້າຂ້ອຍຈະໄປລາວ"] },
    { type: "trous", question: "ອາທິດ___ຂ້ອຍຈະໄປລາວ (La semaine prochaine, je vais au Laos.)", indice: "prochain", reponses: ["ໜ້າ"] },
    { type: "traduction", sens: "fr-en", question: "le quatorze avril", reponses: ["ວັນທີສິບສີ່ເມສາ"] },
  ],
});

Cours.lecon("japonais", {
  id: "a1-u11-l02",
  titre: "Les nombres en kanji",
  objectifs: ["Lire les nombres en kanji", "Lire un prix", "Lire une date"],
  vocabulaire: [
    { id: "ja.ichi-a1-u11-l02", en: "一", rom: "ichi", fr: "un (kanji)", note: "一番 : « numéro un ».", exemple: { en: "一ばん すきです。", rom: "ichiban suki desu.", fr: "C'est ce que je préfère." } },
    { id: "ja.san-a1-u11-l02", en: "三", rom: "san", fr: "trois", exemple: { en: "三月に いきます。", rom: "sangatsu ni ikimasu.", fr: "J'y vais en mars." } },
    { id: "ja.go", en: "五", rom: "go", fr: "cinq", exemple: { en: "いま 五じです。", rom: "ima goji desu.", fr: "Il est cinq heures." } },
    { id: "ja.ju-a1-u11-l02", en: "十", rom: "jū", fr: "dix (kanji)", exemple: { en: "十ぷん まって ください。", rom: "juppun matte kudasai.", fr: "Attendez dix minutes, s'il vous plaît." } },
    { id: "ja.hyaku-a1-u11-l02", en: "百", rom: "hyaku", fr: "cent (kanji)", exemple: { en: "三百円です。", rom: "sanbyakuen desu.", fr: "Ça fait trois cents yens." } },
    { id: "ja.en-a1-u11-l02", en: "円", rom: "en", fr: "yen (kanji)", exemple: { en: "千円さつが あります。", rom: "sen'en satsu ga arimasu.", fr: "J'ai un billet de mille yens." } },
  ],
  grammaire: `## Les nombres
| | | | |
|---|---|---|---|
| 1 *一* | 2 *二* | 3 *三* | 4 *四* |
| 5 *五* | 6 *六* | 7 *七* | 8 *八* |
| 9 *九* | 10 *十* | 100 *百* | 1 000 *千* |
| 10 000 *万* | yen *円* | | |

## Lire un prix
| Écrit | Lecture |
|---|---|
| *二百円* | nihyakuen |
| *千五百円* | sen gohyakuen |
| *三万円* | sanman'en |

## Lire une date
*二〇二七年 五月 三日* (nen, gatsu, ka/nichi) : **année, mois, jour**

## Les chiffres arabes aussi
Sur l'étiquette : *500円*. Sur un menu traditionnel : *五百円*.`,
  romanisation: {"百円":"hyakuen"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 五 »", options: ["5", "6", "9"], reponse: "5" },
    { type: "paires", paires: [["一", "un (kanji)"], ["三", "trois"], ["五", "cinq"], ["十", "dix (kanji)"], ["百", "cent (kanji)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 七 »", options: ["7", "8", "10"], reponse: "7" },
    { type: "ordre", question: "Attendez dix minutes, s'il vous plaît.", mots: ["十ぷん", "まって", "ください。"], reponses: ["十ぷん まって ください。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 千五百円 »", options: ["1 500 yens", "5 100 yens", "150 yens"], reponse: "1 500 yens" },
    { type: "dictee", audio: "一ばん すきです。", traduction: "C'est ce que je préfère.", reponses: ["一ばん すきです。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 五月 »", options: ["mai", "cinq heures", "septembre"], reponse: "mai" },
    { type: "ecoute", audio: "三月に いきます。", traduction: "J'y vais en mars.", options: ["三月に いきます。", "いま 五じです。", "千円さつが あります。"], reponse: "三月に いきます。" },
    { type: "traduction", sens: "fr-en", question: "cent yens", reponses: ["百円 / ひゃくえん / 100円"] },
    { type: "ordre", question: "J'ai un billet de mille yens.", mots: ["千円さつが", "あります。"], reponses: ["千円さつが あります。"] },
    { type: "dictee", audio: "いま 五じです。", traduction: "Il est cinq heures.", reponses: ["いま 五じです。"] },
  ],
});

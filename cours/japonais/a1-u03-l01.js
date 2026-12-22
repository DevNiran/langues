Cours.lecon("japonais", {
  id: "a1-u03-l01",
  titre: "わたしは 〜 です",
  objectifs: ["Se présenter", "Employer は et です", "Dire son métier"],
  vocabulaire: [
    { id: "ja.watashi", en: "わたし", rom: "watashi", fr: "je / moi", exemple: { en: "わたしは がくせいです。", rom: "watashi wa gakusei desu.", fr: "Je suis étudiant(e)." } },
    { id: "ja.desu-a1-u03-l01", en: "です", rom: "desu", fr: "c'est / je suis / il est", note: "Le « u » s'entend à peine : « dess ».", exemple: { en: "これは ほんです。", rom: "kore wa hon desu.", fr: "C'est un livre." } },
    { id: "ja.gakusei", en: "がくせい", rom: "gakusei", fr: "étudiant(e)", exemple: { en: "あの ひとは がくせいです。", rom: "ano hito wa gakusei desu.", fr: "Cette personne est étudiante." } },
    { id: "ja.sensei", en: "せんせい", rom: "sensei", fr: "professeur", note: "Jamais pour parler de soi.", exemple: { en: "やまださんは せんせいです。", rom: "Yamada-san wa sensei desu.", fr: "M./Mme Yamada est professeur." } },
    { id: "ja.kaishain", en: "かいしゃいん", rom: "kaishain", fr: "employé(e) de bureau", exemple: { en: "あには かいしゃいんです。", rom: "ani wa kaishain desu.", fr: "Mon grand frère est employé de bureau." } },
    { id: "ja.hajimemashite", en: "はじめまして", rom: "hajimemashite", fr: "enchanté(e) (première rencontre)", exemple: { en: "はじめまして、 マリーです。", rom: "hajimemashite, Marī desu.", fr: "Enchantée, je suis Marie." } },
  ],
  grammaire: `## X は Y です
| Thème | は | Information | です |
|---|---|---|---|
| *わたし* | *は* | *がくせい* | *です* |

*は* s'écrit « ha » mais se lit **« wa »** quand il marque le thème : « en ce qui concerne moi, étudiant ».

## Ni article, ni pluriel, ni genre
*がくせい* = un étudiant, l'étudiante, des étudiants.

## « Je » disparaît
Si c'est évident : *がくせいです。* (gakusei desu) suffit. Trop de *わたし* sonne lourd.

## さん
*-さん* (-san) après le nom des **autres**, jamais du sien : *マリーです*, mais *やまだ**さん***.

## La présentation complète
*はじめまして。マリーです。どうぞ よろしく おねがいします。* (… dōzo yoroshiku onegai shimasu)`,
  romanisation: {"は":"wa","です":"desu","わたしは がくせいです。":"watashi wa gakusei desu","がくせいです。":"gakusei desu","マリーです":"Marī desu","マリーさんです":"Marī-san desu","マリーせんせいです":"Marī-sensei desu"},
  exercices: [
    { type: "trous", question: "わたし___ がくせいです。", indice: "(thème)", reponses: ["は"] },
    { type: "paires", paires: [["わたし", "je / moi"], ["です", "c'est / je suis / il est"], ["がくせい", "étudiant(e)"], ["せんせい", "professeur"], ["かいしゃいん", "employé(e) de bureau"]] },
    { type: "trous", question: "わたしは せんせい___。", indice: "suis", reponses: ["です"] },
    { type: "ordre", question: "Cette personne est étudiante.", mots: ["あの", "ひとは", "がくせいです。"], reponses: ["あの ひとは がくせいです。"] },
    { type: "traduction", sens: "fr-en", question: "Je suis étudiant.", reponses: ["わたしは がくせいです。 / 私は学生です / がくせいです。 / 学生です"] },
    { type: "dictee", audio: "わたしは がくせいです。", traduction: "Je suis étudiant(e).", reponses: ["わたしは がくせいです。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour parler de vous, dites", options: ["マリーです", "マリーさんです", "マリーせんせいです"], reponse: "マリーです" },
    { type: "ecoute", audio: "これは ほんです。", traduction: "C'est un livre.", options: ["これは ほんです。", "やまださんは せんせいです。", "あには かいしゃいんです。"], reponse: "これは ほんです。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« は » du thème se lit", options: ["wa", "ha", "ba"], reponse: "wa" },
    { type: "ordre", question: "Mon grand frère est employé de bureau.", mots: ["あには", "かいしゃいんです。"], reponses: ["あには かいしゃいんです。"] },
    { type: "dictee", audio: "やまださんは せんせいです。", traduction: "M./Mme Yamada est professeur.", reponses: ["やまださんは せんせいです。"] },
  ],
});

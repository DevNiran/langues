Cours.lecon("japonais", {
  id: "a1-u11-l01",
  titre: "日, 月, 人, 山, 川",
  objectifs: ["Lire cinq premiers kanji", "Comprendre les deux lectures", "Reconnaître des mots composés"],
  vocabulaire: [
    { id: "ja.hi", en: "日", rom: "hi", fr: "soleil / jour", note: "Aussi にち (nichi) dans 日よう日.", exemple: { en: "日が でました。", rom: "hi ga demashita.", fr: "Le soleil s'est levé." } },
    { id: "ja.tsuki", en: "月", rom: "tsuki", fr: "lune / mois", note: "Aussi げつ (getsu), がつ (gatsu).", exemple: { en: "月が きれいです。", rom: "tsuki ga kirei desu.", fr: "La lune est belle." } },
    { id: "ja.hito-a1-u11-l01", en: "人", rom: "hito", fr: "personne", note: "Aussi じん (jin), にん (nin).", exemple: { en: "あの 人は だれですか。", rom: "ano hito wa dare desu ka.", fr: "Qui est cette personne ?" } },
    { id: "ja.yama", en: "山", rom: "yama", fr: "montagne", exemple: { en: "山に のぼります。", rom: "yama ni noborimasu.", fr: "Je fais l'ascension d'une montagne." } },
    { id: "ja.kawa", en: "川", rom: "kawa", fr: "rivière", exemple: { en: "川で およぎました。", rom: "kawa de oyogimashita.", fr: "J'ai nagé dans la rivière." } },
    { id: "ja.nihon", en: "日本", rom: "nihon", fr: "Japon", note: "« l'origine du soleil ».", exemple: { en: "日本は やまが おおいです。", rom: "nihon wa yama ga ōi desu.", fr: "Le Japon a beaucoup de montagnes." } },
  ],
  grammaire: `## Un kanji = une idée
| Kanji | On y voit | Sens |
|---|---|---|
| *日* | un soleil carré | soleil, jour |
| *月* | un croissant | lune, mois |
| *人* | deux jambes | personne |
| *山* | trois sommets | montagne |
| *川* | l'eau qui coule | rivière |

## Pourquoi deux lectures ?
| | Origine | Quand |
|---|---|---|
| **kun** | japonaise | kanji **seul** : *山* yama |
| **on** | chinoise | dans un **mot composé** : *ふじ山* Fuji-**san** |

Apprenez les **mots**, pas les listes de lectures.

## Trois écritures dans une phrase
*わたしは **日本人**です。* : kanji pour le sens, hiragana pour la grammaire, katakana pour l'étranger.`,
  romanisation: {"人":"hito","川":"kawa"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 山 »", options: ["montagne", "rivière", "personne"], reponse: "montagne" },
    { type: "paires", paires: [["日", "soleil / jour"], ["月", "lune / mois"], ["人", "personne"], ["山", "montagne"], ["川", "rivière"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 月 »", options: ["lune / mois", "soleil / jour", "arbre"], reponse: "lune / mois" },
    { type: "ordre", question: "Qui est cette personne ?", mots: ["あの", "人は", "だれですか。"], reponses: ["あの 人は だれですか。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 日本人 » se lit", options: ["nihonjin", "nihonhito", "nichihonnin"], reponse: "nihonjin" },
    { type: "dictee", audio: "日本は やまが おおいです。", traduction: "Le Japon a beaucoup de montagnes.", reponses: ["日本は やまが おおいです。"] },
    { type: "trous", question: "あの ___は だれですか。", indice: "personne", reponses: ["人 / ひと"] },
    { type: "ecoute", audio: "日が でました。", traduction: "Le soleil s'est levé.", options: ["日が でました。", "月が きれいです。", "山に のぼります。"], reponse: "日が でました。" },
    { type: "traduction", sens: "fr-en", question: "rivière", reponses: ["川 / かわ"] },
    { type: "ordre", question: "Je fais l'ascension d'une montagne.", mots: ["山に", "のぼります。"], reponses: ["山に のぼります。"] },
    { type: "dictee", audio: "月が きれいです。", traduction: "La lune est belle.", reponses: ["月が きれいです。"] },
  ],
});

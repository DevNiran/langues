Cours.lecon("japonais", {
  id: "a1-u06-l01",
  titre: "Ma famille, ta famille",
  objectifs: ["Parler de sa famille", "Parler de la famille des autres", "Présenter quelqu'un"],
  vocabulaire: [
    { id: "ja.kazoku", en: "かぞく", rom: "kazoku", fr: "famille", note: "4 personnes : よにん (yonin).", exemple: { en: "かぞくは よにんです。", rom: "kazoku wa yonin desu.", fr: "Nous sommes quatre dans la famille." } },
    { id: "ja.haha", en: "はは", rom: "haha", fr: "ma mère", exemple: { en: "ははは いしゃです。", rom: "haha wa isha desu.", fr: "Ma mère est médecin." } },
    { id: "ja.okasan", en: "おかあさん", rom: "okāsan", fr: "mère (d'un autre) / maman", exemple: { en: "おかあさんは おげんきですか。", rom: "okāsan wa ogenki desu ka.", fr: "Votre mère va bien ?" } },
    { id: "ja.chichi", en: "ちち", rom: "chichi", fr: "mon père", exemple: { en: "ちちは ろくじゅっさいです。", rom: "chichi wa rokujussai desu.", fr: "Mon père a soixante ans." } },
    { id: "ja.ane", en: "あね", rom: "ane", fr: "ma grande sœur", exemple: { en: "あねは とうきょうに います。", rom: "ane wa Tōkyō ni imasu.", fr: "Ma grande sœur est à Tokyo." } },
    { id: "ja.kodomo", en: "こども", rom: "kodomo", fr: "enfant", exemple: { en: "こどもは こうえんに います。", rom: "kodomo wa kōen ni imasu.", fr: "Les enfants sont au parc." } },
  ],
  grammaire: `## Deux séries de mots
| | la mienne | la vôtre, ou en l'appelant |
|---|---|---|
| père | *ちち* chichi | *おとうさん* otōsan |
| mère | *はは* haha | *おかあさん* okāsan |
| grand frère | *あに* ani | *おにいさん* onīsan |
| grande sœur | *あね* ane | *おねえさん* onēsan |
| petit frère | *おとうと* otōto | *おとうとさん* otōto-san |
| petite sœur | *いもうと* imōto | *いもうとさん* imōto-san |
| mari | *おっと* otto | *ごしゅじん* goshujin |
| femme | *つま* tsuma | *おくさん* okusan |

La **modestie** pour les siens, le **respect** pour les autres.

## À la maison
On appelle les aînés par leur titre : *おかあさん！*, les cadets par leur prénom.

## Attention au son long
*おば**あ**さん* grand-mère, *おばさん* tante ; *おじ**い**さん* grand-père, *おじさん* oncle.`,
  romanisation: {"はは":"haha","おかあさん":"okāsan","おくさん":"okusan","おねえさん":"onēsan","あね":"ane","いもうと":"imōto","ちちは せんせいです。":"chichi wa sensei desu","ちちは きょうしです。":"chichi wa kyōshi desu","かぞく":"kazoku","おかあさんは おげんきですか。":"okāsan wa ogenki desu ka"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Votre propre mère, en parlant à un collègue :", options: ["はは", "おかあさん", "おくさん"], reponse: "はは" },
    { type: "paires", paires: [["かぞく", "famille"], ["はは", "ma mère"], ["おかあさん", "mère (d'un autre) / maman"], ["ちち", "mon père"], ["あね", "ma grande sœur"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "La grande sœur d'un ami :", options: ["おねえさん", "あね", "いもうと"], reponse: "おねえさん" },
    { type: "ordre", question: "Ma grande sœur est à Tokyo.", mots: ["あねは", "とうきょうに", "います。"], reponses: ["あねは とうきょうに います。"] },
    { type: "traduction", sens: "fr-en", question: "Mon père est professeur.", reponses: ["ちちは せんせいです。 / 父は先生です / ちちは きょうしです。"] },
    { type: "dictee", audio: "こどもは こうえんに います。", traduction: "Les enfants sont au parc.", reponses: ["こどもは こうえんに います。"] },
    { type: "trous", question: "___は よにんです。", indice: "famille", reponses: ["かぞく / 家族"] },
    { type: "ecoute", audio: "かぞくは よにんです。", traduction: "Nous sommes quatre dans la famille.", options: ["かぞくは よにんです。", "ははは いしゃです。", "おかあさんは おげんきですか。"], reponse: "かぞくは よにんです。" },
    { type: "traduction", sens: "en-fr", question: "おかあさんは おげんきですか。", reponses: ["Votre mère va bien ? / Ta mère va bien ? / Comment va votre mère ?"] },
    { type: "ordre", question: "Votre mère va bien ?", mots: ["おかあさんは", "おげんきですか。"], reponses: ["おかあさんは おげんきですか。"] },
    { type: "dictee", audio: "ははは いしゃです。", traduction: "Ma mère est médecin.", reponses: ["ははは いしゃです。"] },
  ],
});

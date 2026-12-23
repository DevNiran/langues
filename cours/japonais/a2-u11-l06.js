Cours.lecon("japonais", {
  id: "a2-u11-l06",
  titre: "〜すぎる : trop",
  objectifs: ["Dire « trop »", "Doser avec un peu, très, assez", "S'excuser d'un excès"],
  vocabulaire: [
    { id: "ja.tabesugiru", en: "たべすぎる", rom: "tabesugiru", fr: "trop manger", exemple: { en: "きのう たべすぎました。", rom: "kinō tabesugimashita.", fr: "J'ai trop mangé hier." } },
    { id: "ja.takasugiru", en: "たかすぎる", rom: "takasugiru", fr: "être trop cher", exemple: { en: "この くるまは たかすぎます。", rom: "kono kuruma wa takasugimasu.", fr: "Cette voiture est trop chère." } },
    { id: "ja.sukoshi", en: "すこし", rom: "sukoshi", fr: "un peu", exemple: { en: "もう すこし まって ください。", rom: "mō sukoshi matte kudasai.", fr: "Attendez encore un peu." } },
    { id: "ja.kanari", en: "かなり", rom: "kanari", fr: "assez / plutôt", exemple: { en: "かなり むずかしいです。", rom: "kanari muzukashii desu.", fr: "C'est plutôt difficile." } },
    { id: "ja.jubun", en: "じゅうぶん", rom: "jūbun", fr: "suffisant / assez", exemple: { en: "じかんは じゅうぶん あります。", rom: "jikan wa jūbun arimasu.", fr: "On a assez de temps." } },
    { id: "ja.hotondo", en: "ほとんど", rom: "hotondo", fr: "presque", exemple: { en: "しごとは ほとんど おわりました。", rom: "shigoto wa hotondo owarimashita.", fr: "Le travail est presque fini." } },
  ],
  grammaire: `## Former « trop »
| Base | Règle | Exemple |
|---|---|---|
| verbe | forme en *ます* sans *ます* | *のみ**ます** → のみ**すぎる*** |
| adjectif *い* | sans *い* | *たか**い** → たか**すぎる*** |
| adjectif *な* | sans *な* | *しずか → しずか**すぎる*** |
| *いい* | à part | *よ**すぎる*** |

*すぎる* se conjugue comme *たべる* : *すぎ**ます**, すぎ**ました***.

## « Trop » n'est pas « très »
*とても たかい* très cher ; *たか**すぎる*** **trop** cher (je n'achète pas).

## Du moins au plus
| Mot | Sens |
|---|---|
| *ぜんぜん* + nég. | pas du tout |
| *あまり* + nég. | pas très |
| *すこし / ちょっと* | un peu |
| *かなり* | plutôt |
| *とても / すごく* | très |

## Un excès : le nom en すぎ
*のみ**すぎ**です。* (nomisugi desu) — Tu bois trop. *はたらき**すぎ*** (hatarakisugi) — le surmenage`,
  romanisation: {"すぎ":"sugi","たかすぎる":"takasugiru","たかいすぎる":"takaisugiru","とても たかい":"totemo takai","じゅうぶん":"jūbun","この くるまは たかすぎます。":"kono kuruma wa takasugimasu."},
  exercices: [
    { type: "trous", question: "きのう たべ___ました。", indice: "trop", reponses: ["すぎ"] },
    { type: "paires", paires: [["たべすぎる", "trop manger"], ["たかすぎる", "être trop cher"], ["すこし", "un peu"], ["かなり", "assez / plutôt"], ["じゅうぶん", "suffisant / assez"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« trop cher »", options: ["たかすぎる", "たかいすぎる", "とても たかい"], reponse: "たかすぎる" },
    { type: "ordre", question: "Cette voiture est trop chère.", mots: ["この", "くるまは", "たかすぎます。"], reponses: ["この くるまは たかすぎます。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« かなり むずかしい »", options: ["plutôt difficile", "trop difficile", "pas difficile"], reponse: "plutôt difficile" },
    { type: "dictee", audio: "もう すこし まって ください。", traduction: "Attendez encore un peu.", reponses: ["もう すこし まって ください。"] },
    { type: "trous", question: "じかんは ___ あります。", indice: "assez", reponses: ["じゅうぶん / 十分"] },
    { type: "ecoute", audio: "じかんは じゅうぶん あります。", traduction: "On a assez de temps.", options: ["じかんは じゅうぶん あります。", "しごとは ほとんど おわりました。", "きのう たべすぎました。"], reponse: "じかんは じゅうぶん あります。" },
    { type: "traduction", sens: "fr-en", question: "Cette voiture est trop chère.", reponses: ["この くるまは たかすぎます。 / この車は高すぎます。"] },
    { type: "ordre", question: "J'ai trop mangé hier.", mots: ["きのう", "たべすぎました。"], reponses: ["きのう たべすぎました。"] },
    { type: "dictee", audio: "しごとは ほとんど おわりました。", traduction: "Le travail est presque fini.", reponses: ["しごとは ほとんど おわりました。"] },
  ],
});

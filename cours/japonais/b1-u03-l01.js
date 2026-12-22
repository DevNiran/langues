Cours.lecon("japonais", {
  id: "b1-u03-l01",
  titre: "そう, よう, らしい, みたい : on dirait que…",
  objectifs: ["Décrire une apparence", "Rapporter une rumeur", "Faire une déduction"],
  vocabulaire: [
    { id: "ja.oishiso", en: "おいしそう", rom: "oishisō", fr: "qui a l'air bon", exemple: { en: "わあ、おいしそう！", rom: "wā, oishisō!", fr: "Waouh, ça a l'air bon !" } },
    { id: "ja.furiso", en: "降りそう", rom: "furisō", fr: "sur le point de tomber (pluie)", exemple: { en: "雨が降りそうです。", rom: "ame ga furisō desu.", fr: "On dirait qu'il va pleuvoir." } },
    { id: "ja.so-desu", en: "そうです", rom: "sō desu", fr: "il paraît que", exemple: { en: "明日は雨だそうです。", rom: "ashita wa ame da sō desu.", fr: "Il paraît qu'il pleuvra demain." } },
    { id: "ja.yo-desu", en: "ようです", rom: "yō desu", fr: "il semble que", exemple: { en: "誰もいないようです。", rom: "dare mo inai yō desu.", fr: "On dirait qu'il n'y a personne." } },
    { id: "ja.mitai", en: "みたい", rom: "mitai", fr: "on dirait / comme (familier)", exemple: { en: "夢みたい！", rom: "yume mitai!", fr: "On dirait un rêve !" } },
    { id: "ja.rashii", en: "らしい", rom: "rashii", fr: "il paraît / typique de", exemple: { en: "彼は結婚するらしい。", rom: "kare wa kekkon suru rashii.", fr: "Il paraît qu'il se marie." } },
  ],
  grammaire: `## Deux そう à ne pas confondre
| | Forme | Exemple |
|---|---|---|
| **je vois** | radical + *そう* | *おいし**そう*** ça a l'air bon |
| **on m'a dit** | forme neutre + *そう* | *おいしい**そうです*** il paraît que c'est bon |

Exceptions pour l'apparence : *いい → **よさそう***, *ない → **なさそう***

## D'où vient l'information ?
| Expression | Source |
|---|---|
| radical + *そう* | mes yeux, à l'instant |
| *よう / みたい* | des indices que j'interprète |
| *らしい* | ce que j'ai entendu, avec distance |
| neutre + *そう* | je répète une information |

## らしい, l'autre sens
*男**らしい*** (otokorashii) viril, *春**らしい**天気* (haru rashii tenki) un vrai temps de printemps

## みたい après un nom
*子供**みたい*** (kodomo mitai) comme un enfant ; plus soigné : *子供**のよう***.`,
  romanisation: {"おいしそう！":"oishisō","おいしいそうです。":"oishii sō desu","おいしいらしい。":"oishii rashii","おいしそうです。":"oishisō desu","おいしかったです。":"oishikatta desu","そう":"sō","夢みたい！":"yume mitai","夢のよう。":"yume no yō","よさそう":"yosasō","いいそう":"iisō","いさそう":"isasō"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous voyez le plat :", options: ["おいしそう！", "おいしいそうです。", "おいしいらしい。"], reponse: "おいしそう！" },
    { type: "paires", paires: [["おいしそう", "qui a l'air bon"], ["降りそう", "sur le point de tomber (pluie)"], ["そうです", "il paraît que"], ["ようです", "il semble que"], ["みたい", "on dirait / comme (familier)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "On vous l'a dit :", options: ["おいしいそうです。", "おいしそうです。", "おいしかったです。"], reponse: "おいしいそうです。" },
    { type: "ordre", question: "Il paraît qu'il pleuvra demain.", mots: ["明日は", "雨だ", "そうです。"], reponses: ["明日は 雨だ そうです。"] },
    { type: "trous", question: "雨が降り___です。", indice: "on dirait que ça va", reponses: ["そう"] },
    { type: "dictee", audio: "誰もいないようです。", traduction: "On dirait qu'il n'y a personne.", reponses: ["誰もいないようです。"] },
    { type: "traduction", sens: "fr-en", question: "On dirait un rêve !", reponses: ["夢みたい！ / ゆめ みたい / 夢のよう。"] },
    { type: "ecoute", audio: "彼は結婚するらしい。", traduction: "Il paraît qu'il se marie.", options: ["彼は結婚するらしい。", "わあ、おいしそう！", "雨が降りそうです。"], reponse: "彼は結婚するらしい。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "apparence de « いい »", options: ["よさそう", "いいそう", "いさそう"], reponse: "よさそう" },
    { type: "ordre", question: "On dirait qu'il va pleuvoir.", mots: ["雨が", "降りそうです。"], reponses: ["雨が 降りそうです。"] },
    { type: "dictee", audio: "わあ、おいしそう！", traduction: "Waouh, ça a l'air bon !", reponses: ["わあ、おいしそう！"] },
  ],
});

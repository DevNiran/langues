Cours.lecon("japonais", {
  id: "a1-u10-l02",
  titre: "Adjectifs en な",
  objectifs: ["Décrire avec un adjectif en な", "Dire ce qu'on aime", "Dire ce qu'on sait faire"],
  vocabulaire: [
    { id: "ja.suki-a1-u10-l02", en: "すき", rom: "suki", fr: "aimer / aimé", exemple: { en: "おんがくが すきです。", rom: "ongaku ga suki desu.", fr: "J'aime la musique." } },
    { id: "ja.kirei", en: "きれい", rom: "kirei", fr: "beau / propre", note: "Finit en い, mais c'est un adjectif en な.", exemple: { en: "きれいな はなですね。", rom: "kirei na hana desu ne.", fr: "Quelle belle fleur !" } },
    { id: "ja.shizuka", en: "しずか", rom: "shizuka", fr: "calme", exemple: { en: "この まちは しずかです。", rom: "kono machi wa shizuka desu.", fr: "Cette ville est calme." } },
    { id: "ja.genki", en: "げんき", rom: "genki", fr: "en forme", exemple: { en: "そぼは とても げんきです。", rom: "sobo wa totemo genki desu.", fr: "Ma grand-mère est en pleine forme." } },
    { id: "ja.yumei", en: "ゆうめい", rom: "yūmei", fr: "célèbre", exemple: { en: "これは ゆうめいな おてらです。", rom: "kore wa yūmei na otera desu.", fr: "C'est un temple célèbre." } },
    { id: "ja.jozu", en: "じょうず", rom: "jōzu", fr: "doué", note: "Répondez modestement : いいえ、まだまだです.", exemple: { en: "にほんごが じょうずですね。", rom: "nihongo ga jōzu desu ne.", fr: "Vous parlez bien japonais !" } },
  ],
  grammaire: `## Comme un nom
| | Exemple |
|---|---|
| présent | *しずか**です*** |
| négatif | *しずか**じゃないです*** |
| passé | *しずか**でした*** |

## Devant un nom : + な
*しずか**な** まち* (shizuka na machi) — une ville calme

Comparez : *おおきい まち* (い, rien à ajouter).

## Aimer = « être aimé »
*わたしは すし**が** すきです。* La chose aimée prend *が*, pas *を*.
| | |
|---|---|
| *だいすき* daisuki | adorer |
| *きらい* kirai | détester (fort !) |
| *あまり すきじゃない* | ne pas trop aimer |
| *じょうず / へた* jōzu / heta | doué / nul |

## Très, un peu
*とても* (totemo) très, *ちょっと* (chotto) un peu`,
  romanisation: {"な":"na","が":"ga","おんがくが すきです。":"ongaku ga suki desu","わたしは おんがくが すきです。":"watashi wa ongaku ga suki desu","きれいな はな":"kirei na hana","きれい はな":"kirei hana","きれいの はな":"kirei no hana","いいえ、 まだまだです。":"iie, mada mada desu","はい、 そうです。":"hai, sō desu","ごちそうさまでした。":"gochisōsama deshita"},
  exercices: [
    { type: "trous", question: "しずか___ まち", indice: "(devant un nom)", reponses: ["な"] },
    { type: "paires", paires: [["すき", "aimer / aimé"], ["きれい", "beau / propre"], ["しずか", "calme"], ["げんき", "en forme"], ["ゆうめい", "célèbre"]] },
    { type: "trous", question: "すし___ すきです。", indice: "(particule)", reponses: ["が"] },
    { type: "ordre", question: "Cette ville est calme.", mots: ["この", "まちは", "しずかです。"], reponses: ["この まちは しずかです。"] },
    { type: "traduction", sens: "fr-en", question: "J'aime la musique.", reponses: ["おんがくが すきです。 / 音楽が好きです / わたしは おんがくが すきです。"] },
    { type: "dictee", audio: "そぼは とても げんきです。", traduction: "Ma grand-mère est en pleine forme.", reponses: ["そぼは とても げんきです。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« une belle fleur »", options: ["きれいな はな", "きれい はな", "きれいの はな"], reponse: "きれいな はな" },
    { type: "ecoute", audio: "これは ゆうめいな おてらです。", traduction: "C'est un temple célèbre.", options: ["これは ゆうめいな おてらです。", "おんがくが すきです。", "きれいな はなですね。"], reponse: "これは ゆうめいな おてらです。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "On vous dit « じょうずですね » : réponse modeste", options: ["いいえ、 まだまだです。", "はい、 そうです。", "ごちそうさまでした。"], reponse: "いいえ、 まだまだです。" },
    { type: "ordre", question: "Quelle belle fleur !", mots: ["きれいな", "はなですね。"], reponses: ["きれいな はなですね。"] },
    { type: "dictee", audio: "おんがくが すきです。", traduction: "J'aime la musique.", reponses: ["おんがくが すきです。"] },
  ],
});

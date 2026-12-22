Cours.lecon("japonais", {
  id: "a2-u03-l01",
  titre: "Plus que, le plus",
  objectifs: ["Comparer deux choses", "Demander une préférence", "Dire le plus"],
  vocabulaire: [
    { id: "ja.yori", en: "より", rom: "yori", fr: "que (comparaison)", exemple: { en: "バスは タクシーより やすいです。", rom: "basu wa takushī yori yasui desu.", fr: "Le bus est moins cher que le taxi." } },
    { id: "ja.no-ho-ga", en: "のほうが", rom: "no hō ga", fr: "(c'est plutôt…)", exemple: { en: "ねこの ほうが すきです。", rom: "neko no hō ga suki desu.", fr: "Je préfère les chats." } },
    { id: "ja.ichiban", en: "いちばん", rom: "ichiban", fr: "le plus / numéro un", exemple: { en: "ふじさんは にほんで いちばん たかい。", rom: "Fujisan wa nihon de ichiban takai.", fr: "Le mont Fuji est le plus haut du Japon." } },
    { id: "ja.dochira", en: "どちら", rom: "dochira", fr: "lequel des deux", exemple: { en: "どちらが いいですか。", rom: "dochira ga ii desu ka.", fr: "Lequel des deux préférez-vous ?" } },
    { id: "ja.onaji", en: "おなじ", rom: "onaji", fr: "le même", exemple: { en: "わたしたちは おなじ としです。", rom: "watashitachi wa onaji toshi desu.", fr: "Nous avons le même âge." } },
    { id: "ja.motto", en: "もっと", rom: "motto", fr: "encore plus / davantage", exemple: { en: "もっと ちいさいのは ありますか。", rom: "motto chiisai no wa arimasu ka.", fr: "Y en a-t-il un plus petit ?" } },
  ],
  grammaire: `## L'adjectif ne change pas
A は B **より** + adjectif : *Aは Bより おおきい。* — A est plus grand que B.

## Trois modèles
| But | Modèle |
|---|---|
| question | *Aと Bと **どちらが** いいですか。* |
| réponse | *Aの **ほうが** いいです。* |
| égalité | *Aは Bと **おなじぐらい** たかいです。* |

## Moins que : pas aussi… que
*Aは B**ほど** たか**くない**です。* (A wa B hodo takakunai desu)

## Le plus : いちばん
Dans un ensemble : *で*.
*スポーツの なか**で** なにが **いちばん** すきですか。* — Quel est votre sport préféré ?`,
  romanisation: {"より":"yori","いちばん":"ichiban","どちら":"dochira","なに":"nani","ねこの ほうが すきです。":"neko no hō ga suki desu"},
  exercices: [
    { type: "trous", question: "バスは タクシー___ やすいです。", indice: "que", reponses: ["より"] },
    { type: "paires", paires: [["より", "que (comparaison)"], ["のほうが", "(c'est plutôt…)"], ["いちばん", "le plus / numéro un"], ["どちら", "lequel des deux"], ["おなじ", "le même"]] },
    { type: "trous", question: "ふじさんは にほんで ___ たかい。", indice: "le plus", reponses: ["いちばん / 一番"] },
    { type: "ordre", question: "Le bus est moins cher que le taxi.", mots: ["バスは", "タクシーより", "やすいです。"], reponses: ["バスは タクシーより やすいです。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Lequel des deux ? »", options: ["どちら", "なに", "いちばん"], reponse: "どちら" },
    { type: "dictee", audio: "ねこの ほうが すきです。", traduction: "Je préfère les chats.", reponses: ["ねこの ほうが すきです。"] },
    { type: "traduction", sens: "fr-en", question: "Je préfère les chats.", reponses: ["ねこの ほうが すきです。 / 猫のほうが好きです / 猫の方が好きです"] },
    { type: "ecoute", audio: "ふじさんは にほんで いちばん たかい。", traduction: "Le mont Fuji est le plus haut du Japon.", options: ["ふじさんは にほんで いちばん たかい。", "わたしたちは おなじ としです。", "もっと ちいさいのは ありますか。"], reponse: "ふじさんは にほんで いちばん たかい。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Aは Bほど たかくない »", options: ["A est moins cher que B.", "A est plus cher que B.", "A est aussi cher que B."], reponse: "A est moins cher que B." },
    { type: "ordre", question: "Y en a-t-il un plus petit ?", mots: ["もっと", "ちいさいのは", "ありますか。"], reponses: ["もっと ちいさいのは ありますか。"] },
    { type: "dictee", audio: "わたしたちは おなじ としです。", traduction: "Nous avons le même âge.", reponses: ["わたしたちは おなじ としです。"] },
  ],
});

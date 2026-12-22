Cours.lecon("japonais", {
  id: "a2-u02-l01",
  titre: "〜たい",
  objectifs: ["Dire ce qu'on a envie de faire", "Dire qu'on n'a pas envie", "Dire qu'on veut une chose"],
  vocabulaire: [
    { id: "ja.tai", en: "〜たい", rom: "tai", fr: "avoir envie de", exemple: { en: "にほんに いきたいです。", rom: "nihon ni ikitai desu.", fr: "J'aimerais aller au Japon." } },
    { id: "ja.hoshii", en: "ほしい", rom: "hoshii", fr: "vouloir (une chose)", exemple: { en: "あたらしい スマホが ほしいです。", rom: "atarashii sumaho ga hoshii desu.", fr: "Je veux un nouveau téléphone." } },
    { id: "ja.yasumitai", en: "やすみたい", rom: "yasumitai", fr: "avoir envie de se reposer", exemple: { en: "つかれたから、 やすみたい。", rom: "tsukareta kara, yasumitai.", fr: "Je suis fatigué, j'ai envie de me reposer." } },
    { id: "ja.shorai", en: "しょうらい", rom: "shōrai", fr: "l'avenir / plus tard", exemple: { en: "しょうらい いしゃに なりたいです。", rom: "shōrai isha ni naritai desu.", fr: "Plus tard, je veux devenir médecin." } },
    { id: "ja.naritai", en: "なりたい", rom: "naritai", fr: "vouloir devenir", exemple: { en: "せんせいに なりたいです。", rom: "sensei ni naritai desu.", fr: "Je veux devenir professeur." } },
    { id: "ja.yume", en: "ゆめ", rom: "yume", fr: "rêve", exemple: { en: "わたしの ゆめは せかいりょこうです。", rom: "watashi no yume wa sekai ryokō desu.", fr: "Mon rêve est un voyage autour du monde." } },
  ],
  grammaire: `## Faire : radical en ます + たい
*たべ(ます) + **たい*** → *たべ**たい**です* (tabetai desu)

| | |
|---|---|
| envie | *いき**たい**です* |
| pas envie | *いき**たくない**です* |
| avais envie | *いき**たかった**です* |

**たい** se conjugue comme un adjectif en い.

## Une chose : が ほしい
*くるま**が** ほしいです。* (kuruma ga hoshii desu)

## Seulement pour soi
On ne connaît pas l'envie des autres. Pour eux : *いきたい**と いっています*** (il dit qu'il veut y aller) ou *いきた**がっています*** (il semble vouloir y aller).

## Attention à la politesse
Évitez *のみたいですか* à un supérieur ; proposez : *のみません**か**。* ou *いかが**ですか**。* (ikaga desu ka)`,
  romanisation: {"たい":"tai","ほしい":"hoshii","たべたくないです":"tabetakunai desu","たべないたいです":"tabenaitai desu","たべたいじゃないです":"tabetai ja nai desu","にほんに いきたいです。":"nihon ni ikitai desu","にほんへ いきたいです。":"nihon e ikitai desu","いしゃに なりたいです。":"isha ni naritai desu"},
  exercices: [
    { type: "trous", question: "にほんに いき___です。", indice: "ai envie de", reponses: ["たい"] },
    { type: "paires", paires: [["〜たい", "avoir envie de"], ["ほしい", "vouloir (une chose)"], ["やすみたい", "avoir envie de se reposer"], ["しょうらい", "l'avenir / plus tard"], ["なりたい", "vouloir devenir"]] },
    { type: "trous", question: "あたらしい くつが ___です。", indice: "veux", reponses: ["ほしい / 欲しい"] },
    { type: "ordre", question: "Je veux un nouveau téléphone.", mots: ["あたらしい", "スマホが", "ほしいです。"], reponses: ["あたらしい スマホが ほしいです。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je n'ai pas envie de manger. »", options: ["たべたくないです", "たべないたいです", "たべたいじゃないです"], reponse: "たべたくないです" },
    { type: "dictee", audio: "しょうらい いしゃに なりたいです。", traduction: "Plus tard, je veux devenir médecin.", reponses: ["しょうらい いしゃに なりたいです。"] },
    { type: "traduction", sens: "fr-en", question: "J'aimerais aller au Japon.", reponses: ["にほんに いきたいです。 / 日本に行きたいです / にほんへ いきたいです。 / 日本へ行きたいです"] },
    { type: "ecoute", audio: "わたしの ゆめは せかいりょこうです。", traduction: "Mon rêve est un voyage autour du monde.", options: ["わたしの ゆめは せかいりょこうです。", "にほんに いきたいです。", "つかれたから、 やすみたい。"], reponse: "わたしの ゆめは せかいりょこうです。" },
    { type: "traduction", sens: "fr-en", question: "Je veux devenir médecin.", reponses: ["いしゃに なりたいです。 / 医者になりたいです"] },
    { type: "ordre", question: "Je suis fatigué, j'ai envie de me reposer.", mots: ["つかれたから、", "やすみたい。"], reponses: ["つかれたから、 やすみたい。"] },
    { type: "dictee", audio: "にほんに いきたいです。", traduction: "J'aimerais aller au Japon.", reponses: ["にほんに いきたいです。"] },
  ],
});

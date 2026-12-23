Cours.lecon("japonais", {
  id: "a2-u11-l05",
  titre: "はやく, しずかに : la manière",
  objectifs: ["Changer un adjectif en adverbe", "Dire comment on fait", "Dire que quelque chose change"],
  vocabulaire: [
    { id: "ja.hayaku", en: "はやく", rom: "hayaku", fr: "vite / tôt", exemple: { en: "あした はやく おきます。", rom: "ashita hayaku okimasu.", fr: "Demain, je me lève tôt." } },
    { id: "ja.shizuka-ni", en: "しずかに", rom: "shizuka ni", fr: "en silence", exemple: { en: "しずかに して ください。", rom: "shizuka ni shite kudasai.", fr: "Faites moins de bruit, s'il vous plaît." } },
    { id: "ja.jozu-ni", en: "じょうずに", rom: "jōzu ni", fr: "bien (avec talent)", exemple: { en: "じょうずに うたいますね。", rom: "jōzu ni utaimasu ne.", fr: "Vous chantez bien !" } },
    { id: "ja.yukkuri-a2-u11-l05", en: "ゆっくり", rom: "yukkuri", fr: "lentement / tranquillement", exemple: { en: "ゆっくり はなして ください。", rom: "yukkuri hanashite kudasai.", fr: "Parlez lentement, s'il vous plaît." } },
    { id: "ja.samuku-naru", en: "さむく なる", rom: "samuku naru", fr: "se refroidir", exemple: { en: "さむく なりましたね。", rom: "samuku narimashita ne.", fr: "Il s'est mis à faire froid, hein." } },
    { id: "ja.taitei", en: "たいてい", rom: "taitei", fr: "la plupart du temps", exemple: { en: "にちようびは たいてい うちに います。", rom: "nichiyōbi wa taitei uchi ni imasu.", fr: "Le dimanche, je suis la plupart du temps chez moi." } },
  ],
  grammaire: `## De l'adjectif à l'adverbe
| Type | Règle | Exemple |
|---|---|---|
| en *い* | *い → **く*** | *はや**い** → はや**く*** |
| en *な* | + ***に*** | *しずか → しずか**に*** |
| *いい* | à part | ***よく*** (yoku) bien |

Quelques adverbes ne changent rien : *ゆっくり, すこし, ちょっと*.

## Devenir : なる
| Type | Exemple |
|---|---|
| *い* | *おおき**く** なりました。* (ōkiku narimashita) il a grandi |
| *な* | *げんき**に** なりました。* (genki ni narimashita) il est guéri |
| nom | *せんせい**に** なりました。* (sensei ni narimashita) il est devenu professeur |

## Rendre : する
*おとを ちいさ**く** して ください。* (oto o chiisaku shite kudasai) — Baissez le son.

## よく : deux sens
bien, ou **souvent** : *よく いきます* (yoku ikimasu) — j'y vais souvent.`,
  romanisation: {"はやく":"hayaku","はやいに":"hayai ni","はやに":"haya ni","に":"ni","く":"ku","せんせいに なりました。":"sensei ni narimashita.","せんせいく なりました。":"sensei ku narimashita.","せんせいを しました。":"sensei o shimashita.","ゆっくり はなして ください。":"yukkuri hanashite kudasai.","もっと ゆっくり はなして ください。":"motto yukkuri hanashite kudasai."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« はやい » en adverbe", options: ["はやく", "はやいに", "はやに"], reponse: "はやく" },
    { type: "paires", paires: [["はやく", "vite / tôt"], ["しずかに", "en silence"], ["じょうずに", "bien (avec talent)"], ["ゆっくり", "lentement / tranquillement"], ["さむく なる", "se refroidir"]] },
    { type: "trous", question: "しずか___ して ください。", indice: "(adverbe)", reponses: ["に"] },
    { type: "ordre", question: "Demain, je me lève tôt.", mots: ["あした", "はやく", "おきます。"], reponses: ["あした はやく おきます。"] },
    { type: "trous", question: "さむ___ なりましたね。", indice: "(adverbe)", reponses: ["く"] },
    { type: "dictee", audio: "しずかに して ください。", traduction: "Faites moins de bruit, s'il vous plaît.", reponses: ["しずかに して ください。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il est devenu professeur. »", options: ["せんせいに なりました。", "せんせいく なりました。", "せんせいを しました。"], reponse: "せんせいに なりました。" },
    { type: "ecoute", audio: "ゆっくり はなして ください。", traduction: "Parlez lentement, s'il vous plaît.", options: ["ゆっくり はなして ください。", "にちようびは たいてい うちに います。", "じょうずに うたいますね。"], reponse: "ゆっくり はなして ください。" },
    { type: "traduction", sens: "fr-en", question: "Parlez lentement, s'il vous plaît.", reponses: ["ゆっくり はなして ください。 / もっと ゆっくり はなして ください。 / ゆっくり話してください。"] },
    { type: "ordre", question: "Vous chantez bien !", mots: ["じょうずに", "うたいますね。"], reponses: ["じょうずに うたいますね。"] },
    { type: "dictee", audio: "にちようびは たいてい うちに います。", traduction: "Le dimanche, je suis la plupart du temps chez moi.", reponses: ["にちようびは たいてい うちに います。"] },
  ],
});

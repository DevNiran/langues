Cours.lecon("japonais", {
  id: "b1-u06-l01",
  titre: "Donner son avis et rapporter",
  objectifs: ["Dire ce qu'on pense", "Rapporter des paroles", "Nuancer"],
  vocabulaire: [
    { id: "ja.to-omou", en: "と思う", rom: "to omou", fr: "penser que", exemple: { en: "いい考えだと思います。", rom: "ii kangae da to omoimasu.", fr: "Je pense que c'est une bonne idée." } },
    { id: "ja.to-iu", en: "と言う", rom: "to iu", fr: "dire que", exemple: { en: "彼は来ないと言いました。", rom: "kare wa konai to iimashita.", fr: "Il a dit qu'il ne viendrait pas." } },
    { id: "ja.tte", en: "って", rom: "tte", fr: "(dit) que (familier)", exemple: { en: "忙しいって。", rom: "isogashii tte.", fr: "Il dit qu'il est occupé." } },
    { id: "ja.kamo-shirenai", en: "かもしれない", rom: "kamo shirenai", fr: "peut-être", exemple: { en: "雪が降るかもしれません。", rom: "yuki ga furu kamo shiremasen.", fr: "Il va peut-être neiger." } },
    { id: "ja.desho", en: "でしょう", rom: "deshō", fr: "sans doute / n'est-ce pas", exemple: { en: "明日は晴れるでしょう。", rom: "ashita wa hareru deshō.", fr: "Il fera sans doute beau demain." } },
    { id: "ja.iken", en: "意見", rom: "iken", fr: "opinion", exemple: { en: "あなたの意見を聞かせてください。", rom: "anata no iken o kikasete kudasai.", fr: "Donnez-moi votre avis." } },
  ],
  grammaire: `## Forme neutre + と + 思う
| Type | Exemple |
|---|---|
| verbe | *来る**と思います*** |
| adj. い | *高い**と思います*** |
| adj. な, nom | *便利**だと思います*** (benri da to) |

La politesse n'est qu'**à la fin**.

## Je ne pense pas que
On nie plutôt le **premier** verbe : *来**ない**と思います。* — Je ne pense pas qu'il vienne.

## 思う ou 思っている ?
- *思います* : mon avis, maintenant
- *思ってい**ます*** : je le pense depuis un moment, ou **quelqu'un d'autre** le pense

## Degrés de certitude
| | |
|---|---|
| *に違いない* (ni chigai nai) | c'est certain |
| *はず* (hazu) | ça devrait |
| *でしょう / だろう* | sans doute |
| *かもしれない* | peut-être |

## Rapporter
| Direct | Indirect |
|---|---|
| *「行きます」と言いました。* | *行く**と**言いました。* |
| ordre | *来る**ように**言いました。* (kuru yō ni) |`,
  romanisation: {"と":"to","だ":"da","高いと思います。":"takai to omoimasu","高いと思う。":"takai to omou"},
  exercices: [
    { type: "trous", question: "いい考えだ___思います。", indice: "que", reponses: ["と"] },
    { type: "paires", paires: [["と思う", "penser que"], ["と言う", "dire que"], ["って", "(dit) que (familier)"], ["かもしれない", "peut-être"], ["でしょう", "sans doute / n'est-ce pas"]] },
    { type: "trous", question: "便利___と思います。", indice: "(est)", reponses: ["だ"] },
    { type: "ordre", question: "Je pense que c'est une bonne idée.", mots: ["いい", "考えだと", "思います。"], reponses: ["いい 考えだと 思います。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 降るかもしれない »", options: ["il va peut-être pleuvoir", "il pleut sûrement", "il ne pleuvra pas"], reponse: "il va peut-être pleuvoir" },
    { type: "dictee", audio: "彼は来ないと言いました。", traduction: "Il a dit qu'il ne viendrait pas.", reponses: ["彼は来ないと言いました。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 忙しいって。 »", options: ["Il dit qu'il est occupé.", "Je suis occupé, laisse-moi.", "Est-il occupé ?"], reponse: "Il dit qu'il est occupé." },
    { type: "ecoute", audio: "雪が降るかもしれません。", traduction: "Il va peut-être neiger.", options: ["雪が降るかもしれません。", "明日は晴れるでしょう。", "あなたの意見を聞かせてください。"], reponse: "雪が降るかもしれません。" },
    { type: "traduction", sens: "fr-en", question: "Je pense que c'est cher.", reponses: ["高いと思います。 / 高いと思う。 / たかいと おもいます"] },
    { type: "ordre", question: "Donnez-moi votre avis.", mots: ["あなたの", "意見を", "聞かせて", "ください。"], reponses: ["あなたの 意見を 聞かせて ください。"] },
    { type: "dictee", audio: "明日は晴れるでしょう。", traduction: "Il fera sans doute beau demain.", reponses: ["明日は晴れるでしょう。"] },
  ],
});

Cours.lecon("japonais", {
  id: "b1-u06-l01",
  titre: "〜と思う : donner son avis",
  objectifs: ["Dire ce qu'on pense", "Nuancer sa certitude", "Demander un avis"],
  vocabulaire: [
    { id: "ja.to-omou", en: "と思う", rom: "to omou", fr: "penser que", exemple: { en: "いい考えだと思います。", rom: "ii kangae da to omoimasu.", fr: "Je pense que c'est une bonne idée." } },
    { id: "ja.kamo-shirenai", en: "かもしれない", rom: "kamo shirenai", fr: "peut-être", exemple: { en: "雪が降るかもしれません。", rom: "yuki ga furu kamo shiremasen.", fr: "Il va peut-être neiger." } },
    { id: "ja.desho", en: "でしょう", rom: "deshō", fr: "sans doute / n'est-ce pas", exemple: { en: "明日は晴れるでしょう。", rom: "ashita wa hareru deshō.", fr: "Il fera sans doute beau demain." } },
    { id: "ja.iken", en: "意見", rom: "iken", fr: "opinion", exemple: { en: "あなたの意見を聞かせてください。", rom: "anata no iken o kikasete kudasai.", fr: "Donnez-moi votre avis." } },
    { id: "ja.sansei", en: "賛成", rom: "sansei", fr: "d'accord / pour", note: "Contraire : 反対 (hantai).", exemple: { en: "私はこの案に賛成です。", rom: "watashi wa kono an ni sansei desu.", fr: "Je suis pour cette proposition." } },
    { id: "ja.ki-ga-suru", en: "気がする", rom: "ki ga suru", fr: "avoir l'impression", exemple: { en: "どこかで会った気がします。", rom: "dokoka de atta ki ga shimasu.", fr: "J'ai l'impression de vous avoir déjà rencontré." } },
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

## Ne pas être d'accord, en douceur
*そうですね。でも…* (sō desu ne. demo) — Oui, c'est vrai. Mais… ; *それはどうでしょうか。* (sore wa dō deshō ka) — Je n'en suis pas si sûr.`,
  romanisation: {"と":"to","だ":"da","反対":"hantai","意見":"iken","相談":"sōdan","高いと思います。":"takai to omoimasu.","高いと思う。":"takai to omou."},
  exercices: [
    { type: "trous", question: "いい考えだ___思います。", indice: "que", reponses: ["と"] },
    { type: "paires", paires: [["と思う", "penser que"], ["かもしれない", "peut-être"], ["でしょう", "sans doute / n'est-ce pas"], ["意見", "opinion"], ["賛成", "d'accord / pour"]] },
    { type: "trous", question: "便利___と思います。", indice: "(est)", reponses: ["だ"] },
    { type: "ordre", question: "Je pense que c'est une bonne idée.", mots: ["いい", "考え", "だ", "と", "思います。"], reponses: ["いい 考え だ と 思います。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 降るかもしれない »", options: ["il va peut-être pleuvoir", "il pleut sûrement", "il ne pleuvra pas"], reponse: "il va peut-être pleuvoir" },
    { type: "dictee", audio: "雪が降るかもしれません。", traduction: "Il va peut-être neiger.", reponses: ["雪が降るかもしれません。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "contraire de « 賛成 »", options: ["反対", "意見", "相談"], reponse: "反対" },
    { type: "ecoute", audio: "明日は晴れるでしょう。", traduction: "Il fera sans doute beau demain.", options: ["明日は晴れるでしょう。", "あなたの意見を聞かせてください。", "私はこの案に賛成です。"], reponse: "明日は晴れるでしょう。" },
    { type: "traduction", sens: "fr-en", question: "Je pense que c'est cher.", reponses: ["高いと思います。 / 高いと思う。 / たかいと おもいます"] },
    { type: "ordre", question: "J'ai l'impression de vous avoir déjà rencontré.", mots: ["どこか", "で", "会った", "気", "が", "します。"], reponses: ["どこか で 会った 気 が します。"] },
    { type: "dictee", audio: "私はこの案に賛成です。", traduction: "Je suis pour cette proposition.", reponses: ["私はこの案に賛成です。"] },
  ],
});

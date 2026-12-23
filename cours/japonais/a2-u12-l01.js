Cours.lecon("japonais", {
  id: "a2-u12-l01",
  titre: "てんき : la météo",
  objectifs: ["Parler du temps", "Nommer les saisons", "Prévoir le temps"],
  vocabulaire: [
    { id: "ja.tenki", en: "てんき", rom: "tenki", fr: "temps (météo)", exemple: { en: "きょうは いい てんきですね。", rom: "kyō wa ii tenki desu ne.", fr: "Il fait beau aujourd'hui, n'est-ce pas ?" } },
    { id: "ja.ame", en: "あめ", rom: "ame", fr: "pluie", exemple: { en: "あめが ふって います。", rom: "ame ga futte imasu.", fr: "Il pleut." } },
    { id: "ja.yuki", en: "ゆき", rom: "yuki", fr: "neige", exemple: { en: "きたでは ゆきが たくさん ふります。", rom: "kita de wa yuki ga takusan furimasu.", fr: "Dans le nord, il neige beaucoup." } },
    { id: "ja.kumori", en: "くもり", rom: "kumori", fr: "temps couvert", exemple: { en: "あしたは くもりです。", rom: "ashita wa kumori desu.", fr: "Demain, le temps sera couvert." } },
    { id: "ja.atsui-a2-u12-l01", en: "あつい", rom: "atsui", fr: "(il fait) chaud", exemple: { en: "なつは とても あついです。", rom: "natsu wa totemo atsui desu.", fr: "L'été, il fait très chaud." } },
    { id: "ja.samui", en: "さむい", rom: "samui", fr: "(il fait) froid", exemple: { en: "ふゆは さむいですか。", rom: "fuyu wa samui desu ka.", fr: "Il fait froid en hiver ?" } },
    { id: "ja.kaze-a2-u12-l01", en: "かぜ", rom: "kaze", fr: "vent", note: "かぜ veut aussi dire rhume.", exemple: { en: "かぜが つよいですね。", rom: "kaze ga tsuyoi desu ne.", fr: "Le vent est fort, hein." } },
  ],
  grammaire: `## La pluie « tombe » : ふる
| Japonais | Français |
|---|---|
| *あめが **ふります*** | il pleut (en général) |
| *あめが **ふって います*** | il pleut (en ce moment) |
| *はれ**です*** hare | il fait beau |
| *かぜが **ふいて います*** fuite | le vent souffle |

## Froid : deux mots
- *さむい* : l'air
- *つめたい* (tsumetai) : un objet, une boisson

Entre les deux : *すずしい* (suzushii) frais, *あたたかい* (atatakai) doux.

## Les quatre saisons
*はる* (haru) printemps, *なつ* (natsu) été, *あき* (aki) automne, *ふゆ* (fuyu) hiver. En juin : *つゆ* (tsuyu), la saison des pluies.

## Prévoir
*あめ**でしょう**。* (ame deshō) — Il va sans doute pleuvoir.

## Pour lancer une conversation
*いい てんきですね。* C'est le « ça va ? » entre voisins.`,
  romanisation: {"ふって":"futte","つめたい":"tsumetai","さむい":"samui","すずしい":"suzushii","なつ":"natsu","きょうは いい てんきですね。":"kyō wa ii tenki desu ne."},
  exercices: [
    { type: "trous", question: "あめが ___ います。", indice: "tombe", reponses: ["ふって / 降って"] },
    { type: "paires", paires: [["てんき", "temps (météo)"], ["あめ", "pluie"], ["ゆき", "neige"], ["くもり", "temps couvert"], ["あつい", "(il fait) chaud"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Une boisson froide est", options: ["つめたい", "さむい", "すずしい"], reponse: "つめたい" },
    { type: "ordre", question: "Il fait beau aujourd'hui, n'est-ce pas ?", mots: ["きょうは", "いい", "てんきですね。"], reponses: ["きょうは いい てんきですね。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« くもり »", options: ["temps couvert", "pluie", "grand soleil"], reponse: "temps couvert" },
    { type: "dictee", audio: "あめが ふって います。", traduction: "Il pleut.", reponses: ["あめが ふって います。"] },
    { type: "trous", question: "___は とても あついです。", indice: "l'été", reponses: ["なつ / 夏"] },
    { type: "ecoute", audio: "きたでは ゆきが たくさん ふります。", traduction: "Dans le nord, il neige beaucoup.", options: ["きたでは ゆきが たくさん ふります。", "なつは とても あついです。", "あしたは くもりです。"], reponse: "きたでは ゆきが たくさん ふります。" },
    { type: "traduction", sens: "fr-en", question: "Il fait beau aujourd'hui, n'est-ce pas ?", reponses: ["きょうは いい てんきですね。 / 今日はいい天気ですね。"] },
    { type: "ordre", question: "Demain, le temps sera couvert.", mots: ["あしたは", "くもりです。"], reponses: ["あしたは くもりです。"] },
    { type: "dictee", audio: "なつは とても あついです。", traduction: "L'été, il fait très chaud.", reponses: ["なつは とても あついです。"] },
  ],
});

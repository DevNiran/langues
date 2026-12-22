Cours.lecon("japonais", {
  id: "a1-u08-l02",
  titre: "Les jours et les dates",
  objectifs: ["Dire le jour", "Dire la date", "Prendre rendez-vous"],
  vocabulaire: [
    { id: "ja.nichiyobi", en: "にちようび", rom: "nichiyōbi", fr: "dimanche", exemple: { en: "にちようびは やすみです。", rom: "nichiyōbi wa yasumi desu.", fr: "Le dimanche, je me repose." } },
    { id: "ja.getsuyobi", en: "げつようび", rom: "getsuyōbi", fr: "lundi", exemple: { en: "げつようびに あいましょう。", rom: "getsuyōbi ni aimashō.", fr: "Voyons-nous lundi." } },
    { id: "ja.ashita", en: "あした", rom: "ashita", fr: "demain", exemple: { en: "あしたは どようびです。", rom: "ashita wa doyōbi desu.", fr: "Demain, c'est samedi." } },
    { id: "ja.raishu", en: "らいしゅう", rom: "raishū", fr: "la semaine prochaine", exemple: { en: "らいしゅう テストが あります。", rom: "raishū tesuto ga arimasu.", fr: "La semaine prochaine, il y a un examen." } },
    { id: "ja.tanjobi", en: "たんじょうび", rom: "tanjōbi", fr: "anniversaire", exemple: { en: "たんじょうびは いつですか。", rom: "tanjōbi wa itsu desu ka.", fr: "C'est quand, votre anniversaire ?" } },
    { id: "ja.itsu", en: "いつ", rom: "itsu", fr: "quand", exemple: { en: "いつ にほんに いきますか。", rom: "itsu nihon ni ikimasu ka.", fr: "Quand allez-vous au Japon ?" } },
  ],
  grammaire: `## Les jours : un élément + ようび
| Jour | Japonais | Élément |
|---|---|---|
| lundi | *げつようび* getsuyōbi | lune |
| mardi | *かようび* kayōbi | feu |
| mercredi | *すいようび* suiyōbi | eau |
| jeudi | *もくようび* mokuyōbi | bois |
| vendredi | *きんようび* kin'yōbi | or |
| samedi | *どようび* doyōbi | terre |
| dimanche | *にちようび* nichiyōbi | soleil |

## Les mois : nombre + がつ
*いちがつ* janvier … 4 ***し**がつ*, 7 ***しち**がつ*, 9 ***く**がつ* … *じゅうにがつ* décembre

## Le jour du mois : 1 à 10 à part
| | | |
|---|---|---|
| 1 *ついたち* tsuitachi | 2 *ふつか* futsuka | 3 *みっか* mikka |
| 4 *よっか* yokka | 5 *いつか* itsuka | 6 *むいか* muika |
| 7 *なのか* nanoka | 8 *ようか* yōka | 9 *ここのか* kokonoka |
| 10 *とおか* tōka | 14 *じゅうよっか* | 20 *はつか* hatsuka |

Les autres : nombre + *にち*. L'ordre est **mois puis jour**.`,
  romanisation: {"すいようび":"suiyōbi","もくようび":"mokuyōbi","かようび":"kayōbi","しがつ":"shigatsu","よんがつ":"yongatsu","よがつ":"yogatsu","ついたち":"tsuitachi","いちにち":"ichinichi","ふつか":"futsuka","あしたは どようびです。":"ashita wa doyōbi desu","いつ":"itsu"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« mercredi » (eau)", options: ["すいようび", "もくようび", "かようび"], reponse: "すいようび" },
    { type: "paires", paires: [["にちようび", "dimanche"], ["げつようび", "lundi"], ["あした", "demain"], ["らいしゅう", "la semaine prochaine"], ["たんじょうび", "anniversaire"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "avril", options: ["しがつ", "よんがつ", "よがつ"], reponse: "しがつ" },
    { type: "ordre", question: "La semaine prochaine, il y a un examen.", mots: ["らいしゅう", "テストが", "あります。"], reponses: ["らいしゅう テストが あります。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "le 1er du mois", options: ["ついたち", "いちにち", "ふつか"], reponse: "ついたち" },
    { type: "dictee", audio: "いつ にほんに いきますか。", traduction: "Quand allez-vous au Japon ?", reponses: ["いつ にほんに いきますか。"] },
    { type: "traduction", sens: "fr-en", question: "Demain, c'est samedi.", reponses: ["あしたは どようびです。 / 明日は土曜日です"] },
    { type: "ecoute", audio: "にちようびは やすみです。", traduction: "Le dimanche, je me repose.", options: ["にちようびは やすみです。", "げつようびに あいましょう。", "あしたは どようびです。"], reponse: "にちようびは やすみです。" },
    { type: "trous", question: "たんじょうびは ___ですか。", indice: "quand", reponses: ["いつ"] },
    { type: "ordre", question: "Demain, c'est samedi.", mots: ["あしたは", "どようびです。"], reponses: ["あしたは どようびです。"] },
    { type: "dictee", audio: "げつようびに あいましょう。", traduction: "Voyons-nous lundi.", reponses: ["げつようびに あいましょう。"] },
  ],
});

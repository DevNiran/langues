Cours.lecon("japonais", {
  id: "a1-u02-l03",
  titre: "Katakana 2 et les mots étrangers",
  objectifs: ["Lire les katakana de ナ à ン", "Deviner les mots empruntés", "Écrire son prénom"],
  vocabulaire: [
    { id: "ja.resutoran", en: "レストラン", rom: "resutoran", fr: "restaurant", exemple: { en: "あの レストランは たかいです。", rom: "ano resutoran wa takai desu.", fr: "Ce restaurant-là est cher." } },
    { id: "ja.hoteru", en: "ホテル", rom: "hoteru", fr: "hôtel", exemple: { en: "ホテルは えきの まえです。", rom: "hoteru wa eki no mae desu.", fr: "L'hôtel est devant la gare." } },
    { id: "ja.terebi", en: "テレビ", rom: "terebi", fr: "télévision", exemple: { en: "よる テレビを みます。", rom: "yoru terebi o mimasu.", fr: "Le soir, je regarde la télévision." } },
    { id: "ja.pan", en: "パン", rom: "pan", fr: "pain", note: "Du portugais « pão ».", exemple: { en: "あさ パンを たべます。", rom: "asa pan o tabemasu.", fr: "Le matin, je mange du pain." } },
    { id: "ja.biru", en: "ビール", rom: "bīru", fr: "bière", exemple: { en: "ビールを ください。", rom: "bīru o kudasai.", fr: "Une bière, s'il vous plaît." } },
    { id: "ja.furansu", en: "フランス", rom: "furansu", fr: "France", exemple: { en: "フランスから きました。", rom: "furansu kara kimashita.", fr: "Je viens de France." } },
  ],
  grammaire: `## Les 26 derniers
| | a | i | u | e | o |
|---|---|---|---|---|---|
| n | *ナ* | *ニ* | *ヌ* | *ネ* | *ノ* |
| h | *ハ* | *ヒ* | *フ* fu | *ヘ* | *ホ* |
| m | *マ* | *ミ* | *ム* | *メ* | *モ* |
| y | *ヤ* | | *ユ* | | *ヨ* |
| r | *ラ* | *リ* | *ル* | *レ* | *ロ* |
| w | *ワ* | | | | *ヲ* |
| n final | *ン* | | | | |

## Encore des jumeaux
*ン* (n) couché, *ソ* (so) debout.

## Comment les mots sont adaptés
- une voyelle après chaque consonne : *hotel → ホテル* (hoteru)
- **l → r** : *ラ* pour « la »
- **v → b** : *テレビ* (terebi)

## Votre prénom
Il s'écrit **comme il se prononce** : *マリー* (Marī), *トマ* (Toma), *ジュリアン* (Jurian).`,
  romanisation: {"ラ":"ra","ナ":"na","ヤ":"ya","テレビ":"terebi","ビールを ください。":"bīru o kudasai","ビールを おねがいします。":"bīru o onegai shimasu"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ホテル »", options: ["hôtel", "hôpital", "hiver"], reponse: "hôtel" },
    { type: "paires", paires: [["レストラン", "restaurant"], ["ホテル", "hôtel"], ["テレビ", "télévision"], ["パン", "pain"], ["ビール", "bière"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ン » se lit", options: ["n", "so", "shi"], reponse: "n" },
    { type: "ordre", question: "Ce restaurant-là est cher.", mots: ["あの", "レストランは", "たかいです。"], reponses: ["あの レストランは たかいです。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le son « la » devient", options: ["ラ", "ナ", "ヤ"], reponse: "ラ" },
    { type: "dictee", audio: "ホテルは えきの まえです。", traduction: "L'hôtel est devant la gare.", reponses: ["ホテルは えきの まえです。"] },
    { type: "traduction", sens: "fr-en", question: "télévision", reponses: ["テレビ"] },
    { type: "ecoute", audio: "よる テレビを みます。", traduction: "Le soir, je regarde la télévision.", options: ["よる テレビを みます。", "あさ パンを たべます。", "ビールを ください。"], reponse: "よる テレビを みます。" },
    { type: "traduction", sens: "fr-en", question: "Une bière, s'il vous plaît.", reponses: ["ビールを ください。 / ビールを おねがいします。"] },
    { type: "ordre", question: "Une bière, s'il vous plaît.", mots: ["ビールを", "ください。"], reponses: ["ビールを ください。"] },
    { type: "dictee", audio: "あさ パンを たべます。", traduction: "Le matin, je mange du pain.", reponses: ["あさ パンを たべます。"] },
  ],
});

Cours.lecon("japonais", {
  id: "a2-u11-l04",
  titre: "だけ, しか, も, まで",
  objectifs: ["Dire seulement", "Insister sur « trop peu »", "Dire « même », « jusqu'à »"],
  vocabulaire: [
    { id: "ja.dake", en: "だけ", rom: "dake", fr: "seulement", exemple: { en: "みずだけ ください。", rom: "mizu dake kudasai.", fr: "Juste de l'eau, s'il vous plaît." } },
    { id: "ja.shika", en: "しか", rom: "shika", fr: "ne… que (+ négation)", exemple: { en: "せんえんしか ありません。", rom: "sen en shika arimasen.", fr: "Je n'ai que mille yens." } },
    { id: "ja.kara-a2-u11-l04", en: "から", rom: "kara", fr: "à partir de / de", exemple: { en: "じゅぎょうは くじからです。", rom: "jugyō wa kuji kara desu.", fr: "Le cours est à partir de neuf heures." } },
    { id: "ja.made", en: "まで", rom: "made", fr: "jusqu'à", exemple: { en: "えきまで あるきます。", rom: "eki made arukimasu.", fr: "Je marche jusqu'à la gare." } },
    { id: "ja.made-ni", en: "までに", rom: "made ni", fr: "avant / d'ici à", exemple: { en: "ごじまでに きて ください。", rom: "goji made ni kite kudasai.", fr: "Venez avant cinq heures." } },
    { id: "ja.gurai", en: "ぐらい", rom: "gurai", fr: "environ", exemple: { en: "いちじかんぐらい かかります。", rom: "ichijikan gurai kakarimasu.", fr: "Cela prend environ une heure." } },
  ],
  grammaire: `## だけ ou しか ?
| | Verbe | Sentiment |
|---|---|---|
| *だけ* | affirmatif | neutre |
| *しか* | **négatif** | c'est trop peu |

- *ひとり**だけ** きました。* (hitori dake kimashita) — Une seule personne est venue.
- *ひとり**しか** きませ**ん**でした。* (hitori shika kimasen deshita) — Il n'est venu **qu'**une personne.

## まで ou までに ?
- *ごじ**まで** はたらきます。* (goji made hatarakimasu) — Je travaille **jusqu'à** cinq heures (tout le temps).
- *ごじ**までに** おわります。* (goji made ni owarimasu) — Je finis **avant** cinq heures (une fois).

## も : aussi, ou « autant que ça ! »
- *わたし**も*** — moi aussi
- *さんじかん**も** まちました。* (sanjikan mo machimashita) — J'ai attendu trois heures !

## De… à
*とうきょう**から** おおさか**まで*** (tōkyō kara ōsaka made)`,
  romanisation: {"しか":"shika","だけ":"dake","ごじまでに きて ください。":"goji made ni kite kudasai.","ごじまで きて ください。":"goji made kite kudasai.","ごじから きて ください。":"goji kara kite kudasai.","えきまで あるきます。":"eki made arukimasu.","わたしは えきまで あるきます。":"watashi wa eki made arukimasu."},
  exercices: [
    { type: "trous", question: "せんえん___ ありません。", indice: "ne… que", reponses: ["しか"] },
    { type: "paires", paires: [["だけ", "seulement"], ["しか", "ne… que (+ négation)"], ["から", "à partir de / de"], ["まで", "jusqu'à"], ["までに", "avant / d'ici à"]] },
    { type: "trous", question: "みず___ ください。", indice: "seulement", reponses: ["だけ"] },
    { type: "ordre", question: "Venez avant cinq heures.", mots: ["ごじまでに", "きて", "ください。"], reponses: ["ごじまでに きて ください。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Venez avant cinq heures. »", options: ["ごじまでに きて ください。", "ごじまで きて ください。", "ごじから きて ください。"], reponse: "ごじまでに きて ください。" },
    { type: "dictee", audio: "みずだけ ください。", traduction: "Juste de l'eau, s'il vous plaît.", reponses: ["みずだけ ください。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« さんじかんも まちました »", options: ["J'ai attendu trois heures !", "J'attends aussi à trois heures.", "J'ai attendu seulement trois heures."], reponse: "J'ai attendu trois heures !" },
    { type: "ecoute", audio: "せんえんしか ありません。", traduction: "Je n'ai que mille yens.", options: ["せんえんしか ありません。", "じゅぎょうは くじからです。", "えきまで あるきます。"], reponse: "せんえんしか ありません。" },
    { type: "traduction", sens: "fr-en", question: "Je marche jusqu'à la gare.", reponses: ["えきまで あるきます。 / わたしは えきまで あるきます。 / 駅まで歩きます。"] },
    { type: "ordre", question: "Je marche jusqu'à la gare.", mots: ["えきまで", "あるきます。"], reponses: ["えきまで あるきます。"] },
    { type: "dictee", audio: "じゅぎょうは くじからです。", traduction: "Le cours est à partir de neuf heures.", reponses: ["じゅぎょうは くじからです。"] },
  ],
});

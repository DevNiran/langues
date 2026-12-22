Cours.lecon("japonais", {
  id: "a1-u09-l01",
  titre: "Arimasu et imasu",
  objectifs: ["Dire qu'il y a quelque chose", "Choisir あります ou います", "Dire ce qu'on possède"],
  vocabulaire: [
    { id: "ja.arimasu", en: "あります", rom: "arimasu", fr: "il y a (chose) / avoir", exemple: { en: "つくえの うえに ほんが あります。", rom: "tsukue no ue ni hon ga arimasu.", fr: "Il y a un livre sur le bureau." } },
    { id: "ja.imasu", en: "います", rom: "imasu", fr: "il y a (être vivant)", exemple: { en: "にわに ねこが います。", rom: "niwa ni neko ga imasu.", fr: "Il y a un chat dans le jardin." } },
    { id: "ja.arimasen", en: "ありません", rom: "arimasen", fr: "il n'y a pas (chose)", exemple: { en: "おかねが ありません。", rom: "okane ga arimasen.", fr: "Je n'ai pas d'argent." } },
    { id: "ja.konbini", en: "コンビニ", rom: "konbini", fr: "supérette", exemple: { en: "ちかくに コンビニが ありますか。", rom: "chikaku ni konbini ga arimasu ka.", fr: "Y a-t-il une supérette près d'ici ?" } },
    { id: "ja.inu", en: "いぬ", rom: "inu", fr: "chien", exemple: { en: "いぬが にひき います。", rom: "inu ga nihiki imasu.", fr: "J'ai deux chiens." } },
    { id: "ja.jikan", en: "じかん", rom: "jikan", fr: "temps / heure", exemple: { en: "きょうは じかんが あります。", rom: "kyō wa jikan ga arimasu.", fr: "Aujourd'hui, j'ai du temps." } },
  ],
  grammaire: `## Ça bouge tout seul, ou pas ?
| | あります | います |
|---|---|---|
| pour | choses, plantes, idées | personnes, animaux |
| négatif | *ありません* | *いません* |
| passé | *ありました* | *いました* |

## Le modèle
| Lieu | に | Chose | が | Verbe |
|---|---|---|---|---|
| *へや* (pièce) | *に* | *いす* (chaise) | *が* | *あります* |

*が* (ga) marque ce qui **existe**.

## « Avoir »
- *くるまが **あります**。* — J'ai une voiture.
- *こどもが **います**。* — J'ai un enfant.

## C'est où ?
Pour une chose déjà connue : *トイレ**は** どこ**ですか**。* ou *トイレは どこに **ありますか**。*`,
  romanisation: {"います":"imasu","あります":"arimasu","に":"ni","おかねが ありません。":"okane ga arimasen","おかねが ないです。":"okane ga nai desu","こどもが います。":"kodomo ga imasu","こどもが あります。":"kodomo ga arimasu","こどもを います。":"kodomo o imasu"},
  exercices: [
    { type: "trous", question: "ねこが ___。", indice: "il y a", reponses: ["います"] },
    { type: "paires", paires: [["あります", "il y a (chose) / avoir"], ["います", "il y a (être vivant)"], ["ありません", "il n'y a pas (chose)"], ["コンビニ", "supérette"], ["いぬ", "chien"]] },
    { type: "trous", question: "ほんが ___。", indice: "il y a", reponses: ["あります"] },
    { type: "ordre", question: "Il y a un livre sur le bureau.", mots: ["つくえの", "うえに", "ほんが", "あります。"], reponses: ["つくえの うえに ほんが あります。"] },
    { type: "trous", question: "にわ___ いぬが います。", indice: "dans", reponses: ["に"] },
    { type: "dictee", audio: "にわに ねこが います。", traduction: "Il y a un chat dans le jardin.", reponses: ["にわに ねこが います。"] },
    { type: "traduction", sens: "fr-en", question: "Je n'ai pas d'argent.", reponses: ["おかねが ありません。 / お金がありません / おかねが ないです。 / お金がないです"] },
    { type: "ecoute", audio: "ちかくに コンビニが ありますか。", traduction: "Y a-t-il une supérette près d'ici ?", options: ["ちかくに コンビニが ありますか。", "いぬが にひき います。", "きょうは じかんが あります。"], reponse: "ちかくに コンビニが ありますか。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai un enfant. »", options: ["こどもが います。", "こどもが あります。", "こどもを います。"], reponse: "こどもが います。" },
    { type: "ordre", question: "Aujourd'hui, j'ai du temps.", mots: ["きょうは", "じかんが", "あります。"], reponses: ["きょうは じかんが あります。"] },
    { type: "dictee", audio: "いぬが にひき います。", traduction: "J'ai deux chiens.", reponses: ["いぬが にひき います。"] },
  ],
});

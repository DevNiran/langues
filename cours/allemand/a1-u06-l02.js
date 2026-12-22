Cours.lecon("allemand", {
  id: "a1-u06-l02",
  titre: "Fahren, sprechen : la voyelle change",
  objectifs: ["Repérer les verbes à voyelle changeante", "Les conjuguer", "Parler de ses déplacements"],
  vocabulaire: [
    { id: "de.fahren", en: "fahren", fr: "aller (en véhicule) / conduire", exemple: { en: "Sie fährt nach Hamburg.", fr: "Elle va à Hambourg." } },
    { id: "de.sprechen", en: "sprechen", fr: "parler", exemple: { en: "Er spricht vier Sprachen.", fr: "Il parle quatre langues." } },
    { id: "de.essen", en: "essen", fr: "manger", exemple: { en: "Isst du Fleisch?", fr: "Tu manges de la viande ?" } },
    { id: "de.schlafen", en: "schlafen", fr: "dormir", exemple: { en: "Das Baby schläft schon.", fr: "Le bébé dort déjà." } },
    { id: "de.lesen", en: "lesen", fr: "lire", exemple: { en: "Meine Mutter liest gern Krimis.", fr: "Ma mère aime lire des polars." } },
    { id: "de.nehmen", en: "nehmen", fr: "prendre", exemple: { en: "Er nimmt den Zug.", fr: "Il prend le train." } },
  ],
  grammaire: `## Seulement avec du et er/sie/es
| | a → ä | e → i | e → ie |
|---|---|---|---|
| ich | *fahre* | *spreche* | *lese* |
| du | *f**ä**hrst* | *spr**i**chst* | *l**ie**st* |
| er, sie, es | *f**ä**hrt* | *spr**i**cht* | *l**ie**st* |
| wir | *fahren* | *sprechen* | *lesen* |

## Autres verbes utiles
- a → ä : *schlafen (schläft), tragen (trägt), laufen (läuft)*
- e → i : *essen (isst), geben (gibt), helfen (hilft), nehmen (**nimmt**)*
- e → ie : *sehen (sieht), lesen (liest)*

## Il y a
***Es gibt*** + accusatif : *Es gibt **einen** Park.*`,
  exercices: [
    { type: "trous", question: "Er ___ (fahren) nach Berlin.", indice: "va", reponses: ["fährt"] },
    { type: "paires", paires: [["fahren", "aller (en véhicule) / conduire"], ["sprechen", "parler"], ["essen", "manger"], ["schlafen", "dormir"], ["lesen", "lire"]] },
    { type: "trous", question: "Du ___ (sprechen) gut Deutsch.", indice: "parles", reponses: ["sprichst"] },
    { type: "ordre", question: "Elle va à Hambourg.", mots: ["Sie", "fährt", "nach", "Hamburg."], reponses: ["Sie fährt nach Hamburg."] },
    { type: "trous", question: "Sie (elle) ___ (nehmen) den Bus.", indice: "prend", reponses: ["nimmt"] },
    { type: "dictee", audio: "Er spricht vier Sprachen.", traduction: "Il parle quatre langues.", reponses: ["Er spricht vier Sprachen."] },
    { type: "traduction", sens: "fr-en", question: "Le bébé dort.", reponses: ["Das Baby schläft."] },
    { type: "ecoute", audio: "Isst du Fleisch?", traduction: "Tu manges de la viande ?", options: ["Isst du Fleisch?", "Das Baby schläft schon.", "Meine Mutter liest gern Krimis."], reponse: "Isst du Fleisch?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il y a un parc. »", options: ["Es gibt einen Park.", "Es gibt ein Park.", "Es ist einen Park."], reponse: "Es gibt einen Park." },
    { type: "ordre", question: "Il prend le train.", mots: ["Er", "nimmt", "den", "Zug."], reponses: ["Er nimmt den Zug."] },
    { type: "dictee", audio: "Meine Mutter liest gern Krimis.", traduction: "Ma mère aime lire des polars.", reponses: ["Meine Mutter liest gern Krimis."] },
  ],
});

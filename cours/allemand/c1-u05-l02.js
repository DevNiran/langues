Cours.lecon("allemand", {
  id: "c1-u05-l02",
  titre: "Le rapport : chiffres et synthèse",
  objectifs: ["Présenter des chiffres", "Comparer", "Conclure"],
  vocabulaire: [
    { id: "de.steigen", en: "steigen", fr: "augmenter, monter", exemple: { en: "Die Preise steigen um fünf Prozent.", fr: "Les prix augmentent de cinq pour cent." } },
    { id: "de.sinken", en: "sinken", fr: "baisser", exemple: { en: "Die Zahl der Gäste sinkt.", fr: "Le nombre de clients baisse." } },
    { id: "de.im-vergleich-zu", en: "im Vergleich zu", fr: "par rapport à", exemple: { en: "Im Vergleich zum Vorjahr läuft es besser.", fr: "Par rapport à l'année précédente, ça va mieux." } },
    { id: "de.zusammenfassend", en: "zusammenfassend", fr: "en résumé", exemple: { en: "Zusammenfassend lässt sich sagen: Es lohnt sich.", fr: "En résumé, on peut dire que ça vaut la peine." } },
    { id: "de.das-ergebnis", en: "das Ergebnis", fr: "le résultat", exemple: { en: "Die Ergebnisse sind eindeutig.", fr: "Les résultats sont sans équivoque." } },
    { id: "de.betragen", en: "betragen", fr: "s'élever à", exemple: { en: "Die Kosten betragen tausend Euro.", fr: "Les coûts s'élèvent à mille euros." } },
  ],
  grammaire: `## Um ou auf ?
| | |
|---|---|
| *steigt **um** 5 %* | augmente **de** 5 % |
| *steigt **auf** 5 %* | monte **à** 5 % |
| *steigt **von** 3 **auf** 5 %* | passe **de** 3 **à** 5 % |

## Le plan d'un rapport
| Étape | Formule |
|---|---|
| sujet | *Dieser Bericht behandelt…* |
| constat | *Die Zahlen zeigen, dass…* |
| comparaison | *im Vergleich zu…, im Gegensatz zu…* |
| cause | *Das liegt daran, dass…* |
| conseil | *Es empfiehlt sich, … zu* |
| conclusion | *Zusammenfassend lässt sich sagen, …* |

## Le ton
Peu de *ich*, beaucoup de passif : *Es **wurde festgestellt**, dass…* — On a constaté que…

## Les nombres à l'écrit
Virgule décimale et point des milliers, comme : *1.250,50 €*.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« um 5 Prozent steigen »", options: ["augmenter de 5 %", "augmenter à 5 %", "monter vers 5 heures"], reponse: "augmenter de 5 %" },
    { type: "paires", paires: [["steigen", "augmenter, monter"], ["sinken", "baisser"], ["im Vergleich zu", "par rapport à"], ["zusammenfassend", "en résumé"], ["das Ergebnis", "le résultat"]] },
    { type: "trous", question: "Die Kosten sind von 10 ___ 20 Euro gestiegen.", indice: "à", reponses: ["auf"] },
    { type: "ordre", question: "Les prix augmentent de cinq pour cent.", mots: ["Die", "Preise", "steigen", "um", "fünf", "Prozent."], reponses: ["Die Preise steigen um fünf Prozent."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Das liegt daran, dass… »", options: ["Cela vient du fait que…", "Cela se couche là où…", "Cela dure tant que…"], reponse: "Cela vient du fait que…" },
    { type: "dictee", audio: "Die Zahl der Gäste sinkt.", traduction: "Le nombre de clients baisse.", reponses: ["Die Zahl der Gäste sinkt."] },
    { type: "trous", question: "Im ___ zum Vorjahr läuft es besser.", indice: "par rapport", reponses: ["Vergleich"] },
    { type: "ecoute", audio: "Im Vergleich zum Vorjahr läuft es besser.", traduction: "Par rapport à l'année précédente, ça va mieux.", options: ["Im Vergleich zum Vorjahr läuft es besser.", "Zusammenfassend lässt sich sagen: Es lohnt sich.", "Die Ergebnisse sind eindeutig."], reponse: "Im Vergleich zum Vorjahr läuft es besser." },
    { type: "traduction", sens: "fr-en", question: "Les résultats sont sans équivoque.", reponses: ["Die Ergebnisse sind eindeutig."] },
    { type: "ordre", question: "Les coûts s'élèvent à mille euros.", mots: ["Die", "Kosten", "betragen", "tausend", "Euro."], reponses: ["Die Kosten betragen tausend Euro."] },
    { type: "dictee", audio: "Die Ergebnisse sind eindeutig.", traduction: "Les résultats sont sans équivoque.", reponses: ["Die Ergebnisse sind eindeutig."] },
  ],
});

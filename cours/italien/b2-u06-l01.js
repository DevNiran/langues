Cours.lecon("italien", {
  id: "b2-u06-l01",
  titre: "Argumenter",
  objectifs: ["Construire une argumentation", "Relier ses idées", "Nuancer"],
  vocabulaire: [
    { id: "it.tuttavia", en: "tuttavia", fr: "toutefois", exemple: { en: "Tuttavia, il problema resta.", fr: "Toutefois, le problème demeure." } },
    { id: "it.inoltre", en: "inoltre", fr: "de plus", exemple: { en: "Inoltre, costa meno.", fr: "De plus, cela coûte moins cher." } },
    { id: "it.nonostante", en: "nonostante", fr: "malgré", exemple: { en: "Nonostante la pioggia, usciamo.", fr: "Malgré la pluie, nous sortons." } },
    { id: "it.quindi", en: "quindi", fr: "donc", exemple: { en: "Quindi non sei d'accordo?", fr: "Donc tu n'es pas d'accord ?" } },
    { id: "it.secondo-me", en: "secondo me", fr: "selon moi", exemple: { en: "Secondo me, hai torto.", fr: "Selon moi, tu as tort." } },
    { id: "it.d-altra-parte", en: "d'altra parte", fr: "d'autre part", exemple: { en: "D'altra parte, è una scelta rischiosa.", fr: "D'autre part, c'est un choix risqué." } },
  ],
  grammaire: `## La boîte à outils
| Fonction | Connecteurs |
|---|---|
| commencer | *innanzitutto, in primo luogo* |
| ajouter | *inoltre, per di più* |
| opposer | *tuttavia, però, invece, eppure* |
| concéder | *nonostante, benché, anche se* |
| conclure | *quindi, dunque, pertanto, in conclusione* |

## Le mode
- *anche se* + **indicatif** : *Anche se **piove**, esco.*
- *benché, sebbene, nonostante* + **subjonctif** : *Benché **piova**, esco.*

## Discuter
*Sono d'accordo.* — *Dipende.* — *Non sono convinto.* — *Hai ragione, però…*`,
  exercices: [
    { type: "trous", question: "Anche se ___ (piovere), esco.", indice: "pleut", reponses: ["piove"] },
    { type: "paires", paires: [["tuttavia", "toutefois"], ["inoltre", "de plus"], ["nonostante", "malgré"], ["quindi", "donc"], ["secondo me", "selon moi"]] },
    { type: "trous", question: "Benché ___ (piovere), esco.", indice: "pleuve", reponses: ["piova"] },
    { type: "ordre", question: "Toutefois, le problème demeure.", mots: ["Tuttavia,", "il", "problema", "resta."], reponses: ["Tuttavia, il problema resta."] },
    { type: "traduction", sens: "fr-en", question: "Tu as raison.", reponses: ["Hai ragione."] },
    { type: "dictee", audio: "Inoltre, costa meno.", traduction: "De plus, cela coûte moins cher.", reponses: ["Inoltre, costa meno."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Secondo me »", options: ["selon moi", "deuxièmement", "comme moi"], reponse: "selon moi" },
    { type: "ecoute", audio: "Nonostante la pioggia, usciamo.", traduction: "Malgré la pluie, nous sortons.", options: ["Nonostante la pioggia, usciamo.", "Quindi non sei d'accordo?", "Secondo me, hai torto."], reponse: "Nonostante la pioggia, usciamo." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le plus soutenu :", options: ["pertanto", "così", "allora"], reponse: "pertanto" },
    { type: "ordre", question: "D'autre part, c'est un choix risqué.", mots: ["D'altra", "parte,", "è", "una", "scelta", "rischiosa."], reponses: ["D'altra parte, è una scelta rischiosa."] },
    { type: "dictee", audio: "Secondo me, hai torto.", traduction: "Selon moi, tu as tort.", reponses: ["Secondo me, hai torto."] },
  ],
});

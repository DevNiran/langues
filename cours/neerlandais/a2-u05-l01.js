Cours.lecon("neerlandais", {
  id: "a2-u05-l01",
  titre: "Groter, het grootst",
  objectifs: ["Former le comparatif", "Former le superlatif", "Retenir les irréguliers"],
  vocabulaire: [
    { id: "nl.groter", en: "groter", fr: "plus grand", exemple: { en: "Tim is groter dan ik.", fr: "Tim est plus grand que moi." } },
    { id: "nl.even-als", en: "even … als", fr: "aussi … que", exemple: { en: "Zij is even oud als ik.", fr: "Elle a le même âge que moi." } },
    { id: "nl.beter", en: "beter", fr: "mieux / meilleur", exemple: { en: "Vandaag gaat het beter.", fr: "Aujourd'hui, ça va mieux." } },
    { id: "nl.het-best", en: "het best", fr: "le mieux", exemple: { en: "Deze taart smaakt het best.", fr: "C'est ce gâteau qui est le meilleur." } },
    { id: "nl.meer", en: "meer", fr: "plus", exemple: { en: "Ik heb meer tijd nodig.", fr: "J'ai besoin de plus de temps." } },
    { id: "nl.duurder", en: "duurder", fr: "plus cher", exemple: { en: "De trein is duurder dan de bus.", fr: "Le train est plus cher que le bus." } },
  ],
  grammaire: `## -er et -st
| Adjectif | Comparatif | Superlatif |
|---|---|---|
| *klein* | *klein**er*** | *het klein**st*** |
| *groot* | *grot**er*** | *het groot**st*** |
| *duur* (finit par r) | *duur**der*** | *het duur**st*** |

## Irréguliers
| | | |
|---|---|---|
| *goed* | *beter* | *het best* |
| *veel* | *meer* | *het meest* |
| *weinig* | *minder* | *het minst* |
| *graag* | *liever* | *het liefst* |

## Que
- plus… que : ***dan*** — *groter **dan** ik*
- aussi… que : ***even / net zo … als***

## Devant un nom
*de **grootste** stad, een **groter** huis, het **beste** idee*`,
  exercices: [
    { type: "trous", question: "Tim is groter ___ ik.", indice: "que", reponses: ["dan"] },
    { type: "paires", paires: [["groter", "plus grand"], ["even … als", "aussi … que"], ["beter", "mieux / meilleur"], ["het best", "le mieux"], ["meer", "plus"]] },
    { type: "trous", question: "Zij is even oud ___ ik.", indice: "que", reponses: ["als"] },
    { type: "ordre", question: "Tim est plus grand que moi.", mots: ["Tim", "is", "groter", "dan", "ik."], reponses: ["Tim is groter dan ik."] },
    { type: "trous", question: "Dit is ___ (duur) dan dat.", indice: "plus cher", reponses: ["duurder"] },
    { type: "dictee", audio: "Zij is even oud als ik.", traduction: "Elle a le même âge que moi.", reponses: ["Zij is even oud als ik."] },
    { type: "traduction", sens: "fr-en", question: "C'est la meilleure idée.", reponses: ["Dat is het beste idee. / Dit is het beste idee. / Het is het beste idee."] },
    { type: "ecoute", audio: "Vandaag gaat het beter.", traduction: "Aujourd'hui, ça va mieux.", options: ["Vandaag gaat het beter.", "Deze taart smaakt het best.", "Ik heb meer tijd nodig."], reponse: "Vandaag gaat het beter." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "comparatif de « veel »", options: ["meer", "veler", "meest"], reponse: "meer" },
    { type: "ordre", question: "Le train est plus cher que le bus.", mots: ["De", "trein", "is", "duurder", "dan", "de", "bus."], reponses: ["De trein is duurder dan de bus."] },
    { type: "dictee", audio: "Ik heb meer tijd nodig.", traduction: "J'ai besoin de plus de temps.", reponses: ["Ik heb meer tijd nodig."] },
  ],
});

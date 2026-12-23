Cours.lecon("neerlandais", {
  id: "a2-u05-l01",
  titre: "Groter dan : le comparatif",
  objectifs: ["Former le comparatif", "Dire plus que et aussi que", "Retenir les irréguliers"],
  vocabulaire: [
    { id: "nl.groter", en: "groter", fr: "plus grand", exemple: { en: "Tim is groter dan ik.", fr: "Tim est plus grand que moi." } },
    { id: "nl.even-als", en: "even … als", fr: "aussi … que", exemple: { en: "Zij is even oud als ik.", fr: "Elle a le même âge que moi." } },
    { id: "nl.beter", en: "beter", fr: "mieux / meilleur", exemple: { en: "Vandaag gaat het beter.", fr: "Aujourd'hui, ça va mieux." } },
    { id: "nl.meer", en: "meer", fr: "plus", exemple: { en: "Ik heb meer tijd nodig.", fr: "J'ai besoin de plus de temps." } },
    { id: "nl.duurder", en: "duurder", fr: "plus cher", exemple: { en: "De trein is duurder dan de bus.", fr: "Le train est plus cher que le bus." } },
    { id: "nl.minder", en: "minder", fr: "moins", exemple: { en: "Je moet minder werken.", fr: "Tu dois moins travailler." } },
  ],
  grammaire: `## Adjectif + -er
| Adjectif | Comparatif |
|---|---|
| *klein* | *klein**er*** |
| *groot* | *grot**er*** |
| *wit* | *wi**tt**er* |
| *duur* (finit par **r**) | *duur**der*** |

## Irréguliers
*goed → **beter**, veel → **meer**, weinig → **minder**, graag → **liever***

## Que
- plus… que : ***dan*** — *groter **dan** ik*
- aussi… que : ***even / net zo … als*** — *even groot **als** ik*
- moins… que : ***minder … dan*** ou ***niet zo … als***

« groter **als** » s'entend beaucoup, mais reste critiqué.

## De plus en plus
***steeds** + comparatif* : *Het wordt **steeds kouder**.* — Il fait de plus en plus froid.`,
  exercices: [
    { type: "trous", question: "Tim is groter ___ ik.", indice: "que", reponses: ["dan"] },
    { type: "paires", paires: [["groter", "plus grand"], ["even … als", "aussi … que"], ["beter", "mieux / meilleur"], ["meer", "plus"], ["duurder", "plus cher"]] },
    { type: "trous", question: "Zij is even oud ___ ik.", indice: "que", reponses: ["als"] },
    { type: "ordre", question: "Tim est plus grand que moi.", mots: ["Tim", "is", "groter", "dan", "ik."], reponses: ["Tim is groter dan ik."] },
    { type: "trous", question: "Dit is ___ (duur) dan dat.", indice: "plus cher", reponses: ["duurder"] },
    { type: "dictee", audio: "Zij is even oud als ik.", traduction: "Elle a le même âge que moi.", reponses: ["Zij is even oud als ik."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "comparatif de « veel »", options: ["meer", "veler", "meest"], reponse: "meer" },
    { type: "ecoute", audio: "Vandaag gaat het beter.", traduction: "Aujourd'hui, ça va mieux.", options: ["Vandaag gaat het beter.", "Ik heb meer tijd nodig.", "De trein is duurder dan de bus."], reponse: "Vandaag gaat het beter." },
    { type: "traduction", sens: "fr-en", question: "Aujourd'hui, ça va mieux.", reponses: ["Vandaag gaat het beter. / Het gaat vandaag beter."] },
    { type: "ordre", question: "Tu dois moins travailler.", mots: ["Je", "moet", "minder", "werken."], reponses: ["Je moet minder werken."] },
    { type: "dictee", audio: "De trein is duurder dan de bus.", traduction: "Le train est plus cher que le bus.", reponses: ["De trein is duurder dan de bus."] },
  ],
});

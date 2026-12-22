Cours.lecon("neerlandais", {
  id: "b1-u03-l01",
  titre: "Zou…",
  objectifs: ["Former le conditionnel avec zou", "Exprimer un souhait", "Demander poliment"],
  vocabulaire: [
    { id: "nl.ik-zou", en: "ik zou", fr: "je (+ conditionnel)", exemple: { en: "Ik zou graag willen reizen.", fr: "J'aimerais voyager." } },
    { id: "nl.zou-je", en: "zou je", fr: "pourrais-tu", exemple: { en: "Zou je me kunnen helpen?", fr: "Pourrais-tu m'aider ?" } },
    { id: "nl.als-ik-jou-was", en: "als ik jou was", fr: "si j'étais toi", exemple: { en: "Als ik jou was, zou ik wachten.", fr: "Si j'étais toi, j'attendrais." } },
    { id: "nl.je-zou-moeten", en: "je zou moeten", fr: "tu devrais", exemple: { en: "Je zou meer moeten slapen.", fr: "Tu devrais dormir davantage." } },
    { id: "nl.ik-had-graag", en: "ik had graag", fr: "j'aurais voulu / je voudrais", exemple: { en: "Ik had graag een kilo appels.", fr: "Je voudrais un kilo de pommes." } },
    { id: "nl.rijk", en: "rijk", fr: "riche", exemple: { en: "Als ik rijk was, kocht ik een boot.", fr: "Si j'étais riche, j'achèterais un bateau." } },
  ],
  grammaire: `## Zou / zouden + infinitif
| | |
|---|---|
| ik, jij, u, hij, zij | *zou* |
| wij, jullie, zij | *zouden* |

*Ik **zou** dat niet **doen**.* — Je ne ferais pas ça.

## L'hypothèse
| Néerlandais | |
|---|---|
| *Als ik tijd **had**, **zou** ik **komen**.* | imparfait + zou |
| *Als ik tijd **had**, **kwam** ik.* | deux imparfaits, courant |

Comme en français : *als* + **imparfait**.

## Politesse
*Zou u…? Zou ik…mogen? Ik zou graag…*

## La rumeur
*Hij **zou** ziek zijn.* — Il serait malade (dit-on).`,
  exercices: [
    { type: "trous", question: "Ik ___ dat niet doen.", indice: "(conditionnel)", reponses: ["zou"] },
    { type: "paires", paires: [["ik zou", "je (+ conditionnel)"], ["zou je", "pourrais-tu"], ["als ik jou was", "si j'étais toi"], ["je zou moeten", "tu devrais"], ["ik had graag", "j'aurais voulu / je voudrais"]] },
    { type: "trous", question: "Als ik tijd ___, zou ik komen.", indice: "avais", reponses: ["had"] },
    { type: "ordre", question: "J'aimerais voyager.", mots: ["Ik", "zou", "graag", "willen", "reizen."], reponses: ["Ik zou graag willen reizen."] },
    { type: "traduction", sens: "fr-en", question: "Si j'étais toi, j'attendrais.", reponses: ["Als ik jou was, zou ik wachten. / Als ik jou was, wachtte ik."] },
    { type: "dictee", audio: "Zou je me kunnen helpen?", traduction: "Pourrais-tu m'aider ?", reponses: ["Zou je me kunnen helpen?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Hij zou ziek zijn. »", options: ["Il serait malade, dit-on.", "Il sera malade.", "Il doit guérir."], reponse: "Il serait malade, dit-on." },
    { type: "ecoute", audio: "Als ik jou was, zou ik wachten.", traduction: "Si j'étais toi, j'attendrais.", options: ["Als ik jou was, zou ik wachten.", "Je zou meer moeten slapen.", "Ik had graag een kilo appels."], reponse: "Als ik jou was, zou ik wachten." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« nous irions »", options: ["wij zouden gaan", "wij zullen gaan", "wij zou gaan"], reponse: "wij zouden gaan" },
    { type: "ordre", question: "Si j'étais riche, j'achèterais un bateau.", mots: ["Als", "ik", "rijk", "was,", "kocht", "ik", "een", "boot."], reponses: ["Als ik rijk was, kocht ik een boot."] },
    { type: "dictee", audio: "Ik had graag een kilo appels.", traduction: "Je voudrais un kilo de pommes.", reponses: ["Ik had graag een kilo appels."] },
  ],
});

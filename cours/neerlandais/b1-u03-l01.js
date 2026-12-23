Cours.lecon("neerlandais", {
  id: "b1-u03-l01",
  titre: "Ik zou graag… : zou",
  objectifs: ["Former le conditionnel avec zou", "Exprimer un souhait", "Demander poliment"],
  vocabulaire: [
    { id: "nl.ik-zou", en: "ik zou", fr: "je (+ conditionnel)", exemple: { en: "Ik zou graag willen reizen.", fr: "J'aimerais voyager." } },
    { id: "nl.zou-je", en: "zou je", fr: "pourrais-tu", exemple: { en: "Zou je me kunnen helpen?", fr: "Pourrais-tu m'aider ?" } },
    { id: "nl.je-zou-moeten", en: "je zou moeten", fr: "tu devrais", exemple: { en: "Je zou meer moeten slapen.", fr: "Tu devrais dormir davantage." } },
    { id: "nl.ik-had-graag", en: "ik had graag", fr: "j'aurais voulu / je voudrais", exemple: { en: "Ik had graag een kilo appels.", fr: "Je voudrais un kilo de pommes." } },
    { id: "nl.zou-ik-mogen", en: "zou ik mogen", fr: "pourrais-je", exemple: { en: "Zou ik iets mogen vragen?", fr: "Pourrais-je demander quelque chose ?" } },
    { id: "nl.naar-verluidt", en: "naar verluidt", fr: "paraît-il", exemple: { en: "Naar verluidt gaat hij weg.", fr: "Il paraît qu'il s'en va." } },
  ],
  grammaire: `## Zou / zouden + infinitif
| | |
|---|---|
| ik, jij, u, hij, zij | *zou* |
| wij, jullie, zij | *zouden* |

*Ik **zou** dat niet **doen**.* — Je ne ferais pas ça.

## Souhaiter
*Ik **zou graag** een hond **willen hebben**.* — J'aimerais avoir un chien.

## Politesse, du simple au soigné
| Forme | Ton |
|---|---|
| *Kun je…?* | courant |
| *Zou je… kunnen…?* | poli |
| *Zou u misschien… willen…?* | très poli |

## Conseiller
*Je **zou moeten** rusten.* ou *Je **moet** eens rusten.*

## La rumeur
*Hij **zou** ziek zijn.* — Il serait malade (dit-on).`,
  exercices: [
    { type: "trous", question: "Ik ___ dat niet doen.", indice: "(conditionnel)", reponses: ["zou"] },
    { type: "paires", paires: [["ik zou", "je (+ conditionnel)"], ["zou je", "pourrais-tu"], ["je zou moeten", "tu devrais"], ["ik had graag", "j'aurais voulu / je voudrais"], ["zou ik mogen", "pourrais-je"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Hij zou ziek zijn. »", options: ["Il serait malade, dit-on.", "Il sera malade.", "Il doit guérir."], reponse: "Il serait malade, dit-on." },
    { type: "ordre", question: "J'aimerais voyager.", mots: ["Ik", "zou", "graag", "willen", "reizen."], reponses: ["Ik zou graag willen reizen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« nous irions »", options: ["wij zouden gaan", "wij zullen gaan", "wij zou gaan"], reponse: "wij zouden gaan" },
    { type: "dictee", audio: "Zou je me kunnen helpen?", traduction: "Pourrais-tu m'aider ?", reponses: ["Zou je me kunnen helpen?"] },
    { type: "traduction", sens: "fr-en", question: "Pourrais-tu m'aider ?", reponses: ["Zou je me kunnen helpen? / Zou je mij kunnen helpen?"] },
    { type: "ecoute", audio: "Je zou meer moeten slapen.", traduction: "Tu devrais dormir davantage.", options: ["Je zou meer moeten slapen.", "Ik had graag een kilo appels.", "Zou ik iets mogen vragen?"], reponse: "Je zou meer moeten slapen." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le plus poli :", options: ["Zou u even willen wachten?", "Wacht even!", "Kun je wachten?"], reponse: "Zou u even willen wachten?" },
    { type: "ordre", question: "Il paraît qu'il s'en va.", mots: ["Naar", "verluidt", "gaat", "hij", "weg."], reponses: ["Naar verluidt gaat hij weg."] },
    { type: "dictee", audio: "Zou ik iets mogen vragen?", traduction: "Pourrais-je demander quelque chose ?", reponses: ["Zou ik iets mogen vragen?"] },
  ],
});

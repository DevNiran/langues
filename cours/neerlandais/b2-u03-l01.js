Cours.lecon("neerlandais", {
  id: "b2-u03-l01",
  titre: "Plus-que-parfait et conditionnel passé",
  objectifs: ["Raconter l'antériorité", "Imaginer un passé différent", "Exprimer un regret"],
  vocabulaire: [
    { id: "nl.had-gegeten", en: "had gegeten", fr: "avais mangé", exemple: { en: "Ik had al gegeten.", fr: "J'avais déjà mangé." } },
    { id: "nl.was-vertrokken", en: "was vertrokken", fr: "était parti", exemple: { en: "De trein was al vertrokken.", fr: "Le train était déjà parti." } },
    { id: "nl.zou-hebben-gedaan", en: "zou hebben gedaan", fr: "aurais fait", exemple: { en: "Ik zou het anders hebben gedaan.", fr: "Je l'aurais fait autrement." } },
    { id: "nl.had-ik-maar", en: "had ik maar", fr: "si seulement j'avais", exemple: { en: "Had ik maar meer tijd!", fr: "Si seulement j'avais plus de temps !" } },
    { id: "nl.bijna", en: "bijna", fr: "presque / failli", exemple: { en: "Ik was bijna gevallen.", fr: "J'ai failli tomber." } },
    { id: "nl.alsof", en: "alsof", fr: "comme si", exemple: { en: "Hij doet alsof hij slaapt.", fr: "Il fait semblant de dormir." } },
  ],
  grammaire: `## Plus-que-parfait
***had / was*** + participe : *Toen ik kwam, **was** hij al **weggegaan**.*

## L'irréel du passé : deux façons
| Forme | Exemple |
|---|---|
| complète | *Als ik het **had geweten**, **zou** ik **gekomen zijn**.* |
| courte (préférée) | *Als ik het **had geweten**, **was** ik **gekomen**.* |

Sans *als*, verbe en tête : ***Had** ik het geweten, dan was ik gekomen.*

## Regrets
- *Had ik maar geluisterd!* — Si seulement j'avais écouté !
- *Je had moeten bellen.* — Tu aurais dû appeler.

## J'ai failli
*Ik **was bijna** gevallen.*`,
  exercices: [
    { type: "trous", question: "De trein ___ al vertrokken.", indice: "était", reponses: ["was"] },
    { type: "paires", paires: [["had gegeten", "avais mangé"], ["was vertrokken", "était parti"], ["zou hebben gedaan", "aurais fait"], ["had ik maar", "si seulement j'avais"], ["bijna", "presque / failli"]] },
    { type: "trous", question: "Als ik het ___ geweten, was ik gekomen.", indice: "avais", reponses: ["had"] },
    { type: "ordre", question: "J'avais déjà mangé.", mots: ["Ik", "had", "al", "gegeten."], reponses: ["Ik had al gegeten."] },
    { type: "traduction", sens: "fr-en", question: "Tu aurais dû appeler.", reponses: ["Je had moeten bellen. / Jij had moeten bellen."] },
    { type: "dictee", audio: "De trein was al vertrokken.", traduction: "Le train était déjà parti.", reponses: ["De trein was al vertrokken."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai failli tomber. »", options: ["Ik was bijna gevallen.", "Ik ben bijna vallen.", "Ik heb bijna gevallen."], reponse: "Ik was bijna gevallen." },
    { type: "ecoute", audio: "Ik zou het anders hebben gedaan.", traduction: "Je l'aurais fait autrement.", options: ["Ik zou het anders hebben gedaan.", "Had ik maar meer tijd!", "Ik was bijna gevallen."], reponse: "Ik zou het anders hebben gedaan." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Hij doet alsof hij slaapt. »", options: ["Il fait semblant de dormir.", "Il dort comme un loir.", "Il fait la sieste aussi."], reponse: "Il fait semblant de dormir." },
    { type: "ordre", question: "Il fait semblant de dormir.", mots: ["Hij", "doet", "alsof", "hij", "slaapt."], reponses: ["Hij doet alsof hij slaapt."] },
    { type: "dictee", audio: "Ik was bijna gevallen.", traduction: "J'ai failli tomber.", reponses: ["Ik was bijna gevallen."] },
  ],
});

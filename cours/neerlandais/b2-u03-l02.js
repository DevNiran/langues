Cours.lecon("neerlandais", {
  id: "b2-u03-l02",
  titre: "Had ik het maar geweten! : le conditionnel passé",
  objectifs: ["Imaginer un passé différent", "Exprimer un regret", "Dire « j'ai failli »"],
  vocabulaire: [
    { id: "nl.zou-hebben-gedaan", en: "zou hebben gedaan", fr: "aurais fait", exemple: { en: "Ik zou het anders hebben gedaan.", fr: "Je l'aurais fait autrement." } },
    { id: "nl.had-ik-maar", en: "had ik maar", fr: "si seulement j'avais", exemple: { en: "Had ik maar meer tijd!", fr: "Si seulement j'avais plus de temps !" } },
    { id: "nl.bijna", en: "bijna", fr: "presque / failli", exemple: { en: "Ik was bijna gevallen.", fr: "J'ai failli tomber." } },
    { id: "nl.alsof", en: "alsof", fr: "comme si", exemple: { en: "Hij doet alsof hij slaapt.", fr: "Il fait semblant de dormir." } },
    { id: "nl.was-gekomen", en: "was gekomen", fr: "serais venu (forme courte)", exemple: { en: "Anders was ik ook gekomen.", fr: "Sinon, je serais venu aussi." } },
    { id: "nl.spijtig", en: "spijtig", fr: "regrettable, dommage", exemple: { en: "Het is spijtig dat je weg moest.", fr: "C'est dommage que tu aies dû partir." } },
  ],
  grammaire: `## L'irréel du passé : deux façons
| Forme | Exemple |
|---|---|
| complète | *Als ik het **had geweten**, **zou** ik **gekomen zijn**.* |
| courte (préférée) | *Als ik het **had geweten**, **was** ik **gekomen**.* |

La forme courte = le plus-que-parfait des deux côtés.

Sans *als*, verbe en tête : ***Had** ik het geweten, dan was ik gekomen.*

## Regrets et reproches
- *Had ik **maar** geluisterd!* — Si seulement j'avais écouté !
- *Je **had moeten** bellen.* — Tu aurais dû appeler.
- *Je **had kunnen** bellen.* — Tu aurais pu appeler.

## J'ai failli
*Ik **was bijna** gevallen.*

## Alsof : comme si
*Hij doet **alsof** hij slaapt.* — *Het lijkt **alsof** het gaat regenen.*`,
  exercices: [
    { type: "trous", question: "Als ik het ___ geweten, was ik gekomen.", indice: "avais", reponses: ["had"] },
    { type: "paires", paires: [["zou hebben gedaan", "aurais fait"], ["had ik maar", "si seulement j'avais"], ["bijna", "presque / failli"], ["alsof", "comme si"], ["was gekomen", "serais venu (forme courte)"]] },
    { type: "traduction", sens: "fr-en", question: "Tu aurais dû appeler.", reponses: ["Je had moeten bellen. / Jij had moeten bellen."] },
    { type: "ordre", question: "Je l'aurais fait autrement.", mots: ["Ik", "zou", "het", "anders", "hebben", "gedaan."], reponses: ["Ik zou het anders hebben gedaan."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai failli tomber. »", options: ["Ik was bijna gevallen.", "Ik ben bijna vallen.", "Ik heb bijna gevallen."], reponse: "Ik was bijna gevallen." },
    { type: "dictee", audio: "Had ik maar meer tijd!", traduction: "Si seulement j'avais plus de temps !", reponses: ["Had ik maar meer tijd!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Hij doet alsof hij slaapt. »", options: ["Il fait semblant de dormir.", "Il dort comme un loir.", "Il fait la sieste aussi."], reponse: "Il fait semblant de dormir." },
    { type: "ecoute", audio: "Ik was bijna gevallen.", traduction: "J'ai failli tomber.", options: ["Ik was bijna gevallen.", "Hij doet alsof hij slaapt.", "Anders was ik ook gekomen."], reponse: "Ik was bijna gevallen." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Had ik maar geluisterd! »", options: ["Si seulement j'avais écouté !", "J'ai seulement écouté !", "As-tu écouté ?"], reponse: "Si seulement j'avais écouté !" },
    { type: "ordre", question: "C'est dommage que tu aies dû partir.", mots: ["Het", "is", "spijtig", "dat", "je", "weg", "moest."], reponses: ["Het is spijtig dat je weg moest."] },
    { type: "dictee", audio: "Anders was ik ook gekomen.", traduction: "Sinon, je serais venu aussi.", reponses: ["Anders was ik ook gekomen."] },
  ],
});

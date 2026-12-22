Cours.lecon("italien", {
  id: "a1-u04-l03",
  titre: "C'è, ci sono",
  objectifs: ["Dire ce qu'il y a", "Choisir c'è ou ci sono", "Demander si quelqu'un est là"],
  vocabulaire: [
    { id: "it.c-e", en: "c'è", fr: "il y a (singulier)", exemple: { en: "C'è un problema.", fr: "Il y a un problème." } },
    { id: "it.ci-sono", en: "ci sono", fr: "il y a (pluriel)", exemple: { en: "Ci sono due bagni.", fr: "Il y a deux salles de bains." } },
    { id: "it.non-c-e", en: "non c'è", fr: "il n'y a pas", exemple: { en: "Non c'è latte in frigo.", fr: "Il n'y a pas de lait au frigo." } },
    { id: "it.la-stanza", en: "la stanza", fr: "la pièce / la chambre", exemple: { en: "C'è una stanza libera?", fr: "Y a-t-il une chambre libre ?" } },
    { id: "it.la-gente", en: "la gente", fr: "les gens", note: "Singulier !", exemple: { en: "C'è molta gente in piazza.", fr: "Il y a beaucoup de gens sur la place." } },
    { id: "it.vicino", en: "vicino", fr: "près / voisin", exemple: { en: "C'è una farmacia qui vicino?", fr: "Y a-t-il une pharmacie près d'ici ?" } },
  ],
  grammaire: `## Singulier ou pluriel
| Une chose | Plusieurs |
|---|---|
| ***C'è** un gatto.* | ***Ci sono** tre gatti.* |
| *Non **c'è** pane.* | *Non **ci sono** sedie.* |

Contrairement au français, le verbe **s'accorde**.

## Autres usages
- *C'è Marco?* — Marco est là ?
- *Che c'è?* — Qu'est-ce qu'il y a ?
- au passé : *c'**era**, c'**erano*** (il y avait)

## C'è ou è ?
*C'è un bar qui.* (existence) — *Il bar **è** qui.* (lieu d'une chose précise)`,
  exercices: [
    { type: "trous", question: "___ un problema.", indice: "il y a", reponses: ["C'è"] },
    { type: "paires", paires: [["c'è", "il y a (singulier)"], ["ci sono", "il y a (pluriel)"], ["non c'è", "il n'y a pas"], ["la stanza", "la pièce / la chambre"], ["la gente", "les gens"]] },
    { type: "trous", question: "___ sono due bagni.", indice: "il y a", reponses: ["Ci"] },
    { type: "ordre", question: "Il y a un problème.", mots: ["C'è", "un", "problema."], reponses: ["C'è un problema."] },
    { type: "traduction", sens: "fr-en", question: "Il n'y a pas de pain.", reponses: ["Non c'è pane. / Non c'è il pane."] },
    { type: "dictee", audio: "Ci sono due bagni.", traduction: "Il y a deux salles de bains.", reponses: ["Ci sono due bagni."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il y a trois chats. »", options: ["Ci sono tre gatti.", "C'è tre gatti.", "Sono tre gatti ci."], reponse: "Ci sono tre gatti." },
    { type: "ecoute", audio: "Non c'è latte in frigo.", traduction: "Il n'y a pas de lait au frigo.", options: ["Non c'è latte in frigo.", "C'è una stanza libera?", "C'è molta gente in piazza."], reponse: "Non c'è latte in frigo." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Marco est là ? »", options: ["C'è Marco?", "È Marco là?", "Ci sono Marco?"], reponse: "C'è Marco?" },
    { type: "ordre", question: "Y a-t-il une pharmacie près d'ici ?", mots: ["C'è", "una", "farmacia", "qui", "vicino?"], reponses: ["C'è una farmacia qui vicino?"] },
    { type: "dictee", audio: "C'è molta gente in piazza.", traduction: "Il y a beaucoup de gens sur la place.", reponses: ["C'è molta gente in piazza."] },
  ],
});

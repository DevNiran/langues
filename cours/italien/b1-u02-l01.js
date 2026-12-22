Cours.lecon("italien", {
  id: "b1-u02-l01",
  titre: "Le subjonctif passé",
  objectifs: ["Former le subjonctif passé", "Parler d'un fait antérieur", "Choisir l'auxiliaire"],
  vocabulaire: [
    { id: "it.credo-che-abbia", en: "credo che abbia", fr: "je crois qu'il a", exemple: { en: "Credo che abbia dimenticato.", fr: "Je crois qu'il a oublié." } },
    { id: "it.sia-stato", en: "sia stato", fr: "ait été", exemple: { en: "Penso che sia stato difficile.", fr: "Je pense que ça a été difficile." } },
    { id: "it.mi-dispiace-che", en: "mi dispiace che", fr: "je regrette que", exemple: { en: "Mi dispiace che siano partiti.", fr: "Je regrette qu'ils soient partis." } },
    { id: "it.puo-darsi-che", en: "può darsi che", fr: "il se peut que", exemple: { en: "Può darsi che abbia perso il treno.", fr: "Il se peut qu'il ait raté le train." } },
    { id: "it.dimenticare", en: "dimenticare", fr: "oublier", exemple: { en: "Temo che tu abbia dimenticato le chiavi.", fr: "Je crains que tu n'aies oublié les clés." } },
    { id: "it.e-strano-che", en: "è strano che", fr: "c'est étrange que", exemple: { en: "È strano che non abbia chiamato.", fr: "C'est étrange qu'il n'ait pas appelé." } },
  ],
  grammaire: `## Abbia ou sia + participe
| Avec avere | Avec essere |
|---|---|
| *che io **abbia** parlato* | *che io **sia** andato, -a* |
| *che noi **abbiamo** parlato* | *che noi **siamo** andati, -e* |
| *che loro **abbiano** parlato* | *che loro **siano** andati, -e* |

Même choix d'auxiliaire qu'au passé composé.

## Quand ?
La phrase principale est au présent, le fait est **avant** :
- *Penso che **venga**.* — Je pense qu'il vient.
- *Penso che **sia venuto**.* — Je pense qu'il est venu.`,
  exercices: [
    { type: "trous", question: "Penso che Anna ___ partita.", indice: "est", reponses: ["sia"] },
    { type: "paires", paires: [["credo che abbia", "je crois qu'il a"], ["sia stato", "ait été"], ["mi dispiace che", "je regrette que"], ["può darsi che", "il se peut que"], ["dimenticare", "oublier"]] },
    { type: "trous", question: "Credo che loro ___ mangiato.", indice: "ont", reponses: ["abbiano"] },
    { type: "ordre", question: "Je crois qu'il a oublié.", mots: ["Credo", "che", "abbia", "dimenticato."], reponses: ["Credo che abbia dimenticato."] },
    { type: "traduction", sens: "fr-en", question: "Je pense qu'il est arrivé.", reponses: ["Penso che sia arrivato."] },
    { type: "dictee", audio: "Penso che sia stato difficile.", traduction: "Je pense que ça a été difficile.", reponses: ["Penso che sia stato difficile."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je crois qu'il a compris. »", options: ["Credo che abbia capito.", "Credo che sia capito.", "Credo che capisca ieri."], reponse: "Credo che abbia capito." },
    { type: "ecoute", audio: "Mi dispiace che siano partiti.", traduction: "Je regrette qu'ils soient partis.", options: ["Mi dispiace che siano partiti.", "Può darsi che abbia perso il treno.", "Temo che tu abbia dimenticato le chiavi."], reponse: "Mi dispiace che siano partiti." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« può darsi che »", options: ["il se peut que", "on peut donner que", "il est sûr que"], reponse: "il se peut que" },
    { type: "ordre", question: "C'est étrange qu'il n'ait pas appelé.", mots: ["È", "strano", "che", "non", "abbia", "chiamato."], reponses: ["È strano che non abbia chiamato."] },
    { type: "dictee", audio: "Temo che tu abbia dimenticato le chiavi.", traduction: "Je crains que tu n'aies oublié les clés.", reponses: ["Temo che tu abbia dimenticato le chiavi."] },
  ],
});

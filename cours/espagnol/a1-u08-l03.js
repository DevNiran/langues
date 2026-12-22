Cours.lecon("espagnol", {
  id: "a1-u08-l03",
  titre: "Tener que, hay que",
  objectifs: ["Exprimer une obligation", "Distinguer personnel et général", "Donner un conseil"],
  vocabulaire: [
    { id: "es.tener-que", en: "tener que", fr: "devoir / il faut que", exemple: { en: "Tengo que trabajar mañana.", fr: "Je dois travailler demain." } },
    { id: "es.hay-que", en: "hay que", fr: "il faut (en général)", exemple: { en: "Hay que beber agua.", fr: "Il faut boire de l'eau." } },
    { id: "es.deber", en: "deber", fr: "devoir (moral)", exemple: { en: "Debes descansar un poco.", fr: "Tu dois te reposer un peu." } },
    { id: "es.necesitar", en: "necesitar", fr: "avoir besoin de", note: "Sans « de ».", exemple: { en: "Necesito tu ayuda.", fr: "J'ai besoin de ton aide." } },
    { id: "es.limpiar", en: "limpiar", fr: "nettoyer", exemple: { en: "Tenemos que limpiar la cocina.", fr: "Nous devons nettoyer la cuisine." } },
    { id: "es.pagar", en: "pagar", fr: "payer", exemple: { en: "Hay que pagar en la caja.", fr: "Il faut payer à la caisse." } },
  ],
  grammaire: `## Deux obligations
| Forme | Qui ? | Exemple |
|---|---|---|
| tener que + inf. | une personne précise | *Tengo que salir.* |
| hay que + inf. | tout le monde | *Hay que esperar.* |

*Deber* est plus moral : *Debes decir la verdad.*

## La négation change le sens
- *No **tienes que** venir.* — Tu n'es pas obligé de venir.
- *No **debes** venir.* — Tu ne dois pas venir.

## Avoir besoin
*Necesito un bolígrafo.* — J'ai besoin **d'**un stylo.`,
  exercices: [
    { type: "trous", question: "Tengo ___ estudiar.", indice: "petit mot", reponses: ["que"] },
    { type: "paires", paires: [["tener que", "devoir / il faut que"], ["hay que", "il faut (en général)"], ["deber", "devoir (moral)"], ["necesitar", "avoir besoin de"], ["limpiar", "nettoyer"]] },
    { type: "trous", question: "___ que esperar aquí. (tout le monde)", indice: "il faut", reponses: ["Hay"] },
    { type: "ordre", question: "Je dois travailler demain.", mots: ["Tengo", "que", "trabajar", "mañana."], reponses: ["Tengo que trabajar mañana."] },
    { type: "traduction", sens: "fr-en", question: "Je dois travailler.", reponses: ["Tengo que trabajar. / Debo trabajar."] },
    { type: "dictee", audio: "Hay que beber agua.", traduction: "Il faut boire de l'eau.", reponses: ["Hay que beber agua."] },
    { type: "traduction", sens: "fr-en", question: "J'ai besoin d'aide.", reponses: ["Necesito ayuda."] },
    { type: "ecoute", audio: "Debes descansar un poco.", traduction: "Tu dois te reposer un peu.", options: ["Debes descansar un poco.", "Necesito tu ayuda.", "Tenemos que limpiar la cocina."], reponse: "Debes descansar un poco." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Tu n'es pas obligé de venir. »", options: ["No tienes que venir.", "No debes de venir nunca.", "Hay que no venir."], reponse: "No tienes que venir." },
    { type: "ordre", question: "Il faut payer à la caisse.", mots: ["Hay", "que", "pagar", "en", "la", "caja."], reponses: ["Hay que pagar en la caja."] },
    { type: "dictee", audio: "Tenemos que limpiar la cocina.", traduction: "Nous devons nettoyer la cuisine.", reponses: ["Tenemos que limpiar la cocina."] },
  ],
});

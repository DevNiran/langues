Cours.lecon("italien", {
  id: "a2-u07-l02",
  titre: "Dal medico",
  objectifs: ["Dire où on a mal", "Comprendre le médecin", "Acheter un médicament"],
  vocabulaire: [
    { id: "it.mi-fa-male", en: "mi fa male", fr: "j'ai mal à (+ singulier)", exemple: { en: "Mi fa male la testa.", fr: "J'ai mal à la tête." } },
    { id: "it.la-febbre", en: "la febbre", fr: "la fièvre", exemple: { en: "Ho la febbre da ieri.", fr: "J'ai de la fièvre depuis hier." } },
    { id: "it.il-raffreddore", en: "il raffreddore", fr: "le rhume", exemple: { en: "Ho un brutto raffreddore.", fr: "J'ai un mauvais rhume." } },
    { id: "it.la-ricetta", en: "la ricetta", fr: "l'ordonnance / la recette", exemple: { en: "Serve la ricetta?", fr: "Il faut une ordonnance ?" } },
    { id: "it.la-medicina", en: "la medicina", fr: "le médicament", exemple: { en: "Prenda questa medicina.", fr: "Prenez ce médicament." } },
    { id: "it.guarire", en: "guarire", fr: "guérir", exemple: { en: "Guarirà in pochi giorni.", fr: "Il guérira en quelques jours." } },
  ],
  grammaire: `## Avoir mal
- *Mi **fa** male la gola.* — J'ai mal à **la gorge**.
- *Mi **fanno** male i piedi.* — J'ai mal **aux pieds**.
- *Ho mal **di** testa, **di** pancia, **di** denti.*

## Le corps
*la testa, la gola, la schiena* (dos), *la pancia* (ventre), *il braccio → le braccia, il dito → le dita, il ginocchio → le ginocchia*

## Chez le médecin
- *Che cosa si sente?* — Qu'est-ce que vous avez ?
- *Sono allergico alla penicillina.*
- *Tre volte al giorno, dopo i pasti.* — Trois fois par jour, après les repas.
- *Guarisci presto!* — Bon rétablissement !`,
  exercices: [
    { type: "trous", question: "Mi ___ male i piedi.", indice: "font", reponses: ["fanno"] },
    { type: "paires", paires: [["mi fa male", "j'ai mal à (+ singulier)"], ["la febbre", "la fièvre"], ["il raffreddore", "le rhume"], ["la ricetta", "l'ordonnance / la recette"], ["la medicina", "le médicament"]] },
    { type: "trous", question: "Ho mal ___ testa.", indice: "de", reponses: ["di"] },
    { type: "ordre", question: "J'ai mal à la tête.", mots: ["Mi", "fa", "male", "la", "testa."], reponses: ["Mi fa male la testa."] },
    { type: "traduction", sens: "fr-en", question: "J'ai de la fièvre.", reponses: ["Ho la febbre."] },
    { type: "dictee", audio: "Ho la febbre da ieri.", traduction: "J'ai de la fièvre depuis hier.", reponses: ["Ho la febbre da ieri."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "pluriel de « il dito »", options: ["le dita", "i diti", "gli dita"], reponse: "le dita" },
    { type: "ecoute", audio: "Ho un brutto raffreddore.", traduction: "J'ai un mauvais rhume.", options: ["Ho un brutto raffreddore.", "Serve la ricetta?", "Prenda questa medicina."], reponse: "Ho un brutto raffreddore." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« la schiena »", options: ["le dos", "le tibia", "la cheville"], reponse: "le dos" },
    { type: "ordre", question: "Il guérira en quelques jours.", mots: ["Guarirà", "in", "pochi", "giorni."], reponses: ["Guarirà in pochi giorni."] },
    { type: "dictee", audio: "Prenda questa medicina.", traduction: "Prenez ce médicament.", reponses: ["Prenda questa medicina."] },
  ],
});

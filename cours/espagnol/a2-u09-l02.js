Cours.lecon("espagnol", {
  id: "a2-u09-l02",
  titre: "Chez le médecin",
  objectifs: ["Dire où on a mal", "Comprendre une prescription", "Demander de l'aide"],
  vocabulaire: [
    { id: "es.me-duele", en: "me duele", fr: "j'ai mal à", exemple: { en: "Me duele la cabeza.", fr: "J'ai mal à la tête." } },
    { id: "es.la-fiebre", en: "la fiebre", fr: "la fièvre", exemple: { en: "El niño tiene fiebre.", fr: "L'enfant a de la fièvre." } },
    { id: "es.estar-resfriado", en: "estar resfriado", fr: "être enrhumé", exemple: { en: "Estoy resfriado desde ayer.", fr: "Je suis enrhumé depuis hier." } },
    { id: "es.la-receta", en: "la receta", fr: "l'ordonnance / la recette", exemple: { en: "Necesito una receta.", fr: "J'ai besoin d'une ordonnance." } },
    { id: "es.la-pastilla", en: "la pastilla", fr: "le comprimé", exemple: { en: "Tome una pastilla cada ocho horas.", fr: "Prenez un comprimé toutes les huit heures." } },
    { id: "es.la-farmacia", en: "la farmacia", fr: "la pharmacie", exemple: { en: "¿Hay una farmacia de guardia?", fr: "Y a-t-il une pharmacie de garde ?" } },
  ],
  grammaire: `## Doler comme gustar
- *Me **duele** la espalda.* — J'ai mal **au** dos.
- *Me **duelen** los pies.* — J'ai mal **aux** pieds.

## Le corps
*la cabeza* (tête), *la garganta* (gorge), *el estómago* (ventre), *la espalda* (dos), *la pierna* (jambe), *el brazo* (bras)

## Chez le médecin
- *¿Qué le pasa?* — Qu'est-ce qui vous arrive ?
- *Soy alérgico a…* — Je suis allergique à…
- *¡Que te mejores!* — Bon rétablissement !

**Pièges** : *constipado* = enrhumé ; *embarazada* = enceinte.`,
  exercices: [
    { type: "trous", question: "Me ___ los pies.", indice: "font mal", reponses: ["duelen"] },
    { type: "paires", paires: [["me duele", "j'ai mal à"], ["la fiebre", "la fièvre"], ["estar resfriado", "être enrhumé"], ["la receta", "l'ordonnance / la recette"], ["la pastilla", "le comprimé"]] },
    { type: "trous", question: "Tengo ___ y tos.", indice: "de la fièvre", reponses: ["fiebre"] },
    { type: "ordre", question: "J'ai mal à la tête.", mots: ["Me", "duele", "la", "cabeza."], reponses: ["Me duele la cabeza."] },
    { type: "traduction", sens: "fr-en", question: "J'ai mal à la tête.", reponses: ["Me duele la cabeza. / Tengo dolor de cabeza."] },
    { type: "dictee", audio: "El niño tiene fiebre.", traduction: "L'enfant a de la fièvre.", reponses: ["El niño tiene fiebre."] },
    { type: "traduction", sens: "fr-en", question: "Je suis allergique au lait.", reponses: ["Soy alérgico a la leche. / Soy alérgica a la leche."] },
    { type: "ecoute", audio: "Estoy resfriado desde ayer.", traduction: "Je suis enrhumé depuis hier.", options: ["Estoy resfriado desde ayer.", "Necesito una receta.", "Tome una pastilla cada ocho horas."], reponse: "Estoy resfriado desde ayer." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Estoy constipado » veut dire", options: ["je suis enrhumé", "je suis constipé", "je suis debout"], reponse: "je suis enrhumé" },
    { type: "ordre", question: "Y a-t-il une pharmacie de garde ?", mots: ["¿Hay", "una", "farmacia", "de", "guardia?"], reponses: ["¿Hay una farmacia de guardia?"] },
    { type: "dictee", audio: "Tome una pastilla cada ocho horas.", traduction: "Prenez un comprimé toutes les huit heures.", reponses: ["Tome una pastilla cada ocho horas."] },
  ],
});

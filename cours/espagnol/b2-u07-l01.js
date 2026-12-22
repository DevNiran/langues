Cours.lecon("espagnol", {
  id: "b2-u07-l01",
  titre: "L'oral rapide",
  objectifs: ["Comprendre les sons avalés", "Repérer les raccourcis de l'oral", "Suivre une conversation rapide"],
  vocabulaire: [
    { id: "es.pa", en: "pa'", fr: "para (oral)", exemple: { en: "Vente pa' acá.", fr: "Viens par ici." } },
    { id: "es.cansao", en: "cansao", fr: "cansado (oral)", note: "Le d entre voyelles tombe.", exemple: { en: "Estoy cansao, tío.", fr: "Je suis crevé, mec." } },
    { id: "es.a-que-si", en: "¿a que sí?", fr: "pas vrai ?", exemple: { en: "Está rico, ¿a que sí?", fr: "C'est bon, pas vrai ?" } },
    { id: "es.es-que", en: "es que", fr: "c'est que / en fait", exemple: { en: "Es que no tengo tiempo.", fr: "C'est que je n'ai pas le temps." } },
    { id: "es.que-tal-si", en: "¿qué tal si…?", fr: "et si… ?", exemple: { en: "¿Qué tal si salimos?", fr: "Et si on sortait ?" } },
    { id: "es.anda", en: "anda", fr: "allez / ça alors", exemple: { en: "¡Anda, qué sorpresa!", fr: "Ça alors, quelle surprise !" } },
  ],
  grammaire: `## Ce qui disparaît
| Écrit | Entendu |
|---|---|
| *cansado* | « cansao » |
| *para* | « pa' » |
| *todo* | « to' » (très familier) |
| *Madrid* | « Madrí » |
| *los amigos* | « loh amigoh » (sud, Caraïbes) |

## Ce qui se colle
Les voyelles voisines fusionnent : *¿Qué va a hacer?* → « keva-ser ». *la amiga* → « lamiga ».

## Méthode
Écoutez une phrase de 5 secondes, notez ce que vous **entendez**, puis comparez avec le texte. Le mot *es que* ouvre presque toutes les excuses !`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« cansao » =", options: ["cansado", "cansino", "canción"], reponse: "cansado" },
    { type: "paires", paires: [["pa'", "para (oral)"], ["cansao", "cansado (oral)"], ["¿a que sí?", "pas vrai ?"], ["es que", "c'est que / en fait"], ["¿qué tal si…?", "et si… ?"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Vente pa' acá » =", options: ["Vente para acá", "Vete a casa", "Ven a pasear"], reponse: "Vente para acá" },
    { type: "ordre", question: "Viens par ici.", mots: ["Vente", "pa'", "acá."], reponses: ["Vente pa' acá."] },
    { type: "trous", question: "« pa' » = ___", indice: "forme complète", reponses: ["para"] },
    { type: "dictee", audio: "Estoy cansao, tío.", traduction: "Je suis crevé, mec.", reponses: ["Estoy cansao, tío."] },
    { type: "trous", question: "Es ___ no tengo tiempo.", indice: "que", reponses: ["que"] },
    { type: "ecoute", audio: "Está rico, ¿a que sí?", traduction: "C'est bon, pas vrai ?", options: ["Está rico, ¿a que sí?", "Es que no tengo tiempo.", "¿Qué tal si salimos?"], reponse: "Está rico, ¿a que sí?" },
    { type: "traduction", sens: "fr-en", question: "Et si on sortait ?", reponses: ["¿Qué tal si salimos? / ¿Y si salimos?"] },
    { type: "ordre", question: "Ça alors, quelle surprise !", mots: ["¡Anda,", "qué", "sorpresa!"], reponses: ["¡Anda, qué sorpresa!"] },
    { type: "dictee", audio: "¿Qué tal si salimos?", traduction: "Et si on sortait ?", reponses: ["¿Qué tal si salimos?"] },
  ],
});

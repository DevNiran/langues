Cours.lecon("allemand", {
  id: "a2-u10-l03",
  titre: "Les faux amis",
  objectifs: ["Déjouer les pièges", "Trouver le bon mot", "Éviter les malentendus"],
  vocabulaire: [
    { id: "de.bekommen", en: "bekommen", fr: "recevoir / obtenir", note: "« Devenir » = werden.", exemple: { en: "Ich bekomme ein Paket.", fr: "Je reçois un colis." } },
    { id: "de.das-gymnasium", en: "das Gymnasium", fr: "le lycée", note: "« Gymnase » = die Turnhalle.", exemple: { en: "Sie geht aufs Gymnasium.", fr: "Elle va au lycée." } },
    { id: "de.die-demonstration", en: "die Demonstration", fr: "la manifestation", exemple: { en: "Morgen gibt es eine Demonstration.", fr: "Demain, il y a une manifestation." } },
    { id: "de.eventuell", en: "eventuell", fr: "éventuellement / peut-être", exemple: { en: "Ich komme eventuell etwas später.", fr: "Je viendrai peut-être un peu plus tard." } },
    { id: "de.das-gift", en: "das Gift", fr: "le poison", exemple: { en: "Vorsicht, das ist Gift!", fr: "Attention, c'est du poison !" } },
    { id: "de.der-chef", en: "der Chef", fr: "le patron", note: "Le chef cuisinier = der Koch.", exemple: { en: "Mein Chef ist heute krank.", fr: "Mon patron est malade aujourd'hui." } },
  ],
  grammaire: `## Les pièges du français
| Allemand | Sens réel | Le mot français se dit |
|---|---|---|
| *das Gymnasium* | lycée | *die Turnhalle* (gymnase) |
| *die Etage* | étage (vrai ami) | |
| *das Parterre* | rez-de-chaussée | *das Beet* (parterre de fleurs) |
| *der Friseur* | coiffeur | |
| *die Garage* | garage (parking) | *die Werkstatt* (réparation) |
| *die Dose* | boîte, canette | *die Dosis* (dose) |
| *das Baiser* | meringue | *der Kuss* (baiser) |
| *blamieren* | ridiculiser | *tadeln* (blâmer) |
| *der Tresor* | coffre-fort | *der Schatz* (trésor) |


## Les pièges de l'anglais
*bekommen* ≠ become ; *Gift* ≠ gift ; *also* = donc (≠ also) ; *wer* = qui (≠ where) ; *fast* = presque (≠ fast)`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« bekommen »", options: ["recevoir", "devenir", "venir"], reponse: "recevoir" },
    { type: "paires", paires: [["bekommen", "recevoir / obtenir"], ["das Gymnasium", "le lycée"], ["die Demonstration", "la manifestation"], ["eventuell", "éventuellement / peut-être"], ["das Gift", "le poison"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« das Baiser »", options: ["la meringue", "le bisou", "la base"], reponse: "la meringue" },
    { type: "ordre", question: "Je reçois un colis.", mots: ["Ich", "bekomme", "ein", "Paket."], reponses: ["Ich bekomme ein Paket."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« fast »", options: ["presque", "vite", "jeûner"], reponse: "presque" },
    { type: "dictee", audio: "Sie geht aufs Gymnasium.", traduction: "Elle va au lycée.", reponses: ["Sie geht aufs Gymnasium."] },
    { type: "trous", question: "Sie geht aufs ___.", indice: "lycée", reponses: ["Gymnasium"] },
    { type: "ecoute", audio: "Morgen gibt es eine Demonstration.", traduction: "Demain, il y a une manifestation.", options: ["Morgen gibt es eine Demonstration.", "Ich komme eventuell etwas später.", "Vorsicht, das ist Gift!"], reponse: "Morgen gibt es eine Demonstration." },
    { type: "traduction", sens: "fr-en", question: "Je reçois une lettre.", reponses: ["Ich bekomme einen Brief. / Ich erhalte einen Brief."] },
    { type: "ordre", question: "Mon patron est malade aujourd'hui.", mots: ["Mein", "Chef", "ist", "heute", "krank."], reponses: ["Mein Chef ist heute krank."] },
    { type: "dictee", audio: "Vorsicht, das ist Gift!", traduction: "Attention, c'est du poison !", reponses: ["Vorsicht, das ist Gift!"] },
  ],
});

Cours.lecon("italien", {
  id: "a2-u08-l01",
  titre: "Les faux amis",
  objectifs: ["Déjouer les pièges", "Trouver le bon mot", "Éviter les malentendus"],
  vocabulaire: [
    { id: "it.il-burro", en: "il burro", fr: "le beurre", note: "L'âne = l'asino.", exemple: { en: "Pane, burro e marmellata.", fr: "Du pain, du beurre et de la confiture." } },
    { id: "it.salire", en: "salire", fr: "monter", note: "Salir = sporcare.", exemple: { en: "Saliamo al quinto piano.", fr: "Nous montons au cinquième étage." } },
    { id: "it.la-cantina", en: "la cantina", fr: "la cave", note: "La cantine = la mensa.", exemple: { en: "Il vino è in cantina.", fr: "Le vin est à la cave." } },
    { id: "it.guardare", en: "guardare", fr: "regarder", note: "Garder = tenere.", exemple: { en: "Guardo la televisione.", fr: "Je regarde la télévision." } },
    { id: "it.largo", en: "largo", fr: "large", exemple: { en: "La strada è molto larga.", fr: "La rue est très large." } },
    { id: "it.caldo", en: "caldo", fr: "chaud", exemple: { en: "Il caffè è troppo caldo.", fr: "Le café est trop chaud." } },
  ],
  grammaire: `## Le tableau des pièges
| Italien | Sens réel | Le mot français se dit |
|---|---|---|
| *camera* | chambre | *macchina fotografica / telecamera* |
| *burro* | beurre | *asino* (âne, « bourricot ») |
| *salire* | monter | *sporcare* (salir) |
| *cantina* | cave | *mensa* (cantine) |
| *gamba* | jambe | *gambero* (gambas) |
| *fermare* | arrêter | *chiudere* (fermer) |
| *nonno* | grand-père | *non* |
| *tromba* | trompette | *tromba d'aria* (trombe) |
| *confetti* | dragées | *coriandoli* (confettis) |
| *morbido* | doux, mou | *morboso* (morbide) |
| *notizia* | nouvelle | *istruzioni* (notice) |
| *regalare* | offrir | *offrire un pranzo* (régaler) |

## Deux gaffes classiques
- *Sono pieno* : je suis repu, mais plutôt *sono sazio*
- *preservativo* = préservatif ; *conservante* = conservateur`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« il burro »", options: ["le beurre", "l'âne", "le bureau"], reponse: "le beurre" },
    { type: "paires", paires: [["il burro", "le beurre"], ["salire", "monter"], ["la cantina", "la cave"], ["guardare", "regarder"], ["largo", "large"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il pullover è morbido. »", options: ["Le pull est doux.", "Le pull est morbide.", "Le pull est mouillé."], reponse: "Le pull est doux." },
    { type: "ordre", question: "Du pain, du beurre et de la confiture.", mots: ["Pane,", "burro", "e", "marmellata."], reponses: ["Pane, burro e marmellata."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "fermer la porte", options: ["chiudere la porta", "fermare la porta", "firmare la porta"], reponse: "chiudere la porta" },
    { type: "dictee", audio: "Saliamo al quinto piano.", traduction: "Nous montons au cinquième étage.", reponses: ["Saliamo al quinto piano."] },
    { type: "trous", question: "Il vino è in ___.", indice: "cave", reponses: ["cantina"] },
    { type: "ecoute", audio: "Il vino è in cantina.", traduction: "Le vin est à la cave.", options: ["Il vino è in cantina.", "Guardo la televisione.", "La strada è molto larga."], reponse: "Il vino è in cantina." },
    { type: "traduction", sens: "fr-en", question: "Le café est trop chaud.", reponses: ["Il caffè è troppo caldo."] },
    { type: "ordre", question: "Le café est trop chaud.", mots: ["Il", "caffè", "è", "troppo", "caldo."], reponses: ["Il caffè è troppo caldo."] },
    { type: "dictee", audio: "La strada è molto larga.", traduction: "La rue est très large.", reponses: ["La strada è molto larga."] },
  ],
});

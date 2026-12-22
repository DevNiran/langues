Cours.lecon("italien", {
  id: "a1-u02-l03",
  titre: "Il, lo, la, l' : les articles",
  objectifs: ["Choisir le bon article défini", "Choisir le bon article indéfini", "Repérer les mots en s + consonne"],
  vocabulaire: [
    { id: "it.il-libro", en: "il libro", fr: "le livre", exemple: { en: "Il libro è sul tavolo.", fr: "Le livre est sur la table." } },
    { id: "it.lo-zaino", en: "lo zaino", fr: "le sac à dos", exemple: { en: "Lo zaino è molto pesante.", fr: "Le sac à dos est très lourd." } },
    { id: "it.la-casa", en: "la casa", fr: "la maison", exemple: { en: "La casa è piccola.", fr: "La maison est petite." } },
    { id: "it.l-albero", en: "l'albero", fr: "l'arbre", exemple: { en: "L'albero è molto alto.", fr: "L'arbre est très haut." } },
    { id: "it.lo-studente", en: "lo studente", fr: "l'étudiant", exemple: { en: "Lo studente legge un libro.", fr: "L'étudiant lit un livre." } },
    { id: "it.una-citta", en: "una città", fr: "une ville", note: "Même forme au pluriel : due città.", exemple: { en: "Torino è una bella città.", fr: "Turin est une belle ville." } },
  ],
  grammaire: `## Quatre articles au singulier
| Article | Devant | Exemple |
|---|---|---|
| il | masculin, cas général | *il libro* |
| lo | masculin en **s + consonne, z, gn, ps, y** | *lo zaino, lo sport* |
| la | féminin | *la casa* |
| l' | voyelle | *l'albero, l'amica* |

## Un, une
| | |
|---|---|
| masculin | *un libro, un amico* |
| s + consonne, z… | *uno zaino* |
| féminin | *una casa* |
| féminin + voyelle | *un'amica* |

*un amico* sans apostrophe, *un**'**amica* avec.`,
  exercices: [
    { type: "trous", question: "___ zaino è pesante.", indice: "le", reponses: ["Lo"] },
    { type: "paires", paires: [["il libro", "le livre"], ["lo zaino", "le sac à dos"], ["la casa", "la maison"], ["l'albero", "l'arbre"], ["lo studente", "l'étudiant"]] },
    { type: "trous", question: "___ libro è interessante.", indice: "le", reponses: ["Il"] },
    { type: "ordre", question: "Le livre est sur la table.", mots: ["Il", "libro", "è", "sul", "tavolo."], reponses: ["Il libro è sul tavolo."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« une amie »", options: ["un'amica", "un amica", "uno amica"], reponse: "un'amica" },
    { type: "dictee", audio: "Lo zaino è molto pesante.", traduction: "Le sac à dos est très lourd.", reponses: ["Lo zaino è molto pesante."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« le sport »", options: ["lo sport", "il sport", "l'sport"], reponse: "lo sport" },
    { type: "ecoute", audio: "La casa è piccola.", traduction: "La maison est petite.", options: ["La casa è piccola.", "L'albero è molto alto.", "Lo studente legge un libro."], reponse: "La casa è piccola." },
    { type: "traduction", sens: "fr-en", question: "La maison est petite.", reponses: ["La casa è piccola."] },
    { type: "ordre", question: "Turin est une belle ville.", mots: ["Torino", "è", "una", "bella", "città."], reponses: ["Torino è una bella città."] },
    { type: "dictee", audio: "Lo studente legge un libro.", traduction: "L'étudiant lit un livre.", reponses: ["Lo studente legge un libro."] },
  ],
});

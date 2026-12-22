Cours.lecon("italien", {
  id: "a2-u01-l03",
  titre: "Les participes irréguliers",
  objectifs: ["Mémoriser les participes irréguliers", "Les regrouper par famille", "Les employer"],
  vocabulaire: [
    { id: "it.fatto", en: "fatto", fr: "fait", exemple: { en: "Che cosa hai fatto ieri?", fr: "Qu'as-tu fait hier ?" } },
    { id: "it.detto", en: "detto", fr: "dit", exemple: { en: "Non ha detto niente.", fr: "Il n'a rien dit." } },
    { id: "it.scritto", en: "scritto", fr: "écrit", exemple: { en: "Ho scritto una lunga lettera.", fr: "J'ai écrit une longue lettre." } },
    { id: "it.preso", en: "preso", fr: "pris", exemple: { en: "Abbiamo preso l'autobus.", fr: "Nous avons pris le bus." } },
    { id: "it.chiuso", en: "chiuso", fr: "fermé", exemple: { en: "Hai chiuso la porta?", fr: "Tu as fermé la porte ?" } },
    { id: "it.messo", en: "messo", fr: "mis", exemple: { en: "Dove hai messo gli occhiali?", fr: "Où as-tu mis les lunettes ?" } },
  ],
  grammaire: `## Par familles
| -tto | -so | -sto | Autres |
|---|---|---|---|
| *fare → fatto* | *prendere → preso* | *chiedere → chiesto* | *venire → venuto* |
| *dire → detto* | *chiudere → chiuso* | *rispondere → risposto* | *essere → stato* |
| *leggere → letto* | *scendere → sceso* | *vedere → visto* | *nascere → nato* |
| *scrivere → scritto* | *mettere → messo* | *rimanere → rimasto* | *bere → bevuto* |
| *rompere → rotto* | *perdere → perso* | | *vivere → vissuto* |

Presque tous les irréguliers sont en **-ere**.`,
  exercices: [
    { type: "trous", question: "Ho ___ (leggere) il giornale.", indice: "lu", reponses: ["letto"] },
    { type: "paires", paires: [["fatto", "fait"], ["detto", "dit"], ["scritto", "écrit"], ["preso", "pris"], ["chiuso", "fermé"]] },
    { type: "trous", question: "Ha ___ (chiudere) la finestra.", indice: "fermé", reponses: ["chiuso"] },
    { type: "ordre", question: "Qu'as-tu fait hier ?", mots: ["Che", "cosa", "hai", "fatto", "ieri?"], reponses: ["Che cosa hai fatto ieri?"] },
    { type: "trous", question: "Sono ___ (scendere) alla fermata. (un homme)", indice: "descendu", reponses: ["sceso"] },
    { type: "dictee", audio: "Non ha detto niente.", traduction: "Il n'a rien dit.", reponses: ["Non ha detto niente."] },
    { type: "traduction", sens: "fr-en", question: "Qu'as-tu fait hier ?", reponses: ["Che cosa hai fatto ieri? / Cosa hai fatto ieri? / Che hai fatto ieri?"] },
    { type: "ecoute", audio: "Ho scritto una lunga lettera.", traduction: "J'ai écrit une longue lettre.", options: ["Ho scritto una lunga lettera.", "Abbiamo preso l'autobus.", "Hai chiuso la porta?"], reponse: "Ho scritto una lunga lettera." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "participe de « aprire »", options: ["aperto", "aprito", "apruto"], reponse: "aperto" },
    { type: "ordre", question: "Où as-tu mis les lunettes ?", mots: ["Dove", "hai", "messo", "gli", "occhiali?"], reponses: ["Dove hai messo gli occhiali?"] },
    { type: "dictee", audio: "Hai chiuso la porta?", traduction: "Tu as fermé la porte ?", reponses: ["Hai chiuso la porta?"] },
  ],
});

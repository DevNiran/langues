Cours.lecon("espagnol", {
  id: "a2-u11-l04",
  titre: "Alguien, algún, cada, todos",
  objectifs: ["Dire quelqu'un, quelque chose", "Accorder algún et ningún", "Dire chaque et tous"],
  vocabulaire: [
    { id: "es.alguien", en: "alguien", fr: "quelqu'un", exemple: { en: "¿Hay alguien en casa?", fr: "Il y a quelqu'un à la maison ?" } },
    { id: "es.algo", en: "algo", fr: "quelque chose", exemple: { en: "¿Quieres algo de beber?", fr: "Tu veux quelque chose à boire ?" } },
    { id: "es.alguno", en: "alguno", fr: "quelque / un(e) (quelconque)", note: "Algún devant un nom masculin singulier.", exemple: { en: "¿Tienes alguna pregunta?", fr: "As-tu une question ?" } },
    { id: "es.cada", en: "cada", fr: "chaque", note: "Invariable.", exemple: { en: "Cada día aprendo algo.", fr: "Chaque jour, j'apprends quelque chose." } },
    { id: "es.todos-los-dias", en: "todos los días", fr: "tous les jours", exemple: { en: "Corro todos los días.", fr: "Je cours tous les jours." } },
    { id: "es.todo-el-mundo", en: "todo el mundo", fr: "tout le monde", note: "+ singulier", exemple: { en: "Todo el mundo lo sabe.", fr: "Tout le monde le sait." } },
    { id: "es.otro", en: "otro", fr: "un autre", note: "Jamais « un otro ».", exemple: { en: "¿Me pone otro café?", fr: "Vous me mettez un autre café ?" } },
  ],
  grammaire: `## Personne ou chose ?
| | Affirmation | Négation |
|---|---|---|
| personne | *alguien* | *nadie* |
| chose | *algo* | *nada* |
| parmi plusieurs | *alguno/a/os/as* | *ninguno/a* |

*No hay **nadie**. No quiero **nada**.*

## Algún, ningún
Devant un masculin singulier, le *-o* tombe : ***algún** libro, **ningún** problema*.

## A devant une personne
*Busco **a** alguien.* — Je cherche quelqu'un. *No conozco **a** nadie.*

## Tout
| Forme | Sens |
|---|---|
| *todo el día* | toute la journée |
| *todos los días* | tous les jours |
| *cada día* | chaque jour |
| *todo* | tout |

## Un autre : sans article
*otro café* (un autre café), *otra vez* (encore une fois)`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« un autre café »", options: ["otro café", "un otro café", "un café más otro"], reponse: "otro café" },
    { type: "paires", paires: [["alguien", "quelqu'un"], ["algo", "quelque chose"], ["alguno", "quelque / un(e) (quelconque)"], ["cada", "chaque"], ["todos los días", "tous les jours"]] },
    { type: "trous", question: "¿Tienes ___ pregunta?", indice: "une (quelconque)", reponses: ["alguna"] },
    { type: "ordre", question: "Il y a quelqu'un à la maison ?", mots: ["¿Hay", "alguien", "en", "casa?"], reponses: ["¿Hay alguien en casa?"] },
    { type: "trous", question: "Busco ___ alguien.", indice: "(petit mot)", reponses: ["a"] },
    { type: "dictee", audio: "¿Quieres algo de beber?", traduction: "Tu veux quelque chose à boire ?", reponses: ["¿Quieres algo de beber?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« aucun problème »", options: ["ningún problema", "ninguno problema", "nada problema"], reponse: "ningún problema" },
    { type: "ecoute", audio: "¿Tienes alguna pregunta?", traduction: "As-tu une question ?", options: ["¿Tienes alguna pregunta?", "Cada día aprendo algo.", "Corro todos los días."], reponse: "¿Tienes alguna pregunta?" },
    { type: "traduction", sens: "fr-en", question: "Je cours tous les jours.", reponses: ["Corro todos los días. / Corro cada día."] },
    { type: "ordre", question: "Vous me mettez un autre café ?", mots: ["¿Me", "pone", "otro", "café?"], reponses: ["¿Me pone otro café?"] },
    { type: "dictee", audio: "Todo el mundo lo sabe.", traduction: "Tout le monde le sait.", reponses: ["Todo el mundo lo sabe."] },
  ],
});

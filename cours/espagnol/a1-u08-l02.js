Cours.lecon("espagnol", {
  id: "a1-u08-l02",
  titre: "Voy a… : le futur proche",
  objectifs: ["Annoncer un projet", "Former ir a + infinitif", "Situer dans l'avenir"],
  vocabulaire: [
    { id: "es.voy-a", en: "voy a", fr: "je vais (+ verbe)", exemple: { en: "Voy a llamar a mi madre.", fr: "Je vais appeler ma mère." } },
    { id: "es.vamos-a", en: "vamos a", fr: "nous allons / allons", exemple: { en: "Vamos a comer juntos.", fr: "Nous allons manger ensemble." } },
    { id: "es.el-fin-de-semana", en: "el fin de semana", fr: "le week-end", exemple: { en: "¿Qué vas a hacer el fin de semana?", fr: "Que vas-tu faire ce week-end ?" } },
    { id: "es.la-semana-que-viene", en: "la semana que viene", fr: "la semaine prochaine", exemple: { en: "Van a viajar la semana que viene.", fr: "Ils vont voyager la semaine prochaine." } },
    { id: "es.esta-noche", en: "esta noche", fr: "ce soir", exemple: { en: "Esta noche voy a salir.", fr: "Ce soir, je vais sortir." } },
    { id: "es.viajar", en: "viajar", fr: "voyager", exemple: { en: "Va a viajar a Chile.", fr: "Il va voyager au Chili." } },
  ],
  grammaire: `## Ir + a + infinitif
| | | |
|---|---|---|
| *voy* | *a* | *comer* |
| *vas* | *a* | *salir* |
| *va* | *a* | *llover* |
| *vamos* | *a* | *ver* |

Comme le futur proche français, mais **n'oubliez pas a** : *Voy **a** comer.*

## Vamos a… pour proposer
*¡Vamos a bailar!* — Allons danser !

## Avec un pronominal
***Me** voy a duchar* ou *Voy a duchar**me*** : les deux sont corrects.`,
  exercices: [
    { type: "trous", question: "Voy ___ estudiar.", indice: "petit mot", reponses: ["a"] },
    { type: "paires", paires: [["voy a", "je vais (+ verbe)"], ["vamos a", "nous allons / allons"], ["el fin de semana", "le week-end"], ["la semana que viene", "la semaine prochaine"], ["esta noche", "ce soir"]] },
    { type: "trous", question: "¿Qué ___ a hacer tú?", indice: "vas", reponses: ["vas"] },
    { type: "ordre", question: "Je vais appeler ma mère.", mots: ["Voy", "a", "llamar", "a", "mi", "madre."], reponses: ["Voy a llamar a mi madre."] },
    { type: "traduction", sens: "fr-en", question: "Je vais manger.", reponses: ["Voy a comer."] },
    { type: "dictee", audio: "Vamos a comer juntos.", traduction: "Nous allons manger ensemble.", reponses: ["Vamos a comer juntos."] },
    { type: "traduction", sens: "fr-en", question: "Il va pleuvoir.", reponses: ["Va a llover."] },
    { type: "ecoute", audio: "¿Qué vas a hacer el fin de semana?", traduction: "Que vas-tu faire ce week-end ?", options: ["¿Qué vas a hacer el fin de semana?", "Van a viajar la semana que viene.", "Esta noche voy a salir."], reponse: "¿Qué vas a hacer el fin de semana?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Nous allons voyager. »", options: ["Vamos a viajar.", "Vamos viajar.", "Vamos de viajar."], reponse: "Vamos a viajar." },
    { type: "ordre", question: "Il va voyager au Chili.", mots: ["Va", "a", "viajar", "a", "Chile."], reponses: ["Va a viajar a Chile."] },
    { type: "dictee", audio: "Esta noche voy a salir.", traduction: "Ce soir, je vais sortir.", reponses: ["Esta noche voy a salir."] },
  ],
});

Cours.lecon("espagnol", {
  id: "a1-u07-l01",
  titre: "¿Qué hora es?",
  objectifs: ["Demander l'heure", "Dire l'heure", "Donner une heure de rendez-vous"],
  vocabulaire: [
    { id: "es.que-hora-es", en: "¿qué hora es?", fr: "quelle heure est-il ?", exemple: { en: "Perdona, ¿qué hora es?", fr: "Pardon, quelle heure est-il ?" } },
    { id: "es.son-las-dos", en: "son las dos", fr: "il est deux heures", exemple: { en: "Son las dos y cuarto.", fr: "Il est deux heures et quart." } },
    { id: "es.es-la-una", en: "es la una", fr: "il est une heure", note: "Singulier seulement pour une heure.", exemple: { en: "Es la una y media.", fr: "Il est une heure et demie." } },
    { id: "es.menos", en: "menos", fr: "moins", exemple: { en: "Son las tres menos diez.", fr: "Il est trois heures moins dix." } },
    { id: "es.a-las-ocho", en: "a las ocho", fr: "à huit heures", exemple: { en: "La película empieza a las ocho.", fr: "Le film commence à huit heures." } },
    { id: "es.de-la-tarde", en: "de la tarde", fr: "de l'après-midi", exemple: { en: "Son las cinco de la tarde.", fr: "Il est cinq heures de l'après-midi." } },
  ],
  grammaire: `## Son las…, es la una
L'heure est au pluriel, sauf une heure.
| Heure | Espagnol |
|---|---|
| 1 h 00 | *es la una* |
| 3 h 10 | *son las tres y diez* |
| 4 h 15 | *son las cuatro y cuarto* |
| 5 h 30 | *son las cinco y media* |
| 7 h 45 | *son las ocho menos cuarto* |

## À quelle heure ?
*¿**A** qué hora comes? — **A** las dos.*

## Moment de la journée
*de la mañana*, *de la tarde*, *de la noche*. *Midi* : *mediodía* ; *minuit* : *medianoche*.`,
  exercices: [
    { type: "trous", question: "___ las cuatro.", indice: "il est", reponses: ["Son"] },
    { type: "paires", paires: [["¿qué hora es?", "quelle heure est-il ?"], ["son las dos", "il est deux heures"], ["es la una", "il est une heure"], ["menos", "moins"], ["a las ocho", "à huit heures"]] },
    { type: "trous", question: "La clase empieza ___ las nueve.", indice: "à", reponses: ["a"] },
    { type: "ordre", question: "Pardon, quelle heure est-il ?", mots: ["Perdona,", "¿qué", "hora", "es?"], reponses: ["Perdona, ¿qué hora es?"] },
    { type: "traduction", sens: "fr-en", question: "Quelle heure est-il ?", reponses: ["¿Qué hora es?"] },
    { type: "dictee", audio: "Son las dos y cuarto.", traduction: "Il est deux heures et quart.", reponses: ["Son las dos y cuarto."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "5 h 30", options: ["las cinco y media", "las cinco y treinta media", "las seis menos media"], reponse: "las cinco y media" },
    { type: "ecoute", audio: "Es la una y media.", traduction: "Il est une heure et demie.", options: ["Es la una y media.", "Son las tres menos diez.", "La película empieza a las ocho."], reponse: "Es la una y media." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il est une heure. »", options: ["Es la una.", "Son la una.", "Son las unas."], reponse: "Es la una." },
    { type: "ordre", question: "Il est cinq heures de l'après-midi.", mots: ["Son", "las", "cinco", "de", "la", "tarde."], reponses: ["Son las cinco de la tarde."] },
    { type: "dictee", audio: "La película empieza a las ocho.", traduction: "Le film commence à huit heures.", reponses: ["La película empieza a las ocho."] },
  ],
});

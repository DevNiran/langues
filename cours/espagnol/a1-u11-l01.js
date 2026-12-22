Cours.lecon("espagnol", {
  id: "a1-u11-l01",
  titre: "Estoy comiendo",
  objectifs: ["Dire ce qu'on est en train de faire", "Former le gérondif", "Le distinguer du présent"],
  vocabulaire: [
    { id: "es.estoy-comiendo", en: "estoy comiendo", fr: "je suis en train de manger", exemple: { en: "Ahora estoy comiendo.", fr: "En ce moment, je mange." } },
    { id: "es.que-estas-haciendo", en: "¿qué estás haciendo?", fr: "qu'est-ce que tu fais ?", exemple: { en: "Hola, ¿qué estás haciendo?", fr: "Salut, qu'est-ce que tu fais ?" } },
    { id: "es.lloviendo", en: "lloviendo", fr: "en train de pleuvoir", exemple: { en: "Está lloviendo mucho.", fr: "Il pleut beaucoup." } },
    { id: "es.esperar", en: "esperar", fr: "attendre / espérer", exemple: { en: "Estamos esperando el autobús.", fr: "Nous attendons le bus." } },
    { id: "es.leyendo", en: "leyendo", fr: "en train de lire", exemple: { en: "Ana está leyendo un libro.", fr: "Ana est en train de lire un livre." } },
    { id: "es.durmiendo", en: "durmiendo", fr: "en train de dormir", exemple: { en: "Los niños están durmiendo.", fr: "Les enfants sont en train de dormir." } },
  ],
  grammaire: `## Estar + gérondif
| Verbe | Gérondif |
|---|---|
| -ar : *hablar* | *habl**ando*** |
| -er, -ir : *comer, vivir* | *com**iendo**, viv**iendo*** |

Irréguliers : *leer → leyendo*, *dormir → durmiendo*, *pedir → pidiendo*, *decir → diciendo*

## En cours, vraiment
*Estoy trabajando.* insiste sur le moment présent. Le présent simple reste possible : *Trabajo.*

Pas pour l'avenir, contrairement à l'anglais.

## Le pronom
***Me** estoy duchando* = *Estoy duchándo**me***`,
  exercices: [
    { type: "trous", question: "Estoy ___ (hablar) con Ana.", indice: "en train de parler", reponses: ["hablando"] },
    { type: "paires", paires: [["estoy comiendo", "je suis en train de manger"], ["¿qué estás haciendo?", "qu'est-ce que tu fais ?"], ["lloviendo", "en train de pleuvoir"], ["esperar", "attendre / espérer"], ["leyendo", "en train de lire"]] },
    { type: "trous", question: "Los niños ___ jugando.", indice: "sont", reponses: ["están"] },
    { type: "ordre", question: "En ce moment, je mange.", mots: ["Ahora", "estoy", "comiendo."], reponses: ["Ahora estoy comiendo."] },
    { type: "traduction", sens: "fr-en", question: "Il pleut. (en ce moment)", reponses: ["Está lloviendo."] },
    { type: "dictee", audio: "Hola, ¿qué estás haciendo?", traduction: "Salut, qu'est-ce que tu fais ?", reponses: ["Hola, ¿qué estás haciendo?"] },
    { type: "traduction", sens: "fr-en", question: "Je suis en train de manger.", reponses: ["Estoy comiendo."] },
    { type: "ecoute", audio: "Está lloviendo mucho.", traduction: "Il pleut beaucoup.", options: ["Está lloviendo mucho.", "Estamos esperando el autobús.", "Ana está leyendo un libro."], reponse: "Está lloviendo mucho." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "gérondif de « leer »", options: ["leyendo", "leiendo", "lendo"], reponse: "leyendo" },
    { type: "ordre", question: "Les enfants sont en train de dormir.", mots: ["Los", "niños", "están", "durmiendo."], reponses: ["Los niños están durmiendo."] },
    { type: "dictee", audio: "Ana está leyendo un libro.", traduction: "Ana est en train de lire un livre.", reponses: ["Ana está leyendo un libro."] },
  ],
});

Cours.lecon("anglais", {
  id: "a2-u07-l03",
  titre: "Les faux amis (1)",
  objectifs: ["Repérer huit faux amis courants", "Trouver le vrai mot anglais", "Éviter les malentendus"],
  vocabulaire: [
    { id: "en.actually", en: "actually", fr: "en fait / en réalité", note: "« Actuellement » = currently.", exemple: { en: "Actually, I'm from Belgium.", fr: "En fait, je viens de Belgique." } },
    { id: "en.currently", en: "currently", fr: "actuellement", exemple: { en: "She's currently working in Rome.", fr: "Elle travaille actuellement à Rome." } },
    { id: "en.library", en: "library", fr: "bibliothèque", note: "« Librairie » = bookshop.", exemple: { en: "I borrowed it from the library.", fr: "Je l'ai emprunté à la bibliothèque." } },
    { id: "en.bookshop", en: "bookshop", fr: "librairie", exemple: { en: "There's a bookshop near here.", fr: "Il y a une librairie près d'ici." } },
    { id: "en.sensible", en: "sensible", fr: "raisonnable", note: "« Sensible » = sensitive.", exemple: { en: "She's a very sensible person.", fr: "C'est une personne très raisonnable." } },
    { id: "en.sensitive", en: "sensitive", fr: "sensible", exemple: { en: "He's very sensitive to noise.", fr: "Il est très sensible au bruit." } },
    { id: "en.attend", en: "attend", fr: "assister à", note: "« Attendre » = wait for.", exemple: { en: "I attended a meeting this morning.", fr: "J'ai assisté à une réunion ce matin." } },
    { id: "en.eventually", en: "eventually", fr: "finalement (après un temps)", note: "« Éventuellement » = possibly.", exemple: { en: "We eventually found the hotel.", fr: "Nous avons fini par trouver l'hôtel." } },
  ],
  grammaire: `## Ils ressemblent au français… et trompent
| Anglais | Sens réel | Le mot français se dit |
|---|---|---|
| *actually* | en fait | *currently* (actuellement) |
| *library* | bibliothèque | *bookshop* (librairie) |
| *sensible* | raisonnable | *sensitive* (sensible) |
| *attend* | assister à | *wait for* (attendre) |
| *eventually* | finalement | *possibly* (éventuellement) |
| *journey* | trajet | *day* (journée) |
| *coin* | pièce de monnaie | *corner* (coin) |
| *location* | emplacement | *rental* (location) |

## Une phrase pour retenir
*Actually, I'm currently at the library.* — En fait, je suis actuellement à la bibliothèque.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« actually »", options: ["en fait", "actuellement", "activement"], reponse: "en fait" },
    { type: "paires", paires: [["actually", "en fait / en réalité"], ["currently", "actuellement"], ["library", "bibliothèque"], ["bookshop", "librairie"], ["sensible", "raisonnable"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il est très sensible. »", options: ["He's very sensitive.", "He's very sensible.", "He's very sensibly."], reponse: "He's very sensitive." },
    { type: "ordre", question: "En fait, je viens de Belgique.", mots: ["Actually,", "I'm", "from", "Belgium."], reponses: ["Actually, I'm from Belgium."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Où achète-t-on des livres ?", options: ["in a bookshop", "in a library", "in a location"], reponse: "in a bookshop" },
    { type: "dictee", audio: "She's currently working in Rome.", traduction: "Elle travaille actuellement à Rome.", reponses: ["She's currently working in Rome. / She is currently working in Rome."] },
    { type: "trous", question: "I'm waiting ___ the bus.", indice: "attendre", reponses: ["for"] },
    { type: "ecoute", audio: "I borrowed it from the library.", traduction: "Je l'ai emprunté à la bibliothèque.", options: ["I borrowed it from the library.", "There's a bookshop near here.", "She's a very sensible person."], reponse: "I borrowed it from the library." },
    { type: "traduction", sens: "fr-en", question: "En fait, je suis français.", reponses: ["Actually, I'm French. / Actually, I am French."] },
    { type: "ordre", question: "Nous avons fini par trouver l'hôtel.", mots: ["We", "eventually", "found", "the", "hotel."], reponses: ["We eventually found the hotel."] },
    { type: "traduction", sens: "fr-en", question: "Il y a une bibliothèque près d'ici.", reponses: ["There's a library near here. / There is a library nearby. / There's a library nearby. / There is a library near here."] },
    { type: "dictee", audio: "I attended a meeting this morning.", traduction: "J'ai assisté à une réunion ce matin.", reponses: ["I attended a meeting this morning."] },
  ],
});

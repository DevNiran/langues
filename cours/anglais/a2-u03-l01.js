Cours.lecon("anglais", {
  id: "a2-u03-l01",
  titre: "Bigger, more interesting : les comparatifs",
  objectifs: ["Comparer deux choses", "Former -er ou more", "Retenir better et worse"],
  vocabulaire: [
    { id: "en.bigger-than", en: "bigger than", fr: "plus grand que", exemple: { en: "London is bigger than Paris.", fr: "Londres est plus grand que Paris." } },
    { id: "en.more-expensive", en: "more expensive", fr: "plus cher", exemple: { en: "This hotel is more expensive.", fr: "Cet hôtel est plus cher." } },
    { id: "en.better", en: "better", fr: "meilleur / mieux", exemple: { en: "Your English is better than mine.", fr: "Ton anglais est meilleur que le mien." } },
    { id: "en.worse", en: "worse", fr: "pire / plus mauvais", exemple: { en: "The weather is worse today.", fr: "Le temps est plus mauvais aujourd'hui." } },
    { id: "en.cheaper", en: "cheaper", fr: "moins cher", exemple: { en: "The bus is cheaper than the train.", fr: "Le bus est moins cher que le train." } },
    { id: "en.easier", en: "easier", fr: "plus facile", exemple: { en: "Reading is easier than speaking.", fr: "Lire est plus facile que parler." } },
    { id: "en.less", en: "less", fr: "moins", exemple: { en: "This book is less interesting.", fr: "Ce livre est moins intéressant." } },
    { id: "en.much", en: "much", fr: "beaucoup / bien (+ comparatif)", exemple: { en: "She's much taller than me.", fr: "Elle est bien plus grande que moi." } },
  ],
  grammaire: `## Court ou long ?
| Adjectif | Comparatif |
|---|---|
| 1 syllabe | *cheap → cheaper* |
| consonne-voyelle-consonne | *big → bigger* |
| finit par -y | *easy → easier* |
| 2 syllabes et plus | *more expensive* |

« Que » se dit **than**, jamais « that ».

## Les irréguliers
- *good → better*
- *bad → worse*
- *far → further*

## Jamais les deux à la fois
« more bigger » est **faux**.

## Renforcer
*much bigger*, *a lot better*, *a bit cheaper* (un peu moins cher). Jamais « very bigger ».`,
  exercices: [
    { type: "trous", question: "London is bigger ___ Paris.", indice: "que", reponses: ["than"] },
    { type: "paires", paires: [["bigger than", "plus grand que"], ["more expensive", "plus cher"], ["better", "meilleur / mieux"], ["worse", "pire / plus mauvais"], ["cheaper", "moins cher"]] },
    { type: "trous", question: "This exercise is ___ (easy).", indice: "plus facile", reponses: ["easier"] },
    { type: "ordre", question: "Londres est plus grand que Paris.", mots: ["London", "is", "bigger", "than", "Paris."], reponses: ["London is bigger than Paris."] },
    { type: "trous", question: "Your car is ___ (good) than mine.", indice: "meilleure", reponses: ["better"] },
    { type: "dictee", audio: "This hotel is more expensive.", traduction: "Cet hôtel est plus cher.", reponses: ["This hotel is more expensive."] },
    { type: "traduction", sens: "fr-en", question: "Le train est plus cher que le bus.", reponses: ["The train is more expensive than the bus."] },
    { type: "ecoute", audio: "Your English is better than mine.", traduction: "Ton anglais est meilleur que le mien.", options: ["Your English is better than mine.", "The weather is worse today.", "The bus is cheaper than the train."], reponse: "Your English is better than mine." },
    { type: "traduction", sens: "fr-en", question: "Elle est plus grande que moi.", reponses: ["She's taller than me. / She's taller than I am. / She is taller than me. / She is taller than I am."] },
    { type: "ordre", question: "Elle est bien plus grande que moi.", mots: ["She's", "much", "taller", "than", "me."], reponses: ["She's much taller than me."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« bien plus grand »", options: ["much bigger", "very bigger", "more bigger"], reponse: "much bigger" },
    { type: "dictee", audio: "This book is less interesting.", traduction: "Ce livre est moins intéressant.", reponses: ["This book is less interesting."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "comparatif de « bad »", options: ["worse", "badder", "more bad"], reponse: "worse" },
  ],
});

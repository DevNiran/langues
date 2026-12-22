Cours.lecon("anglais", {
  id: "a2-u03-l02",
  titre: "The best : les superlatifs",
  objectifs: ["Dire « le plus… »", "Former -est ou most", "Choisir in ou of"],
  vocabulaire: [
    { id: "en.the-best", en: "the best", fr: "le meilleur", exemple: { en: "It's the best restaurant in town.", fr: "C'est le meilleur restaurant de la ville." } },
    { id: "en.the-worst", en: "the worst", fr: "le pire", exemple: { en: "It was the worst day of my life.", fr: "C'était le pire jour de ma vie." } },
    { id: "en.the-most-beautiful", en: "the most beautiful", fr: "le plus beau", exemple: { en: "It's the most beautiful beach in France.", fr: "C'est la plus belle plage de France." } },
    { id: "en.the-oldest", en: "the oldest", fr: "le plus vieux / l'aîné", exemple: { en: "He's the oldest in the family.", fr: "C'est le plus âgé de la famille." } },
    { id: "en.the-least", en: "the least", fr: "le moins", exemple: { en: "This is the least expensive.", fr: "C'est le moins cher." } },
    { id: "en.in-the-world", en: "in the world", fr: "du monde", exemple: { en: "What's the tallest building in the world?", fr: "Quel est le plus haut bâtiment du monde ?" } },
    { id: "en.the-nearest", en: "the nearest", fr: "le plus proche", exemple: { en: "Where is the nearest bank?", fr: "Où est la banque la plus proche ?" } },
    { id: "en.ever", en: "ever", fr: "jamais (= de toute la vie)", exemple: { en: "It's the best film ever.", fr: "C'est le meilleur film de tous les temps." } },
  ],
  grammaire: `## The + -est ou the most
| Adjectif | Superlatif |
|---|---|
| old | *the oldest* |
| big | *the biggest* |
| easy | *the easiest* |
| expensive | *the most expensive* |
| good | *the best* |
| bad | *the worst* |

## « De » devient in pour un lieu ou un groupe
- *the biggest city **in** the world* — du monde
- *the best player **in** the team* — de l'équipe
- mais *the best day **of** my life* — de ma vie

## Avec un nom
L'ordre ne change pas : *the **most beautiful** beach*. Le français dit « la plage **la plus belle** ».`,
  exercices: [
    { type: "trous", question: "It's the ___ (old) house in the street.", indice: "la plus vieille", reponses: ["oldest"] },
    { type: "paires", paires: [["the best", "le meilleur"], ["the worst", "le pire"], ["the most beautiful", "le plus beau"], ["the oldest", "le plus vieux / l'aîné"], ["the least", "le moins"]] },
    { type: "trous", question: "The biggest city ___ the world.", indice: "du", reponses: ["in"] },
    { type: "ordre", question: "C'est le meilleur restaurant de la ville.", mots: ["It's", "the", "best", "restaurant", "in", "town."], reponses: ["It's the best restaurant in town."] },
    { type: "trous", question: "She's the ___ (good) player.", indice: "meilleure", reponses: ["best"] },
    { type: "dictee", audio: "It was the worst day of my life.", traduction: "C'était le pire jour de ma vie.", reponses: ["It was the worst day of my life."] },
    { type: "traduction", sens: "fr-en", question: "C'est le pire film du monde.", reponses: ["It's the worst film in the world. / It's the worst movie in the world. / It is the worst film in the world. / It is the worst movie in the world."] },
    { type: "ecoute", audio: "It's the most beautiful beach in France.", traduction: "C'est la plus belle plage de France.", options: ["It's the most beautiful beach in France.", "He's the oldest in the family.", "This is the least expensive."], reponse: "It's the most beautiful beach in France." },
    { type: "traduction", sens: "fr-en", question: "Où est la gare la plus proche ?", reponses: ["Where is the nearest station? / Where is the nearest train station? / Where is the closest station?"] },
    { type: "ordre", question: "C'est le meilleur film de tous les temps.", mots: ["It's", "the", "best", "film", "ever."], reponses: ["It's the best film ever."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« la plus belle plage »", options: ["the most beautiful beach", "the beautifulest beach", "the beach the most beautiful"], reponse: "the most beautiful beach" },
    { type: "dictee", audio: "Where is the nearest bank?", traduction: "Où est la banque la plus proche ?", reponses: ["Where is the nearest bank?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« le plus grand »", options: ["the biggest", "the bigger", "the most big"], reponse: "the biggest" },
  ],
});

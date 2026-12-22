Cours.lecon("anglais", {
  id: "b1-u08-l01",
  titre: "Les mots qui vont ensemble",
  objectifs: ["Apprendre les mots par paires", "Éviter la traduction mot à mot", "Parler plus naturellement"],
  vocabulaire: [
    { id: "en.heavy-rain", en: "heavy rain", fr: "forte pluie", exemple: { en: "We had heavy rain all night.", fr: "Nous avons eu de fortes pluies toute la nuit." } },
    { id: "en.strong-coffee", en: "strong coffee", fr: "café fort", exemple: { en: "I like strong coffee.", fr: "J'aime le café fort." } },
    { id: "en.have-a-look", en: "have a look", fr: "jeter un œil", exemple: { en: "Can I have a look?", fr: "Je peux jeter un œil ?" } },
    { id: "en.catch-a-cold", en: "catch a cold", fr: "attraper froid", exemple: { en: "I caught a cold last week.", fr: "J'ai attrapé froid la semaine dernière." } },
    { id: "en.pay-attention", en: "pay attention", fr: "faire attention / être attentif", exemple: { en: "Please pay attention to the teacher.", fr: "Sois attentif au professeur, s'il te plaît." } },
    { id: "en.keep-a-secret", en: "keep a secret", fr: "garder un secret", exemple: { en: "Can you keep a secret?", fr: "Peux-tu garder un secret ?" } },
    { id: "en.fall-in-love", en: "fall in love", fr: "tomber amoureux", exemple: { en: "They fell in love in Rome.", fr: "Ils sont tombés amoureux à Rome." } },
    { id: "en.fast-food", en: "fast food", fr: "restauration rapide", exemple: { en: "I don't eat fast food very often.", fr: "Je ne mange pas très souvent de fast-food." } },
  ],
  grammaire: `## Une collocation, c'est quoi ?
Des mots que les natifs mettent **toujours ensemble**. On dit *heavy rain*, jamais « strong rain » ; *strong coffee*, jamais « heavy coffee ».

## Par verbe
| Verbe | Va avec |
|---|---|
| have | *a look*, *a rest*, *a chat*, *a dream* |
| take | *a photo*, *a break*, *a risk*, *a seat* |
| catch | *a cold*, *a bus*, *fire* |
| pay | *attention*, *a visit*, *a compliment* |
| keep | *a secret*, *a promise*, *calm* |
| break | *a promise*, *the law*, *a record* |

## Par adjectif
*heavy traffic*, *a deep sleep*, *a strong accent*, *a big mistake*, *a close friend*

## La méthode
Notez **toujours** un mot avec son compagnon : non pas « decision », mais *make a decision*.`,
  exercices: [
    { type: "trous", question: "We had ___ rain last night.", indice: "forte", reponses: ["heavy"] },
    { type: "paires", paires: [["heavy rain", "forte pluie"], ["strong coffee", "café fort"], ["have a look", "jeter un œil"], ["catch a cold", "attraper froid"], ["pay attention", "faire attention / être attentif"]] },
    { type: "trous", question: "Please ___ attention.", indice: "faire (attention)", reponses: ["pay"] },
    { type: "ordre", question: "Nous avons eu de fortes pluies toute la nuit.", mots: ["We", "had", "heavy", "rain", "all", "night."], reponses: ["We had heavy rain all night."] },
    { type: "trous", question: "Can you ___ a secret?", indice: "garder", reponses: ["keep"] },
    { type: "dictee", audio: "I like strong coffee.", traduction: "J'aime le café fort.", reponses: ["I like strong coffee."] },
    { type: "traduction", sens: "fr-en", question: "Ils sont tombés amoureux.", reponses: ["They fell in love."] },
    { type: "ecoute", audio: "Can I have a look?", traduction: "Je peux jeter un œil ?", options: ["Can I have a look?", "I caught a cold last week.", "Please pay attention to the teacher."], reponse: "Can I have a look?" },
    { type: "traduction", sens: "fr-en", question: "J'ai attrapé froid.", reponses: ["I caught a cold. / I've caught a cold. / I have caught a cold."] },
    { type: "ordre", question: "Je ne mange pas très souvent de fast-food.", mots: ["I", "don't", "eat", "fast", "food", "very", "often."], reponses: ["I don't eat fast food very often."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« un ami proche »", options: ["a close friend", "a near friend", "a next friend"], reponse: "a close friend" },
    { type: "dictee", audio: "They fell in love in Rome.", traduction: "Ils sont tombés amoureux à Rome.", reponses: ["They fell in love in Rome."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« prendre un risque »", options: ["take a risk", "make a risk", "have a risk up"], reponse: "take a risk" },
  ],
});

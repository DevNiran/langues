Cours.lecon("anglais", {
  id: "a1-u06-l01",
  titre: "What, where, when, who, why, how",
  objectifs: ["Connaître les six mots interrogatifs", "Construire une question complète", "Demander des informations"],
  vocabulaire: [
    { id: "en.what", en: "what", fr: "quoi / que / quel", exemple: { en: "What do you want?", fr: "Qu'est-ce que tu veux ?" } },
    { id: "en.where", en: "where", fr: "où", exemple: { en: "Where do you live?", fr: "Où habites-tu ?" } },
    { id: "en.when", en: "when", fr: "quand", exemple: { en: "When do you start work?", fr: "Quand commences-tu le travail ?" } },
    { id: "en.who", en: "who", fr: "qui", exemple: { en: "Who is that man?", fr: "Qui est cet homme ?" } },
    { id: "en.why", en: "why", fr: "pourquoi", exemple: { en: "Why are you late?", fr: "Pourquoi es-tu en retard ?" } },
    { id: "en.how", en: "how", fr: "comment", exemple: { en: "How do you go to work?", fr: "Comment vas-tu au travail ?" } },
    { id: "en.how-much", en: "how much", fr: "combien (prix, quantité)", exemple: { en: "How much is this book?", fr: "Combien coûte ce livre ?" } },
    { id: "en.because", en: "because", fr: "parce que", exemple: { en: "Because I love music.", fr: "Parce que j'adore la musique." } },
  ],
  grammaire: `## L'ordre de la question
**Mot interrogatif + do / does + sujet + verbe**
- *Where do you live?* — Où habites-tu ?
- *What does she want?* — Que veut-elle ?

Avec **to be**, on inverse simplement : *Where is the station?*

## Quand who est le sujet
Pas de *do* : *Who lives here?* — Qui habite ici ?

## How + un mot
- *How old are you?* — Quel âge as-tu ?
- *How much is it?* — Combien ça coûte ?
- *How many brothers do you have?* — Combien de frères as-tu ?

*How many* va avec ce qu'on peut compter.`,
  exercices: [
    { type: "trous", question: "___ do you live? In Paris.", indice: "où", reponses: ["Where"] },
    { type: "paires", paires: [["what", "quoi / que / quel"], ["where", "où"], ["when", "quand"], ["who", "qui"], ["why", "pourquoi"]] },
    { type: "trous", question: "___ are you late? Because of the bus.", indice: "pourquoi", reponses: ["Why"] },
    { type: "ordre", question: "Qu'est-ce que tu veux ?", mots: ["What", "do", "you", "want?"], reponses: ["What do you want?"] },
    { type: "trous", question: "Where ___ she work?", indice: "auxiliaire", reponses: ["does"] },
    { type: "dictee", audio: "Where do you live?", traduction: "Où habites-tu ?", reponses: ["Where do you live?"] },
    { type: "traduction", sens: "fr-en", question: "Qu'est-ce que tu veux ?", reponses: ["What do you want?"] },
    { type: "ecoute", audio: "When do you start work?", traduction: "Quand commences-tu le travail ?", options: ["When do you start work?", "Who is that man?", "Why are you late?"], reponse: "When do you start work?" },
    { type: "traduction", sens: "fr-en", question: "Où est la gare ?", reponses: ["Where is the station? / Where's the station? / Where is the train station?"] },
    { type: "ordre", question: "Parce que j'adore la musique.", mots: ["Because", "I", "love", "music."], reponses: ["Because I love music."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Où habites-tu ? »", options: ["Where do you live?", "Where you live?", "Where live you?"], reponse: "Where do you live?", explication: "Il faut l'auxiliaire do." },
    { type: "dictee", audio: "How much is this book?", traduction: "Combien coûte ce livre ?", reponses: ["How much is this book?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Qui habite ici ? »", options: ["Who lives here?", "Who does live here?", "Who live here?"], reponse: "Who lives here?", explication: "Who est le sujet : pas de do, et un -s." },
  ],
});

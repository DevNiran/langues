Cours.lecon("anglais", {
  id: "b1-u08-l02",
  titre: "Bored ou boring ? -ed et -ing",
  objectifs: ["Distinguer -ed et -ing", "Décrire ses émotions", "Choisir la bonne préposition"],
  vocabulaire: [
    { id: "en.bored", en: "bored", fr: "qui s'ennuie", exemple: { en: "I'm bored, let's go out.", fr: "Je m'ennuie, sortons." } },
    { id: "en.boring", en: "boring", fr: "ennuyeux", exemple: { en: "This film is really boring.", fr: "Ce film est vraiment ennuyeux." } },
    { id: "en.interested-in", en: "interested in", fr: "intéressé par", exemple: { en: "I'm interested in history.", fr: "Je m'intéresse à l'histoire." } },
    { id: "en.embarrassing", en: "embarrassing", fr: "gênant", exemple: { en: "It was such an embarrassing question.", fr: "C'était une question tellement gênante." } },
    { id: "en.disappointed", en: "disappointed", fr: "déçu", exemple: { en: "We were disappointed by the hotel.", fr: "Nous avons été déçus par l'hôtel." } },
    { id: "en.surprised", en: "surprised", fr: "surpris", exemple: { en: "I was surprised to see her.", fr: "J'ai été surpris de la voir." } },
    { id: "en.frightening", en: "frightening", fr: "effrayant", exemple: { en: "The storm was really frightening.", fr: "L'orage était vraiment effrayant." } },
  ],
  grammaire: `## -ed : ce que je ressens. -ing : ce qui le provoque.
| Je suis… | C'est… |
|---|---|
| *I'm **bored**.* | *The film is **boring**.* |
| *I'm **tired**.* | *The journey is **tiring**.* |
| *I'm **excited**.* | *The news is **exciting**.* |
| *I'm **confused**.* | *The text is **confusing**.* |
| *I'm **interested**.* | *The book is **interesting**.* |

*I'm **boring*** veut dire « je suis quelqu'un d'ennuyeux » !

## La préposition
| Adjectif | Préposition |
|---|---|
| *interested* | ***in*** |
| *excited, worried* | ***about*** |
| *surprised, disappointed* | ***by*** |
| *bored, disappointed* | ***with*** |
| *frightened* | ***of*** |

## Suivi d'un verbe
*I was surprised **to see** her.* mais *I'm interested **in learning** Italian.*`,
  exercices: [
    { type: "trous", question: "I'm ___ (bore), there's nothing to do.", indice: "je m'ennuie", reponses: ["bored"] },
    { type: "paires", paires: [["bored", "qui s'ennuie"], ["boring", "ennuyeux"], ["interested in", "intéressé par"], ["embarrassing", "gênant"], ["disappointed", "déçu"]] },
    { type: "traduction", sens: "fr-en", question: "Ce livre est ennuyeux.", reponses: ["This book is boring."] },
    { type: "ordre", question: "Je m'ennuie, sortons.", mots: ["I'm", "bored,", "let's", "go", "out."], reponses: ["I'm bored, let's go out."] },
    { type: "traduction", sens: "fr-en", question: "Je m'intéresse à l'histoire.", reponses: ["I'm interested in history. / I am interested in history."] },
    { type: "dictee", audio: "This film is really boring.", traduction: "Ce film est vraiment ennuyeux.", reponses: ["This film is really boring."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je suis fatigué. »", options: ["I'm tired.", "I'm tiring.", "I tired."], reponse: "I'm tired." },
    { type: "ecoute", audio: "I'm interested in history.", traduction: "Je m'intéresse à l'histoire.", options: ["I'm interested in history.", "It was such an embarrassing question.", "We were disappointed by the hotel."], reponse: "I'm interested in history." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ce voyage est fatigant. »", options: ["This journey is tiring.", "This journey is tired.", "This journey tires."], reponse: "This journey is tiring." },
    { type: "ordre", question: "L'orage était vraiment effrayant.", mots: ["The", "storm", "was", "really", "frightening."], reponses: ["The storm was really frightening."] },
    { type: "dictee", audio: "I was surprised to see her.", traduction: "J'ai été surpris de la voir.", reponses: ["I was surprised to see her."] },
  ],
});

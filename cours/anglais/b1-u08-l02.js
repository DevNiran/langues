Cours.lecon("anglais", {
  id: "b1-u08-l02",
  titre: "Bored ou boring ? So ou such ?",
  objectifs: ["Distinguer -ed et -ing", "Renforcer avec so et such", "Décrire ses émotions"],
  vocabulaire: [
    { id: "en.bored", en: "bored", fr: "qui s'ennuie", exemple: { en: "I'm bored, let's go out.", fr: "Je m'ennuie, sortons." } },
    { id: "en.boring", en: "boring", fr: "ennuyeux", exemple: { en: "This film is really boring.", fr: "Ce film est vraiment ennuyeux." } },
    { id: "en.interested-in", en: "interested in", fr: "intéressé par", exemple: { en: "I'm interested in history.", fr: "Je m'intéresse à l'histoire." } },
    { id: "en.embarrassing", en: "embarrassing", fr: "gênant", exemple: { en: "It was such an embarrassing question.", fr: "C'était une question tellement gênante." } },
    { id: "en.disappointed", en: "disappointed", fr: "déçu", exemple: { en: "We were disappointed by the hotel.", fr: "Nous avons été déçus par l'hôtel." } },
    { id: "en.so-b1-u08-l02", en: "so", fr: "si / tellement (+ adjectif)", exemple: { en: "The exam was so difficult!", fr: "L'examen était si difficile !" } },
    { id: "en.such-a", en: "such a", fr: "un(e) si / tellement (+ nom)", exemple: { en: "It's such a beautiful place!", fr: "C'est un si bel endroit !" } },
    { id: "en.surprised", en: "surprised", fr: "surpris", exemple: { en: "I was surprised to see her.", fr: "J'ai été surpris de la voir." } },
  ],
  grammaire: `## -ed : ce que je ressens. -ing : ce qui le provoque.
| Je suis… | C'est… |
|---|---|
| *I'm **bored**.* | *The film is **boring**.* |
| *I'm **tired**.* | *The journey is **tiring**.* |
| *I'm **excited**.* | *The news is **exciting**.* |
| *I'm **confused**.* | *The text is **confusing**.* |

*I'm **boring*** veut dire « je suis quelqu'un d'ennuyeux » !

## So ou such ?
| Mot | Suivi de | Exemple |
|---|---|---|
| so | adjectif ou adverbe seul | *It's **so** cold!* |
| such a | adjectif + nom singulier | *It's **such a** cold day!* |
| such | adjectif + pluriel ou indénombrable | *They're **such** nice people!* |

## Si… que
*It was **so** hot **that** we couldn't sleep.* — Il faisait si chaud que nous n'avons pas pu dormir.`,
  exercices: [
    { type: "trous", question: "I'm ___ (bore), there's nothing to do.", indice: "je m'ennuie", reponses: ["bored"] },
    { type: "paires", paires: [["bored", "qui s'ennuie"], ["boring", "ennuyeux"], ["interested in", "intéressé par"], ["embarrassing", "gênant"], ["disappointed", "déçu"]] },
    { type: "trous", question: "It's ___ a beautiful place!", indice: "un si bel endroit", reponses: ["such"] },
    { type: "ordre", question: "Je m'ennuie, sortons.", mots: ["I'm", "bored,", "let's", "go", "out."], reponses: ["I'm bored, let's go out."] },
    { type: "trous", question: "It was ___ hot that we couldn't sleep.", indice: "si", reponses: ["so"] },
    { type: "dictee", audio: "This film is really boring.", traduction: "Ce film est vraiment ennuyeux.", reponses: ["This film is really boring."] },
    { type: "traduction", sens: "fr-en", question: "Ce livre est ennuyeux.", reponses: ["This book is boring."] },
    { type: "ecoute", audio: "I'm interested in history.", traduction: "Je m'intéresse à l'histoire.", options: ["I'm interested in history.", "It was such an embarrassing question.", "We were disappointed by the hotel."], reponse: "I'm interested in history." },
    { type: "traduction", sens: "fr-en", question: "Je m'intéresse à l'histoire.", reponses: ["I'm interested in history. / I am interested in history."] },
    { type: "ordre", question: "J'ai été surpris de la voir.", mots: ["I", "was", "surprised", "to", "see", "her."], reponses: ["I was surprised to see her."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je suis fatigué. »", options: ["I'm tired.", "I'm tiring.", "I tired."], reponse: "I'm tired." },
    { type: "dictee", audio: "It's such a beautiful place!", traduction: "C'est un si bel endroit !", reponses: ["It's such a beautiful place! / It is such a beautiful place!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« des gens si gentils »", options: ["such nice people", "so nice people", "such a nice people"], reponse: "such nice people" },
  ],
});

Cours.lecon("anglais", {
  id: "a1-u07-l03",
  titre: "This, that, these, those",
  objectifs: ["Montrer ce qui est proche ou loin", "Distinguer singulier et pluriel", "Demander « qu'est-ce que c'est ? »"],
  vocabulaire: [
    { id: "en.this", en: "this", fr: "ce / cette (près)", exemple: { en: "This book is interesting.", fr: "Ce livre est intéressant." } },
    { id: "en.that", en: "that", fr: "ce / cette (loin)", exemple: { en: "That house is very old.", fr: "Cette maison là-bas est très vieille." } },
    { id: "en.these", en: "these", fr: "ces (près)", exemple: { en: "These shoes are new.", fr: "Ces chaussures sont neuves." } },
    { id: "en.those", en: "those", fr: "ces (loin)", exemple: { en: "Those people are my neighbours.", fr: "Ces gens là-bas sont mes voisins." } },
    { id: "en.here", en: "here", fr: "ici", exemple: { en: "My keys are here.", fr: "Mes clés sont ici." } },
    { id: "en.over-there", en: "over there", fr: "là-bas", exemple: { en: "The hotel is over there.", fr: "L'hôtel est là-bas." } },
    { id: "en.key", en: "key", fr: "clé", exemple: { en: "Are these your keys?", fr: "Est-ce que ce sont tes clés ?" } },
    { id: "en.shoe", en: "shoe", fr: "chaussure", exemple: { en: "I like those shoes.", fr: "J'aime ces chaussures." } },
  ],
  grammaire: `## Quatre mots
| | Près de moi | Loin de moi |
|---|---|---|
| singulier | *this* | *that* |
| pluriel | *these* | *those* |

## Le son
- *this* : « i » court
- *these* : « ii » long, et le s se prononce « z »

## Avec ou sans nom
- *This car is red.* — Cette voiture est rouge.
- *This is my car.* — C'est ma voiture.

## Expressions
- *This is Anna.* — Je te présente Anna.
- *What's this?* — Qu'est-ce que c'est ?
- *That's right.* — C'est exact.`,
  exercices: [
    { type: "trous", question: "___ shoes here are new.", indice: "ces, près", reponses: ["These"] },
    { type: "paires", paires: [["this", "ce / cette (près)"], ["that", "ce / cette (loin)"], ["these", "ces (près)"], ["those", "ces (loin)"], ["here", "ici"]] },
    { type: "trous", question: "___ house over there is old.", indice: "cette, loin", reponses: ["That"] },
    { type: "ordre", question: "Ce livre est intéressant.", mots: ["This", "book", "is", "interesting."], reponses: ["This book is interesting."] },
    { type: "trous", question: "What are ___? (près, pluriel)", indice: "ces choses-ci", reponses: ["these"] },
    { type: "dictee", audio: "That house is very old.", traduction: "Cette maison là-bas est très vieille.", reponses: ["That house is very old."] },
    { type: "traduction", sens: "fr-en", question: "C'est ma sœur. (présentation)", reponses: ["This is my sister."] },
    { type: "ecoute", audio: "These shoes are new.", traduction: "Ces chaussures sont neuves.", options: ["These shoes are new.", "Those people are my neighbours.", "My keys are here."], reponse: "These shoes are new." },
    { type: "traduction", sens: "fr-en", question: "Ces livres sont à moi. (près)", reponses: ["These books are mine. / These are my books."] },
    { type: "ordre", question: "J'aime ces chaussures.", mots: ["I", "like", "those", "shoes."], reponses: ["I like those shoes."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ces gens là-bas »", options: ["those people over there", "this people over there", "that people over there"], reponse: "those people over there" },
    { type: "dictee", audio: "Are these your keys?", traduction: "Est-ce que ce sont tes clés ?", reponses: ["Are these your keys?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous présentez Tom :", options: ["This is Tom.", "These is Tom.", "Here Tom is this."], reponse: "This is Tom." },
  ],
});

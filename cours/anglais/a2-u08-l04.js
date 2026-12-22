Cours.lecon("anglais", {
  id: "a2-u08-l04",
  titre: "Who, which, that, where",
  objectifs: ["Relier deux phrases avec un relatif", "Choisir who, which, that, where", "Savoir quand l'omettre"],
  vocabulaire: [
    { id: "en.who-a2-u08-l04", en: "who", fr: "qui (personne)", exemple: { en: "The man who called is my boss.", fr: "L'homme qui a appelé est mon patron." } },
    { id: "en.which", en: "which", fr: "qui / que (chose)", exemple: { en: "A knife is a tool which cuts.", fr: "Un couteau est un outil qui coupe." } },
    { id: "en.that-a2-u08-l04", en: "that", fr: "qui / que", exemple: { en: "This is the film that I like.", fr: "C'est le film que j'aime." } },
    { id: "en.where-a2-u08-l04", en: "where", fr: "où (lieu)", exemple: { en: "This is the house where I was born.", fr: "C'est la maison où je suis né." } },
    { id: "en.whose-a2-u08-l04", en: "whose", fr: "dont le / la / les", exemple: { en: "I know a girl whose father is a pilot.", fr: "Je connais une fille dont le père est pilote." } },
    { id: "en.boss", en: "boss", fr: "patron / chef", exemple: { en: "My boss is very friendly.", fr: "Mon chef est très sympathique." } },
    { id: "en.neighbour", en: "neighbour", fr: "voisin", exemple: { en: "The neighbour who lives upstairs is noisy.", fr: "Le voisin qui habite au-dessus est bruyant." } },
    { id: "en.tool", en: "tool", fr: "outil", exemple: { en: "It's a tool that I use every day.", fr: "C'est un outil que j'utilise tous les jours." } },
  ],
  grammaire: `## Quel relatif ?
| Mot | Pour |
|---|---|
| *who* ou *that* | une personne |
| *which* ou *that* | une chose |
| *where* | un lieu |
| *whose* | la possession (dont) |

## Quand peut-on le supprimer ?
Quand il est **complément** (« que ») :
- *the film (that) I saw* — le film **que** j'ai vu

Quand il est **sujet** (« qui »), il est obligatoire :
- *the man **who** called* — l'homme **qui** a appelé

## La préposition à la fin
*the girl (that) I work **with*** — la fille avec qui je travaille

## Pas de what
« All what I want » est **faux** : *all **(that)** I want*.`,
  exercices: [
    { type: "trous", question: "The man ___ called is my boss.", indice: "qui", reponses: ["who / that"] },
    { type: "paires", paires: [["who", "qui (personne)"], ["which", "qui / que (chose)"], ["that", "qui / que"], ["where", "où (lieu)"], ["whose", "dont le / la / les"]] },
    { type: "trous", question: "This is the house ___ I was born.", indice: "où", reponses: ["where"] },
    { type: "ordre", question: "L'homme qui a appelé est mon patron.", mots: ["The", "man", "who", "called", "is", "my", "boss."], reponses: ["The man who called is my boss."] },
    { type: "trous", question: "I know a girl ___ father is a pilot.", indice: "dont le", reponses: ["whose"] },
    { type: "dictee", audio: "A knife is a tool which cuts.", traduction: "Un couteau est un outil qui coupe.", reponses: ["A knife is a tool which cuts."] },
    { type: "traduction", sens: "fr-en", question: "C'est le livre que j'ai acheté.", reponses: ["This is the book that I bought. / This is the book I bought. / This is the book which I bought. / It's the book that I bought. / It's the book I bought. / It is the book that I bought. / It is the book I bought."] },
    { type: "ecoute", audio: "This is the film that I like.", traduction: "C'est le film que j'aime.", options: ["This is the film that I like.", "This is the house where I was born.", "I know a girl whose father is a pilot."], reponse: "This is the film that I like." },
    { type: "traduction", sens: "fr-en", question: "la fille avec qui je travaille", reponses: ["the girl I work with / the girl that I work with / the girl who I work with / the girl with whom I work"] },
    { type: "ordre", question: "C'est un outil que j'utilise tous les jours.", mots: ["It's", "a", "tool", "that", "I", "use", "every", "day."], reponses: ["It's a tool that I use every day."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« le film que j'ai vu »", options: ["the film I saw", "the film who I saw", "the film what I saw"], reponse: "the film I saw" },
    { type: "dictee", audio: "The neighbour who lives upstairs is noisy.", traduction: "Le voisin qui habite au-dessus est bruyant.", reponses: ["The neighbour who lives upstairs is noisy."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Où peut-on supprimer le relatif ?", options: ["the car that I bought", "the man that called", "the dog that bites"], reponse: "the car that I bought" },
  ],
});

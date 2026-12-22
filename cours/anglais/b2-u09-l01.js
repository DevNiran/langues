Cours.lecon("anglais", {
  id: "b2-u09-l01",
  titre: "Argumenter : however, whereas, despite",
  objectifs: ["Opposer deux idées", "Tirer une conclusion", "Structurer un argument"],
  vocabulaire: [
    { id: "en.whereas", en: "whereas", fr: "alors que (contraste)", exemple: { en: "He's shy, whereas she's outgoing.", fr: "Il est timide, alors qu'elle est sociable." } },
    { id: "en.despite", en: "despite", fr: "malgré", note: "Jamais « despite of ».", exemple: { en: "Despite the rain, we had fun.", fr: "Malgré la pluie, nous nous sommes amusés." } },
    { id: "en.in-spite-of", en: "in spite of", fr: "en dépit de", exemple: { en: "In spite of everything, I'm happy.", fr: "En dépit de tout, je suis heureux." } },
    { id: "en.therefore", en: "therefore", fr: "par conséquent", exemple: { en: "It's risky and therefore expensive.", fr: "C'est risqué et par conséquent cher." } },
    { id: "en.moreover", en: "moreover", fr: "de plus", exemple: { en: "Moreover, it saves a lot of time.", fr: "De plus, cela fait gagner beaucoup de temps." } },
    { id: "en.even-though", en: "even though", fr: "même si / bien que", exemple: { en: "Even though he's rich, he's unhappy.", fr: "Bien qu'il soit riche, il est malheureux." } },
    { id: "en.on-the-whole", en: "on the whole", fr: "dans l'ensemble", exemple: { en: "On the whole, it was a success.", fr: "Dans l'ensemble, ce fut un succès." } },
    { id: "en.evidence", en: "evidence", fr: "preuve(s)", note: "Indénombrable.", exemple: { en: "There's no evidence for this.", fr: "Il n'y a aucune preuve de cela." } },
  ],
  grammaire: `## Suivi de quoi ?
| Connecteur | Suivi de | Exemple |
|---|---|---|
| although, even though, whereas | sujet + verbe | *although it was late* |
| despite, in spite of | nom ou -ing | *despite the rain*, *despite being tired* |
| however, therefore, moreover | nouvelle phrase, virgule | *However, it works.* |

« Despite he was tired » est **faux** : *despite being tired*, ou *despite the fact that he was tired*.

## Construire un paragraphe
- Idée : *The main advantage is that…*
- Exemple : *For instance,…*
- Objection : *Admittedly,… However,…* — Certes… Cependant…
- Conclusion : *Overall,…* ou *To sum up,…*

## While
*while* peut aussi opposer : *While I understand your point, I don't agree.*`,
  exercices: [
    { type: "trous", question: "___ the rain, we had fun.", indice: "malgré", reponses: ["Despite / In spite of"] },
    { type: "paires", paires: [["whereas", "alors que (contraste)"], ["despite", "malgré"], ["in spite of", "en dépit de"], ["therefore", "par conséquent"], ["moreover", "de plus"]] },
    { type: "trous", question: "He's shy, ___ his sister is very outgoing.", indice: "alors que", reponses: ["whereas / while / but"] },
    { type: "ordre", question: "Il est timide, alors qu'elle est sociable.", mots: ["He's", "shy,", "whereas", "she's", "outgoing."], reponses: ["He's shy, whereas she's outgoing."] },
    { type: "trous", question: "Despite ___ (be) tired, she went out.", indice: "être", reponses: ["being"] },
    { type: "dictee", audio: "Despite the rain, we had fun.", traduction: "Malgré la pluie, nous nous sommes amusés.", reponses: ["Despite the rain, we had fun."] },
    { type: "traduction", sens: "fr-en", question: "Cependant, il y a un problème.", reponses: ["However, there is a problem."] },
    { type: "ecoute", audio: "In spite of everything, I'm happy.", traduction: "En dépit de tout, je suis heureux.", options: ["In spite of everything, I'm happy.", "It's risky and therefore expensive.", "Moreover, it saves a lot of time."], reponse: "In spite of everything, I'm happy." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle phrase est correcte ?", options: ["Even though it was late, we stayed.", "Despite it was late, we stayed.", "Despite of the hour, we stayed."], reponse: "Even though it was late, we stayed." },
    { type: "ordre", question: "Il n'y a aucune preuve de cela.", mots: ["There's", "no", "evidence", "for", "this."], reponses: ["There's no evidence for this."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« par conséquent »", options: ["therefore", "whereas", "nevertheless"], reponse: "therefore" },
    { type: "dictee", audio: "On the whole, it was a success.", traduction: "Dans l'ensemble, ce fut un succès.", reponses: ["On the whole, it was a success."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« des preuves »", options: ["evidence", "evidences", "some evidences"], reponse: "evidence" },
  ],
});

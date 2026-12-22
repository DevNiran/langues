Cours.lecon("espagnol", {
  id: "b1-u05-l01",
  titre: "Que, quien, donde, lo que",
  objectifs: ["Relier deux phrases", "Choisir que, quien, donde", "Utiliser lo que"],
  vocabulaire: [
    { id: "es.que-b1-u05-l01", en: "que", fr: "qui / que", exemple: { en: "El chico que canta es mi primo.", fr: "Le garçon qui chante est mon cousin." } },
    { id: "es.quien-b1-u05-l01", en: "quien", fr: "qui (personne, après préposition)", exemple: { en: "Es la mujer con quien trabajo.", fr: "C'est la femme avec qui je travaille." } },
    { id: "es.donde", en: "donde", fr: "où", exemple: { en: "La ciudad donde nací es pequeña.", fr: "La ville où je suis né est petite." } },
    { id: "es.lo-que", en: "lo que", fr: "ce qui / ce que", exemple: { en: "No entiendo lo que dices.", fr: "Je ne comprends pas ce que tu dis." } },
    { id: "es.cuyo", en: "cuyo", fr: "dont le", note: "S'accorde avec ce qui suit.", exemple: { en: "Un autor cuyos libros me encantan.", fr: "Un auteur dont j'adore les livres." } },
    { id: "es.todo-lo-que", en: "todo lo que", fr: "tout ce que", exemple: { en: "Es todo lo que tengo.", fr: "C'est tout ce que j'ai." } },
  ],
  grammaire: `## Que fait presque tout
**Que** = « qui » **et** « que », pour les personnes et les choses.

## Après une préposition
| Forme | Exemple |
|---|---|
| el / la / los / las que | *la casa en **la que** vivo* |
| quien, quienes | *el amigo con **quien** hablo* |
| donde | *el pueblo **donde** vivo* |

## Dont
- *el libro **del que** te hablé* — le livre dont je t'ai parlé
- *un hombre **cuya** hija es actriz* — un homme dont la fille est actrice

## Lo que
*Haz **lo que** quieras.* — Fais **ce que** tu veux.`,
  exercices: [
    { type: "trous", question: "El chico ___ canta es mi primo.", indice: "qui", reponses: ["que"] },
    { type: "paires", paires: [["que", "qui / que"], ["quien", "qui (personne, après préposition)"], ["donde", "où"], ["lo que", "ce qui / ce que"], ["cuyo", "dont le"]] },
    { type: "trous", question: "No entiendo ___ dices.", indice: "ce que", reponses: ["lo que"] },
    { type: "ordre", question: "Le garçon qui chante est mon cousin.", mots: ["El", "chico", "que", "canta", "es", "mi", "primo."], reponses: ["El chico que canta es mi primo."] },
    { type: "trous", question: "La ciudad ___ nací es pequeña.", indice: "où", reponses: ["donde / en la que / en que"] },
    { type: "dictee", audio: "Es la mujer con quien trabajo.", traduction: "C'est la femme avec qui je travaille.", reponses: ["Es la mujer con quien trabajo."] },
    { type: "traduction", sens: "fr-en", question: "C'est tout ce que je sais.", reponses: ["Es todo lo que sé."] },
    { type: "ecoute", audio: "La ciudad donde nací es pequeña.", traduction: "La ville où je suis né est petite.", options: ["La ciudad donde nací es pequeña.", "No entiendo lo que dices.", "Un autor cuyos libros me encantan."], reponse: "La ciudad donde nací es pequeña." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« la femme avec qui je travaille »", options: ["la mujer con quien trabajo", "la mujer que trabajo con", "la mujer con que quien trabajo"], reponse: "la mujer con quien trabajo" },
    { type: "ordre", question: "C'est tout ce que j'ai.", mots: ["Es", "todo", "lo", "que", "tengo."], reponses: ["Es todo lo que tengo."] },
    { type: "dictee", audio: "Un autor cuyos libros me encantan.", traduction: "Un auteur dont j'adore les livres.", reponses: ["Un autor cuyos libros me encantan."] },
  ],
});

Cours.lecon("espagnol", {
  id: "a1-u06-l05",
  titre: "Les questions",
  objectifs: ["Connaître les mots interrogatifs", "Poser des questions", "Placer les deux signes"],
  vocabulaire: [
    { id: "es.que", en: "qué", fr: "que / quoi / quel", exemple: { en: "¿Qué quieres comer?", fr: "Que veux-tu manger ?" } },
    { id: "es.donde", en: "dónde", fr: "où", exemple: { en: "¿Dónde vives ahora?", fr: "Où habites-tu maintenant ?" } },
    { id: "es.cuando", en: "cuándo", fr: "quand", exemple: { en: "¿Cuándo es la fiesta?", fr: "Quand est la fête ?" } },
    { id: "es.quien", en: "quién", fr: "qui", exemple: { en: "¿Quién es esa chica?", fr: "Qui est cette fille ?" } },
    { id: "es.por-que", en: "por qué", fr: "pourquoi", exemple: { en: "¿Por qué estudias español?", fr: "Pourquoi étudies-tu l'espagnol ?" } },
    { id: "es.porque", en: "porque", fr: "parce que", note: "Un mot, sans accent.", exemple: { en: "Porque me gusta viajar.", fr: "Parce que j'aime voyager." } },
  ],
  grammaire: `## Tous portent un accent
| Mot | Sens |
|---|---|
| *qué* | que, quel |
| *quién, quiénes* | qui |
| *dónde / adónde* | où / vers où |
| *cuándo* | quand |
| *cómo* | comment |
| *cuánto, -a, -os, -as* | combien |
| *cuál, cuáles* | lequel, quel |

## L'ordre
**Mot interrogatif + verbe + sujet** : *¿Dónde trabaja Ana?* Aucun « est-ce que ».

## Pourquoi, parce que
***Por qué** (deux mots, accent)…? — **Porque** (un mot)…*`,
  exercices: [
    { type: "trous", question: "¿___ vives? En Madrid.", indice: "où", reponses: ["Dónde"] },
    { type: "paires", paires: [["qué", "que / quoi / quel"], ["dónde", "où"], ["cuándo", "quand"], ["quién", "qui"], ["por qué", "pourquoi"]] },
    { type: "trous", question: "¿___ hermanos tienes?", indice: "combien de", reponses: ["Cuántos"] },
    { type: "ordre", question: "Que veux-tu manger ?", mots: ["¿Qué", "quieres", "comer?"], reponses: ["¿Qué quieres comer?"] },
    { type: "traduction", sens: "fr-en", question: "Qui est cette fille ?", reponses: ["¿Quién es esa chica? / ¿Quién es esta chica?"] },
    { type: "dictee", audio: "¿Dónde vives ahora?", traduction: "Où habites-tu maintenant ?", reponses: ["¿Dónde vives ahora?"] },
    { type: "traduction", sens: "fr-en", question: "Pourquoi es-tu triste ?", reponses: ["¿Por qué estás triste?"] },
    { type: "ecoute", audio: "¿Cuándo es la fiesta?", traduction: "Quand est la fête ?", options: ["¿Cuándo es la fiesta?", "¿Quién es esa chica?", "¿Por qué estudias español?"], reponse: "¿Cuándo es la fiesta?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« parce que »", options: ["porque", "por qué", "para que"], reponse: "porque" },
    { type: "ordre", question: "Parce que j'aime voyager.", mots: ["Porque", "me", "gusta", "viajar."], reponses: ["Porque me gusta viajar."] },
    { type: "dictee", audio: "¿Por qué estudias español?", traduction: "Pourquoi étudies-tu l'espagnol ?", reponses: ["¿Por qué estudias español?"] },
  ],
});

Cours.lecon("italien", {
  id: "a1-u05-l05",
  titre: "Les questions",
  objectifs: ["Poser des questions", "Retenir les mots interrogatifs", "Répondre à perché"],
  vocabulaire: [
    { id: "it.chi", en: "chi", fr: "qui", exemple: { en: "Chi è quella ragazza?", fr: "Qui est cette fille ?" } },
    { id: "it.che-cosa", en: "che cosa", fr: "que / quoi", exemple: { en: "Che cosa vuoi mangiare?", fr: "Que veux-tu manger ?" } },
    { id: "it.dove", en: "dove", fr: "où", exemple: { en: "Dove abiti adesso?", fr: "Où habites-tu maintenant ?" } },
    { id: "it.quando", en: "quando", fr: "quand", exemple: { en: "Quando arriva il treno?", fr: "Quand arrive le train ?" } },
    { id: "it.perche", en: "perché", fr: "pourquoi / parce que", exemple: { en: "Perché studi l'italiano?", fr: "Pourquoi étudies-tu l'italien ?" } },
    { id: "it.come", en: "come", fr: "comment", exemple: { en: "Come si dice in italiano?", fr: "Comment dit-on en italien ?" } },
  ],
  grammaire: `## Les mots interrogatifs
| Mot | Sens |
|---|---|
| *chi* | qui |
| *che, cosa, che cosa* | que, quoi |
| *dove* | où |
| *quando* | quand |
| *come* | comment |
| *perché* | pourquoi |
| *quanto, -a, -i, -e* | combien |
| *quale, quali* | quel, lequel |

## Élisions
*Dov'è?*, *Com'è?*, *Cos'è?* mais ***Qual è*** **sans** apostrophe.

## Perché pose et répond
*— **Perché** ridi? — **Perché** sono felice.*

Le sujet se met souvent à la fin : *Dove lavora **Anna**?*`,
  exercices: [
    { type: "trous", question: "___ abiti? A Roma.", indice: "où", reponses: ["Dove"] },
    { type: "paires", paires: [["chi", "qui"], ["che cosa", "que / quoi"], ["dove", "où"], ["quando", "quand"], ["perché", "pourquoi / parce que"]] },
    { type: "trous", question: "___ anni hai?", indice: "combien de", reponses: ["Quanti"] },
    { type: "ordre", question: "Qui est cette fille ?", mots: ["Chi", "è", "quella", "ragazza?"], reponses: ["Chi è quella ragazza?"] },
    { type: "traduction", sens: "fr-en", question: "Pourquoi es-tu triste ?", reponses: ["Perché sei triste?"] },
    { type: "dictee", audio: "Che cosa vuoi mangiare?", traduction: "Que veux-tu manger ?", reponses: ["Che cosa vuoi mangiare?"] },
    { type: "traduction", sens: "fr-en", question: "Qui est cette fille ?", reponses: ["Chi è quella ragazza? / Chi è questa ragazza?"] },
    { type: "ecoute", audio: "Dove abiti adesso?", traduction: "Où habites-tu maintenant ?", options: ["Dove abiti adesso?", "Quando arriva il treno?", "Perché studi l'italiano?"], reponse: "Dove abiti adesso?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle forme est correcte ?", options: ["Qual è", "Qual'è", "Quale'è"], reponse: "Qual è" },
    { type: "ordre", question: "Comment dit-on en italien ?", mots: ["Come", "si", "dice", "in", "italiano?"], reponses: ["Come si dice in italiano?"] },
    { type: "dictee", audio: "Perché studi l'italiano?", traduction: "Pourquoi étudies-tu l'italien ?", reponses: ["Perché studi l'italiano?"] },
  ],
});

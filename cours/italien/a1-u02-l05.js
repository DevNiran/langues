Cours.lecon("italien", {
  id: "a1-u02-l05",
  titre: "Pays et nationalités",
  objectifs: ["Dire sa nationalité", "Dire d'où l'on vient", "Dire où l'on habite"],
  vocabulaire: [
    { id: "it.francese", en: "francese", fr: "français / française", exemple: { en: "Mia moglie è francese.", fr: "Ma femme est française." } },
    { id: "it.italiano", en: "italiano", fr: "italien", exemple: { en: "Marco è italiano.", fr: "Marco est italien." } },
    { id: "it.di-dove-sei", en: "di dove sei?", fr: "d'où es-tu ?", exemple: { en: "Ciao, di dove sei?", fr: "Salut, d'où es-tu ?" } },
    { id: "it.abitare", en: "abitare", fr: "habiter", exemple: { en: "Abito a Lione.", fr: "J'habite à Lyon." } },
    { id: "it.la-lingua", en: "la lingua", fr: "la langue", exemple: { en: "Parlo tre lingue.", fr: "Je parle trois langues." } },
    { id: "it.tedesco", en: "tedesco", fr: "allemand", exemple: { en: "Il mio vicino è tedesco.", fr: "Mon voisin est allemand." } },
  ],
  grammaire: `## D'où ?
- *Di dove sei? — Sono **di** Parigi.* (ville)
- *Vengo **dalla** Francia.* (pays : *da* + article)

## A ou in ?
- ville : *Abito **a** Roma.*
- pays : *Abito **in** Italia.*

## Les nationalités
| -o | -e |
|---|---|
| *italiano, italiana* | *francese, inglese* |
| *svizzero, svizzera* | *canadese* |
| *spagnolo, spagnola* | *cinese* |

Toujours sans majuscule. *belga* (belge) sert aux deux genres.`,
  exercices: [
    { type: "trous", question: "Abito ___ Roma.", indice: "à", reponses: ["a"] },
    { type: "paires", paires: [["francese", "français / française"], ["italiano", "italien"], ["di dove sei?", "d'où es-tu ?"], ["abitare", "habiter"], ["la lingua", "la langue"]] },
    { type: "trous", question: "Abito ___ Italia.", indice: "en", reponses: ["in"] },
    { type: "ordre", question: "Ma femme est française.", mots: ["Mia", "moglie", "è", "francese."], reponses: ["Mia moglie è francese."] },
    { type: "trous", question: "Sono ___ Parigi.", indice: "de", reponses: ["di"] },
    { type: "dictee", audio: "Marco è italiano.", traduction: "Marco est italien.", reponses: ["Marco è italiano."] },
    { type: "traduction", sens: "fr-en", question: "D'où es-tu ?", reponses: ["Di dove sei?"] },
    { type: "ecoute", audio: "Ciao, di dove sei?", traduction: "Salut, d'où es-tu ?", options: ["Ciao, di dove sei?", "Abito a Lione.", "Parlo tre lingue."], reponse: "Ciao, di dove sei?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Elle est française. »", options: ["È francese.", "È francesa.", "È franca."], reponse: "È francese." },
    { type: "ordre", question: "Mon voisin est allemand.", mots: ["Il", "mio", "vicino", "è", "tedesco."], reponses: ["Il mio vicino è tedesco."] },
    { type: "dictee", audio: "Parlo tre lingue.", traduction: "Je parle trois langues.", reponses: ["Parlo tre lingue."] },
  ],
});

Cours.lecon("neerlandais", {
  id: "a1-u02-l04",
  titre: "Pays, nationalités, langues",
  objectifs: ["Dire d'où l'on vient", "Parler des langues", "Dire où l'on habite"],
  vocabulaire: [
    { id: "nl.waar-kom-je-vandaan", en: "waar kom je vandaan", fr: "d'où viens-tu", exemple: { en: "Hallo, waar kom je vandaan?", fr: "Salut, d'où viens-tu ?" } },
    { id: "nl.wonen", en: "wonen", fr: "habiter", exemple: { en: "Wij wonen in Utrecht.", fr: "Nous habitons à Utrecht." } },
    { id: "nl.spreken", en: "spreken", fr: "parler", exemple: { en: "Spreekt u Frans?", fr: "Parlez-vous français ?" } },
    { id: "nl.nederlands", en: "Nederlands", fr: "néerlandais", note: "Avec majuscule.", exemple: { en: "Ik leer Nederlands.", fr: "J'apprends le néerlandais." } },
    { id: "nl.belgie", en: "België", fr: "la Belgique", exemple: { en: "Zij komt uit België.", fr: "Elle vient de Belgique." } },
    { id: "nl.een-beetje", en: "een beetje", fr: "un peu", exemple: { en: "Ik spreek een beetje Nederlands.", fr: "Je parle un peu néerlandais." } },
  ],
  grammaire: `## Pays, personne, langue
| Pays | Homme | Femme | Langue |
|---|---|---|---|
| *Nederland* | *Nederlander* | *Nederlandse* | *Nederlands* |
| *Frankrijk* | *Fransman* | *Française* | *Frans* |
| *België* | *Belg* | *Belgische* | *Nederlands, Frans* |
| *Duitsland* | *Duitser* | *Duitse* | *Duits* |

**Majuscule** partout, même à l'adjectif : *Franse kaas*.

## Uit, in
*Ik kom **uit** Lyon.* — *Ik woon **in** Gent.*

## Holland ou Nederland ?
*Holland* n'est que l'ouest du pays. Le pays s'appelle *Nederland*.`,
  exercices: [
    { type: "trous", question: "Ik kom ___ Italië.", indice: "de", reponses: ["uit"] },
    { type: "paires", paires: [["waar kom je vandaan", "d'où viens-tu"], ["wonen", "habiter"], ["spreken", "parler"], ["Nederlands", "néerlandais"], ["België", "la Belgique"]] },
    { type: "trous", question: "Wij wonen ___ Utrecht.", indice: "à", reponses: ["in"] },
    { type: "ordre", question: "Salut, d'où viens-tu ?", mots: ["Hallo,", "waar", "kom", "je", "vandaan?"], reponses: ["Hallo, waar kom je vandaan?"] },
    { type: "traduction", sens: "fr-en", question: "Parlez-vous français ?", reponses: ["Spreekt u Frans?"] },
    { type: "dictee", audio: "Wij wonen in Utrecht.", traduction: "Nous habitons à Utrecht.", reponses: ["Wij wonen in Utrecht."] },
    { type: "traduction", sens: "fr-en", question: "J'apprends le néerlandais.", reponses: ["Ik leer Nederlands."] },
    { type: "ecoute", audio: "Spreekt u Frans?", traduction: "Parlez-vous français ?", options: ["Spreekt u Frans?", "Ik leer Nederlands.", "Zij komt uit België."], reponse: "Spreekt u Frans?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« allemand » (langue)", options: ["Duits", "Dutch", "Duitser"], reponse: "Duits" },
    { type: "ordre", question: "Je parle un peu néerlandais.", mots: ["Ik", "spreek", "een", "beetje", "Nederlands."], reponses: ["Ik spreek een beetje Nederlands."] },
    { type: "dictee", audio: "Zij komt uit België.", traduction: "Elle vient de Belgique.", reponses: ["Zij komt uit België."] },
  ],
});

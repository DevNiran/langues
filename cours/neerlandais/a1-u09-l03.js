Cours.lecon("neerlandais", {
  id: "a1-u09-l03",
  titre: "Le pluriel et les adjectifs",
  objectifs: ["Former le pluriel", "Accorder l'adjectif", "Employer het avec un adjectif"],
  vocabulaire: [
    { id: "nl.de-boeken", en: "de boeken", fr: "les livres", exemple: { en: "De boeken liggen op tafel.", fr: "Les livres sont sur la table." } },
    { id: "nl.de-kinderen", en: "de kinderen", fr: "les enfants", exemple: { en: "De kinderen spelen buiten.", fr: "Les enfants jouent dehors." } },
    { id: "nl.de-tafels", en: "de tafels", fr: "les tables", exemple: { en: "Er zijn drie tafels vrij.", fr: "Il y a trois tables libres." } },
    { id: "nl.een-groot-huis", en: "een groot huis", fr: "une grande maison", exemple: { en: "Zij hebben een groot huis.", fr: "Ils ont une grande maison." } },
    { id: "nl.een-grote-tuin", en: "een grote tuin", fr: "un grand jardin", exemple: { en: "We hebben een grote tuin.", fr: "Nous avons un grand jardin." } },
    { id: "nl.mooi", en: "mooi", fr: "beau", exemple: { en: "Wat een mooie dag!", fr: "Quelle belle journée !" } },
  ],
  grammaire: `## Le pluriel
| Marque | Quand | Exemple |
|---|---|---|
| **-en** | la plupart | *boek → boeken, huis → hui**z**en* |
| **-s** | après -el, -er, -en, -je | *tafel → tafels, meisje → meisjes* |
| **'s** | après a, i, o, u, y | *auto → auto's, foto → foto's* |
| **-eren** | quelques-uns | *kind → kinderen, ei → eieren* |

## L'adjectif : + e
*de grot**e** tuin, het grot**e** huis, grot**e** huizen, een grot**e** tuin*

## L'unique exception
**een** + nom en **het** : pas de -e → *een **groot** huis*, *een **lief** kind*

Aussi avec *geen, veel* : *geen **groot** huis*.

## Après le verbe
*Het huis is **groot**.* — jamais de -e.`,
  exercices: [
    { type: "trous", question: "een ___ huis (groot, het)", indice: "grande", reponses: ["groot"] },
    { type: "paires", paires: [["de boeken", "les livres"], ["de kinderen", "les enfants"], ["de tafels", "les tables"], ["een groot huis", "une grande maison"], ["een grote tuin", "un grand jardin"]] },
    { type: "trous", question: "een ___ auto (groot, de)", indice: "grande", reponses: ["grote"] },
    { type: "ordre", question: "Les livres sont sur la table.", mots: ["De", "boeken", "liggen", "op", "tafel."], reponses: ["De boeken liggen op tafel."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "pluriel de « foto »", options: ["foto's", "fotos", "fotoen"], reponse: "foto's" },
    { type: "dictee", audio: "De kinderen spelen buiten.", traduction: "Les enfants jouent dehors.", reponses: ["De kinderen spelen buiten."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "pluriel de « huis »", options: ["huizen", "huisen", "huiss"], reponse: "huizen" },
    { type: "ecoute", audio: "Er zijn drie tafels vrij.", traduction: "Il y a trois tables libres.", options: ["Er zijn drie tafels vrij.", "Zij hebben een groot huis.", "We hebben een grote tuin."], reponse: "Er zijn drie tafels vrij." },
    { type: "traduction", sens: "fr-en", question: "Quelle belle journée !", reponses: ["Wat een mooie dag!"] },
    { type: "ordre", question: "Quelle belle journée !", mots: ["Wat", "een", "mooie", "dag!"], reponses: ["Wat een mooie dag!"] },
    { type: "dictee", audio: "We hebben een grote tuin.", traduction: "Nous avons un grand jardin.", reponses: ["We hebben een grote tuin."] },
  ],
});

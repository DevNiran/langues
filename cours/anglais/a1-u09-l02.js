Cours.lecon("anglais", {
  id: "a1-u09-l02",
  titre: "Demander son chemin : impératif et prépositions",
  objectifs: ["Demander son chemin", "Comprendre les indications", "Donner un ordre simple"],
  vocabulaire: [
    { id: "en.turn-left", en: "turn left", fr: "tourner à gauche", exemple: { en: "Turn left at the bank.", fr: "Tournez à gauche à la banque." } },
    { id: "en.turn-right", en: "turn right", fr: "tourner à droite", exemple: { en: "Turn right after the bridge.", fr: "Tournez à droite après le pont." } },
    { id: "en.go-straight-on", en: "go straight on", fr: "aller tout droit", note: "Aux États-Unis : go straight.", exemple: { en: "Go straight on for five minutes.", fr: "Allez tout droit pendant cinq minutes." } },
    { id: "en.next-to", en: "next to", fr: "à côté de", exemple: { en: "The bank is next to the station.", fr: "La banque est à côté de la gare." } },
    { id: "en.opposite", en: "opposite", fr: "en face de", note: "Pas de « of » : opposite the park.", exemple: { en: "The hotel is opposite the park.", fr: "L'hôtel est en face du parc." } },
    { id: "en.between", en: "between", fr: "entre", exemple: { en: "It's between the bank and the school.", fr: "C'est entre la banque et l'école." } },
    { id: "en.street", en: "street", fr: "rue", exemple: { en: "It's on this street.", fr: "C'est dans cette rue." } },
    { id: "en.far", en: "far", fr: "loin", exemple: { en: "Is it far from here?", fr: "Est-ce loin d'ici ?" } },
  ],
  grammaire: `## L'impératif : le verbe tout seul
- *Turn left.* — Tournez à gauche.
- *Don't turn left.* — Ne tournez pas à gauche.

Pas de sujet, et la même forme pour « tu » et « vous ».

## Demander poliment
- *Excuse me, where is the station?*
- *How do I get to the museum?* — Comment aller au musée ?
- *Is there a bank near here?* — Y a-t-il une banque près d'ici ?

## Situer
| Mot | Sens |
|---|---|
| *next to* | à côté de |
| *opposite* | en face de |
| *between… and…* | entre… et… |
| *near* | près de |
| *on the corner* | au coin |
| *at the traffic lights* | au feu |`,
  exercices: [
    { type: "trous", question: "Turn ___ at the bank. (←)", indice: "gauche", reponses: ["left"] },
    { type: "paires", paires: [["turn left", "tourner à gauche"], ["turn right", "tourner à droite"], ["go straight on", "aller tout droit"], ["next to", "à côté de"], ["opposite", "en face de"]] },
    { type: "trous", question: "The hotel is next ___ the station.", indice: "à côté de", reponses: ["to"] },
    { type: "ordre", question: "Tournez à gauche à la banque.", mots: ["Turn", "left", "at", "the", "bank."], reponses: ["Turn left at the bank."] },
    { type: "traduction", sens: "fr-en", question: "Tournez à droite.", reponses: ["Turn right."] },
    { type: "dictee", audio: "Turn right after the bridge.", traduction: "Tournez à droite après le pont.", reponses: ["Turn right after the bridge."] },
    { type: "traduction", sens: "fr-en", question: "La banque est en face du parc.", reponses: ["The bank is opposite the park. / The bank is across from the park."] },
    { type: "ecoute", audio: "Go straight on for five minutes.", traduction: "Allez tout droit pendant cinq minutes.", options: ["Go straight on for five minutes.", "The bank is next to the station.", "The hotel is opposite the park."], reponse: "Go straight on for five minutes." },
    { type: "traduction", sens: "fr-en", question: "Ne tournez pas à gauche.", reponses: ["Don't turn left. / Do not turn left."] },
    { type: "ordre", question: "Est-ce loin d'ici ?", mots: ["Is", "it", "far", "from", "here?"], reponses: ["Is it far from here?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Allez tout droit. »", options: ["Go straight on.", "Go all right.", "Go to straight."], reponse: "Go straight on." },
    { type: "dictee", audio: "It's on this street.", traduction: "C'est dans cette rue.", reponses: ["It's on this street. / It is on this street."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Is it far from here?", options: ["Est-ce loin d'ici ?", "Est-ce près d'ici ?", "Est-ce à droite ?"], reponse: "Est-ce loin d'ici ?" },
  ],
});

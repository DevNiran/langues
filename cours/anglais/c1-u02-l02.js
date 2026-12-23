Cours.lecon("anglais", {
  id: "c1-u02-l02",
  titre: "Sort of, slightly, tend to : adoucir",
  objectifs: ["Adoucir un propos", "Refuser sans blesser", "Décoder ce qu'on n'ose pas dire"],
  vocabulaire: [
    { id: "en.sort-of", en: "sort of", fr: "en quelque sorte / plus ou moins", exemple: { en: "I sort of understand it.", fr: "Je comprends plus ou moins." } },
    { id: "en.tend-to", en: "tend to", fr: "avoir tendance à", exemple: { en: "He tends to arrive late.", fr: "Il a tendance à arriver en retard." } },
    { id: "en.i-m-afraid", en: "I'm afraid", fr: "je crains que / malheureusement", exemple: { en: "I'm afraid we're fully booked.", fr: "Malheureusement, nous sommes complets." } },
    { id: "en.it-seems-that", en: "it seems that", fr: "il semble que", exemple: { en: "It seems that there's a mistake.", fr: "Il semble qu'il y ait une erreur." } },
    { id: "en.slightly", en: "slightly", fr: "légèrement", exemple: { en: "The price is slightly higher.", fr: "Le prix est légèrement plus élevé." } },
    { id: "en.not-exactly", en: "not exactly", fr: "pas vraiment", exemple: { en: "It's not exactly what I wanted.", fr: "Ce n'est pas vraiment ce que je voulais." } },
  ],
  grammaire: `## Adoucir : le « hedging »
| Direct | Adouci |
|---|---|
| *It's difficult.* | *It **might** be **a bit** difficult.* |
| *You're wrong.* | *I'm **not sure** that's right.* |
| *Check this.* | *You **may want to** check this.* |
| *There's a problem.* | *There **seems to be** a problem.* |
| *They're late.* | *They **tend to** be late.* |

## La politesse par le passé
- *I **was hoping** you could help.* — le passé crée une distance polie
- *Would you mind if I **opened** the window?*
- *I **was wondering** if…*

## La négation indirecte
*It's **not** very good* passe mieux que *It's **bad*** ; *I'm **not** very keen on it* veut dire « je n'aime pas ».

## Ce qu'on dit, ce qu'on pense
*« That's an interesting idea »* signifie parfois : je n'y crois pas du tout.`,
  exercices: [
    { type: "traduction", sens: "fr-en", question: "Il semble qu'il y ait une erreur.", reponses: ["It seems that there's a mistake. / It seems there's a mistake. / There seems to be a mistake. / There appears to be a mistake. / It seems that there is a mistake. / It seems there is a mistake."] },
    { type: "paires", paires: [["sort of", "en quelque sorte / plus ou moins"], ["tend to", "avoir tendance à"], ["I'm afraid", "je crains que / malheureusement"], ["it seems that", "il semble que"], ["slightly", "légèrement"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le plus diplomatique :", options: ["There may be a slight problem.", "This is wrong.", "You made a mess."], reponse: "There may be a slight problem." },
    { type: "ordre", question: "Je comprends plus ou moins.", mots: ["I", "sort", "of", "understand", "it."], reponses: ["I sort of understand it."] },
    { type: "trous", question: "He ___ to arrive late.", indice: "a tendance", reponses: ["tends"] },
    { type: "dictee", audio: "He tends to arrive late.", traduction: "Il a tendance à arriver en retard.", reponses: ["He tends to arrive late."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« You may want to check this. »", options: ["Vérifie ça !", "Tu voudras un chèque ?", "Tu as le droit de vérifier, si tu veux"], reponse: "Vérifie ça !" },
    { type: "ecoute", audio: "I'm afraid we're fully booked.", traduction: "Malheureusement, nous sommes complets.", options: ["I'm afraid we're fully booked.", "It seems that there's a mistake.", "The price is slightly higher."], reponse: "I'm afraid we're fully booked." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I'm not very keen on it. »", options: ["Je n'aime pas trop.", "J'adore ça.", "Je n'y connais rien."], reponse: "Je n'aime pas trop." },
    { type: "ordre", question: "Ce n'est pas vraiment ce que je voulais.", mots: ["It's", "not", "exactly", "what", "I", "wanted."], reponses: ["It's not exactly what I wanted."] },
    { type: "dictee", audio: "The price is slightly higher.", traduction: "Le prix est légèrement plus élevé.", reponses: ["The price is slightly higher."] },
  ],
});

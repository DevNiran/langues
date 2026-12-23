Cours.lecon("anglais", {
  id: "b2-u02-l03",
  titre: "I'd rather, it's time, would you mind",
  objectifs: ["Exprimer une préférence", "Dire qu'il est temps", "Demander sans déranger"],
  vocabulaire: [
    { id: "en.it-s-time", en: "it's time", fr: "il est temps que", note: "Suivi du prétérit.", exemple: { en: "It's time we left.", fr: "Il est temps que nous partions." } },
    { id: "en.i-d-rather", en: "I'd rather", fr: "je préférerais", exemple: { en: "I'd rather stay at home.", fr: "Je préférerais rester à la maison." } },
    { id: "en.mind-b2-u02-l02", en: "mind", fr: "voir un inconvénient à", exemple: { en: "Would you mind closing the door?", fr: "Cela vous dérangerait-il de fermer la porte ?" } },
    { id: "en.i-d-prefer", en: "I'd prefer", fr: "je préférerais (+ to)", exemple: { en: "I'd prefer to pay by card.", fr: "Je préférerais payer par carte." } },
    { id: "en.had-better", en: "had better", fr: "ferais mieux de", exemple: { en: "You'd better hurry up.", fr: "Tu ferais mieux de te dépêcher." } },
    { id: "en.rather-than", en: "rather than", fr: "plutôt que", exemple: { en: "Let's walk rather than drive.", fr: "Marchons plutôt que de conduire." } },
  ],
  grammaire: `## Would rather
| Pour… | Forme | Exemple |
|---|---|---|
| soi-même | base verbale | *I'd rather **go**.* |
| quelqu'un d'autre | **prétérit** | *I'd rather you **went**.* |
| choisir | *than* | *I'd rather walk **than** drive.* |

Mais *I'd prefer **to** go*, avec *to*.

## It's time
- *It's time **to go**.* — neutre
- *It's time you **went** to bed.* — il serait grand temps ! Un prétérit de forme, mais un sens présent.

## Would you mind
| Phrase | Sens |
|---|---|
| *Would you mind **waiting**?* | Ça vous dérange **d'attendre** ? |
| *Would you mind **if I opened** it?* | Ça vous dérange **si j'ouvre** ? |

Pour accepter, on répond… **non** : *No, not at all!*

## Had better : un conseil pressant
*You**'d better** go.* (= *had better*) ; négation : *You'd better **not** be late.*`,
  exercices: [
    { type: "traduction", sens: "fr-en", question: "Je préférerais rester à la maison.", reponses: ["I'd rather stay at home. / I'd rather stay home. / I'd prefer to stay at home."] },
    { type: "paires", paires: [["it's time", "il est temps que"], ["I'd rather", "je préférerais"], ["mind", "voir un inconvénient à"], ["I'd prefer", "je préférerais (+ to)"], ["had better", "ferais mieux de"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il est temps que nous partions. »", options: ["It's time we left.", "It's time that we will leave.", "It's time we are leaving us."], reponse: "It's time we left." },
    { type: "ordre", question: "Il est temps que nous partions.", mots: ["It's", "time", "we", "left."], reponses: ["It's time we left."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Would you mind waiting? » Vous acceptez :", options: ["No, not at all.", "Yes, I would.", "Yes, please."], reponse: "No, not at all." },
    { type: "dictee", audio: "I'd rather stay at home.", traduction: "Je préférerais rester à la maison.", reponses: ["I'd rather stay at home."] },
    { type: "trous", question: "Would you mind ___ (close) the door?", indice: "fermer", reponses: ["closing"] },
    { type: "ecoute", audio: "Would you mind closing the door?", traduction: "Cela vous dérangerait-il de fermer la porte ?", options: ["Would you mind closing the door?", "I'd prefer to pay by card.", "You'd better hurry up."], reponse: "Would you mind closing the door?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je préférerais que tu viennes. »", options: ["I'd rather you came.", "I'd rather you to come.", "I'd rather that you will come."], reponse: "I'd rather you came." },
    { type: "ordre", question: "Marchons plutôt que de conduire.", mots: ["Let's", "walk", "rather", "than", "drive."], reponses: ["Let's walk rather than drive."] },
    { type: "dictee", audio: "You'd better hurry up.", traduction: "Tu ferais mieux de te dépêcher.", reponses: ["You'd better hurry up."] },
  ],
});

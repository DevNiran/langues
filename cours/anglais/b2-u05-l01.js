Cours.lecon("anglais", {
  id: "b2-u05-l01",
  titre: "I'll be working : le futur continu",
  objectifs: ["Décrire une action en cours dans l'avenir", "Poser une question discrète", "Dire « être sur le point de »"],
  vocabulaire: [
    { id: "en.will-be-doing", en: "will be doing", fr: "sera en train de faire", exemple: { en: "I'll be working at that time.", fr: "Je serai en train de travailler à cette heure-là." } },
    { id: "en.this-time-tomorrow", en: "this time tomorrow", fr: "demain à la même heure", exemple: { en: "This time tomorrow, I'll be flying.", fr: "Demain à la même heure, je serai dans l'avion." } },
    { id: "en.be-about-to", en: "be about to", fr: "être sur le point de", exemple: { en: "I was about to call you.", fr: "J'étais sur le point de t'appeler." } },
    { id: "en.be-due-to", en: "be due to", fr: "être prévu pour", exemple: { en: "The plane is due to land soon.", fr: "L'avion doit bientôt atterrir." } },
    { id: "en.in-two-years-time", en: "in two years' time", fr: "dans deux ans", exemple: { en: "Where will you be in two years' time?", fr: "Où seras-tu dans deux ans ?" } },
    { id: "en.be-bound-to", en: "be bound to", fr: "aller forcément", exemple: { en: "He's bound to be late.", fr: "Il sera forcément en retard." } },
  ],
  grammaire: `## Futur continu : will be + -ing
- **En cours** à un moment futur : *At 8 pm, I**'ll be having** dinner.*
- **Question discrète**, sans pression : *Will you **be using** the car tonight?*
- **Ce qui est déjà prévu** : *I**'ll be seeing** her on Monday anyway.*

## Simple ou continu ?
| Phrase | Sens |
|---|---|
| *I**'ll cook** when you arrive.* | je m'y mettrai à ce moment |
| *I**'ll be cooking** when you arrive.* | je serai déjà en train |

## Juste avant
- *I'm **about to** leave.* — Je suis sur le point de partir.
- *She's **due to** arrive at six.* — Elle doit arriver à six heures.
- *It's **bound to** rain.* — Il va forcément pleuvoir.

## Toujours pas de will après when
*I'll be waiting **when** you **arrive**.*`,
  exercices: [
    { type: "trous", question: "This time tomorrow, I'll be ___ (fly) to Rome.", indice: "voler", reponses: ["flying"] },
    { type: "paires", paires: [["will be doing", "sera en train de faire"], ["this time tomorrow", "demain à la même heure"], ["be about to", "être sur le point de"], ["be due to", "être prévu pour"], ["in two years' time", "dans deux ans"]] },
    { type: "traduction", sens: "fr-en", question: "J'étais sur le point de partir.", reponses: ["I was about to leave. / I was about to go."] },
    { type: "ordre", question: "Je serai en train de travailler à cette heure-là.", mots: ["I'll", "be", "working", "at", "that", "time."], reponses: ["I'll be working at that time."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "La question la plus discrète :", options: ["Will you be using the car tonight?", "Do you use the car?", "Give me the car tonight?"], reponse: "Will you be using the car tonight?" },
    { type: "dictee", audio: "This time tomorrow, I'll be flying.", traduction: "Demain à la même heure, je serai dans l'avion.", reponses: ["This time tomorrow, I'll be flying. / This time tomorrow, I will be flying."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il sera forcément en retard. »", options: ["He's bound to be late.", "He's about late.", "He's due late."], reponse: "He's bound to be late." },
    { type: "ecoute", audio: "I was about to call you.", traduction: "J'étais sur le point de t'appeler.", options: ["I was about to call you.", "The plane is due to land soon.", "Where will you be in two years' time?"], reponse: "I was about to call you." },
    { type: "trous", question: "I'll be waiting when you ___ (arrive).", indice: "arriveras", reponses: ["arrive"] },
    { type: "ordre", question: "Il sera forcément en retard.", mots: ["He's", "bound", "to", "be", "late."], reponses: ["He's bound to be late."] },
    { type: "dictee", audio: "Where will you be in two years' time?", traduction: "Où seras-tu dans deux ans ?", reponses: ["Where will you be in two years' time?"] },
  ],
});

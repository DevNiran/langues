Cours.lecon("anglais", {
  id: "a2-u08-l03",
  titre: "Les verbes à particule (2)",
  objectifs: ["Ajouter huit verbes à particule", "Parler du quotidien et des relations", "Deviner grâce à la particule"],
  vocabulaire: [
    { id: "en.get-on-with", en: "get on with", fr: "s'entendre avec", note: "Aux États-Unis : get along with.", exemple: { en: "I get on with my neighbours.", fr: "Je m'entends bien avec mes voisins." } },
    { id: "en.look-after", en: "look after", fr: "s'occuper de", exemple: { en: "She looks after her grandmother.", fr: "Elle s'occupe de sa grand-mère." } },
    { id: "en.grow-up", en: "grow up", fr: "grandir", exemple: { en: "I grew up in a village.", fr: "J'ai grandi dans un village." } },
    { id: "en.run-out-of", en: "run out of", fr: "être à court de", exemple: { en: "We've run out of milk.", fr: "Nous n'avons plus de lait." } },
    { id: "en.put-off", en: "put off", fr: "reporter", exemple: { en: "They put off the meeting.", fr: "Ils ont reporté la réunion." } },
    { id: "en.look-forward-to", en: "look forward to", fr: "avoir hâte de", note: "+ verbe en -ing.", exemple: { en: "I'm looking forward to seeing you.", fr: "J'ai hâte de te voir." } },
    { id: "en.fill-in", en: "fill in", fr: "remplir (un formulaire)", exemple: { en: "Please fill in this form.", fr: "Veuillez remplir ce formulaire." } },
    { id: "en.break-down", en: "break down", fr: "tomber en panne", exemple: { en: "My car broke down yesterday.", fr: "Ma voiture est tombée en panne hier." } },
  ],
  grammaire: `## Ce que suggère la particule
| Particule | Idée | Exemples |
|---|---|---|
| up | vers le haut, jusqu'au bout | *grow up*, *eat up*, *wake up* |
| down | vers le bas, arrêt | *sit down*, *break down*, *slow down* |
| out | dehors, épuisement | *go out*, *run out* |
| back | retour | *come back*, *give back* |
| on | continuer | *carry on*, *go on* |

Ce n'est qu'un indice : beaucoup se retiennent par cœur.

## Look forward to + -ing
Ici, *to* est une préposition : *I look forward to **hearing** from you.* C'est la formule de fin des e-mails.`,
  exercices: [
    { type: "trous", question: "I grew ___ in a village.", indice: "grandir", reponses: ["up"] },
    { type: "paires", paires: [["get on with", "s'entendre avec"], ["look after", "s'occuper de"], ["grow up", "grandir"], ["run out of", "être à court de"], ["put off", "reporter"]] },
    { type: "trous", question: "We've run ___ of milk.", indice: "être à court", reponses: ["out"] },
    { type: "ordre", question: "Je m'entends bien avec mes voisins.", mots: ["I", "get", "on", "with", "my", "neighbours."], reponses: ["I get on with my neighbours."] },
    { type: "trous", question: "I'm looking forward to ___ (see) you.", indice: "voir", reponses: ["seeing"] },
    { type: "dictee", audio: "She looks after her grandmother.", traduction: "Elle s'occupe de sa grand-mère.", reponses: ["She looks after her grandmother."] },
    { type: "traduction", sens: "fr-en", question: "Ma voiture est tombée en panne.", reponses: ["My car broke down. / My car has broken down."] },
    { type: "ecoute", audio: "I grew up in a village.", traduction: "J'ai grandi dans un village.", options: ["I grew up in a village.", "We've run out of milk.", "They put off the meeting."], reponse: "I grew up in a village." },
    { type: "traduction", sens: "fr-en", question: "Elle s'occupe de ses enfants.", reponses: ["She looks after her children. / She takes care of her children. / She looks after her kids."] },
    { type: "ordre", question: "Ma voiture est tombée en panne hier.", mots: ["My", "car", "broke", "down", "yesterday."], reponses: ["My car broke down yesterday."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je m'entends bien avec lui. »", options: ["I get on well with him.", "I get up well with him.", "I hear me well with him."], reponse: "I get on well with him." },
    { type: "dictee", audio: "Please fill in this form.", traduction: "Veuillez remplir ce formulaire.", reponses: ["Please fill in this form."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« put off »", options: ["reporter", "éteindre", "enlever"], reponse: "reporter" },
  ],
});

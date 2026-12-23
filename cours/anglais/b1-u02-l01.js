Cours.lecon("anglais", {
  id: "b1-u02-l01",
  titre: "Used to et would : les habitudes d'autrefois",
  objectifs: ["Parler d'une habitude qui n'existe plus", "Distinguer used to et would", "Dire « ne… plus »"],
  vocabulaire: [
    { id: "en.used-to", en: "used to", fr: "avait l'habitude de / (imparfait)", exemple: { en: "I used to smoke.", fr: "Avant, je fumais." } },
    { id: "en.didn-t-use-to", en: "didn't use to", fr: "ne… pas (autrefois)", note: "Sans d : use to.", exemple: { en: "She didn't use to like fish.", fr: "Avant, elle n'aimait pas le poisson." } },
    { id: "en.childhood", en: "childhood", fr: "enfance", exemple: { en: "I had a happy childhood.", fr: "J'ai eu une enfance heureuse." } },
    { id: "en.would", en: "would", fr: "(habitude passée)", exemple: { en: "Every summer, we would go camping.", fr: "Chaque été, nous allions camper." } },
    { id: "en.no-longer", en: "no longer", fr: "ne… plus", exemple: { en: "He no longer works here.", fr: "Il ne travaille plus ici." } },
    { id: "en.in-those-days", en: "in those days", fr: "à cette époque", exemple: { en: "In those days, nobody had a phone.", fr: "À cette époque, personne n'avait de téléphone." } },
  ],
  grammaire: `## Used to + verbe : c'était vrai, ça ne l'est plus
| + | − | ? |
|---|---|---|
| *I used to play* | *I didn't use to play* | *Did you use to play?* |

Avec *did*, le *-d* disparaît : *use to*.

## Would : actions répétées seulement
- *Every Sunday, my grandfather **would** tell us stories.* ✔
- État : *I **used to** live in Lyon.* — « would live » serait faux ici.

## Et l'imparfait français ?
| Français | Anglais |
|---|---|
| Je **fumais** (avant) | *I **used to** smoke* |
| Je **dormais** quand… | *I **was** sleep**ing** when…* |
| J'**étais** fatigué | *I **was** tired* |

## Ne… plus
*He **no longer** smokes.* = *He doesn't smoke **anymore**.*`,
  exercices: [
    { type: "trous", question: "I ___ to smoke, but I stopped.", indice: "avant", reponses: ["used"] },
    { type: "paires", paires: [["used to", "avait l'habitude de / (imparfait)"], ["didn't use to", "ne… pas (autrefois)"], ["childhood", "enfance"], ["would", "(habitude passée)"], ["no longer", "ne… plus"]] },
    { type: "trous", question: "He doesn't work here ___.", indice: "plus", reponses: ["anymore / any more / any longer"] },
    { type: "ordre", question: "Avant, je fumais.", mots: ["I", "used", "to", "smoke."], reponses: ["I used to smoke."] },
    { type: "traduction", sens: "fr-en", question: "Avant, j'habitais à Lyon.", reponses: ["I used to live in Lyon."] },
    { type: "dictee", audio: "She didn't use to like fish.", traduction: "Avant, elle n'aimait pas le poisson.", reponses: ["She didn't use to like fish. / She did not use to like fish."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle phrase est impossible avec would ?", options: ["I would have a dog as a child. (possession)", "We would go fishing.", "She would sing to us."], reponse: "I would have a dog as a child. (possession)" },
    { type: "ecoute", audio: "I had a happy childhood.", traduction: "J'ai eu une enfance heureuse.", options: ["I had a happy childhood.", "Every summer, we would go camping.", "He no longer works here."], reponse: "I had a happy childhood." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Est-ce que tu jouais au foot, avant ? »", options: ["Did you use to play football?", "Did you used to playing football?", "Used you play football?"], reponse: "Did you use to play football?" },
    { type: "ordre", question: "À cette époque, personne n'avait de téléphone.", mots: ["In", "those", "days,", "nobody", "had", "a", "phone."], reponses: ["In those days, nobody had a phone."] },
    { type: "dictee", audio: "He no longer works here.", traduction: "Il ne travaille plus ici.", reponses: ["He no longer works here."] },
  ],
});

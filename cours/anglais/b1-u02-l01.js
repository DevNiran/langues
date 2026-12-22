Cours.lecon("anglais", {
  id: "b1-u02-l01",
  titre: "Used to et would : les habitudes d'autrefois",
  objectifs: ["Parler d'une habitude qui n'existe plus", "Distinguer used to et would", "Ne pas confondre avec be used to"],
  vocabulaire: [
    { id: "en.used-to", en: "used to", fr: "avait l'habitude de / (imparfait)", exemple: { en: "I used to smoke.", fr: "Avant, je fumais." } },
    { id: "en.didn-t-use-to", en: "didn't use to", fr: "ne… pas (autrefois)", note: "Sans d : use to.", exemple: { en: "She didn't use to like fish.", fr: "Avant, elle n'aimait pas le poisson." } },
    { id: "en.be-used-to", en: "be used to", fr: "être habitué à", exemple: { en: "I'm used to the noise.", fr: "Je suis habitué au bruit." } },
    { id: "en.get-used-to", en: "get used to", fr: "s'habituer à", exemple: { en: "You'll get used to it.", fr: "Tu t'y habitueras." } },
    { id: "en.childhood", en: "childhood", fr: "enfance", exemple: { en: "I had a happy childhood.", fr: "J'ai eu une enfance heureuse." } },
    { id: "en.would", en: "would", fr: "(habitude passée)", exemple: { en: "Every summer, we would go camping.", fr: "Chaque été, nous allions camper." } },
    { id: "en.no-longer", en: "no longer", fr: "ne… plus", exemple: { en: "He no longer works here.", fr: "Il ne travaille plus ici." } },
    { id: "en.in-those-days", en: "in those days", fr: "à cette époque", exemple: { en: "In those days, nobody had a phone.", fr: "À cette époque, personne n'avait de téléphone." } },
  ],
  grammaire: `## Used to + verbe : c'était vrai, ça ne l'est plus
| + | − | ? |
|---|---|---|
| *I used to play* | *I didn't use to play* | *Did you use to play?* |

## Would : actions répétées seulement
- *Every Sunday, my grandfather **would** tell us stories.* ✔
- État : *I **used to** live in Lyon.* — « would live » serait faux ici.

## Trois formes à ne pas mélanger
| Forme | Sens |
|---|---|
| *I **used to** drive.* | Avant, je conduisais. |
| *I**'m used to driving**.* | J'ai l'habitude de conduire. |
| *I**'m getting used to driving**.* | Je m'y habitue. |

Avec *be / get used to*, *to* est une préposition : verbe en **-ing**.

## Ne… plus
*He **no longer** smokes.* = *He doesn't smoke **anymore**.*`,
  exercices: [
    { type: "trous", question: "I ___ to smoke, but I stopped.", indice: "avant", reponses: ["used"] },
    { type: "paires", paires: [["used to", "avait l'habitude de / (imparfait)"], ["didn't use to", "ne… pas (autrefois)"], ["be used to", "être habitué à"], ["get used to", "s'habituer à"], ["childhood", "enfance"]] },
    { type: "trous", question: "She's used to ___ (get up) early.", indice: "se lever", reponses: ["getting up"] },
    { type: "ordre", question: "Avant, je fumais.", mots: ["I", "used", "to", "smoke."], reponses: ["I used to smoke."] },
    { type: "trous", question: "He doesn't work here ___.", indice: "plus", reponses: ["anymore / any more / any longer"] },
    { type: "dictee", audio: "She didn't use to like fish.", traduction: "Avant, elle n'aimait pas le poisson.", reponses: ["She didn't use to like fish. / She did not use to like fish."] },
    { type: "traduction", sens: "fr-en", question: "Avant, j'habitais à Lyon.", reponses: ["I used to live in Lyon."] },
    { type: "ecoute", audio: "I'm used to the noise.", traduction: "Je suis habitué au bruit.", options: ["I'm used to the noise.", "You'll get used to it.", "I had a happy childhood."], reponse: "I'm used to the noise." },
    { type: "traduction", sens: "fr-en", question: "Tu t'y habitueras.", reponses: ["You'll get used to it. / You will get used to it."] },
    { type: "ordre", question: "À cette époque, personne n'avait de téléphone.", mots: ["In", "those", "days,", "nobody", "had", "a", "phone."], reponses: ["In those days, nobody had a phone."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai l'habitude de travailler la nuit. »", options: ["I'm used to working at night.", "I used to work at night.", "I'm used to work at night."], reponse: "I'm used to working at night." },
    { type: "dictee", audio: "He no longer works here.", traduction: "Il ne travaille plus ici.", reponses: ["He no longer works here."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle phrase est impossible avec would ?", options: ["I would have a dog as a child. (possession)", "We would go fishing.", "She would sing to us."], reponse: "I would have a dog as a child. (possession)" },
  ],
});

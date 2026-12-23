Cours.lecon("anglais", {
  id: "a2-u07-l06",
  titre: "Myself, each other : traduire « se »",
  objectifs: ["Employer myself, yourself, himself", "Dire « l'un l'autre »", "Savoir quand ne rien mettre"],
  vocabulaire: [
    { id: "en.myself", en: "myself", fr: "moi-même / me", exemple: { en: "I made it myself.", fr: "Je l'ai fait moi-même." } },
    { id: "en.yourself", en: "yourself", fr: "toi-même / vous-même / te", exemple: { en: "Did you hurt yourself?", fr: "Tu t'es fait mal ?" } },
    { id: "en.himself", en: "himself", fr: "lui-même / se", exemple: { en: "He cut himself with a knife.", fr: "Il s'est coupé avec un couteau." } },
    { id: "en.each-other", en: "each other", fr: "l'un l'autre / se", exemple: { en: "They love each other.", fr: "Ils s'aiment." } },
    { id: "en.enjoy-yourself", en: "enjoy yourself", fr: "s'amuser", exemple: { en: "Enjoy yourself at the party!", fr: "Amuse-toi bien à la fête !" } },
    { id: "en.by-myself", en: "by myself", fr: "tout seul", note: "= on my own.", exemple: { en: "I live by myself.", fr: "Je vis tout seul." } },
    { id: "en.help-yourself", en: "help yourself", fr: "se servir", exemple: { en: "Help yourself to some cake.", fr: "Sers-toi, prends du gâteau." } },
  ],
  grammaire: `## Trois traductions de « se »
| Sens | Anglais | Exemple |
|---|---|---|
| à soi-même | *-self, -selves* | *He cut **himself**.* |
| l'un l'autre | *each other* | *They love **each other**.* |
| habitude, routine | **rien** | *I get up, I wash.* |

*They looked at **themselves*** (chacun dans le miroir) n'est pas *They looked at **each other*** (l'un l'autre).

## Les formes
| Singulier | Pluriel |
|---|---|
| *myself* | *ourselves* |
| *yourself* | *yourselves* |
| *himself, herself, itself* | *themselves* |

## Moi-même, pour insister
*I made it **myself**.* — Je l'ai fait moi-même. *by myself* : tout seul.

## Sans rien en anglais
*wake up* (se réveiller), *get dressed* (s'habiller), *relax* (se détendre), *feel* (se sentir), *remember* (se souvenir), *meet* (se rencontrer), *worry* (s'inquiéter)`,
  exercices: [
    { type: "trous", question: "I made it ___.", indice: "moi-même", reponses: ["myself"] },
    { type: "paires", paires: [["myself", "moi-même / me"], ["yourself", "toi-même / vous-même / te"], ["himself", "lui-même / se"], ["each other", "l'un l'autre / se"], ["enjoy yourself", "s'amuser"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ils s'aiment. »", options: ["They love each other.", "They love themselves each.", "They love them."], reponse: "They love each other." },
    { type: "ordre", question: "Je l'ai fait moi-même.", mots: ["I", "made", "it", "myself."], reponses: ["I made it myself."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je me lève tôt. »", options: ["I get up early.", "I get myself up early.", "I get me up early."], reponse: "I get up early." },
    { type: "dictee", audio: "Did you hurt yourself?", traduction: "Tu t'es fait mal ?", reponses: ["Did you hurt yourself?"] },
    { type: "trous", question: "She hurt ___.", indice: "se (elle)", reponses: ["herself"] },
    { type: "ecoute", audio: "He cut himself with a knife.", traduction: "Il s'est coupé avec un couteau.", options: ["He cut himself with a knife.", "They love each other.", "Enjoy yourself at the party!"], reponse: "He cut himself with a knife." },
    { type: "traduction", sens: "fr-en", question: "Je vis tout seul.", reponses: ["I live by myself. / I live alone. / I live on my own."] },
    { type: "ordre", question: "Sers-toi, prends du gâteau.", mots: ["Help", "yourself", "to", "some", "cake."], reponses: ["Help yourself to some cake."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Servez-vous ! »", options: ["Help yourself!", "Serve you!", "Help you!"], reponse: "Help yourself!" },
    { type: "dictee", audio: "I live by myself.", traduction: "Je vis tout seul.", reponses: ["I live by myself."] },
  ],
});

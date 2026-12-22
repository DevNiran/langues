Cours.lecon("anglais", {
  id: "a1-u09-l03",
  titre: "Me, him, her, us, them",
  objectifs: ["Remplacer un nom par un pronom complément", "Placer ce pronom après le verbe", "Ne plus confondre he et him"],
  vocabulaire: [
    { id: "en.me", en: "me", fr: "me / moi", exemple: { en: "Can you call me?", fr: "Peux-tu m'appeler ?" } },
    { id: "en.him", en: "him", fr: "le / lui (homme)", exemple: { en: "I know him well.", fr: "Je le connais bien." } },
    { id: "en.her-a1-u09-l03", en: "her", fr: "la / lui (femme)", exemple: { en: "I see her every day.", fr: "Je la vois tous les jours." } },
    { id: "en.it", en: "it", fr: "le / la (chose)", exemple: { en: "I like it a lot.", fr: "Je l'aime beaucoup." } },
    { id: "en.us", en: "us", fr: "nous", exemple: { en: "Come with us!", fr: "Viens avec nous !" } },
    { id: "en.them", en: "them", fr: "les / leur", exemple: { en: "I don't know them.", fr: "Je ne les connais pas." } },
    { id: "en.call", en: "call", fr: "appeler", exemple: { en: "I call them every Sunday.", fr: "Je les appelle tous les dimanches." } },
    { id: "en.wait-for", en: "wait for", fr: "attendre", note: "Toujours for : wait for someone.", exemple: { en: "Please wait for me.", fr: "Attends-moi, s'il te plaît." } },
  ],
  grammaire: `## Sujet ou complément
| Sujet | Complément |
|---|---|
| *I* | *me* |
| *you* | *you* |
| *he* | *him* |
| *she* | *her* |
| *it* | *it* |
| *we* | *us* |
| *they* | *them* |

## Toujours après le verbe
Le français dit « je **la** vois » ; l'anglais dit *I see **her***.

## Aussi après une préposition
*with me*, *for him*, *to them*, *look at us*

## Un seul mot pour « le » et « lui »
- *I know him.* — Je **le** connais.
- *I give him a book.* — Je **lui** donne un livre.

*Them* sert aux personnes **et** aux choses.`,
  exercices: [
    { type: "trous", question: "I know Anna. I see ___ every day.", indice: "la", reponses: ["her"] },
    { type: "paires", paires: [["me", "me / moi"], ["him", "le / lui (homme)"], ["her", "la / lui (femme)"], ["it", "le / la (chose)"], ["us", "nous"]] },
    { type: "trous", question: "Where are my keys? I can't find ___.", indice: "les", reponses: ["them"] },
    { type: "ordre", question: "Peux-tu m'appeler ?", mots: ["Can", "you", "call", "me?"], reponses: ["Can you call me?"] },
    { type: "trous", question: "Come with ___! (toi et moi)", indice: "nous", reponses: ["us"] },
    { type: "dictee", audio: "I know him well.", traduction: "Je le connais bien.", reponses: ["I know him well."] },
    { type: "traduction", sens: "fr-en", question: "Je le connais. (un homme)", reponses: ["I know him."] },
    { type: "ecoute", audio: "I see her every day.", traduction: "Je la vois tous les jours.", options: ["I see her every day.", "I like it a lot.", "I don't know them."], reponse: "I see her every day." },
    { type: "traduction", sens: "fr-en", question: "Attends-moi !", reponses: ["Wait for me!"] },
    { type: "ordre", question: "Attends-moi, s'il te plaît.", mots: ["Please", "wait", "for", "me."], reponses: ["Please wait for me."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je les appelle. »", options: ["I call them.", "I them call.", "I call they."], reponse: "I call them.", explication: "Le pronom suit le verbe." },
    { type: "dictee", audio: "I call them every Sunday.", traduction: "Je les appelle tous les dimanches.", reponses: ["I call them every Sunday."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je l'aime beaucoup. » (un film)", options: ["I like it a lot.", "I like him a lot.", "I it like a lot."], reponse: "I like it a lot." },
  ],
});

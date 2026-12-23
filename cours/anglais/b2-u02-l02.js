Cours.lecon("anglais", {
  id: "b2-u02-l02",
  titre: "I wish, if only : souhaits et regrets",
  objectifs: ["Exprimer un souhait irréel", "Exprimer un regret", "Se plaindre d'une habitude agaçante"],
  vocabulaire: [
    { id: "en.i-wish-i-had", en: "I wish I had", fr: "j'aimerais avoir", exemple: { en: "I wish I had more time.", fr: "J'aimerais avoir plus de temps." } },
    { id: "en.i-wish-i-hadn-t", en: "I wish I hadn't", fr: "je regrette d'avoir", exemple: { en: "I wish I hadn't said that.", fr: "Je regrette d'avoir dit ça." } },
    { id: "en.if-only", en: "if only", fr: "si seulement", exemple: { en: "If only I could sing!", fr: "Si seulement je savais chanter !" } },
    { id: "en.annoying", en: "annoying", fr: "agaçant", exemple: { en: "It's annoying when he does that.", fr: "C'est agaçant quand il fait ça." } },
    { id: "en.on-purpose", en: "on purpose", fr: "exprès", exemple: { en: "I didn't do it on purpose.", fr: "Je ne l'ai pas fait exprès." } },
    { id: "en.i-wish-you-would", en: "I wish you would", fr: "j'aimerais que tu", exemple: { en: "I wish you would listen to me.", fr: "J'aimerais que tu m'écoutes." } },
  ],
  grammaire: `## Wish + un cran dans le passé
| Je regrette… | Forme | Exemple |
|---|---|---|
| le présent | prétérit | *I wish I **spoke** Italian.* |
| le passé | had + participe | *I wish I **had listened**.* |
| ce que fait l'autre | would | *I wish you **would stop** shouting!* |

*If only* s'emploie pareil, en plus intense.

## Would : jamais pour soi
« I wish I would » est faux : *I wish I **could** sing.*

## Wish ou hope ?
- *I **hope** you pass.* — C'est possible, je l'espère.
- *I **wish** I were taller.* — C'est irréel.

## Wish + nom : un vœu
*I **wish** you a happy birthday!* — *Best **wishes***`,
  exercices: [
    { type: "trous", question: "I wish I ___ (have) more time. (maintenant)", indice: "avoir", reponses: ["had"] },
    { type: "paires", paires: [["I wish I had", "j'aimerais avoir"], ["I wish I hadn't", "je regrette d'avoir"], ["if only", "si seulement"], ["annoying", "agaçant"], ["on purpose", "exprès"]] },
    { type: "trous", question: "I wish I ___ said that yesterday. (regret)", indice: "ne pas avoir", reponses: ["hadn't"] },
    { type: "ordre", question: "J'aimerais avoir plus de temps.", mots: ["I", "wish", "I", "had", "more", "time."], reponses: ["I wish I had more time."] },
    { type: "trous", question: "I ___ you pass your exam!", indice: "espère", reponses: ["hope"] },
    { type: "dictee", audio: "I wish I hadn't said that.", traduction: "Je regrette d'avoir dit ça.", reponses: ["I wish I hadn't said that. / I wish I had not said that."] },
    { type: "traduction", sens: "fr-en", question: "J'aimerais parler italien.", reponses: ["I wish I spoke Italian. / I wish I could speak Italian."] },
    { type: "ecoute", audio: "If only I could sing!", traduction: "Si seulement je savais chanter !", options: ["If only I could sing!", "It's annoying when he does that.", "I didn't do it on purpose."], reponse: "If only I could sing!" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous regrettez hier :", options: ["I wish I had listened.", "I wish I listened.", "I hope I listened tomorrow."], reponse: "I wish I had listened." },
    { type: "ordre", question: "J'aimerais que tu m'écoutes.", mots: ["I", "wish", "you", "would", "listen", "to", "me."], reponses: ["I wish you would listen to me."] },
    { type: "dictee", audio: "I didn't do it on purpose.", traduction: "Je ne l'ai pas fait exprès.", reponses: ["I didn't do it on purpose. / I did not do it on purpose."] },
  ],
});

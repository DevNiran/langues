Cours.lecon("anglais", {
  id: "b2-u02-l02",
  titre: "I wish, if only : regrets et souhaits",
  objectifs: ["Exprimer un souhait irréel", "Exprimer un regret", "Se plaindre d'une habitude agaçante"],
  vocabulaire: [
    { id: "en.i-wish-i-had", en: "I wish I had", fr: "j'aimerais avoir", exemple: { en: "I wish I had more time.", fr: "J'aimerais avoir plus de temps." } },
    { id: "en.i-wish-i-hadn-t", en: "I wish I hadn't", fr: "je regrette d'avoir", exemple: { en: "I wish I hadn't said that.", fr: "Je regrette d'avoir dit ça." } },
    { id: "en.if-only", en: "if only", fr: "si seulement", exemple: { en: "If only I could sing!", fr: "Si seulement je savais chanter !" } },
    { id: "en.it-s-time", en: "it's time", fr: "il est temps que", note: "Suivi du prétérit.", exemple: { en: "It's time we left.", fr: "Il est temps que nous partions." } },
    { id: "en.i-d-rather", en: "I'd rather", fr: "je préférerais", exemple: { en: "I'd rather stay at home.", fr: "Je préférerais rester à la maison." } },
    { id: "en.mind-b2-u02-l02", en: "mind", fr: "voir un inconvénient à", exemple: { en: "Would you mind closing the door?", fr: "Cela vous dérangerait-il de fermer la porte ?" } },
    { id: "en.annoying", en: "annoying", fr: "agaçant", exemple: { en: "It's annoying when he does that.", fr: "C'est agaçant quand il fait ça." } },
    { id: "en.on-purpose", en: "on purpose", fr: "exprès", exemple: { en: "I didn't do it on purpose.", fr: "Je ne l'ai pas fait exprès." } },
  ],
  grammaire: `## Wish + un cran dans le passé
| Je regrette… | Forme | Exemple |
|---|---|---|
| le présent | prétérit | *I wish I **spoke** Italian.* |
| le passé | had + participe | *I wish I **had listened**.* |
| ce que fait l'autre | would | *I wish you **would stop** shouting!* |

*If only* s'emploie pareil, en plus intense.

## Wish ou hope ?
- *I **hope** you pass.* — C'est possible, je l'espère.
- *I **wish** I were taller.* — C'est irréel.

## Would rather
- *I'd rather **go**.* — base verbale pour soi
- *I'd rather you **went**.* — prétérit pour quelqu'un d'autre

## It's time
*It's time you **went** to bed.* — Il est temps que tu ailles au lit. Un prétérit de forme, mais un sens présent.`,
  exercices: [
    { type: "trous", question: "I wish I ___ (have) more time. (maintenant)", indice: "avoir", reponses: ["had"] },
    { type: "paires", paires: [["I wish I had", "j'aimerais avoir"], ["I wish I hadn't", "je regrette d'avoir"], ["if only", "si seulement"], ["it's time", "il est temps que"], ["I'd rather", "je préférerais"]] },
    { type: "trous", question: "I wish I ___ said that yesterday. (regret)", indice: "ne pas avoir", reponses: ["hadn't / had not"] },
    { type: "ordre", question: "J'aimerais avoir plus de temps.", mots: ["I", "wish", "I", "had", "more", "time."], reponses: ["I wish I had more time."] },
    { type: "trous", question: "I ___ you pass your exam!", indice: "espère", reponses: ["hope"] },
    { type: "dictee", audio: "I wish I hadn't said that.", traduction: "Je regrette d'avoir dit ça.", reponses: ["I wish I hadn't said that. / I wish I had not said that."] },
    { type: "traduction", sens: "fr-en", question: "J'aimerais parler italien.", reponses: ["I wish I spoke Italian. / I wish I could speak Italian."] },
    { type: "ecoute", audio: "If only I could sing!", traduction: "Si seulement je savais chanter !", options: ["If only I could sing!", "It's time we left.", "I'd rather stay at home."], reponse: "If only I could sing!" },
    { type: "traduction", sens: "fr-en", question: "Je préférerais rester à la maison.", reponses: ["I'd rather stay at home. / I would rather stay at home. / I'd rather stay home. / I'd prefer to stay at home."] },
    { type: "ordre", question: "Je ne l'ai pas fait exprès.", mots: ["I", "didn't", "do", "it", "on", "purpose."], reponses: ["I didn't do it on purpose."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il est temps que nous partions. »", options: ["It's time we left.", "It's time that we will leave.", "It's time we are leaving us."], reponse: "It's time we left." },
    { type: "dictee", audio: "It's annoying when he does that.", traduction: "C'est agaçant quand il fait ça.", reponses: ["It's annoying when he does that. / It is annoying when he does that."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous regrettez hier :", options: ["I wish I had listened.", "I wish I listened.", "I hope I listened tomorrow."], reponse: "I wish I had listened." },
  ],
});

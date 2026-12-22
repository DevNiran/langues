Cours.lecon("allemand", {
  id: "a2-u04-l02",
  titre: "Wenn et ob",
  objectifs: ["Exprimer une condition", "Rapporter une question", "Distinguer wenn et ob"],
  vocabulaire: [
    { id: "de.wenn", en: "wenn", fr: "si (condition) / quand", exemple: { en: "Wenn es regnet, lese ich.", fr: "Quand il pleut, je lis." } },
    { id: "de.ob", en: "ob", fr: "si (question)", exemple: { en: "Ich weiß nicht, ob er kommt.", fr: "Je ne sais pas s'il vient." } },
    { id: "de.fragen", en: "fragen", fr: "demander", exemple: { en: "Frag ihn, ob er Zeit hat.", fr: "Demande-lui s'il a le temps." } },
    { id: "de.wissen", en: "wissen", fr: "savoir", exemple: { en: "Weißt du, wo sie wohnt?", fr: "Sais-tu où elle habite ?" } },
    { id: "de.bevor", en: "bevor", fr: "avant que / avant de", exemple: { en: "Ruf an, bevor du kommst.", fr: "Appelle avant de venir." } },
    { id: "de.sicher", en: "sicher", fr: "sûr", exemple: { en: "Bist du sicher, dass es stimmt?", fr: "Es-tu sûr que c'est juste ?" } },
  ],
  grammaire: `## Deux « si »
| Mot | Sens | Test |
|---|---|---|
| **wenn** | condition, « quand » | « à condition que » |
| **ob** | question, doute | « si oui ou non » |

- *Ich komme, **wenn** ich Zeit habe.* — Je viens si j'ai le temps.
- *Ich weiß nicht, **ob** ich Zeit habe.* — Je ne sais pas si j'ai le temps.

## La question indirecte
Le mot en w- sert de conjonction, verbe **à la fin** : *Weißt du, **wann** der Zug **kommt**?*

## Wissen
*ich weiß, du weißt, er weiß, wir wissen, ihr wisst, sie wissen*

*wissen* = savoir un fait ; *kennen* = connaître ; *können* = savoir faire`,
  exercices: [
    { type: "trous", question: "Ich weiß nicht, ___ er kommt.", indice: "si", reponses: ["ob"] },
    { type: "paires", paires: [["wenn", "si (condition) / quand"], ["ob", "si (question)"], ["fragen", "demander"], ["wissen", "savoir"], ["bevor", "avant que / avant de"]] },
    { type: "trous", question: "___ ich Zeit habe, komme ich.", indice: "si", reponses: ["Wenn"] },
    { type: "ordre", question: "Quand il pleut, je lis.", mots: ["Wenn", "es", "regnet,", "lese", "ich."], reponses: ["Wenn es regnet, lese ich."] },
    { type: "traduction", sens: "fr-en", question: "Sais-tu où elle habite ?", reponses: ["Weißt du, wo sie wohnt?"] },
    { type: "dictee", audio: "Ich weiß nicht, ob er kommt.", traduction: "Je ne sais pas s'il vient.", reponses: ["Ich weiß nicht, ob er kommt."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je connais Paul. »", options: ["Ich kenne Paul.", "Ich weiß Paul.", "Ich kann Paul."], reponse: "Ich kenne Paul." },
    { type: "ecoute", audio: "Frag ihn, ob er Zeit hat.", traduction: "Demande-lui s'il a le temps.", options: ["Frag ihn, ob er Zeit hat.", "Weißt du, wo sie wohnt?", "Ruf an, bevor du kommst."], reponse: "Frag ihn, ob er Zeit hat." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Weißt du, wann… »", options: ["der Zug kommt", "kommt der Zug", "der kommt Zug"], reponse: "der Zug kommt" },
    { type: "ordre", question: "Es-tu sûr que c'est juste ?", mots: ["Bist", "du", "sicher,", "dass", "es", "stimmt?"], reponses: ["Bist du sicher, dass es stimmt?"] },
    { type: "dictee", audio: "Ruf an, bevor du kommst.", traduction: "Appelle avant de venir.", reponses: ["Ruf an, bevor du kommst."] },
  ],
});

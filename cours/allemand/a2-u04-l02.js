Cours.lecon("allemand", {
  id: "a2-u04-l02",
  titre: "Wenn ou ob ? : les deux « si »",
  objectifs: ["Exprimer une condition", "Rapporter une question", "Ne plus confondre les deux"],
  vocabulaire: [
    { id: "de.wenn", en: "wenn", fr: "si (condition) / quand", exemple: { en: "Wenn es regnet, lese ich.", fr: "Quand il pleut, je lis." } },
    { id: "de.ob", en: "ob", fr: "si (question)", exemple: { en: "Ich weiß nicht, ob er kommt.", fr: "Je ne sais pas s'il vient." } },
    { id: "de.fragen", en: "fragen", fr: "demander", exemple: { en: "Frag ihn, ob er Zeit hat.", fr: "Demande-lui s'il a le temps." } },
    { id: "de.bevor", en: "bevor", fr: "avant que / avant de", exemple: { en: "Ruf an, bevor du kommst.", fr: "Appelle avant de venir." } },
    { id: "de.immer-wenn", en: "immer wenn", fr: "chaque fois que", exemple: { en: "Immer wenn ich koche, klingelt es.", fr: "Chaque fois que je cuisine, on sonne." } },
    { id: "de.das-wetter", en: "das Wetter", fr: "le temps (météo)", exemple: { en: "Wenn das Wetter gut ist, schwimmen wir.", fr: "S'il fait beau, nous nageons." } },
  ],
  grammaire: `## Deux « si »
| Mot | Sens | Test |
|---|---|---|
| **wenn** | condition, « quand » | « à condition que » |
| **ob** | question, doute | « si oui ou non » |

- *Ich komme, **wenn** ich Zeit habe.* — Je viens si j'ai le temps.
- *Ich weiß nicht, **ob** ich Zeit habe.* — Je ne sais pas si j'ai le temps.

## Le verbe à la fin, dans les deux cas
*Wenn du Hunger **hast**, **essen** wir.* : subordonnée en tête, le verbe principal suit la virgule.

## Dann, facultatif
*Wenn du Hunger hast, **dann** essen wir.* — alors on mange.

## Ob vient d'une question en oui / non
*Kommt er?* → *Ich weiß nicht, **ob** er kommt.*`,
  exercices: [
    { type: "trous", question: "Ich weiß nicht, ___ er kommt.", indice: "si", reponses: ["ob"] },
    { type: "paires", paires: [["wenn", "si (condition) / quand"], ["ob", "si (question)"], ["fragen", "demander"], ["bevor", "avant que / avant de"], ["immer wenn", "chaque fois que"]] },
    { type: "trous", question: "___ ich Zeit habe, komme ich.", indice: "si", reponses: ["Wenn"] },
    { type: "ordre", question: "Quand il pleut, je lis.", mots: ["Wenn", "es", "regnet,", "lese", "ich."], reponses: ["Wenn es regnet, lese ich."] },
    { type: "trous", question: "Frag ihn, ___ er Hunger hat.", indice: "si", reponses: ["ob"] },
    { type: "dictee", audio: "Ich weiß nicht, ob er kommt.", traduction: "Je ne sais pas s'il vient.", reponses: ["Ich weiß nicht, ob er kommt."] },
    { type: "traduction", sens: "fr-en", question: "Je viens si j'ai le temps.", reponses: ["Ich komme, wenn ich Zeit habe. / Wenn ich Zeit habe, komme ich."] },
    { type: "ecoute", audio: "Frag ihn, ob er Zeit hat.", traduction: "Demande-lui s'il a le temps.", options: ["Frag ihn, ob er Zeit hat.", "Ruf an, bevor du kommst.", "Immer wenn ich koche, klingelt es."], reponse: "Frag ihn, ob er Zeit hat." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Wenn es regnet, … »", options: ["lese ich", "ich lese", "ich gelesen"], reponse: "lese ich" },
    { type: "ordre", question: "S'il fait beau, nous nageons.", mots: ["Wenn", "das", "Wetter", "gut", "ist,", "schwimmen", "wir."], reponses: ["Wenn das Wetter gut ist, schwimmen wir."] },
    { type: "dictee", audio: "Immer wenn ich koche, klingelt es.", traduction: "Chaque fois que je cuisine, on sonne.", reponses: ["Immer wenn ich koche, klingelt es."] },
  ],
});

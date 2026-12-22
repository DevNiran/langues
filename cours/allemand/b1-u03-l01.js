Cours.lecon("allemand", {
  id: "b1-u03-l01",
  titre: "Les subordonnées",
  objectifs: ["Relier deux idées", "Choisir als ou wenn", "Exprimer but et concession"],
  vocabulaire: [
    { id: "de.obwohl", en: "obwohl", fr: "bien que", exemple: { en: "Obwohl es regnet, gehe ich raus.", fr: "Bien qu'il pleuve, je sors." } },
    { id: "de.damit", en: "damit", fr: "pour que", exemple: { en: "Ich helfe dir, damit du fertig wirst.", fr: "Je t'aide pour que tu finisses." } },
    { id: "de.als", en: "als", fr: "quand (une fois, passé)", exemple: { en: "Als ich jung war, lebte ich hier.", fr: "Quand j'étais jeune, je vivais ici." } },
    { id: "de.nachdem", en: "nachdem", fr: "après que", exemple: { en: "Nachdem er gegessen hatte, schlief er.", fr: "Après avoir mangé, il dormit." } },
    { id: "de.seit", en: "seit", fr: "depuis (que)", exemple: { en: "Seit ich hier wohne, bin ich glücklich.", fr: "Depuis que j'habite ici, je suis heureux." } },
    { id: "de.bis", en: "bis", fr: "jusqu'à (ce que)", exemple: { en: "Warte, bis ich zurückkomme.", fr: "Attends jusqu'à ce que je revienne." } },
  ],
  grammaire: `## Toutes renvoient le verbe à la fin
| Mot | Sens |
|---|---|
| *obwohl* | bien que |
| *damit* | pour que |
| *während* | pendant que |
| *bevor* | avant que |
| *nachdem* | après que |
| *sobald* | dès que |
| *falls* | au cas où |

## Trois « quand »
| Mot | Emploi |
|---|---|
| **als** | un seul moment du **passé** : *Als ich zehn war…* |
| **wenn** | présent, futur, répétition : *Wenn ich Zeit habe…* |
| **wann** | question : *Wann kommst du?* |

## Nachdem recule d'un temps
*Nachdem ich gegessen **habe**, **gehe** ich.* / *Nachdem ich gegessen **hatte**, **ging** ich.*`,
  exercices: [
    { type: "trous", question: "___ ich zehn war, wohnte ich in Bonn.", indice: "quand", reponses: ["Als"] },
    { type: "paires", paires: [["obwohl", "bien que"], ["damit", "pour que"], ["als", "quand (une fois, passé)"], ["nachdem", "après que"], ["seit", "depuis (que)"]] },
    { type: "trous", question: "___ es regnet, gehe ich raus.", indice: "bien que", reponses: ["Obwohl"] },
    { type: "ordre", question: "Bien qu'il pleuve, je sors.", mots: ["Obwohl", "es", "regnet,", "gehe", "ich", "raus."], reponses: ["Obwohl es regnet, gehe ich raus."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ___ kommst du? »", options: ["Wann", "Wenn", "Als"], reponse: "Wann" },
    { type: "dictee", audio: "Ich helfe dir, damit du fertig wirst.", traduction: "Je t'aide pour que tu finisses.", reponses: ["Ich helfe dir, damit du fertig wirst."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je t'aide pour que tu finisses. »", options: ["Ich helfe dir, damit du fertig wirst.", "Ich helfe dir, damit du wirst fertig.", "Ich helfe dir, für du fertig wirst."], reponse: "Ich helfe dir, damit du fertig wirst." },
    { type: "ecoute", audio: "Als ich jung war, lebte ich hier.", traduction: "Quand j'étais jeune, je vivais ici.", options: ["Als ich jung war, lebte ich hier.", "Nachdem er gegessen hatte, schlief er.", "Seit ich hier wohne, bin ich glücklich."], reponse: "Als ich jung war, lebte ich hier." },
    { type: "traduction", sens: "fr-en", question: "Quand j'étais jeune, j'habitais ici.", reponses: ["Als ich jung war, wohnte ich hier. / Als ich jung war, lebte ich hier. / Als ich jung war, habe ich hier gewohnt."] },
    { type: "ordre", question: "Attends jusqu'à ce que je revienne.", mots: ["Warte,", "bis", "ich", "zurückkomme."], reponses: ["Warte, bis ich zurückkomme."] },
    { type: "dictee", audio: "Seit ich hier wohne, bin ich glücklich.", traduction: "Depuis que j'habite ici, je suis heureux.", reponses: ["Seit ich hier wohne, bin ich glücklich."] },
  ],
});

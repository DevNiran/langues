Cours.lecon("allemand", {
  id: "b1-u03-l01",
  titre: "Obwohl, damit, bis",
  objectifs: ["Exprimer la concession", "Exprimer le but", "Situer dans le temps"],
  vocabulaire: [
    { id: "de.obwohl", en: "obwohl", fr: "bien que", exemple: { en: "Obwohl es regnet, gehe ich raus.", fr: "Bien qu'il pleuve, je sors." } },
    { id: "de.damit", en: "damit", fr: "pour que", exemple: { en: "Ich helfe dir, damit du fertig wirst.", fr: "Je t'aide pour que tu finisses." } },
    { id: "de.seit", en: "seit", fr: "depuis (que)", exemple: { en: "Seit ich hier wohne, bin ich glücklich.", fr: "Depuis que j'habite ici, je suis heureux." } },
    { id: "de.bis", en: "bis", fr: "jusqu'à (ce que)", exemple: { en: "Warte, bis ich zurückkomme.", fr: "Attends jusqu'à ce que je revienne." } },
    { id: "de.sobald", en: "sobald", fr: "dès que", exemple: { en: "Ich rufe an, sobald ich da bin.", fr: "J'appelle dès que je suis là." } },
    { id: "de.falls", en: "falls", fr: "au cas où", exemple: { en: "Nimm einen Schirm, falls es regnet.", fr: "Prends un parapluie au cas où il pleuvrait." } },
  ],
  grammaire: `## Toutes renvoient le verbe à la fin
| Idée | Mot | Sens |
|---|---|---|
| concession | *obwohl* | bien que |
| but | *damit* | pour que |
| condition | *falls* | au cas où |
| temps | *während* | pendant que |
| | *bevor* | avant que |
| | *sobald* | dès que |
| | *seit, seitdem* | depuis que |
| | *bis* | jusqu'à ce que |

## Jamais de subjonctif
« bien qu'il **pleuve** » → *obwohl es **regnet***. L'indicatif partout : c'est plus simple qu'en français.

## Subordonnée d'abord : verbe, virgule, verbe
*Obwohl es **regnet, gehe** ich raus.* Deux verbes se touchent : bon signe !

## Depuis que : présent
*Seit ich hier **wohne**…* — comme en français.`,
  exercices: [
    { type: "trous", question: "___ es regnet, gehe ich raus.", indice: "bien que", reponses: ["Obwohl"] },
    { type: "paires", paires: [["obwohl", "bien que"], ["damit", "pour que"], ["seit", "depuis (que)"], ["bis", "jusqu'à (ce que)"], ["sobald", "dès que"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je t'aide pour que tu finisses. »", options: ["Ich helfe dir, damit du fertig wirst.", "Ich helfe dir, damit du wirst fertig.", "Ich helfe dir, für du fertig wirst."], reponse: "Ich helfe dir, damit du fertig wirst." },
    { type: "ordre", question: "Bien qu'il pleuve, je sors.", mots: ["Obwohl", "es", "regnet,", "gehe", "ich", "raus."], reponses: ["Obwohl es regnet, gehe ich raus."] },
    { type: "trous", question: "Warte, ___ ich zurückkomme.", indice: "jusqu'à ce que", reponses: ["bis"] },
    { type: "dictee", audio: "Ich helfe dir, damit du fertig wirst.", traduction: "Je t'aide pour que tu finisses.", reponses: ["Ich helfe dir, damit du fertig wirst."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Obwohl es regnet, … »", options: ["gehe ich raus", "ich gehe raus", "ich raus gehe"], reponse: "gehe ich raus" },
    { type: "ecoute", audio: "Seit ich hier wohne, bin ich glücklich.", traduction: "Depuis que j'habite ici, je suis heureux.", options: ["Seit ich hier wohne, bin ich glücklich.", "Warte, bis ich zurückkomme.", "Ich rufe an, sobald ich da bin."], reponse: "Seit ich hier wohne, bin ich glücklich." },
    { type: "traduction", sens: "fr-en", question: "J'appelle dès que je suis là.", reponses: ["Ich rufe an, sobald ich da bin. / Sobald ich da bin, rufe ich an."] },
    { type: "ordre", question: "Prends un parapluie au cas où il pleuvrait.", mots: ["Nimm", "einen", "Schirm,", "falls", "es", "regnet."], reponses: ["Nimm einen Schirm, falls es regnet."] },
    { type: "dictee", audio: "Ich rufe an, sobald ich da bin.", traduction: "J'appelle dès que je suis là.", reponses: ["Ich rufe an, sobald ich da bin."] },
  ],
});

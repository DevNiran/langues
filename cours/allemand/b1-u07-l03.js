Cours.lecon("allemand", {
  id: "b1-u07-l03",
  titre: "Bevor, nachdem, während : avant, après, pendant",
  objectifs: ["Dire avant que, après que", "Choisir entre nom et phrase", "Accorder les temps avec nachdem"],
  vocabulaire: [
    { id: "de.bevor", en: "bevor", fr: "avant que / avant de", exemple: { en: "Ruf mich an, bevor du kommst.", fr: "Appelle-moi avant de venir." } },
    { id: "de.nachdem", en: "nachdem", fr: "après que", exemple: { en: "Nachdem er gegessen hatte, schlief er ein.", fr: "Après avoir mangé, il s'endormit." } },
    { id: "de.solange", en: "solange", fr: "tant que", exemple: { en: "Solange es regnet, bleiben wir hier.", fr: "Tant qu'il pleut, nous restons ici." } },
    { id: "de.sobald", en: "sobald", fr: "dès que", exemple: { en: "Ich melde mich, sobald ich da bin.", fr: "Je donne des nouvelles dès que je suis là." } },
    { id: "de.vorher-b1-u07-l03", en: "vorher", fr: "avant (cela)", exemple: { en: "Vorher müssen wir noch einkaufen.", fr: "Avant, il faut encore faire les courses." } },
    { id: "de.danach-b1-u07-l03", en: "danach", fr: "après (cela)", exemple: { en: "Danach gehen wir nach Hause.", fr: "Après, nous rentrons." } },
  ],
  grammaire: `## Un même sens, trois formes
| Sens | + nom | + phrase (verbe à la fin) | seul |
|---|---|---|---|
| avant | *vor* | *bevor* | *vorher* |
| après | *nach* | *nachdem* | *danach* |
| pendant | *während* | *während* | *dabei* |

- ***Vor** dem Essen wasche ich mir die Hände.*
- ***Bevor** ich esse, wasche ich mir die Hände.*
- *Ich wasche mir **vorher** die Hände.*

## Nachdem recule d'un temps
| Après que… | principale |
|---|---|
| *Nachdem er **gegessen hatte**,* | ***schlief** er ein.* |
| *Nachdem er **gegessen hat**,* | ***schläft** er ein.* |

## Le verbe principal suit la virgule
*Bevor ich gehe, **rufe** ich dich an.*`,
  exercices: [
    { type: "trous", question: "Ruf mich an, ___ du kommst.", indice: "avant que", reponses: ["bevor"] },
    { type: "paires", paires: [["bevor", "avant que / avant de"], ["nachdem", "après que"], ["solange", "tant que"], ["sobald", "dès que"], ["vorher", "avant (cela)"]] },
    { type: "trous", question: "___ dem Essen wasche ich mir die Hände.", indice: "avant (+ nom)", reponses: ["Vor"] },
    { type: "ordre", question: "Appelle-moi avant de venir.", mots: ["Ruf", "mich", "an,", "bevor", "du", "kommst."], reponses: ["Ruf mich an, bevor du kommst."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Nachdem er gegessen ___, schlief er ein. »", options: ["hatte", "hat", "war"], reponse: "hatte" },
    { type: "dictee", audio: "Nachdem er gegessen hatte, schlief er ein.", traduction: "Après avoir mangé, il s'endormit.", reponses: ["Nachdem er gegessen hatte, schlief er ein."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« après cela »", options: ["danach", "nachdem", "nach"], reponse: "danach" },
    { type: "ecoute", audio: "Solange es regnet, bleiben wir hier.", traduction: "Tant qu'il pleut, nous restons ici.", options: ["Solange es regnet, bleiben wir hier.", "Ich melde mich, sobald ich da bin.", "Vorher müssen wir noch einkaufen."], reponse: "Solange es regnet, bleiben wir hier." },
    { type: "traduction", sens: "fr-en", question: "Tant qu'il pleut, nous restons ici.", reponses: ["Solange es regnet, bleiben wir hier."] },
    { type: "ordre", question: "Après, nous rentrons.", mots: ["Danach", "gehen", "wir", "nach", "Hause."], reponses: ["Danach gehen wir nach Hause."] },
    { type: "dictee", audio: "Vorher müssen wir noch einkaufen.", traduction: "Avant, il faut encore faire les courses.", reponses: ["Vorher müssen wir noch einkaufen."] },
  ],
});

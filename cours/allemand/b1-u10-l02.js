Cours.lecon("allemand", {
  id: "b1-u10-l02",
  titre: "Müssen, sollen, nicht brauchen",
  objectifs: ["Dire qui décide", "Dire « tu n'es pas obligé »", "Supposer avec un modal"],
  vocabulaire: [
    { id: "de.nicht-brauchen-zu", en: "nicht brauchen zu", fr: "ne pas avoir besoin de", exemple: { en: "Du brauchst nicht zu warten.", fr: "Tu n'as pas besoin d'attendre." } },
    { id: "de.sollen-b1-u10-l01", en: "sollen", fr: "être censé, devoir", exemple: { en: "Ich soll mehr Sport machen.", fr: "On me dit de faire plus de sport." } },
    { id: "de.soll-sein", en: "soll … sein", fr: "il paraît que c'est", exemple: { en: "Der Film soll sehr gut sein.", fr: "Il paraît que le film est très bon." } },
    { id: "de.durfen", en: "dürfen", fr: "avoir le droit de", exemple: { en: "Hier darf man nicht parken.", fr: "On n'a pas le droit de se garer ici." } },
    { id: "de.konnte", en: "könnte", fr: "pourrait", exemple: { en: "Das könnte stimmen.", fr: "Ça pourrait être vrai." } },
    { id: "de.muss-sein", en: "muss … sein", fr: "doit être (sûrement)", exemple: { en: "Er muss krank sein.", fr: "Il doit être malade." } },
  ],
  grammaire: `## Devoir : qui décide ?
| Verbe | D'où vient l'obligation |
|---|---|
| *müssen* | nécessité : *Ich muss arbeiten.* |
| *sollen* | quelqu'un le demande : *Ich soll dich grüßen.* |
| *sollte* | conseil : *Du solltest schlafen.* |

## Le piège de müssen nicht
- *Du **musst nicht** kommen.* = *Du **brauchst nicht zu** kommen.* — Tu n'es pas obligé de venir.
- *Du **darfst nicht** kommen.* — Tu ne dois pas venir (interdit).

## Deviner avec un modal
| Degré | Exemple |
|---|---|
| sûrement | *Er **muss** krank sein.* |
| probablement | *Er **dürfte** krank sein.* |
| peut-être | *Er **könnte** krank sein.* |
| on le dit | *Er **soll** krank sein.* |
| il le prétend | *Er **will** krank sein.* |

## Au passé
*Er muss krank **gewesen sein**.* — Il a dû être malade.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Tu n'es pas obligé de venir. »", options: ["Du musst nicht kommen.", "Du darfst nicht kommen.", "Du sollst nicht kommen."], reponse: "Du musst nicht kommen." },
    { type: "paires", paires: [["nicht brauchen zu", "ne pas avoir besoin de"], ["sollen", "être censé, devoir"], ["soll … sein", "il paraît que c'est"], ["dürfen", "avoir le droit de"], ["könnte", "pourrait"]] },
    { type: "trous", question: "Du brauchst nicht ___ warten.", indice: "(petit mot)", reponses: ["zu"] },
    { type: "ordre", question: "Tu n'as pas besoin d'attendre.", mots: ["Du", "brauchst", "nicht", "zu", "warten."], reponses: ["Du brauchst nicht zu warten."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Er soll sehr reich sein. »", options: ["On dit qu'il est très riche.", "Il doit devenir riche.", "Il est obligé d'être riche."], reponse: "On dit qu'il est très riche." },
    { type: "dictee", audio: "Ich soll mehr Sport machen.", traduction: "On me dit de faire plus de sport.", reponses: ["Ich soll mehr Sport machen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Er muss krank gewesen sein. »", options: ["Il a dû être malade.", "Il doit tomber malade.", "Il devait soigner les malades."], reponse: "Il a dû être malade." },
    { type: "ecoute", audio: "Der Film soll sehr gut sein.", traduction: "Il paraît que le film est très bon.", options: ["Der Film soll sehr gut sein.", "Hier darf man nicht parken.", "Das könnte stimmen."], reponse: "Der Film soll sehr gut sein." },
    { type: "traduction", sens: "fr-en", question: "Il doit être malade.", reponses: ["Er muss krank sein. / Er wird wohl krank sein."] },
    { type: "ordre", question: "Il doit être malade.", mots: ["Er", "muss", "krank", "sein."], reponses: ["Er muss krank sein."] },
    { type: "dictee", audio: "Das könnte stimmen.", traduction: "Ça pourrait être vrai.", reponses: ["Das könnte stimmen."] },
  ],
});

Cours.lecon("allemand", {
  id: "b1-u10-l01",
  titre: "Ich lasse mir die Haare schneiden",
  objectifs: ["Dire « faire faire »", "Dire « ne pas avoir besoin de »", "Nuancer un devoir"],
  vocabulaire: [
    { id: "de.lassen", en: "lassen", fr: "laisser, faire (faire)", exemple: { en: "Ich lasse mein Auto reparieren.", fr: "Je fais réparer ma voiture." } },
    { id: "de.sich-die-haare-schneiden-lassen", en: "sich die Haare schneiden lassen", fr: "se faire couper les cheveux", exemple: { en: "Sie lässt sich die Haare schneiden.", fr: "Elle se fait couper les cheveux." } },
    { id: "de.nicht-brauchen-zu", en: "nicht brauchen zu", fr: "ne pas avoir besoin de", exemple: { en: "Du brauchst nicht zu warten.", fr: "Tu n'as pas besoin d'attendre." } },
    { id: "de.sollen-b1-u10-l01", en: "sollen", fr: "être censé, devoir", exemple: { en: "Ich soll mehr Sport machen.", fr: "On me dit de faire plus de sport." } },
    { id: "de.soll-sein", en: "soll … sein", fr: "il paraît que c'est", exemple: { en: "Der Film soll sehr gut sein.", fr: "Il paraît que le film est très bon." } },
    { id: "de.durfen", en: "dürfen", fr: "avoir le droit de", exemple: { en: "Hier darf man nicht parken.", fr: "On n'a pas le droit de se garer ici." } },
    { id: "de.konnte", en: "könnte", fr: "pourrait", exemple: { en: "Das könnte stimmen.", fr: "Ça pourrait être vrai." } },
  ],
  grammaire: `## Lassen, quatre sens
| Sens | Exemple |
|---|---|
| faire faire | *Ich **lasse** das Dach **reparieren**.* |
| laisser faire | ***Lass** mich **schlafen**!* |
| laisser quelque part | *Ich habe den Schlüssel zu Hause **gelassen**.* |
| c'est faisable | *Das **lässt sich** leicht **erklären**.* |

Au parfait avec un autre verbe, **double infinitif** : *Ich habe mein Auto reparieren **lassen**.*

## Devoir : qui décide ?
| Verbe | D'où vient l'obligation |
|---|---|
| *müssen* | nécessité : *Ich muss arbeiten.* |
| *sollen* | quelqu'un le demande : *Ich soll dich grüßen.* |
| *sollte* | conseil : *Du solltest schlafen.* |

## Le piège de müssen nicht
- *Du **musst nicht** kommen.* = *Du **brauchst nicht zu** kommen.* — Tu n'es pas obligé de venir.
- *Du **darfst nicht** kommen.* — Tu ne dois pas venir (interdit).

## Deviner avec un modal
*Er **muss** krank sein* (sûrement) — *Er **dürfte** krank sein* (probablement) — *Er **könnte** krank sein* (peut-être) — *Er **soll** krank sein* (on le dit).`,
  exercices: [
    { type: "trous", question: "Ich ___ mein Auto reparieren.", indice: "fais (faire)", reponses: ["lasse"] },
    { type: "paires", paires: [["lassen", "laisser, faire (faire)"], ["sich die Haare schneiden lassen", "se faire couper les cheveux"], ["nicht brauchen zu", "ne pas avoir besoin de"], ["sollen", "être censé, devoir"], ["soll … sein", "il paraît que c'est"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Tu n'es pas obligé de venir. »", options: ["Du musst nicht kommen.", "Du darfst nicht kommen.", "Du sollst nicht kommen."], reponse: "Du musst nicht kommen." },
    { type: "ordre", question: "Je fais réparer ma voiture.", mots: ["Ich", "lasse", "mein", "Auto", "reparieren."], reponses: ["Ich lasse mein Auto reparieren."] },
    { type: "trous", question: "Du brauchst nicht ___ warten.", indice: "(petit mot)", reponses: ["zu"] },
    { type: "dictee", audio: "Sie lässt sich die Haare schneiden.", traduction: "Elle se fait couper les cheveux.", reponses: ["Sie lässt sich die Haare schneiden."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Er soll sehr reich sein. »", options: ["On dit qu'il est très riche.", "Il doit devenir riche.", "Il est obligé d'être riche."], reponse: "On dit qu'il est très riche." },
    { type: "ecoute", audio: "Du brauchst nicht zu warten.", traduction: "Tu n'as pas besoin d'attendre.", options: ["Du brauchst nicht zu warten.", "Ich soll mehr Sport machen.", "Der Film soll sehr gut sein."], reponse: "Du brauchst nicht zu warten." },
    { type: "traduction", sens: "fr-en", question: "Elle se fait couper les cheveux.", reponses: ["Sie lässt sich die Haare schneiden."] },
    { type: "ordre", question: "Ça pourrait être vrai.", mots: ["Das", "könnte", "stimmen."], reponses: ["Das könnte stimmen."] },
    { type: "dictee", audio: "Hier darf man nicht parken.", traduction: "On n'a pas le droit de se garer ici.", reponses: ["Hier darf man nicht parken."] },
  ],
});

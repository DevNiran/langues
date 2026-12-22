Cours.lecon("allemand", {
  id: "a1-u02-l02",
  titre: "Wir, ihr, sie, Sie",
  objectifs: ["Conjuguer sein au pluriel", "Distinguer sie et Sie", "Vouvoyer"],
  vocabulaire: [
    { id: "de.wir-sind", en: "wir sind", fr: "nous sommes", exemple: { en: "Wir sind schon hier.", fr: "Nous sommes déjà ici." } },
    { id: "de.ihr-seid", en: "ihr seid", fr: "vous êtes (plusieurs « tu »)", exemple: { en: "Seid ihr Geschwister?", fr: "Êtes-vous frères et sœurs ?" } },
    { id: "de.sie-sind", en: "sie sind", fr: "ils sont / elles sont", exemple: { en: "Sie sind im Garten.", fr: "Ils sont dans le jardin." } },
    { id: "de.sie-sind-a1-u02-l02", en: "Sie sind", fr: "vous êtes (poli)", exemple: { en: "Sind Sie Frau Klein?", fr: "Êtes-vous Madame Klein ?" } },
    { id: "de.die-leute", en: "die Leute", fr: "les gens", exemple: { en: "Die Leute sind nett.", fr: "Les gens sont gentils." } },
    { id: "de.zusammen", en: "zusammen", fr: "ensemble", exemple: { en: "Wir sind zusammen in der Schule.", fr: "Nous sommes ensemble à l'école." } },
  ],
  grammaire: `## Sein au pluriel
| Pronom | Verbe |
|---|---|
| wir | *sind* |
| ihr | *seid* |
| sie, Sie | *sind* |

## Les trois « sie »
| Forme | Sens | Verbe |
|---|---|---|
| *sie **ist*** | elle est | singulier |
| *sie **sind*** | ils, elles sont | pluriel |
| ***S**ie **sind*** | vous êtes (poli) | pluriel, **majuscule** |

## Ihr ou Sie ?
- **ihr** : plusieurs personnes qu'on tutoie
- **Sie** : une ou plusieurs personnes qu'on vouvoie`,
  exercices: [
    { type: "trous", question: "Wir ___ hier.", indice: "sommes", reponses: ["sind"] },
    { type: "paires", paires: [["wir sind", "nous sommes"], ["ihr seid", "vous êtes (plusieurs « tu »)"], ["sie sind", "ils sont / elles sont"], ["Sie sind", "vous êtes (poli)"], ["die Leute", "les gens"]] },
    { type: "trous", question: "___ ihr müde?", indice: "êtes", reponses: ["Seid"] },
    { type: "ordre", question: "Nous sommes déjà ici.", mots: ["Wir", "sind", "schon", "hier."], reponses: ["Wir sind schon hier."] },
    { type: "traduction", sens: "fr-en", question: "Êtes-vous Madame Klein ?", reponses: ["Sind Sie Frau Klein?"] },
    { type: "dictee", audio: "Seid ihr Geschwister?", traduction: "Êtes-vous frères et sœurs ?", reponses: ["Seid ihr Geschwister?"] },
    { type: "traduction", sens: "fr-en", question: "Les gens sont gentils.", reponses: ["Die Leute sind nett. / Die Leute sind freundlich."] },
    { type: "ecoute", audio: "Sie sind im Garten.", traduction: "Ils sont dans le jardin.", options: ["Sie sind im Garten.", "Sind Sie Frau Klein?", "Die Leute sind nett."], reponse: "Sie sind im Garten." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« sie ist »", options: ["elle est", "ils sont", "vous êtes"], reponse: "elle est" },
    { type: "ordre", question: "Nous sommes ensemble à l'école.", mots: ["Wir", "sind", "zusammen", "in", "der", "Schule."], reponses: ["Wir sind zusammen in der Schule."] },
    { type: "dictee", audio: "Die Leute sind nett.", traduction: "Les gens sont gentils.", reponses: ["Die Leute sind nett."] },
  ],
});

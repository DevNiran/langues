Cours.lecon("neerlandais", {
  id: "a1-u02-l02",
  titre: "Wij, jullie, zij",
  objectifs: ["Conjuguer zijn au pluriel", "Parler d'un groupe", "Vouvoyer avec u"],
  vocabulaire: [
    { id: "nl.wij-zijn", en: "wij zijn", fr: "nous sommes", exemple: { en: "Wij zijn al thuis.", fr: "Nous sommes déjà à la maison." } },
    { id: "nl.jullie-zijn", en: "jullie zijn", fr: "vous êtes (plusieurs « tu »)", exemple: { en: "Zijn jullie klaar?", fr: "Vous êtes prêts ?" } },
    { id: "nl.zij-zijn", en: "zij zijn", fr: "ils sont / elles sont", exemple: { en: "Zij zijn in de tuin.", fr: "Ils sont dans le jardin." } },
    { id: "nl.u-bent", en: "u bent", fr: "vous êtes (poli)", exemple: { en: "Bent u mevrouw Bakker?", fr: "Êtes-vous Madame Bakker ?" } },
    { id: "nl.de-mensen", en: "de mensen", fr: "les gens", exemple: { en: "De mensen zijn vriendelijk hier.", fr: "Les gens sont aimables ici." } },
    { id: "nl.samen", en: "samen", fr: "ensemble", exemple: { en: "Wij zijn altijd samen.", fr: "Nous sommes toujours ensemble." } },
  ],
  grammaire: `## Au pluriel, une seule forme
| Pronom | Verbe |
|---|---|
| wij / we | *zijn* |
| jullie | *zijn* |
| zij / ze | *zijn* |

## Zij : elle ou ils ?
Le verbe décide : *zij **is*** = elle est ; *zij **zijn*** = ils, elles sont.

## Quel « vous » ?
- **u** : politesse, une ou plusieurs personnes
- **jullie** : plusieurs personnes qu'on tutoie

Aux Pays-Bas, on tutoie **très vite**, même au travail.`,
  exercices: [
    { type: "trous", question: "Wij ___ thuis.", indice: "sommes", reponses: ["zijn"] },
    { type: "paires", paires: [["wij zijn", "nous sommes"], ["jullie zijn", "vous êtes (plusieurs « tu »)"], ["zij zijn", "ils sont / elles sont"], ["u bent", "vous êtes (poli)"], ["de mensen", "les gens"]] },
    { type: "trous", question: "___ u mevrouw Bakker?", indice: "êtes", reponses: ["Bent"] },
    { type: "ordre", question: "Nous sommes déjà à la maison.", mots: ["Wij", "zijn", "al", "thuis."], reponses: ["Wij zijn al thuis."] },
    { type: "traduction", sens: "fr-en", question: "Vous êtes prêts ? (amis)", reponses: ["Zijn jullie klaar?"] },
    { type: "dictee", audio: "Zijn jullie klaar?", traduction: "Vous êtes prêts ?", reponses: ["Zijn jullie klaar?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« zij is »", options: ["elle est", "ils sont", "vous êtes"], reponse: "elle est" },
    { type: "ecoute", audio: "Zij zijn in de tuin.", traduction: "Ils sont dans le jardin.", options: ["Zij zijn in de tuin.", "Bent u mevrouw Bakker?", "De mensen zijn vriendelijk hier."], reponse: "Zij zijn in de tuin." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À deux amis :", options: ["jullie", "u", "jij"], reponse: "jullie" },
    { type: "ordre", question: "Nous sommes toujours ensemble.", mots: ["Wij", "zijn", "altijd", "samen."], reponses: ["Wij zijn altijd samen."] },
    { type: "dictee", audio: "De mensen zijn vriendelijk hier.", traduction: "Les gens sont aimables ici.", reponses: ["De mensen zijn vriendelijk hier."] },
  ],
});

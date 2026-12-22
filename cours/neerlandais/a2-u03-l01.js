Cours.lecon("neerlandais", {
  id: "a2-u03-l01",
  titre: "Omdat et dat",
  objectifs: ["Donner une raison", "Rapporter une idée", "Mettre le verbe à la fin"],
  vocabulaire: [
    { id: "nl.omdat", en: "omdat", fr: "parce que", exemple: { en: "Ik blijf thuis omdat ik ziek ben.", fr: "Je reste à la maison parce que je suis malade." } },
    { id: "nl.dat", en: "dat", fr: "que", exemple: { en: "Ik denk dat hij komt.", fr: "Je pense qu'il vient." } },
    { id: "nl.want", en: "want", fr: "car", exemple: { en: "Ik ga, want ik ben moe.", fr: "Je pars, car je suis fatigué." } },
    { id: "nl.daarom", en: "daarom", fr: "c'est pourquoi", exemple: { en: "Het regent, daarom blijf ik hier.", fr: "Il pleut, c'est pourquoi je reste ici." } },
    { id: "nl.denken", en: "denken", fr: "penser", exemple: { en: "Wat denk jij ervan?", fr: "Qu'en penses-tu ?" } },
    { id: "nl.belangrijk", en: "belangrijk", fr: "important", exemple: { en: "Het is belangrijk dat je komt.", fr: "C'est important que tu viennes." } },
  ],
  grammaire: `## Dans la subordonnée, le verbe va à la fin
*Ik ben ziek.* → *…omdat ik ziek **ben**.*

## Trois façons de dire la cause
| Mot | Ordre | Exemple |
|---|---|---|
| ***omdat*** | verbe à la fin | *…omdat ik moe **ben*** |
| ***want*** | normal | *…want ik **ben** moe* |
| ***daarom*** | inversion | *Daarom **blijf** ik hier.* |

## Subordonnée en tête
*Omdat het regent, **blijf** ik thuis.* — verbe tout de suite après la virgule.

## Avec deux verbes
*…omdat ik **moet werken*** ou *…omdat ik **werken moet*** : les deux passent.`,
  exercices: [
    { type: "traduction", sens: "fr-en", question: "Je pense qu'il vient.", reponses: ["Ik denk dat hij komt."] },
    { type: "paires", paires: [["omdat", "parce que"], ["dat", "que"], ["want", "car"], ["daarom", "c'est pourquoi"], ["denken", "penser"]] },
    { type: "traduction", sens: "fr-en", question: "Je reste ici parce que je suis malade.", reponses: ["Ik blijf hier omdat ik ziek ben."] },
    { type: "ordre", question: "Je reste à la maison parce que je suis malade.", mots: ["Ik", "blijf", "thuis", "omdat", "ik", "ziek", "ben."], reponses: ["Ik blijf thuis omdat ik ziek ben."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« …omdat »", options: ["ik geen tijd heb", "ik heb geen tijd", "heb ik geen tijd"], reponse: "ik geen tijd heb" },
    { type: "dictee", audio: "Ik denk dat hij komt.", traduction: "Je pense qu'il vient.", reponses: ["Ik denk dat hij komt."] },
    { type: "trous", question: "Ik ga, ___ ik ben moe.", indice: "car", reponses: ["want"] },
    { type: "ecoute", audio: "Ik ga, want ik ben moe.", traduction: "Je pars, car je suis fatigué.", options: ["Ik ga, want ik ben moe.", "Het regent, daarom blijf ik hier.", "Wat denk jij ervan?"], reponse: "Ik ga, want ik ben moe." },
    { type: "trous", question: "Het regent, ___ blijf ik hier.", indice: "c'est pourquoi", reponses: ["daarom / dus"] },
    { type: "ordre", question: "C'est important que tu viennes.", mots: ["Het", "is", "belangrijk", "dat", "je", "komt."], reponses: ["Het is belangrijk dat je komt."] },
    { type: "dictee", audio: "Wat denk jij ervan?", traduction: "Qu'en penses-tu ?", reponses: ["Wat denk jij ervan?"] },
  ],
});

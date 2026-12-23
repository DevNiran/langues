Cours.lecon("neerlandais", {
  id: "a2-u03-l01",
  titre: "Omdat, want, daarom : la cause",
  objectifs: ["Donner une raison", "Mettre le verbe à la fin après omdat", "Choisir entre trois mots"],
  vocabulaire: [
    { id: "nl.omdat", en: "omdat", fr: "parce que", exemple: { en: "Ik blijf thuis omdat ik ziek ben.", fr: "Je reste à la maison parce que je suis malade." } },
    { id: "nl.want", en: "want", fr: "car", exemple: { en: "Ik ga, want ik ben moe.", fr: "Je pars, car je suis fatigué." } },
    { id: "nl.daarom", en: "daarom", fr: "c'est pourquoi", exemple: { en: "Het regent, daarom blijf ik hier.", fr: "Il pleut, c'est pourquoi je reste ici." } },
    { id: "nl.de-reden", en: "de reden", fr: "la raison", exemple: { en: "Dat is een goede reden.", fr: "C'est une bonne raison." } },
    { id: "nl.moe", en: "moe", fr: "fatigué", exemple: { en: "Hij slaapt omdat hij moe is.", fr: "Il dort parce qu'il est fatigué." } },
    { id: "nl.door-a2-u03-l01", en: "door", fr: "à cause de, par", exemple: { en: "Door de regen zijn we nat.", fr: "À cause de la pluie, nous sommes mouillés." } },
  ],
  grammaire: `## Omdat : le verbe part à la fin
*Ik ben ziek.* → *…omdat ik ziek **ben**.*

## Trois mots, trois ordres
| Mot | Ordre | Exemple |
|---|---|---|
| ***omdat*** | verbe à la fin | *…omdat ik moe **ben*** |
| ***want*** | normal | *…want ik **ben** moe* |
| ***daarom*** | inversion | *Daarom **blijf** ik hier.* |

## Subordonnée en tête
*Omdat het regent, **blijf** ik thuis.* — verbe tout de suite après la virgule.

## Avec deux verbes
*…omdat ik **moet werken*** ou *…omdat ik **werken moet*** : les deux passent.

## Répondre à waarom
*Waarom? — **Omdat** ik geen tijd heb.* (jamais *want* au début d'une réponse)`,
  exercices: [
    { type: "traduction", sens: "fr-en", question: "Je reste ici parce que je suis malade.", reponses: ["Ik blijf hier omdat ik ziek ben."] },
    { type: "paires", paires: [["omdat", "parce que"], ["want", "car"], ["daarom", "c'est pourquoi"], ["de reden", "la raison"], ["moe", "fatigué"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« …omdat »", options: ["ik geen tijd heb", "ik heb geen tijd", "heb ik geen tijd"], reponse: "ik geen tijd heb" },
    { type: "ordre", question: "Je reste à la maison parce que je suis malade.", mots: ["Ik", "blijf", "thuis", "omdat", "ik", "ziek", "ben."], reponses: ["Ik blijf thuis omdat ik ziek ben."] },
    { type: "trous", question: "Ik ga, ___ ik ben moe.", indice: "car", reponses: ["want"] },
    { type: "dictee", audio: "Ik ga, want ik ben moe.", traduction: "Je pars, car je suis fatigué.", reponses: ["Ik ga, want ik ben moe."] },
    { type: "trous", question: "Het regent, ___ blijf ik hier.", indice: "c'est pourquoi", reponses: ["daarom / dus"] },
    { type: "ecoute", audio: "Het regent, daarom blijf ik hier.", traduction: "Il pleut, c'est pourquoi je reste ici.", options: ["Het regent, daarom blijf ik hier.", "Dat is een goede reden.", "Hij slaapt omdat hij moe is."], reponse: "Het regent, daarom blijf ik hier." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Omdat het regent, … »", options: ["blijf ik thuis", "ik blijf thuis", "ik thuis blijf"], reponse: "blijf ik thuis" },
    { type: "ordre", question: "À cause de la pluie, nous sommes mouillés.", mots: ["Door", "de", "regen", "zijn", "we", "nat."], reponses: ["Door de regen zijn we nat."] },
    { type: "dictee", audio: "Hij slaapt omdat hij moe is.", traduction: "Il dort parce qu'il est fatigué.", reponses: ["Hij slaapt omdat hij moe is."] },
  ],
});

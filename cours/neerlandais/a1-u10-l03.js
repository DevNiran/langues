Cours.lecon("neerlandais", {
  id: "a1-u10-l03",
  titre: "Naar, in, bij, thuis",
  objectifs: ["Distinguer direction et lieu", "Dire chez quelqu'un", "Dire à la maison"],
  vocabulaire: [
    { id: "nl.naar", en: "naar", fr: "à, vers (direction)", exemple: { en: "Ik ga naar de markt.", fr: "Je vais au marché." } },
    { id: "nl.in", en: "in", fr: "à, dans (lieu)", exemple: { en: "Wij zijn in Gent.", fr: "Nous sommes à Gand." } },
    { id: "nl.bij", en: "bij", fr: "chez, près de", exemple: { en: "Ik ben bij de dokter.", fr: "Je suis chez le médecin." } },
    { id: "nl.naar-huis", en: "naar huis", fr: "à la maison (j'y vais)", exemple: { en: "Ik ga nu naar huis.", fr: "Je rentre à la maison maintenant." } },
    { id: "nl.thuis", en: "thuis", fr: "à la maison (j'y suis)", exemple: { en: "Ben je vanavond thuis?", fr: "Es-tu à la maison ce soir ?" } },
    { id: "nl.op", en: "op", fr: "sur, à", exemple: { en: "Hij is op school.", fr: "Il est à l'école." } },
  ],
  grammaire: `## J'y vais ou j'y suis ?
| | J'y vais | J'y suis |
|---|---|---|
| ville, pays | ***naar** Gent* | ***in** Gent* |
| une personne | ***naar** de dokter* | ***bij** de dokter* |
| l'école, le travail | ***naar** school, **naar** het werk* | ***op** school, **op** het werk* |
| la maison | ***naar huis*** | ***thuis*** |

Une seule préposition pour toutes les directions : **naar**. Plus simple qu'en français !

## Chez Anne
*Ik slaap **bij** Anne.* — Je dors chez Anne. *Kom je **bij mij** eten?* — Tu viens manger chez moi ?

## D'où
***van** school, **van** Anne, **uit** Gent* : *van* pour un point de départ, *uit* pour une ville, un pays, un intérieur.`,
  exercices: [
    { type: "trous", question: "Ik ga ___ Gent.", indice: "à (direction)", reponses: ["naar"] },
    { type: "paires", paires: [["naar", "à, vers (direction)"], ["in", "à, dans (lieu)"], ["bij", "chez, près de"], ["naar huis", "à la maison (j'y vais)"], ["thuis", "à la maison (j'y suis)"]] },
    { type: "trous", question: "Ik ben ___ de dokter.", indice: "chez", reponses: ["bij"] },
    { type: "ordre", question: "Je vais au marché.", mots: ["Ik", "ga", "naar", "de", "markt."], reponses: ["Ik ga naar de markt."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je suis à la maison. »", options: ["Ik ben thuis.", "Ik ben naar huis.", "Ik ben huis."], reponse: "Ik ben thuis." },
    { type: "dictee", audio: "Wij zijn in Gent.", traduction: "Nous sommes à Gand.", reponses: ["Wij zijn in Gent."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il est à l'école. »", options: ["Hij is op school.", "Hij is naar school.", "Hij is bij school."], reponse: "Hij is op school." },
    { type: "ecoute", audio: "Ik ben bij de dokter.", traduction: "Je suis chez le médecin.", options: ["Ik ben bij de dokter.", "Ik ga nu naar huis.", "Ben je vanavond thuis?"], reponse: "Ik ben bij de dokter." },
    { type: "traduction", sens: "fr-en", question: "Je rentre à la maison.", reponses: ["Ik ga naar huis."] },
    { type: "ordre", question: "Il est à l'école.", mots: ["Hij", "is", "op", "school."], reponses: ["Hij is op school."] },
    { type: "dictee", audio: "Ben je vanavond thuis?", traduction: "Es-tu à la maison ce soir ?", reponses: ["Ben je vanavond thuis?"] },
  ],
});

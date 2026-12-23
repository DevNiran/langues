Cours.lecon("allemand", {
  id: "b1-u01-l03",
  titre: "Kaltes Wasser : l'adjectif sans article",
  objectifs: ["Décliner sans article", "Parler de matières et de quantités", "Employer viele, einige"],
  vocabulaire: [
    { id: "de.mit-gutem-wein", en: "mit gutem Wein", fr: "avec du bon vin", exemple: { en: "Wir feiern mit gutem Wein.", fr: "Nous faisons la fête avec du bon vin." } },
    { id: "de.kaltes-wasser", en: "kaltes Wasser", fr: "de l'eau froide", exemple: { en: "Ich trinke gern kaltes Wasser.", fr: "J'aime boire de l'eau froide." } },
    { id: "de.frisches-brot", en: "frisches Brot", fr: "du pain frais", exemple: { en: "Hier riecht es nach frischem Brot.", fr: "Ça sent le pain frais ici." } },
    { id: "de.einige", en: "einige", fr: "quelques", exemple: { en: "Einige junge Leute tanzen.", fr: "Quelques jeunes gens dansent." } },
    { id: "de.schwarzer-tee", en: "schwarzer Tee", fr: "le thé noir", exemple: { en: "Schwarzer Tee macht mich wach.", fr: "Le thé noir me réveille." } },
    { id: "de.etwas-neues", en: "etwas Neues", fr: "quelque chose de nouveau", exemple: { en: "Gibt es etwas Neues?", fr: "Il y a du nouveau ?" } },
  ],
  grammaire: `## L'adjectif remplace l'article
Il prend la terminaison que l'article aurait eue :
| | m. | f. | n. | pl. |
|---|---|---|---|---|
| nom. | *gut**er** Wein* | *kalt**e** Milch* | *kalt**es** Wasser* | *neu**e** Schuhe* |
| acc. | *gut**en** Wein* | *kalt**e** Milch* | *kalt**es** Wasser* | *neu**e** Schuhe* |
| dat. | *gut**em** Wein* | *kalt**er** Milch* | *kalt**em** Wasser* | *neu**en** Schuhen* |

*d**em** Wein → mit gut**em** Wein*

## Quand n'y a-t-il pas d'article ?
- matières : *heißer Kaffee, frisches Brot*
- pluriel de *ein* : *Ich habe neu**e** Schuhe.*
- après un nombre, *viele, einige, wenige* : *zwei neu**e** Schuhe*

## Quelque chose de…
*etwas, nichts, viel* + adjectif avec **majuscule** et **-es** : *etwas **Neues**, nichts **Besonderes*** (rien de spécial)

## Dans les formules
*Lieb**er** Paul, Lieb**e** Anna, Gut**en** Tag, Mit freundlich**en** Grüßen*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« mit … Wein » (gut)", options: ["gutem", "guten", "guter"], reponse: "gutem" },
    { type: "paires", paires: [["mit gutem Wein", "avec du bon vin"], ["kaltes Wasser", "de l'eau froide"], ["frisches Brot", "du pain frais"], ["einige", "quelques"], ["schwarzer Tee", "le thé noir"]] },
    { type: "trous", question: "kalt___ Wasser", indice: "terminaison", reponses: ["es"] },
    { type: "ordre", question: "Nous faisons la fête avec du bon vin.", mots: ["Wir", "feiern", "mit", "gutem", "Wein."], reponses: ["Wir feiern mit gutem Wein."] },
    { type: "trous", question: "zwei neu___ Schuhe", indice: "terminaison", reponses: ["e"] },
    { type: "dictee", audio: "Ich trinke gern kaltes Wasser.", traduction: "J'aime boire de l'eau froide.", reponses: ["Ich trinke gern kaltes Wasser."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« rien de spécial »", options: ["nichts Besonderes", "nichts besonder", "nichts von Besonder"], reponse: "nichts Besonderes" },
    { type: "ecoute", audio: "Hier riecht es nach frischem Brot.", traduction: "Ça sent le pain frais ici.", options: ["Hier riecht es nach frischem Brot.", "Einige junge Leute tanzen.", "Schwarzer Tee macht mich wach."], reponse: "Hier riecht es nach frischem Brot." },
    { type: "traduction", sens: "fr-en", question: "J'aime boire de l'eau froide.", reponses: ["Ich trinke gern kaltes Wasser. / Ich trinke gerne kaltes Wasser."] },
    { type: "ordre", question: "Il y a du nouveau ?", mots: ["Gibt", "es", "etwas", "Neues?"], reponses: ["Gibt es etwas Neues?"] },
    { type: "dictee", audio: "Schwarzer Tee macht mich wach.", traduction: "Le thé noir me réveille.", reponses: ["Schwarzer Tee macht mich wach."] },
  ],
});

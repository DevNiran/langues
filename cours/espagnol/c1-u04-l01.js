Cours.lecon("espagnol", {
  id: "c1-u04-l01",
  titre: "Expressions et proverbes",
  objectifs: ["Comprendre des expressions imagées", "Retenir quelques proverbes", "Les placer à propos"],
  vocabulaire: [
    { id: "es.meter-la-pata", en: "meter la pata", fr: "faire une gaffe", exemple: { en: "He metido la pata otra vez.", fr: "J'ai encore fait une gaffe." } },
    { id: "es.estar-en-las-nubes", en: "estar en las nubes", fr: "être dans la lune", exemple: { en: "Siempre estás en las nubes.", fr: "Tu es toujours dans la lune." } },
    { id: "es.ser-pan-comido", en: "ser pan comido", fr: "être du gâteau", exemple: { en: "El examen fue pan comido.", fr: "L'examen, c'était du gâteau." } },
    { id: "es.tomar-el-pelo", en: "tomar el pelo", fr: "se moquer de / faire marcher", exemple: { en: "¿Me estás tomando el pelo?", fr: "Tu te moques de moi ?" } },
    { id: "es.no-hay-de-que", en: "no hay de qué", fr: "il n'y a pas de quoi", exemple: { en: "Gracias. No hay de qué.", fr: "Merci. Il n'y a pas de quoi." } },
    { id: "es.costar-un-ojo-de-la-cara", en: "costar un ojo de la cara", fr: "coûter les yeux de la tête", exemple: { en: "Me costó un ojo de la cara.", fr: "Ça m'a coûté les yeux de la tête." } },
  ],
  grammaire: `## Expressions
| Espagnol | Français |
|---|---|
| *dormir como un tronco* | dormir comme une souche |
| *tirar la toalla* | jeter l'éponge |
| *ponerse las pilas* | se remuer |
| *echar una mano* | donner un coup de main |
| *quedarse de piedra* | rester bouche bée |

## Proverbes
- *Más vale tarde que nunca.* — Mieux vaut tard que jamais.
- *A quien madruga, Dios le ayuda.* — L'avenir appartient à ceux qui se lèvent tôt.
- *En boca cerrada no entran moscas.* — Le silence est d'or.
- *Más vale pájaro en mano que ciento volando.* — Un tiens vaut mieux que deux tu l'auras.

À l'oral, on ne dit souvent que la **première moitié** : *A quien madruga…*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Me tomas el pelo. »", options: ["Tu te moques de moi.", "Tu me coiffes.", "Tu me prends en photo."], reponse: "Tu te moques de moi." },
    { type: "paires", paires: [["meter la pata", "faire une gaffe"], ["estar en las nubes", "être dans la lune"], ["ser pan comido", "être du gâteau"], ["tomar el pelo", "se moquer de / faire marcher"], ["no hay de qué", "il n'y a pas de quoi"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« echar una mano »", options: ["aider", "frapper", "saluer"], reponse: "aider" },
    { type: "ordre", question: "J'ai encore fait une gaffe.", mots: ["He", "metido", "la", "pata", "otra", "vez."], reponses: ["He metido la pata otra vez."] },
    { type: "trous", question: "Más vale ___ que nunca.", indice: "tard", reponses: ["tarde"] },
    { type: "dictee", audio: "Siempre estás en las nubes.", traduction: "Tu es toujours dans la lune.", reponses: ["Siempre estás en las nubes."] },
    { type: "trous", question: "He metido la ___.", indice: "gaffe", reponses: ["pata"] },
    { type: "ecoute", audio: "El examen fue pan comido.", traduction: "L'examen, c'était du gâteau.", options: ["El examen fue pan comido.", "¿Me estás tomando el pelo?", "Gracias. No hay de qué."], reponse: "El examen fue pan comido." },
    { type: "traduction", sens: "fr-en", question: "C'était du gâteau.", reponses: ["Fue pan comido. / Era pan comido."] },
    { type: "ordre", question: "Ça m'a coûté les yeux de la tête.", mots: ["Me", "costó", "un", "ojo", "de", "la", "cara."], reponses: ["Me costó un ojo de la cara."] },
    { type: "dictee", audio: "Gracias. No hay de qué.", traduction: "Merci. Il n'y a pas de quoi.", reponses: ["Gracias. No hay de qué."] },
  ],
});

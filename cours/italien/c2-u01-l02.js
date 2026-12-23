Cours.lecon("italien", {
  id: "c2-u01-l02",
  titre: "Parler avec les mains",
  objectifs: ["Comprendre les gestes courants", "Éviter les gestes vexants", "Parler de l'allure et de l'image"],
  vocabulaire: [
    { id: "it.il-gesto", en: "il gesto", fr: "le geste", exemple: { en: "Gli italiani parlano con i gesti.", fr: "Les Italiens parlent avec des gestes." } },
    { id: "it.la-bella-figura", en: "la bella figura", fr: "la bonne impression", exemple: { en: "Vuole fare bella figura.", fr: "Il veut faire bonne impression." } },
    { id: "it.toccare-ferro", en: "toccare ferro", fr: "toucher du bois", note: "Mot à mot : « toucher du fer ».", exemple: { en: "Tocchiamo ferro!", fr: "Touchons du bois !" } },
    { id: "it.le-corna", en: "le corna", fr: "les cornes", note: "Vers quelqu'un : « ta moitié te trompe ».", exemple: { en: "Non fare le corna a nessuno!", fr: "Ne fais les cornes à personne !" } },
    { id: "it.la-guancia", en: "la guancia", fr: "la joue", exemple: { en: "Si gira il dito sulla guancia.", fr: "On fait tourner le doigt sur la joue." } },
    { id: "it.la-brutta-figura", en: "la brutta figura", fr: "la honte", exemple: { en: "Che brutta figura ho fatto!", fr: "Quelle honte je me suis tapée !" } },
  ],
  grammaire: `## Le petit dictionnaire
| Geste | Sens |
|---|---|
| doigts réunis vers le haut, main qui balance | *Ma che vuoi?* — Mais qu'est-ce que tu veux ? |
| doigt qui tourne dans la joue | *Buono!* — Délicieux ! |
| main sous le menton, vers l'avant | *Non me ne frega niente.* — Je m'en fiche. |
| index qui tire sous l'œil | *Attento, è furbo.* — Méfie-toi, il est malin. |
| main qui tourne en l'air | *Dopo.* — Plus tard. |
| cornes vers le **bas** | contre le mauvais sort |

## Attention
Les cornes vers le bas éloignent la malchance ; dirigées **vers quelqu'un**, c'est une insulte.

## Fare bella figura
Bien plus que « faire bonne impression » : être soigné, poli, à la hauteur devant les autres. Le contraire, *la **brutta** figura*, se craint beaucoup.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« fare bella figura »", options: ["faire bonne impression", "faire un beau dessin", "avoir un beau visage"], reponse: "faire bonne impression" },
    { type: "paires", paires: [["il gesto", "le geste"], ["la bella figura", "la bonne impression"], ["toccare ferro", "toucher du bois"], ["le corna", "les cornes"], ["la guancia", "la joue"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour conjurer le sort, un Italien touche", options: ["du fer", "du bois seulement", "sa tête"], reponse: "du fer" },
    { type: "ordre", question: "Les Italiens parlent avec des gestes.", mots: ["Gli", "italiani", "parlano", "con", "i", "gesti."], reponses: ["Gli italiani parlano con i gesti."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le doigt qui tourne dans la joue", options: ["Délicieux !", "J'ai mal aux dents.", "Tu es fou."], reponse: "Délicieux !" },
    { type: "dictee", audio: "Vuole fare bella figura.", traduction: "Il veut faire bonne impression.", reponses: ["Vuole fare bella figura."] },
    { type: "trous", question: "Che ___ figura ho fatto!", indice: "(la honte)", reponses: ["brutta"] },
    { type: "ecoute", audio: "Non fare le corna a nessuno!", traduction: "Ne fais les cornes à personne !", options: ["Non fare le corna a nessuno!", "Si gira il dito sulla guancia.", "Che brutta figura ho fatto!"], reponse: "Non fare le corna a nessuno!" },
    { type: "traduction", sens: "fr-en", question: "Les Italiens parlent avec des gestes.", reponses: ["Gli italiani parlano con i gesti. / Gli italiani parlano a gesti."] },
    { type: "ordre", question: "Quelle honte je me suis tapée !", mots: ["Che", "brutta", "figura", "ho", "fatto!"], reponses: ["Che brutta figura ho fatto!"] },
    { type: "dictee", audio: "Si gira il dito sulla guancia.", traduction: "On fait tourner le doigt sur la joue.", reponses: ["Si gira il dito sulla guancia."] },
  ],
});

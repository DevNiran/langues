Cours.lecon("neerlandais", {
  id: "c2-u01-l01",
  titre: "Humour et culture",
  objectifs: ["Comprendre l'humour direct", "Saisir quelques références", "Lire entre les lignes"],
  vocabulaire: [
    { id: "nl.de-grap", en: "de grap", fr: "la blague", exemple: { en: "Het was maar een grapje.", fr: "C'était juste une petite blague." } },
    { id: "nl.eerlijk-gezegd", en: "eerlijk gezegd", fr: "franchement", exemple: { en: "Eerlijk gezegd vind ik het lelijk.", fr: "Franchement, je trouve ça laid." } },
    { id: "nl.de-gezelligheid", en: "de gezelligheid", fr: "la convivialité", exemple: { en: "Gezelligheid kent geen tijd.", fr: "Quand on est bien, on ne voit pas le temps passer." } },
    { id: "nl.sinterklaas", en: "Sinterklaas", fr: "saint Nicolas", exemple: { en: "Sinterklaas komt uit Spanje.", fr: "Saint Nicolas vient d'Espagne." } },
    { id: "nl.de-borrel", en: "de borrel", fr: "l'apéro", exemple: { en: "Vrijdag is er een borrel op het werk.", fr: "Vendredi, il y a un apéro au travail." } },
    { id: "nl.lekker-belangrijk", en: "lekker belangrijk", fr: "on s'en fiche (ironique)", exemple: { en: "Te laat? Lekker belangrijk!", fr: "En retard ? On s'en fiche !" } },
  ],
  grammaire: `## Le franc-parler
Dire ce qu'on pense est une marque de **respect** : *Dat staat je niet.* (ça ne te va pas) n'est pas une insulte.

## L'ironie
- ***Lekker** dan!* — Super… (sarcastique)
- ***Leuk hoor.*** — Très drôle. (vexé)
- ***Interessant…*** — souvent : pas d'accord
- *Niet verkeerd!* — Pas mal = excellent !

## Références
| Mot | De quoi s'agit-il ? |
|---|---|
| *pakjesavond* | 5 décembre : cadeaux et **poèmes** moqueurs |
| *beschuit met muisjes* | biscottes aux « petites souris » (anis) pour une naissance |
| *de Elfstedentocht* | course de patinage mythique, 11 villes de Frise |
| *poldermodel* | décider par consensus, en discutant longtemps |
| *kring* | l'anniversaire où l'on s'assoit **en cercle** |`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Leuk hoor. » dit sèchement", options: ["Très drôle… (vexé)", "Merci beaucoup", "J'adore"], reponse: "Très drôle… (vexé)" },
    { type: "paires", paires: [["de grap", "la blague"], ["eerlijk gezegd", "franchement"], ["de gezelligheid", "la convivialité"], ["Sinterklaas", "saint Nicolas"], ["de borrel", "l'apéro"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« beschuit met muisjes » se mange", options: ["pour une naissance", "à Pâques", "à un enterrement"], reponse: "pour une naissance" },
    { type: "ordre", question: "C'était juste une petite blague.", mots: ["Het", "was", "maar", "een", "grapje."], reponses: ["Het was maar een grapje."] },
    { type: "trous", question: "Het was maar een ___.", indice: "petite blague", reponses: ["grapje"] },
    { type: "dictee", audio: "Eerlijk gezegd vind ik het lelijk.", traduction: "Franchement, je trouve ça laid.", reponses: ["Eerlijk gezegd vind ik het lelijk."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Eerlijk gezegd… » annonce", options: ["une opinion franche", "un mensonge", "des excuses"], reponse: "une opinion franche" },
    { type: "ecoute", audio: "Gezelligheid kent geen tijd.", traduction: "Quand on est bien, on ne voit pas le temps passer.", options: ["Gezelligheid kent geen tijd.", "Sinterklaas komt uit Spanje.", "Vrijdag is er een borrel op het werk."], reponse: "Gezelligheid kent geen tijd." },
    { type: "traduction", sens: "fr-en", question: "Franchement, je trouve ça beau.", reponses: ["Eerlijk gezegd vind ik het mooi."] },
    { type: "ordre", question: "En retard ? On s'en fiche !", mots: ["Te", "laat?", "Lekker", "belangrijk!"], reponses: ["Te laat? Lekker belangrijk!"] },
    { type: "dictee", audio: "Vrijdag is er een borrel op het werk.", traduction: "Vendredi, il y a un apéro au travail.", reponses: ["Vrijdag is er een borrel op het werk."] },
  ],
});

Cours.lecon("neerlandais", {
  id: "c2-u01-l02",
  titre: "Sinterklaas, borrel, Elfstedentocht : les références",
  objectifs: ["Reconnaître les traditions", "Comprendre les allusions", "Participer sans impair"],
  vocabulaire: [
    { id: "nl.de-gezelligheid", en: "de gezelligheid", fr: "la convivialité", exemple: { en: "Gezelligheid kent geen tijd.", fr: "Quand on est bien, on ne voit pas le temps passer." } },
    { id: "nl.sinterklaas", en: "Sinterklaas", fr: "saint Nicolas", exemple: { en: "Sinterklaas komt uit Spanje.", fr: "Saint Nicolas vient d'Espagne." } },
    { id: "nl.de-borrel", en: "de borrel", fr: "l'apéro", exemple: { en: "Vrijdag is er een borrel op het werk.", fr: "Vendredi, il y a un apéro au travail." } },
    { id: "nl.koningsdag", en: "Koningsdag", fr: "la fête du roi", exemple: { en: "Op Koningsdag draagt iedereen oranje.", fr: "Le jour du Roi, tout le monde porte de l'orange." } },
    { id: "nl.het-gedicht", en: "het gedicht", fr: "le poème", exemple: { en: "Bij elk cadeau hoort een gedicht.", fr: "Chaque cadeau s'accompagne d'un poème." } },
    { id: "nl.schaatsen", en: "schaatsen", fr: "patiner", exemple: { en: "In de winter gaan we schaatsen.", fr: "En hiver, nous allons patiner." } },
  ],
  grammaire: `## Le calendrier
| Mot | De quoi s'agit-il ? |
|---|---|
| *Koningsdag* | 27 avril : brocantes dans la rue, tout en orange |
| *Dodenherdenking* | 4 mai, 20 h : deux minutes de silence |
| *Bevrijdingsdag* | 5 mai : fête de la Libération |
| *pakjesavond* | 5 décembre : cadeaux et **poèmes** moqueurs |

## Les allusions
| Mot | Sens |
|---|---|
| *beschuit met muisjes* | biscottes aux « petites souris » (anis) pour une naissance |
| *de Elfstedentocht* | course de patinage mythique, 11 villes de Frise |
| *poldermodel* | décider par consensus, en discutant longtemps |
| *kring* | l'anniversaire où l'on s'assoit **en cercle** |

## Sans impair
On arrive **à l'heure**, on ne reste pas dîner sans invitation, et on félicite tout le cercle : *Gefeliciteerd!*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« beschuit met muisjes » se mange", options: ["pour une naissance", "à Pâques", "à un enterrement"], reponse: "pour une naissance" },
    { type: "paires", paires: [["de gezelligheid", "la convivialité"], ["Sinterklaas", "saint Nicolas"], ["de borrel", "l'apéro"], ["Koningsdag", "la fête du roi"], ["het gedicht", "le poème"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« pakjesavond »", options: ["la soirée des cadeaux de saint Nicolas", "la nuit du déménagement", "le réveillon du Nouvel An"], reponse: "la soirée des cadeaux de saint Nicolas" },
    { type: "ordre", question: "Quand on est bien, on ne voit pas le temps passer.", mots: ["Gezelligheid", "kent", "geen", "tijd."], reponses: ["Gezelligheid kent geen tijd."] },
    { type: "trous", question: "Op Koningsdag draagt iedereen ___.", indice: "orange", reponses: ["oranje"] },
    { type: "dictee", audio: "Sinterklaas komt uit Spanje.", traduction: "Saint Nicolas vient d'Espagne.", reponses: ["Sinterklaas komt uit Spanje."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "De « Elfstedentocht » est une course", options: ["de patinage", "de vélos", "de bateaux"], reponse: "de patinage" },
    { type: "ecoute", audio: "Vrijdag is er een borrel op het werk.", traduction: "Vendredi, il y a un apéro au travail.", options: ["Vrijdag is er een borrel op het werk.", "Op Koningsdag draagt iedereen oranje.", "Bij elk cadeau hoort een gedicht."], reponse: "Vrijdag is er een borrel op het werk." },
    { type: "traduction", sens: "fr-en", question: "Vendredi, il y a un apéro au travail.", reponses: ["Vrijdag is er een borrel op het werk. / Er is vrijdag een borrel op het werk."] },
    { type: "ordre", question: "En hiver, nous allons patiner.", mots: ["In", "de", "winter", "gaan", "we", "schaatsen."], reponses: ["In de winter gaan we schaatsen."] },
    { type: "dictee", audio: "Bij elk cadeau hoort een gedicht.", traduction: "Chaque cadeau s'accompagne d'un poème.", reponses: ["Bij elk cadeau hoort een gedicht."] },
  ],
});

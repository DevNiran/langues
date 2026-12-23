Cours.lecon("allemand", {
  id: "c2-u04-l02",
  titre: "Doch wohl, ja wohl : combiner les particules",
  objectifs: ["Enchaîner deux particules", "Sentir l'effet produit", "Répondre sur le même ton"],
  vocabulaire: [
    { id: "de.doch-mal", en: "doch mal", fr: "donc un peu (invitation)", exemple: { en: "Komm doch mal vorbei!", fr: "Passe donc nous voir !" } },
    { id: "de.ja-wohl", en: "ja wohl", fr: "quand même (indignation)", exemple: { en: "Das ist ja wohl ein Witz!", fr: "C'est une plaisanterie, j'espère !" } },
    { id: "de.doch-wohl", en: "doch wohl", fr: "tout de même (évidence)", exemple: { en: "Das ist doch wohl klar.", fr: "C'est tout de même évident." } },
    { id: "de.schon-noch", en: "schon noch", fr: "bien finir par", exemple: { en: "Er wird schon noch kommen.", fr: "Il finira bien par venir." } },
    { id: "de.denn-auch", en: "denn auch", fr: "donc bien (question)", exemple: { en: "Hast du denn auch alles?", fr: "Tu as bien tout, au moins ?" } },
    { id: "de.aber-auch", en: "aber auch", fr: "vraiment (reproche tendre)", exemple: { en: "Du bist aber auch ungeduldig!", fr: "Ce que tu peux être impatient !" } },
  ],
  grammaire: `## Ce que l'on entend
| Phrase | Effet |
|---|---|
| *Komm **doch mal** vorbei!* | invitation chaleureuse |
| *Das ist **ja wohl** ein Witz!* | indignation |
| *Das ist **doch wohl** klar.* | évidence appuyée |
| *Er wird **schon noch** kommen.* | on rassure |
| *Das ist **aber auch** schwer!* | on compatit |

## L'ordre est fixe
*ja, denn* → *aber* → *doch* → *schon, wohl* → *mal* → *auch, noch*
- *Hör **doch mal** zu!* (jamais « mal doch »)
- *Das kannst du **ja wohl** selbst!*

## Aucune n'est traduisible seule
Le français passe par l'intonation, *donc*, *quand même*, *bien*, *tout de même*.

## Le dosage
Deux de suite : naturel. Trois : possible, très oral. *Gib mir **doch bitte mal** das Salz.*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Das ist ja wohl ein Witz! » exprime", options: ["l'indignation", "l'amusement", "la tristesse"], reponse: "l'indignation" },
    { type: "paires", paires: [["doch mal", "donc un peu (invitation)"], ["ja wohl", "quand même (indignation)"], ["doch wohl", "tout de même (évidence)"], ["schon noch", "bien finir par"], ["denn auch", "donc bien (question)"]] },
    { type: "trous", question: "Komm doch ___ vorbei!", indice: "un peu", reponses: ["mal"] },
    { type: "ordre", question: "Passe donc nous voir !", mots: ["Komm", "doch", "mal", "vorbei!"], reponses: ["Komm doch mal vorbei!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quel ordre est naturel ?", options: ["Hör doch mal zu!", "Hör mal doch zu!", "Mal hör doch zu!"], reponse: "Hör doch mal zu!" },
    { type: "dictee", audio: "Das ist ja wohl ein Witz!", traduction: "C'est une plaisanterie, j'espère !", reponses: ["Das ist ja wohl ein Witz!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Er wird schon noch kommen. »", options: ["Il finira bien par venir.", "Il est déjà venu.", "Il ne viendra plus."], reponse: "Il finira bien par venir." },
    { type: "ecoute", audio: "Das ist doch wohl klar.", traduction: "C'est tout de même évident.", options: ["Das ist doch wohl klar.", "Er wird schon noch kommen.", "Hast du denn auch alles?"], reponse: "Das ist doch wohl klar." },
    { type: "trous", question: "Das ist doch ___ klar.", indice: "tout de même (évidence)", reponses: ["wohl"] },
    { type: "ordre", question: "Ce que tu peux être impatient !", mots: ["Du", "bist", "aber", "auch", "ungeduldig!"], reponses: ["Du bist aber auch ungeduldig!"] },
    { type: "dictee", audio: "Hast du denn auch alles?", traduction: "Tu as bien tout, au moins ?", reponses: ["Hast du denn auch alles?"] },
  ],
});

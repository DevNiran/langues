Cours.lecon("neerlandais", {
  id: "b2-u06-l01",
  titre: "L'oral rapide",
  objectifs: ["Comprendre le débit rapide", "Repérer les formes réduites", "Restituer la forme complète"],
  vocabulaire: [
    { id: "nl.k", en: "'k", fr: "je (réduit, pour ik)", exemple: { en: "'k Weet het niet.", fr: "J'sais pas." } },
    { id: "nl.m-n", en: "m'n", fr: "mon (réduit)", exemple: { en: "Waar is m'n telefoon?", fr: "Où est mon téléphone ?" } },
    { id: "nl.ie", en: "ie", fr: "il (après le verbe)", exemple: { en: "Wat zei ie nou?", fr: "Qu'est-ce qu'il a dit, là ?" } },
    { id: "nl.effe", en: "effe", fr: "un petit moment (oral, pour even)", exemple: { en: "Wacht effe, joh!", fr: "Attends deux secondes !" } },
    { id: "nl.t", en: "'t", fr: "le / ça (réduit, pour het)", exemple: { en: "Hoe gaat 't met je?", fr: "Comment ça va ?" } },
    { id: "nl.zeg-maar", en: "zeg maar", fr: "disons / genre", exemple: { en: "Het is zeg maar een soort soep.", fr: "C'est, disons, une sorte de soupe." } },
  ],
  grammaire: `## Ce qui rétrécit
| Écrit | Entendu |
|---|---|
| *ik* | « 'k » |
| *het* | « 't » |
| *een* | « 'n » |
| *mijn, zijn* | « m'n, z'n » |
| *hij* (après verbe) | « ie » : *Komt **ie**?* |
| *haar* | « d'r » |
| *even* | « effe » |

## Le -n final disparaît
*lopen* → « lope », *eten* → « ete » (sauf dans l'est et en Flandre occidentale)

## Le g
Dur et raclé au nord ; doux (*zachte g*) au sud et en Flandre. **Les deux** sont parfaitement corrects.

## Combler les silences
*nou, eh, zeg maar, weet je wel, een soort van*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Komt ie? » =", options: ["Komt hij?", "Komt zij?", "Kom je?"], reponse: "Komt hij?" },
    { type: "paires", paires: [["'k", "je (réduit, pour ik)"], ["m'n", "mon (réduit)"], ["ie", "il (après le verbe)"], ["effe", "un petit moment (oral, pour even)"], ["'t", "le / ça (réduit, pour het)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« effe » =", options: ["even", "effen", "elf"], reponse: "even" },
    { type: "ordre", question: "J'sais pas.", mots: ["'k", "Weet", "het", "niet."], reponses: ["'k Weet het niet."] },
    { type: "trous", question: "« m'n » = ___", indice: "forme complète", reponses: ["mijn"] },
    { type: "dictee", audio: "Waar is m'n telefoon?", traduction: "Où est mon téléphone ?", reponses: ["Waar is m'n telefoon?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le g doux s'entend", options: ["en Flandre et au sud", "à Amsterdam", "à Groningue"], reponse: "en Flandre et au sud" },
    { type: "ecoute", audio: "Wat zei ie nou?", traduction: "Qu'est-ce qu'il a dit, là ?", options: ["Wat zei ie nou?", "Wacht effe, joh!", "Hoe gaat 't met je?"], reponse: "Wat zei ie nou?" },
    { type: "traduction", sens: "fr-en", question: "J'sais pas.", reponses: ["Ik weet het niet. / 'k Weet het niet."] },
    { type: "ordre", question: "C'est, disons, une sorte de soupe.", mots: ["Het", "is", "zeg", "maar", "een", "soort", "soep."], reponses: ["Het is zeg maar een soort soep."] },
    { type: "dictee", audio: "Hoe gaat 't met je?", traduction: "Comment ça va ?", reponses: ["Hoe gaat 't met je?"] },
  ],
});

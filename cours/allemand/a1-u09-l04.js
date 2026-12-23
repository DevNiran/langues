Cours.lecon("allemand", {
  id: "a1-u09-l04",
  titre: "Dieser, welcher : montrer et choisir",
  objectifs: ["Montrer un objet", "Demander lequel", "Essayer un vêtement"],
  vocabulaire: [
    { id: "de.dieser", en: "dieser", fr: "ce…-ci", exemple: { en: "Dieser Pullover ist warm.", fr: "Ce pull est chaud." } },
    { id: "de.diese", en: "diese", fr: "cette / ces", exemple: { en: "Diese Schuhe sind zu klein.", fr: "Ces chaussures sont trop petites." } },
    { id: "de.welcher", en: "welcher", fr: "quel, lequel", exemple: { en: "Welcher Zug fährt nach Bonn?", fr: "Quel train va à Bonn ?" } },
    { id: "de.die-gro-e", en: "die Größe", fr: "la taille", exemple: { en: "Haben Sie das in Größe achtunddreißig?", fr: "Avez-vous ça en taille trente-huit ?" } },
    { id: "de.anprobieren", en: "anprobieren", fr: "essayer (un vêtement)", exemple: { en: "Kann ich diese Hose anprobieren?", fr: "Puis-je essayer ce pantalon ?" } },
    { id: "de.das-da", en: "das da", fr: "ça, là", exemple: { en: "Was ist das da?", fr: "C'est quoi, ça ?" } },
  ],
  grammaire: `## Dieser prend les terminaisons de der
| | m. | f. | n. | pl. |
|---|---|---|---|---|
| nom. | *dies**er*** | *dies**e*** | *dies**es*** | *dies**e*** |
| acc. | *dies**en*** | *dies**e*** | *dies**es*** | *dies**e*** |

*Ich nehme **diesen** Pullover.* — Je prends ce pull.

## Welcher : pareil
***Welcher** Mann? **Welche** Frau? **Welches** Kind?* — *Welchen nehmen Sie? — **Diesen** hier.*

## À l'oral : der, die, das
On accentue simplement l'article : *Ich nehme **den** da.* — Je prends celui-là.

*hier* = ici ; *da* = là ; *dort* = là-bas

## Désigner sans nommer
***Das** ist schön.* — C'est beau. Toujours *das*, même au pluriel : ***Das** sind meine Eltern.*`,
  exercices: [
    { type: "trous", question: "Ich nehme ___ Pullover. (der)", indice: "ce", reponses: ["diesen"] },
    { type: "paires", paires: [["dieser", "ce…-ci"], ["diese", "cette / ces"], ["welcher", "quel, lequel"], ["die Größe", "la taille"], ["anprobieren", "essayer (un vêtement)"]] },
    { type: "trous", question: "___ Schuhe sind schön.", indice: "ces", reponses: ["Diese"] },
    { type: "ordre", question: "Ce pull est chaud.", mots: ["Dieser", "Pullover", "ist", "warm."], reponses: ["Dieser Pullover ist warm."] },
    { type: "trous", question: "___ Zug fährt nach Bonn?", indice: "quel", reponses: ["Welcher"] },
    { type: "dictee", audio: "Diese Schuhe sind zu klein.", traduction: "Ces chaussures sont trop petites.", reponses: ["Diese Schuhe sind zu klein."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ce sont mes parents. »", options: ["Das sind meine Eltern.", "Die ist meine Eltern.", "Diese sein meine Eltern."], reponse: "Das sind meine Eltern." },
    { type: "ecoute", audio: "Welcher Zug fährt nach Bonn?", traduction: "Quel train va à Bonn ?", options: ["Welcher Zug fährt nach Bonn?", "Haben Sie das in Größe achtunddreißig?", "Kann ich diese Hose anprobieren?"], reponse: "Welcher Zug fährt nach Bonn?" },
    { type: "traduction", sens: "fr-en", question: "Puis-je essayer ce pantalon ?", reponses: ["Kann ich diese Hose anprobieren? / Darf ich diese Hose anprobieren?"] },
    { type: "ordre", question: "C'est quoi, ça ?", mots: ["Was", "ist", "das", "da?"], reponses: ["Was ist das da?"] },
    { type: "dictee", audio: "Kann ich diese Hose anprobieren?", traduction: "Puis-je essayer ce pantalon ?", reponses: ["Kann ich diese Hose anprobieren?"] },
  ],
});

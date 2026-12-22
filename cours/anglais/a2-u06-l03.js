Cours.lecon("anglais", {
  id: "a2-u06-l03",
  titre: "Too much, enough",
  objectifs: ["Dire « trop »", "Dire « assez » et bien le placer", "Se plaindre poliment"],
  vocabulaire: [
    { id: "en.too-a2-u06-l03", en: "too", fr: "trop (+ adjectif)", exemple: { en: "This coffee is too hot.", fr: "Ce café est trop chaud." } },
    { id: "en.too-much", en: "too much", fr: "trop (de), indénombrable", exemple: { en: "You eat too much sugar.", fr: "Tu manges trop de sucre." } },
    { id: "en.too-many", en: "too many", fr: "trop de, dénombrable", exemple: { en: "There are too many cars.", fr: "Il y a trop de voitures." } },
    { id: "en.enough", en: "enough", fr: "assez (de)", note: "Se prononce « inaf ».", exemple: { en: "We don't have enough money.", fr: "Nous n'avons pas assez d'argent." } },
    { id: "en.old-enough", en: "old enough", fr: "assez âgé", exemple: { en: "He isn't old enough to drive.", fr: "Il n'est pas assez âgé pour conduire." } },
    { id: "en.loud", en: "loud", fr: "fort / bruyant", exemple: { en: "The music is too loud.", fr: "La musique est trop forte." } },
    { id: "en.sugar", en: "sugar", fr: "sucre", exemple: { en: "There isn't enough sugar.", fr: "Il n'y a pas assez de sucre." } },
    { id: "en.noise", en: "noise", fr: "bruit", exemple: { en: "They make too much noise.", fr: "Ils font trop de bruit." } },
  ],
  grammaire: `## Trop
| Devant… | Mot | Exemple |
|---|---|---|
| un adjectif | too | *too hot* |
| un indénombrable | too much | *too much sugar* |
| un pluriel | too many | *too many cars* |

« too much hot » est **faux**.

## Assez : la place change
- **avant** le nom : *enough money*
- **après** l'adjectif : *old **enough***

## Trop… pour, assez… pour : to
- *It's too cold **to** swim.* — Il fait trop froid pour nager.
- *She's old enough **to** vote.* — Elle est assez grande pour voter.

## Too ou very ?
*very* = très ; *too* = trop, donc il y a un problème.`,
  exercices: [
    { type: "trous", question: "There are too ___ cars.", indice: "trop de", reponses: ["many"] },
    { type: "paires", paires: [["too", "trop (+ adjectif)"], ["too much", "trop (de), indénombrable"], ["too many", "trop de, dénombrable"], ["enough", "assez (de)"], ["old enough", "assez âgé"]] },
    { type: "trous", question: "You drink too ___ coffee.", indice: "trop de", reponses: ["much"] },
    { type: "ordre", question: "Ce café est trop chaud.", mots: ["This", "coffee", "is", "too", "hot."], reponses: ["This coffee is too hot."] },
    { type: "trous", question: "He isn't old ___ to drive.", indice: "assez", reponses: ["enough"] },
    { type: "dictee", audio: "You eat too much sugar.", traduction: "Tu manges trop de sucre.", reponses: ["You eat too much sugar."] },
    { type: "traduction", sens: "fr-en", question: "Ce café est trop chaud.", reponses: ["This coffee is too hot."] },
    { type: "ecoute", audio: "There are too many cars.", traduction: "Il y a trop de voitures.", options: ["There are too many cars.", "We don't have enough money.", "He isn't old enough to drive."], reponse: "There are too many cars." },
    { type: "traduction", sens: "fr-en", question: "Nous n'avons pas assez de temps.", reponses: ["We don't have enough time. / We haven't got enough time. / We do not have enough time. / We have not got enough time."] },
    { type: "ordre", question: "Ils font trop de bruit.", mots: ["They", "make", "too", "much", "noise."], reponses: ["They make too much noise."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il fait trop froid pour nager. »", options: ["It's too cold to swim.", "It's too much cold for swim.", "It's too cold for to swim."], reponse: "It's too cold to swim." },
    { type: "dictee", audio: "There isn't enough sugar.", traduction: "Il n'y a pas assez de sucre.", reponses: ["There isn't enough sugar. / There is not enough sugar."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« assez grand »", options: ["big enough", "enough big", "enough bigger"], reponse: "big enough" },
  ],
});

Cours.lecon("allemand", {
  id: "a1-u04-l02",
  titre: "Nicht ou kein ?",
  objectifs: ["Choisir nicht ou kein", "Placer nicht", "Répondre avec doch"],
  vocabulaire: [
    { id: "de.nicht", en: "nicht", fr: "ne… pas", exemple: { en: "Ich komme heute nicht.", fr: "Je ne viens pas aujourd'hui." } },
    { id: "de.kein", en: "kein", fr: "pas de", exemple: { en: "Ich habe kein Geld.", fr: "Je n'ai pas d'argent." } },
    { id: "de.keine-ahnung", en: "keine Ahnung", fr: "aucune idée", exemple: { en: "Ich habe keine Ahnung.", fr: "Je n'ai aucune idée." } },
    { id: "de.doch", en: "doch", fr: "si (après une négation)", exemple: { en: "Doch, ich komme!", fr: "Si, je viens !" } },
    { id: "de.die-zeit", en: "die Zeit", fr: "le temps (durée)", exemple: { en: "Ich habe leider keine Zeit.", fr: "Je n'ai malheureusement pas le temps." } },
    { id: "de.das-auto", en: "das Auto", fr: "la voiture", exemple: { en: "Wir haben kein Auto.", fr: "Nous n'avons pas de voiture." } },
  ],
  grammaire: `## Kein nie un nom sans « le »
Là où l'on aurait *ein* ou rien, on met *kein* :
- *Ich habe **ein** Auto.* → *Ich habe **kein** Auto.*
- *Ich habe Zeit.* → *Ich habe **keine** Zeit.*

*kein* prend les mêmes terminaisons que *ein* : *kein**en** Hund, kein**e** Katze, kein Auto, kein**e** Kinder*.

## Nicht nie tout le reste
| Place | Exemple |
|---|---|
| en fin de phrase | *Ich verstehe das **nicht**.* |
| avant un adjectif | *Das ist **nicht** gut.* |
| avant un lieu | *Ich wohne **nicht** in Bonn.* |

## Doch = si
*Kommst du nicht? — **Doch!***`,
  exercices: [
    { type: "trous", question: "Ich habe ___ Geld. (das)", indice: "pas d'", reponses: ["kein"] },
    { type: "paires", paires: [["nicht", "ne… pas"], ["kein", "pas de"], ["keine Ahnung", "aucune idée"], ["doch", "si (après une négation)"], ["die Zeit", "le temps (durée)"]] },
    { type: "trous", question: "Das ist ___ gut.", indice: "pas", reponses: ["nicht"] },
    { type: "ordre", question: "Je ne viens pas aujourd'hui.", mots: ["Ich", "komme", "heute", "nicht."], reponses: ["Ich komme heute nicht."] },
    { type: "trous", question: "Ich habe ___ Hund. (der)", indice: "pas de", reponses: ["keinen"] },
    { type: "dictee", audio: "Ich habe kein Geld.", traduction: "Je n'ai pas d'argent.", reponses: ["Ich habe kein Geld."] },
    { type: "traduction", sens: "fr-en", question: "Je ne comprends pas.", reponses: ["Ich verstehe nicht. / Ich verstehe das nicht."] },
    { type: "ecoute", audio: "Ich habe keine Ahnung.", traduction: "Je n'ai aucune idée.", options: ["Ich habe keine Ahnung.", "Doch, ich komme!", "Ich habe leider keine Zeit."], reponse: "Ich habe keine Ahnung." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Tu n'as pas faim ? — Si ! »", options: ["Doch!", "Ja!", "Nein!"], reponse: "Doch!" },
    { type: "ordre", question: "Nous n'avons pas de voiture.", mots: ["Wir", "haben", "kein", "Auto."], reponses: ["Wir haben kein Auto."] },
    { type: "dictee", audio: "Ich habe leider keine Zeit.", traduction: "Je n'ai malheureusement pas le temps.", reponses: ["Ich habe leider keine Zeit."] },
  ],
});

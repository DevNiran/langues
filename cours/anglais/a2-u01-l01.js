Cours.lecon("anglais", {
  id: "a2-u01-l01",
  titre: "Les verbes irréguliers (1)",
  objectifs: ["Retenir 10 verbes irréguliers de plus", "Les classer par famille de sons", "Les utiliser dans un récit"],
  vocabulaire: [
    { id: "en.began", en: "began", fr: "a commencé (begin)", exemple: { en: "The film began at nine.", fr: "Le film a commencé à neuf heures." } },
    { id: "en.drank", en: "drank", fr: "a bu (drink)", exemple: { en: "We drank coffee together.", fr: "Nous avons bu un café ensemble." } },
    { id: "en.sang", en: "sang", fr: "a chanté (sing)", exemple: { en: "She sang a beautiful song.", fr: "Elle a chanté une belle chanson." } },
    { id: "en.broke", en: "broke", fr: "a cassé (break)", exemple: { en: "He broke his leg.", fr: "Il s'est cassé la jambe." } },
    { id: "en.spoke", en: "spoke", fr: "a parlé (speak)", exemple: { en: "I spoke to the manager.", fr: "J'ai parlé au responsable." } },
    { id: "en.drove", en: "drove", fr: "a conduit (drive)", exemple: { en: "They drove all night.", fr: "Ils ont conduit toute la nuit." } },
    { id: "en.brought", en: "brought", fr: "a apporté (bring)", exemple: { en: "She brought some flowers.", fr: "Elle a apporté des fleurs." } },
    { id: "en.taught", en: "taught", fr: "a enseigné (teach)", exemple: { en: "He taught me English.", fr: "Il m'a appris l'anglais." } },
    { id: "en.slept", en: "slept", fr: "a dormi (sleep)", exemple: { en: "I slept very well.", fr: "J'ai très bien dormi." } },
    { id: "en.felt", en: "felt", fr: "s'est senti (feel)", exemple: { en: "She felt better after lunch.", fr: "Elle s'est sentie mieux après le déjeuner." } },
  ],
  grammaire: `## Apprendre par familles
| Famille | Base | Prétérit |
|---|---|---|
| i → a | begin, drink, sing, swim | *began, drank, sang, swam* |
| → o | break, speak, drive, write | *broke, spoke, drove, wrote* |
| → -ought / -aught | bring, buy, think, teach, catch | *brought, bought, thought, taught, caught* |
| → -ept / -elt | sleep, keep, feel | *slept, kept, felt* |

## Se dire soi-même
Deux verbes qui n'ont pas besoin de « se » : *I felt* (je me suis senti), *I got up* (je me suis levé).

## Avec le corps : my, his, her
*He broke **his** leg.* — Il s'est cassé **la** jambe. L'anglais emploie le possessif.`,
  exercices: [
    { type: "trous", question: "The film ___ (begin) at nine.", indice: "commencer", reponses: ["began"] },
    { type: "paires", paires: [["began", "a commencé (begin)"], ["drank", "a bu (drink)"], ["sang", "a chanté (sing)"], ["broke", "a cassé (break)"], ["spoke", "a parlé (speak)"]] },
    { type: "trous", question: "She ___ (bring) some flowers.", indice: "apporter", reponses: ["brought"] },
    { type: "ordre", question: "Le film a commencé à neuf heures.", mots: ["The", "film", "began", "at", "nine."], reponses: ["The film began at nine."] },
    { type: "trous", question: "I ___ (sleep) very well.", indice: "dormir", reponses: ["slept"] },
    { type: "dictee", audio: "We drank coffee together.", traduction: "Nous avons bu un café ensemble.", reponses: ["We drank coffee together."] },
    { type: "traduction", sens: "fr-en", question: "Il s'est cassé la jambe.", reponses: ["He broke his leg."] },
    { type: "ecoute", audio: "She sang a beautiful song.", traduction: "Elle a chanté une belle chanson.", options: ["She sang a beautiful song.", "He broke his leg.", "I spoke to the manager."], reponse: "She sang a beautiful song." },
    { type: "traduction", sens: "fr-en", question: "J'ai parlé au responsable.", reponses: ["I spoke to the manager. / I talked to the manager."] },
    { type: "ordre", question: "Elle s'est sentie mieux après le déjeuner.", mots: ["She", "felt", "better", "after", "lunch."], reponses: ["She felt better after lunch."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "passé de « teach »", options: ["taught", "teached", "tought"], reponse: "taught" },
    { type: "dictee", audio: "I slept very well.", traduction: "J'ai très bien dormi.", reponses: ["I slept very well."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Elle a chanté. »", options: ["She sang.", "She singed.", "She sung."], reponse: "She sang." },
  ],
});

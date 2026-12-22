Cours.lecon("allemand", {
  id: "c2-u03-l01",
  titre: "Les dialectes",
  objectifs: ["Situer les dialectes", "Reconnaître bavarois, souabe et suisse allemand", "Comprendre quelques phrases"],
  vocabulaire: [
    { id: "de.der-dialekt", en: "der Dialekt", fr: "le dialecte", exemple: { en: "Ich verstehe diesen Dialekt nicht.", fr: "Je ne comprends pas ce dialecte." } },
    { id: "de.i-mog-di", en: "i mog di", fr: "je t'aime bien (bavarois)", exemple: { en: "I mog di, sagt sie.", fr: "« Je t'aime bien », dit-elle." } },
    { id: "de.das-hausle", en: "das Häusle", fr: "la petite maison (souabe)", exemple: { en: "Er baut sich ein Häusle.", fr: "Il se construit une petite maison." } },
    { id: "de.chuchichaschtli", en: "Chuchichäschtli", fr: "petit placard de cuisine (suisse)", exemple: { en: "Sag mal \"Chuchichäschtli\"!", fr: "Dis un peu « Chuchichäschtli » !" } },
    { id: "de.moin", en: "Moin", fr: "bonjour (nord, toute la journée)", exemple: { en: "Moin, alles gut bei euch?", fr: "Bonjour, tout va bien chez vous ?" } },
    { id: "de.das-hochdeutsch", en: "das Hochdeutsch", fr: "l'allemand standard", exemple: { en: "Er spricht reines Hochdeutsch.", fr: "Il parle un allemand très pur." } },
  ],
  grammaire: `## Quatre portraits
| Standard | Bavarois | Souabe | Suisse |
|---|---|---|---|
| *ich* | *i* | *i* | *ich, i* |
| *nicht* | *ned* | *net* | *nöd, nid* |
| *Das ist gut.* | *Des is guad.* | *Des isch gut.* | *Das isch guet.* |
| *Mädchen* | *Madl* | *Mädle* | *Meitli* |
| *Häuschen* | *Häusl* | *Häusle* | *Hüsli* |

## Des repères
- « **isch** » pour *ist* : sud-ouest et Suisse
- diminutif **-le** : souabe ; **-l, -erl** : bavarois ; **-li** : suisse
- **k → ch** en Suisse : *Küche → Chuchi*
- au nord, le *Plattdeutsch* garde les anciens sons : *ik, dat, Water* (ich, das, Wasser)

## Pas d'inquiétude
Tout le monde comprend l'allemand standard. Dites : *Könnten Sie bitte Hochdeutsch sprechen?*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Des isch gut » vient plutôt", options: ["du sud-ouest", "de Hambourg", "de Berlin"], reponse: "du sud-ouest" },
    { type: "paires", paires: [["der Dialekt", "le dialecte"], ["i mog di", "je t'aime bien (bavarois)"], ["das Häusle", "la petite maison (souabe)"], ["Chuchichäschtli", "petit placard de cuisine (suisse)"], ["Moin", "bonjour (nord, toute la journée)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Diminutif suisse", options: ["-li", "-le", "-chen"], reponse: "-li" },
    { type: "ordre", question: "Je ne comprends pas ce dialecte.", mots: ["Ich", "verstehe", "diesen", "Dialekt", "nicht."], reponses: ["Ich verstehe diesen Dialekt nicht."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Moin » se dit", options: ["au nord, à toute heure", "en Bavière le matin", "en Suisse le soir"], reponse: "au nord, à toute heure" },
    { type: "dictee", audio: "I mog di, sagt sie.", traduction: "« Je t'aime bien », dit-elle.", reponses: ["I mog di, sagt sie."] },
    { type: "trous", question: "« ned » (bavarois) = ___", indice: "forme standard", reponses: ["nicht"] },
    { type: "ecoute", audio: "Er baut sich ein Häusle.", traduction: "Il se construit une petite maison.", options: ["Er baut sich ein Häusle.", "Sag mal \"Chuchichäschtli\"!", "Moin, alles gut bei euch?"], reponse: "Er baut sich ein Häusle." },
    { type: "traduction", sens: "fr-en", question: "Je ne comprends pas ce dialecte.", reponses: ["Ich verstehe diesen Dialekt nicht."] },
    { type: "ordre", question: "Il parle un allemand très pur.", mots: ["Er", "spricht", "reines", "Hochdeutsch."], reponses: ["Er spricht reines Hochdeutsch."] },
    { type: "dictee", audio: "Moin, alles gut bei euch?", traduction: "Bonjour, tout va bien chez vous ?", reponses: ["Moin, alles gut bei euch?"] },
  ],
});

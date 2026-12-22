Cours.lecon("italien", {
  id: "a1-u12-l03",
  titre: "Ne et ci",
  objectifs: ["Comprendre ne", "Comprendre ci", "Les employer dans des phrases courantes"],
  vocabulaire: [
    { id: "it.ne", en: "ne", fr: "en", exemple: { en: "Ne vuoi un po'?", fr: "Tu en veux un peu ?" } },
    { id: "it.ci-a1-u12-l03", en: "ci", fr: "y", exemple: { en: "Ci vado ogni estate.", fr: "J'y vais chaque été." } },
    { id: "it.quanti", en: "quanti", fr: "combien de", exemple: { en: "Quanti ne vuoi?", fr: "Combien en veux-tu ?" } },
    { id: "it.nessuno", en: "nessuno", fr: "aucun / personne", exemple: { en: "Non ne ho nessuno.", fr: "Je n'en ai aucun." } },
    { id: "it.ci-penso-io", en: "ci penso io", fr: "je m'en occupe", exemple: { en: "Tranquillo, ci penso io.", fr: "T'inquiète, je m'en occupe." } },
    { id: "it.ci-vuole", en: "ci vuole", fr: "il faut (temps, chose)", note: "Pluriel : ci vogliono due ore.", exemple: { en: "Ci vuole un'ora.", fr: "Il faut une heure." } },
  ],
  grammaire: `## Ne = en
- quantité : *Quante mele vuoi? — **Ne** voglio tre.*
- « de cela » : *Non **ne** parlo mai.*

## Ci = y
- lieu : *Vai a Roma? — Sì, **ci** vado domani.*
- « à cela » : ***Ci** penso.* — J'y pense.

## La bonne nouvelle
Le français a exactement les mêmes : *ne* = **en**, *ci* = **y**.

## Trois expressions
*Ci vuole tempo.* (il faut du temps) — *Ce l'ho.* (je l'ai) — *Non ce la faccio.* (je n'y arrive pas)`,
  exercices: [
    { type: "trous", question: "Quanti libri hai? ___ ho dieci.", indice: "en", reponses: ["Ne"] },
    { type: "paires", paires: [["ne", "en"], ["ci", "y"], ["quanti", "combien de"], ["nessuno", "aucun / personne"], ["ci penso io", "je m'en occupe"]] },
    { type: "trous", question: "Vai al mare? Sì, ___ vado.", indice: "y", reponses: ["ci"] },
    { type: "ordre", question: "Tu en veux un peu ?", mots: ["Ne", "vuoi", "un", "po'?"], reponses: ["Ne vuoi un po'?"] },
    { type: "traduction", sens: "fr-en", question: "J'en veux deux.", reponses: ["Ne voglio due."] },
    { type: "dictee", audio: "Ci vado ogni estate.", traduction: "J'y vais chaque été.", reponses: ["Ci vado ogni estate."] },
    { type: "traduction", sens: "fr-en", question: "J'y pense.", reponses: ["Ci penso."] },
    { type: "ecoute", audio: "Quanti ne vuoi?", traduction: "Combien en veux-tu ?", options: ["Quanti ne vuoi?", "Non ne ho nessuno.", "Tranquillo, ci penso io."], reponse: "Quanti ne vuoi?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je n'y arrive pas. »", options: ["Non ce la faccio.", "Non ci arrivo la.", "Non ne faccio."], reponse: "Non ce la faccio." },
    { type: "ordre", question: "Il faut une heure.", mots: ["Ci", "vuole", "un'ora."], reponses: ["Ci vuole un'ora."] },
    { type: "dictee", audio: "Tranquillo, ci penso io.", traduction: "T'inquiète, je m'en occupe.", reponses: ["Tranquillo, ci penso io."] },
  ],
});

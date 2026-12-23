Cours.lecon("italien", {
  id: "a1-u12-l04",
  titre: "Ci : y",
  objectifs: ["Remplacer un lieu", "Dire « y penser »", "Employer les expressions avec ci"],
  vocabulaire: [
    { id: "it.ci-a1-u12-l03", en: "ci", fr: "y", exemple: { en: "Ci vado ogni estate.", fr: "J'y vais chaque été." } },
    { id: "it.ci-penso-io", en: "ci penso io", fr: "je m'en occupe", exemple: { en: "Tranquillo, ci penso io.", fr: "T'inquiète, je m'en occupe." } },
    { id: "it.ci-vuole", en: "ci vuole", fr: "il faut (temps, chose)", note: "Pluriel : ci vogliono due ore.", exemple: { en: "Ci vuole un'ora.", fr: "Il faut une heure." } },
    { id: "it.ci-vediamo", en: "ci vediamo", fr: "on se voit / à bientôt", note: "Ici, ci = « nous ».", exemple: { en: "Ci vediamo domani alle otto.", fr: "On se voit demain à huit heures." } },
    { id: "it.ci-provo", en: "ci provo", fr: "j'essaie", exemple: { en: "È difficile, ma ci provo.", fr: "C'est difficile, mais j'essaie." } },
    { id: "it.andarci", en: "andarci", fr: "y aller", exemple: { en: "Non voglio andarci da solo.", fr: "Je ne veux pas y aller seul." } },
  ],
  grammaire: `## Ci = y
| Emploi | Exemple |
|---|---|
| un lieu | *Vai a Roma? — Sì, **ci** vado domani.* |
| « à cela » | ***Ci** penso.* — J'y pense. |

## La place
- avant le verbe : *Non **ci** vado.*
- collé à l'infinitif : *Voglio andar**ci**.*

## Un ci, trois sens
| | |
|---|---|
| y | ***Ci** vado.* |
| nous | ***Ci** vede.* — Il nous voit. |
| il y a | ***C'**è, **ci** sono* |

## Deux expressions à savoir tout de suite
*Ce l'ho.* (je l'ai) — *Non ce la faccio.* (je n'y arrive pas)`,
  exercices: [
    { type: "trous", question: "Vai al mare? Sì, ___ vado.", indice: "y", reponses: ["ci"] },
    { type: "paires", paires: [["ci", "y"], ["ci penso io", "je m'en occupe"], ["ci vuole", "il faut (temps, chose)"], ["ci vediamo", "on se voit / à bientôt"], ["ci provo", "j'essaie"]] },
    { type: "trous", question: "Non voglio andar___ da solo.", indice: "y (collé)", reponses: ["ci"] },
    { type: "ordre", question: "J'y vais chaque été.", mots: ["Ci", "vado", "ogni", "estate."], reponses: ["Ci vado ogni estate."] },
    { type: "traduction", sens: "fr-en", question: "J'y pense.", reponses: ["Ci penso."] },
    { type: "dictee", audio: "Tranquillo, ci penso io.", traduction: "T'inquiète, je m'en occupe.", reponses: ["Tranquillo, ci penso io."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je n'y arrive pas. »", options: ["Non ce la faccio.", "Non ci arrivo la.", "Non ne faccio."], reponse: "Non ce la faccio." },
    { type: "ecoute", audio: "Ci vuole un'ora.", traduction: "Il faut une heure.", options: ["Ci vuole un'ora.", "Ci vediamo domani alle otto.", "È difficile, ma ci provo."], reponse: "Ci vuole un'ora." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ci vuole un'ora. »", options: ["Il faut une heure.", "Il nous veut une heure.", "Il y a une heure."], reponse: "Il faut une heure." },
    { type: "ordre", question: "Je ne veux pas y aller seul.", mots: ["Non", "voglio", "andarci", "da", "solo."], reponses: ["Non voglio andarci da solo."] },
    { type: "dictee", audio: "È difficile, ma ci provo.", traduction: "C'est difficile, mais j'essaie.", reponses: ["È difficile, ma ci provo."] },
  ],
});

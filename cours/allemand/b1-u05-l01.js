Cours.lecon("allemand", {
  id: "b1-u05-l01",
  titre: "Würde, hätte, wäre",
  objectifs: ["Former le Konjunktiv II", "Exprimer un souhait", "Demander avec politesse"],
  vocabulaire: [
    { id: "de.ich-wurde", en: "ich würde", fr: "je (+ conditionnel)", exemple: { en: "Ich würde gern reisen.", fr: "J'aimerais voyager." } },
    { id: "de.ich-hatte-b1-u05-l01", en: "ich hätte", fr: "j'aurais", exemple: { en: "Ich hätte gern mehr Zeit.", fr: "J'aimerais avoir plus de temps." } },
    { id: "de.ich-ware", en: "ich wäre", fr: "je serais", exemple: { en: "Ich wäre jetzt lieber am Meer.", fr: "Je préférerais être à la mer." } },
    { id: "de.konnten-sie", en: "könnten Sie", fr: "pourriez-vous", exemple: { en: "Könnten Sie mir bitte helfen?", fr: "Pourriez-vous m'aider, s'il vous plaît ?" } },
    { id: "de.durfte-ich", en: "dürfte ich", fr: "puis-je (très poli)", exemple: { en: "Dürfte ich kurz stören?", fr: "Puis-je vous déranger un instant ?" } },
    { id: "de.es-ware-schon", en: "es wäre schön", fr: "ce serait bien", exemple: { en: "Es wäre schön, dich zu sehen.", fr: "Ce serait bien de te voir." } },
  ],
  grammaire: `## Würde + infinitif à la fin
| | |
|---|---|
| ich, er | *würde* |
| du | *würdest* |
| wir, sie, Sie | *würden* |
| ihr | *würdet* |

## Formes courtes, à connaître
| Prétérit | Konjunktiv II |
|---|---|
| *war* | ***wäre*** |
| *hatte* | ***hätte*** |
| *konnte* | ***könnte*** |
| *musste* | ***müsste*** |
| *durfte* | ***dürfte*** |
| *sollte* | *sollte* |

Le tréma fait toute la différence : *hatte* j'avais / *hätte* j'aurais.

## Souhaiter : + gern
*Ich **würde gern** reisen.* — *Ich **hätte gern** einen Hund.* — *Ich **wäre gern** reich.*

## Politesse
*Könnten Sie…? Dürfte ich…? Hätten Sie…? Würden Sie…?*`,
  exercices: [
    { type: "trous", question: "Ich ___ gern reisen.", indice: "j'aimerais", reponses: ["würde"] },
    { type: "paires", paires: [["ich würde", "je (+ conditionnel)"], ["ich hätte", "j'aurais"], ["ich wäre", "je serais"], ["könnten Sie", "pourriez-vous"], ["dürfte ich", "puis-je (très poli)"]] },
    { type: "trous", question: "___ Sie mir helfen?", indice: "pourriez", reponses: ["Könnten"] },
    { type: "ordre", question: "J'aimerais voyager.", mots: ["Ich", "würde", "gern", "reisen."], reponses: ["Ich würde gern reisen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« j'aurais »", options: ["ich hätte", "ich hatte", "ich habe"], reponse: "ich hätte" },
    { type: "dictee", audio: "Ich hätte gern mehr Zeit.", traduction: "J'aimerais avoir plus de temps.", reponses: ["Ich hätte gern mehr Zeit."] },
    { type: "traduction", sens: "fr-en", question: "Je serais content. (froh)", reponses: ["Ich wäre froh."] },
    { type: "ecoute", audio: "Ich wäre jetzt lieber am Meer.", traduction: "Je préférerais être à la mer.", options: ["Ich wäre jetzt lieber am Meer.", "Könnten Sie mir bitte helfen?", "Dürfte ich kurz stören?"], reponse: "Ich wäre jetzt lieber am Meer." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le plus poli :", options: ["Könnten Sie das Fenster schließen?", "Schließen Sie das Fenster!", "Können Sie das Fenster schließen?"], reponse: "Könnten Sie das Fenster schließen?" },
    { type: "ordre", question: "Ce serait bien de te voir.", mots: ["Es", "wäre", "schön,", "dich", "zu", "sehen."], reponses: ["Es wäre schön, dich zu sehen."] },
    { type: "dictee", audio: "Dürfte ich kurz stören?", traduction: "Puis-je vous déranger un instant ?", reponses: ["Dürfte ich kurz stören?"] },
  ],
});

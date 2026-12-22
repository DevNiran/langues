Cours.lecon("allemand", {
  id: "b1-u05-l01",
  titre: "Würde, hätte, wäre",
  objectifs: ["Former le Konjunktiv II", "Exprimer un souhait", "Demander avec politesse"],
  vocabulaire: [
    { id: "de.ich-wurde", en: "ich würde", fr: "je (+ conditionnel)", exemple: { en: "Ich würde gern reisen.", fr: "J'aimerais voyager." } },
    { id: "de.ich-hatte-b1-u05-l01", en: "ich hätte", fr: "j'aurais", exemple: { en: "Ich hätte gern mehr Zeit.", fr: "J'aimerais avoir plus de temps." } },
    { id: "de.ich-ware", en: "ich wäre", fr: "je serais", exemple: { en: "Ich wäre jetzt lieber am Meer.", fr: "Je préférerais être à la mer." } },
    { id: "de.konnten-sie", en: "könnten Sie", fr: "pourriez-vous", exemple: { en: "Könnten Sie mir bitte helfen?", fr: "Pourriez-vous m'aider, s'il vous plaît ?" } },
    { id: "de.an-deiner-stelle", en: "an deiner Stelle", fr: "à ta place", exemple: { en: "An deiner Stelle würde ich warten.", fr: "À ta place, j'attendrais." } },
    { id: "de.du-solltest", en: "du solltest", fr: "tu devrais", exemple: { en: "Du solltest mehr schlafen.", fr: "Tu devrais dormir davantage." } },
  ],
  grammaire: `## Würde + infinitif
*ich würde, du würdest, er würde, wir würden, ihr würdet, sie würden* … **infinitif à la fin**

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

## Wenn : conditionnel des deux côtés
*Wenn ich reich **wäre**, **würde** ich reisen.* Le français met l'imparfait après « si », l'allemand **non**.

## Politesse
*Könnten Sie…? Dürfte ich…? Hätten Sie…?*`,
  exercices: [
    { type: "trous", question: "Ich ___ gern reisen.", indice: "j'aimerais", reponses: ["würde"] },
    { type: "paires", paires: [["ich würde", "je (+ conditionnel)"], ["ich hätte", "j'aurais"], ["ich wäre", "je serais"], ["könnten Sie", "pourriez-vous"], ["an deiner Stelle", "à ta place"]] },
    { type: "trous", question: "Wenn ich reich ___, …", indice: "étais", reponses: ["wäre"] },
    { type: "ordre", question: "J'aimerais voyager.", mots: ["Ich", "würde", "gern", "reisen."], reponses: ["Ich würde gern reisen."] },
    { type: "trous", question: "___ Sie mir helfen?", indice: "pourriez", reponses: ["Könnten"] },
    { type: "dictee", audio: "Ich hätte gern mehr Zeit.", traduction: "J'aimerais avoir plus de temps.", reponses: ["Ich hätte gern mehr Zeit."] },
    { type: "traduction", sens: "fr-en", question: "À ta place, j'attendrais.", reponses: ["An deiner Stelle würde ich warten. / Ich würde an deiner Stelle warten."] },
    { type: "ecoute", audio: "Ich wäre jetzt lieber am Meer.", traduction: "Je préférerais être à la mer.", options: ["Ich wäre jetzt lieber am Meer.", "Könnten Sie mir bitte helfen?", "An deiner Stelle würde ich warten."], reponse: "Ich wäre jetzt lieber am Meer." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Si j'avais le temps »", options: ["Wenn ich Zeit hätte", "Wenn ich Zeit hatte", "Wenn ich habe Zeit"], reponse: "Wenn ich Zeit hätte" },
    { type: "ordre", question: "Tu devrais dormir davantage.", mots: ["Du", "solltest", "mehr", "schlafen."], reponses: ["Du solltest mehr schlafen."] },
    { type: "dictee", audio: "An deiner Stelle würde ich warten.", traduction: "À ta place, j'attendrais.", reponses: ["An deiner Stelle würde ich warten."] },
  ],
});

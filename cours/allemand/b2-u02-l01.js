Cours.lecon("allemand", {
  id: "b2-u02-l01",
  titre: "Er sagt, er sei…",
  objectifs: ["Rapporter des paroles à l'écrit", "Former le Konjunktiv I", "Le comprendre dans la presse"],
  vocabulaire: [
    { id: "de.er-sei", en: "er sei", fr: "il serait (dit-on)", exemple: { en: "Er sagt, er sei krank.", fr: "Il dit qu'il est malade." } },
    { id: "de.sie-habe", en: "sie habe", fr: "elle aurait (dit-on)", exemple: { en: "Sie sagt, sie habe keine Zeit.", fr: "Elle dit qu'elle n'a pas le temps." } },
    { id: "de.behaupten", en: "behaupten", fr: "affirmer / prétendre", exemple: { en: "Er behauptet, er wisse nichts.", fr: "Il prétend ne rien savoir." } },
    { id: "de.laut", en: "laut", fr: "selon", exemple: { en: "Laut Polizei gab es keine Verletzten.", fr: "Selon la police, il n'y a pas eu de blessés." } },
    { id: "de.angeblich", en: "angeblich", fr: "soi-disant", exemple: { en: "Er ist angeblich sehr reich.", fr: "Il est soi-disant très riche." } },
    { id: "de.es-hei-t-dass", en: "es heißt, dass", fr: "on dit que", exemple: { en: "Es heißt, dass er kündigt.", fr: "On dit qu'il démissionne." } },
  ],
  grammaire: `## Garder ses distances
Le Konjunktiv I signale : « ce sont **ses** mots, pas les miens ». C'est le mode du journal télévisé.

## Forme : radical + -e
| | sein | haben | kommen |
|---|---|---|---|
| er, sie | ***sei*** | ***habe*** | ***komme*** |
| sie (pl.) | ***seien*** | *haben → hätten* | *kommen → kämen* |

Quand la forme est identique à l'indicatif, on prend le **Konjunktiv II**.

## Au passé : une seule forme
*Er sagte, er **habe** nichts **gesehen**.* — *Er sagte, sie **sei gegangen**.*

## Avec ou sans dass
*Er sagt, **dass** er krank **sei**.* = *Er sagt, er **sei** krank.*

## À l'oral
Indicatif ou Konjunktiv II : *Er sagt, er **ist** krank.*`,
  exercices: [
    { type: "trous", question: "Er sagt, er ___ krank. (Konjunktiv I)", indice: "est", reponses: ["sei"] },
    { type: "paires", paires: [["er sei", "il serait (dit-on)"], ["sie habe", "elle aurait (dit-on)"], ["behaupten", "affirmer / prétendre"], ["laut", "selon"], ["angeblich", "soi-disant"]] },
    { type: "trous", question: "Sie sagt, sie ___ keine Zeit.", indice: "a", reponses: ["habe"] },
    { type: "ordre", question: "Il dit qu'il est malade.", mots: ["Er", "sagt,", "er", "sei", "krank."], reponses: ["Er sagt, er sei krank."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le Konjunktiv I sert à", options: ["rapporter sans prendre parti", "exprimer un rêve", "donner un ordre"], reponse: "rapporter sans prendre parti" },
    { type: "dictee", audio: "Sie sagt, sie habe keine Zeit.", traduction: "Elle dit qu'elle n'a pas le temps.", reponses: ["Sie sagt, sie habe keine Zeit."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« angeblich »", options: ["soi-disant", "absolument", "anglais"], reponse: "soi-disant" },
    { type: "ecoute", audio: "Er behauptet, er wisse nichts.", traduction: "Il prétend ne rien savoir.", options: ["Er behauptet, er wisse nichts.", "Laut Polizei gab es keine Verletzten.", "Er ist angeblich sehr reich."], reponse: "Er behauptet, er wisse nichts." },
    { type: "traduction", sens: "en-fr", question: "Laut Polizei gab es keine Verletzten.", reponses: ["Selon la police, il n'y a pas eu de blessés. / D'après la police, il n'y a pas eu de blessés. / Selon la police, il n'y avait pas de blessés."] },
    { type: "ordre", question: "On dit qu'il démissionne.", mots: ["Es", "heißt,", "dass", "er", "kündigt."], reponses: ["Es heißt, dass er kündigt."] },
    { type: "dictee", audio: "Er ist angeblich sehr reich.", traduction: "Il est soi-disant très riche.", reponses: ["Er ist angeblich sehr reich."] },
  ],
});

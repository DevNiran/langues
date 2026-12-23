Cours.lecon("allemand", {
  id: "b2-u08-l02",
  titre: "Nach seiner Ankunft : le style nominal",
  objectifs: ["Passer du verbe au nom", "Lire un texte administratif", "Nommer une action"],
  vocabulaire: [
    { id: "de.die-ankunft", en: "die Ankunft", fr: "l'arrivée", exemple: { en: "Nach der Ankunft rufe ich an.", fr: "Après l'arrivée, j'appelle." } },
    { id: "de.beim-kochen", en: "beim Kochen", fr: "en cuisinant", exemple: { en: "Beim Kochen höre ich Radio.", fr: "J'écoute la radio en cuisinant." } },
    { id: "de.die-losung", en: "die Lösung", fr: "la solution", exemple: { en: "Wir suchen eine Lösung des Problems.", fr: "Nous cherchons une solution au problème." } },
    { id: "de.aufgrund", en: "aufgrund", fr: "en raison de", exemple: { en: "Aufgrund des Streiks fahren keine Züge.", fr: "En raison de la grève, aucun train ne circule." } },
    { id: "de.das-rauchen", en: "das Rauchen", fr: "le fait de fumer", exemple: { en: "Das Rauchen ist hier verboten.", fr: "Il est interdit de fumer ici." } },
    { id: "de.nach-erhalt", en: "nach Erhalt", fr: "après réception", exemple: { en: "Zahlen Sie bitte nach Erhalt der Rechnung.", fr: "Veuillez payer après réception de la facture." } },
  ],
  grammaire: `## De la phrase au nom
| Phrase | Groupe nominal |
|---|---|
| *weil es regnet* | ***wegen** des Regens* |
| *obwohl er krank war* | ***trotz** seiner Krankheit* |
| *während wir essen* | ***während** des Essens* |
| *nachdem er angekommen war* | ***nach** seiner Ankunft* |
| *bevor er abreiste* | ***vor** seiner Abreise* |
| *um das Problem zu lösen* | ***zur** Lösung des Problems* |

## Tout infinitif peut devenir un nom
Neutre, avec majuscule : ***das** Lesen, **das** Rauchen, **beim** Kochen* (en cuisinant).

## Où le trouve-t-on ?
Lettres officielles, contrats, science, journaux. Pour le lire : retrouvez le **verbe** caché dans le nom.
*Bei **Nichtzahlung**…* → *Wenn Sie nicht **zahlen**…*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« obwohl er krank war » →", options: ["trotz seiner Krankheit", "wegen seiner Krankheit", "nach seiner Krankheit"], reponse: "trotz seiner Krankheit" },
    { type: "paires", paires: [["die Ankunft", "l'arrivée"], ["beim Kochen", "en cuisinant"], ["die Lösung", "la solution"], ["aufgrund", "en raison de"], ["das Rauchen", "le fait de fumer"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« nachdem er angekommen war » →", options: ["nach seiner Ankunft", "vor seiner Ankunft", "bei seiner Zukunft"], reponse: "nach seiner Ankunft" },
    { type: "ordre", question: "Après l'arrivée, j'appelle.", mots: ["Nach", "der", "Ankunft", "rufe", "ich", "an."], reponses: ["Nach der Ankunft rufe ich an."] },
    { type: "trous", question: "___ Kochen höre ich Radio.", indice: "en (cuisinant)", reponses: ["Beim"] },
    { type: "dictee", audio: "Beim Kochen höre ich Radio.", traduction: "J'écoute la radio en cuisinant.", reponses: ["Beim Kochen höre ich Radio."] },
    { type: "trous", question: "___ Rauchen ist hier verboten.", indice: "le (fait de)", reponses: ["Das"] },
    { type: "ecoute", audio: "Wir suchen eine Lösung des Problems.", traduction: "Nous cherchons une solution au problème.", options: ["Wir suchen eine Lösung des Problems.", "Aufgrund des Streiks fahren keine Züge.", "Das Rauchen ist hier verboten."], reponse: "Wir suchen eine Lösung des Problems." },
    { type: "traduction", sens: "fr-en", question: "En raison de la grève, aucun train ne circule.", reponses: ["Aufgrund des Streiks fahren keine Züge. / Wegen des Streiks fahren keine Züge."] },
    { type: "ordre", question: "Veuillez payer après réception de la facture.", mots: ["Zahlen", "Sie", "bitte", "nach", "Erhalt", "der", "Rechnung."], reponses: ["Zahlen Sie bitte nach Erhalt der Rechnung."] },
    { type: "dictee", audio: "Das Rauchen ist hier verboten.", traduction: "Il est interdit de fumer ici.", reponses: ["Das Rauchen ist hier verboten."] },
  ],
});

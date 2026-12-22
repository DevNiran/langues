Cours.lecon("espagnol", {
  id: "c1-u05-l01",
  titre: "L'écrit formel",
  objectifs: ["Rédiger un courrier formel", "Structurer une argumentation", "Soigner les formules"],
  vocabulaire: [
    { id: "es.me-dirijo-a-usted", en: "me dirijo a usted", fr: "je m'adresse à vous", exemple: { en: "Me dirijo a usted para informarle.", fr: "Je m'adresse à vous pour vous informer." } },
    { id: "es.con-motivo-de", en: "con motivo de", fr: "à l'occasion de / au sujet de", exemple: { en: "Le escribo con motivo de su oferta.", fr: "Je vous écris au sujet de votre offre." } },
    { id: "es.quedo-a-la-espera-de", en: "quedo a la espera de", fr: "dans l'attente de", exemple: { en: "Quedo a la espera de su respuesta.", fr: "Dans l'attente de votre réponse." } },
    { id: "es.atentamente", en: "atentamente", fr: "cordialement", exemple: { en: "Le saluda atentamente, Julia Díaz.", fr: "Cordialement, Julia Díaz." } },
    { id: "es.cabe-destacar", en: "cabe destacar", fr: "il convient de souligner", exemple: { en: "Cabe destacar la importancia del tema.", fr: "Il convient de souligner l'importance du sujet." } },
    { id: "es.en-definitiva", en: "en definitiva", fr: "en définitive", exemple: { en: "En definitiva, es una buena solución.", fr: "En définitive, c'est une bonne solution." } },
  ],
  grammaire: `## La lettre
| Partie | Formule |
|---|---|
| début | *Estimada señora Ruiz**:*** (deux-points !) |
| motif | *Me dirijo a usted para…* |
| demande | *Le agradecería que me **enviara**…* |
| fin | *Quedo a su disposición.* |
| salut | *Atentamente,* ou *Un cordial saludo,* |

*Le agradecería que* + subjonctif **imparfait**.

## L'argumentation
- thèse : *Se suele afirmar que…*
- appui : *Cabe destacar que…*, *Prueba de ello es…*
- réserve : *Ahora bien,…* — Cela dit
- bilan : *En definitiva,…*

## Style
Phrases plus longues qu'en français, mais **peu de passif** : préférez *se*.`,
  exercices: [
    { type: "trous", question: "Quedo a la ___ de su respuesta.", indice: "attente", reponses: ["espera"] },
    { type: "paires", paires: [["me dirijo a usted", "je m'adresse à vous"], ["con motivo de", "à l'occasion de / au sujet de"], ["quedo a la espera de", "dans l'attente de"], ["atentamente", "cordialement"], ["cabe destacar", "il convient de souligner"]] },
    { type: "trous", question: "Me ___ a usted para informarle.", indice: "adresse", reponses: ["dirijo"] },
    { type: "ordre", question: "Je m'adresse à vous pour vous informer.", mots: ["Me", "dirijo", "a", "usted", "para", "informarle."], reponses: ["Me dirijo a usted para informarle."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Après « Estimado señor », on met", options: ["deux-points", "un point", "rien"], reponse: "deux-points" },
    { type: "dictee", audio: "Le escribo con motivo de su oferta.", traduction: "Je vous écris au sujet de votre offre.", reponses: ["Le escribo con motivo de su oferta."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Le agradecería que me… »", options: ["enviara", "envía", "enviará"], reponse: "enviara" },
    { type: "ecoute", audio: "Quedo a la espera de su respuesta.", traduction: "Dans l'attente de votre réponse.", options: ["Quedo a la espera de su respuesta.", "Le saluda atentamente, Julia Díaz.", "Cabe destacar la importancia del tema."], reponse: "Quedo a la espera de su respuesta." },
    { type: "traduction", sens: "fr-en", question: "Je reste à votre disposition.", reponses: ["Quedo a su disposición."] },
    { type: "ordre", question: "En définitive, c'est une bonne solution.", mots: ["En", "definitiva,", "es", "una", "buena", "solución."], reponses: ["En definitiva, es una buena solución."] },
    { type: "dictee", audio: "Cabe destacar la importancia del tema.", traduction: "Il convient de souligner l'importance du sujet.", reponses: ["Cabe destacar la importancia del tema."] },
  ],
});

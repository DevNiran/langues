Cours.lecon("neerlandais", {
  id: "c1-u02-l01",
  titre: "Les registres",
  objectifs: ["Changer de registre", "Décoder l'administration", "Reconnaître l'argot des jeunes"],
  vocabulaire: [
    { id: "nl.ontvangen", en: "ontvangen", fr: "recevoir (soutenu)", exemple: { en: "Wij hebben uw brief ontvangen.", fr: "Nous avons reçu votre lettre." } },
    { id: "nl.de-aanvraag", en: "de aanvraag", fr: "la demande officielle", exemple: { en: "Uw aanvraag is afgewezen.", fr: "Votre demande a été rejetée." } },
    { id: "nl.hierbij", en: "hierbij", fr: "par la présente / ci-joint", exemple: { en: "Hierbij zeg ik mijn abonnement op.", fr: "Par la présente, je résilie mon abonnement." } },
    { id: "nl.vet", en: "vet", fr: "trop bien (jeune) / gras", exemple: { en: "Vet, man!", fr: "Trop bien, mec !" } },
    { id: "nl.de-doekoe", en: "de doekoe", fr: "le fric (argot)", note: "Du surinamais.", exemple: { en: "Ik heb geen doekoe.", fr: "Je n'ai pas de fric." } },
    { id: "nl.indien", en: "indien", fr: "si (soutenu)", exemple: { en: "Indien nodig, bellen wij u.", fr: "Si nécessaire, nous vous appellerons." } },
  ],
  grammaire: `## Trois niveaux
| Familier | Neutre | Soutenu |
|---|---|---|
| *krijgen* | *krijgen* | *ontvangen* |
| *doekoe, poen* | *geld* | *financiële middelen* |
| *als* | *als* | *indien* |
| *snappen* | *begrijpen* | *vernemen* (apprendre) |
| *kappen* | *stoppen* | *beëindigen* |

## Le style administratif
- *met betrekking tot* — en ce qui concerne
- *te allen tijde* — en tout temps (vieux datif figé)
- *De gemeente* (mairie), *het BSN* (n° d'identité), *de toeslag* (allocation)

Les services publics visent désormais le *Jip-en-Janneketaal* : une langue aussi simple que celle d'un livre d'enfants.

## Argot urbain
*fissa* (vite, arabe), *chill*, *bro*, *lit* : mélange surinamais, marocain, anglais.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le plus soutenu :", options: ["indien", "als", "wanneer"], reponse: "indien" },
    { type: "paires", paires: [["ontvangen", "recevoir (soutenu)"], ["de aanvraag", "la demande officielle"], ["hierbij", "par la présente / ci-joint"], ["vet", "trop bien (jeune) / gras"], ["de doekoe", "le fric (argot)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Uw aanvraag is afgewezen. »", options: ["Votre demande est rejetée.", "Votre demande est acceptée.", "Votre demande est arrivée."], reponse: "Votre demande est rejetée." },
    { type: "ordre", question: "Nous avons reçu votre lettre.", mots: ["Wij", "hebben", "uw", "brief", "ontvangen."], reponses: ["Wij hebben uw brief ontvangen."] },
    { type: "trous", question: "___ zeg ik mijn abonnement op.", indice: "par la présente", reponses: ["Hierbij"] },
    { type: "dictee", audio: "Uw aanvraag is afgewezen.", traduction: "Votre demande a été rejetée.", reponses: ["Uw aanvraag is afgewezen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Vet! » chez les jeunes", options: ["Génial !", "Beurk !", "Sale !"], reponse: "Génial !" },
    { type: "ecoute", audio: "Hierbij zeg ik mijn abonnement op.", traduction: "Par la présente, je résilie mon abonnement.", options: ["Hierbij zeg ik mijn abonnement op.", "Ik heb geen doekoe.", "Indien nodig, bellen wij u."], reponse: "Hierbij zeg ik mijn abonnement op." },
    { type: "traduction", sens: "fr-en", question: "Nous avons reçu votre lettre.", reponses: ["Wij hebben uw brief ontvangen. / We hebben uw brief ontvangen."] },
    { type: "ordre", question: "Si nécessaire, nous vous appellerons.", mots: ["Indien", "nodig,", "bellen", "wij", "u."], reponses: ["Indien nodig, bellen wij u."] },
    { type: "dictee", audio: "Ik heb geen doekoe.", traduction: "Je n'ai pas de fric.", reponses: ["Ik heb geen doekoe."] },
  ],
});

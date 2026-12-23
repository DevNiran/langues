Cours.lecon("italien", {
  id: "a2-u09-l01",
  titre: "Non… mai, niente, nessuno",
  objectifs: ["Dire jamais, rien, personne", "Employer la double négation", "Dire « ne… plus » et « ne… que »"],
  vocabulaire: [
    { id: "it.non-mai", en: "non … mai", fr: "ne … jamais", exemple: { en: "Non bevo mai caffè la sera.", fr: "Je ne bois jamais de café le soir." } },
    { id: "it.non-niente", en: "non … niente", fr: "ne … rien", note: "Aussi : nulla.", exemple: { en: "Non vedo niente.", fr: "Je ne vois rien." } },
    { id: "it.non-piu", en: "non … più", fr: "ne … plus", exemple: { en: "Non lavoro più qui.", fr: "Je ne travaille plus ici." } },
    { id: "it.nessuno-a2-u09-l01", en: "nessuno", fr: "personne", exemple: { en: "Nessuno lo sa.", fr: "Personne ne le sait." } },
    { id: "it.solo", en: "solo", fr: "seulement / ne … que", note: "Aussi : soltanto.", exemple: { en: "Ho solo dieci euro.", fr: "Je n'ai que dix euros." } },
    { id: "it.ne-ne", en: "né … né", fr: "ni … ni", exemple: { en: "Non mangio né carne né pesce.", fr: "Je ne mange ni viande ni poisson." } },
  ],
  grammaire: `## Non + verbe + mot négatif
| Italien | Français |
|---|---|
| *Non esco **mai**.* | Je ne sors jamais. |
| *Non ho visto **nessuno**.* | Je n'ai vu personne. |
| *Non è **ancora** arrivato.* | Il n'est pas encore arrivé. |
| *Non mi piace **affatto**.* | Ça ne me plaît pas du tout. |

## Devant le verbe, non disparaît
***Nessuno** è venuto.* — Personne n'est venu. ***Niente** è facile.*

## Mai sans non
Dans une question, *mai* = **déjà** : *Sei **mai** stato a Napoli?* — Es-tu déjà allé à Naples ?

## Aucun
*Non ho **nessun** problema, **nessuna** idea.* : toujours au singulier, avec les terminaisons de *uno*.`,
  exercices: [
    { type: "trous", question: "Non bevo ___ caffè.", indice: "jamais", reponses: ["mai"] },
    { type: "paires", paires: [["non … mai", "ne … jamais"], ["non … niente", "ne … rien"], ["non … più", "ne … plus"], ["nessuno", "personne"], ["solo", "seulement / ne … que"]] },
    { type: "trous", question: "___ lo sa.", indice: "personne", reponses: ["Nessuno"] },
    { type: "ordre", question: "Je ne bois jamais de café le soir.", mots: ["Non", "bevo", "mai", "caffè", "la", "sera."], reponses: ["Non bevo mai caffè la sera."] },
    { type: "traduction", sens: "fr-en", question: "Je ne vois rien.", reponses: ["Non vedo niente. / Non vedo nulla."] },
    { type: "dictee", audio: "Non vedo niente.", traduction: "Je ne vois rien.", reponses: ["Non vedo niente."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Personne n'est venu. »", options: ["Nessuno è venuto.", "Nessuno non è venuto.", "Niente è venuto."], reponse: "Nessuno è venuto." },
    { type: "ecoute", audio: "Non lavoro più qui.", traduction: "Je ne travaille plus ici.", options: ["Non lavoro più qui.", "Nessuno lo sa.", "Ho solo dieci euro."], reponse: "Non lavoro più qui." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Sei mai stato a Napoli? »", options: ["Es-tu déjà allé à Naples ?", "Tu n'es jamais allé à Naples.", "Ne va jamais à Naples !"], reponse: "Es-tu déjà allé à Naples ?" },
    { type: "ordre", question: "Je ne mange ni viande ni poisson.", mots: ["Non", "mangio", "né", "carne", "né", "pesce."], reponses: ["Non mangio né carne né pesce."] },
    { type: "dictee", audio: "Ho solo dieci euro.", traduction: "Je n'ai que dix euros.", reponses: ["Ho solo dieci euro."] },
  ],
});

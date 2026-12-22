Cours.lecon("anglais", {
  id: "a1-u11-l01",
  titre: "Was / were",
  objectifs: ["Dire où l'on était", "Conjuguer be au passé", "Utiliser les repères du passé"],
  vocabulaire: [
    { id: "en.was", en: "was", fr: "étais / était", exemple: { en: "I was at home yesterday.", fr: "J'étais à la maison hier." } },
    { id: "en.were", en: "were", fr: "étais / étions / étiez / étaient", exemple: { en: "They were very tired.", fr: "Ils étaient très fatigués." } },
    { id: "en.yesterday", en: "yesterday", fr: "hier", exemple: { en: "Yesterday was Monday.", fr: "Hier, c'était lundi." } },
    { id: "en.last-night", en: "last night", fr: "hier soir / la nuit dernière", exemple: { en: "Where were you last night?", fr: "Où étais-tu hier soir ?" } },
    { id: "en.last-week", en: "last week", fr: "la semaine dernière", note: "Pas de « the ».", exemple: { en: "We were in Spain last week.", fr: "Nous étions en Espagne la semaine dernière." } },
    { id: "en.ago", en: "ago", fr: "il y a (durée)", note: "Après la durée : two days ago.", exemple: { en: "I was there two days ago.", fr: "J'y étais il y a deux jours." } },
    { id: "en.wasn-t", en: "wasn't", fr: "n'étais pas / n'était pas", exemple: { en: "The film wasn't good.", fr: "Le film n'était pas bon." } },
    { id: "en.born", en: "born", fr: "né / née", exemple: { en: "I was born in Lyon.", fr: "Je suis né à Lyon." } },
  ],
  grammaire: `## Be au passé
| | + | − | ? |
|---|---|---|---|
| I, he, she, it | *was* | *wasn't* | *Was he…?* |
| you, we, they | *were* | *weren't* | *Were you…?* |

*Was* et *were* traduisent « étais », « ai été » et « fus ».

## There was / there were
*There was a problem.* — Il y avait un problème.

## Être né
*I **was** born in 1995.* — jamais « I am born ».

## Repères
- *yesterday* — hier
- *last week* — la semaine dernière
- *two years **ago*** — il y a deux ans`,
  exercices: [
    { type: "trous", question: "I ___ at home yesterday.", indice: "étais", reponses: ["was"] },
    { type: "paires", paires: [["was", "étais / était"], ["were", "étais / étions / étiez / étaient"], ["yesterday", "hier"], ["last night", "hier soir / la nuit dernière"], ["last week", "la semaine dernière"]] },
    { type: "trous", question: "They ___ tired.", indice: "étaient", reponses: ["were"] },
    { type: "ordre", question: "J'étais à la maison hier.", mots: ["I", "was", "at", "home", "yesterday."], reponses: ["I was at home yesterday."] },
    { type: "trous", question: "I was there three years ___.", indice: "il y a", reponses: ["ago"] },
    { type: "dictee", audio: "They were very tired.", traduction: "Ils étaient très fatigués.", reponses: ["They were very tired."] },
    { type: "traduction", sens: "fr-en", question: "Où étais-tu hier ?", reponses: ["Where were you yesterday?"] },
    { type: "ecoute", audio: "Where were you last night?", traduction: "Où étais-tu hier soir ?", options: ["Where were you last night?", "We were in Spain last week.", "I was there two days ago."], reponse: "Where were you last night?" },
    { type: "traduction", sens: "fr-en", question: "Je suis né en France.", reponses: ["I was born in France."] },
    { type: "ordre", question: "Je suis né à Lyon.", mots: ["I", "was", "born", "in", "Lyon."], reponses: ["I was born in Lyon."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Le film n'était pas bon. »", options: ["The film wasn't good.", "The film weren't good.", "The film didn't was good."], reponse: "The film wasn't good." },
    { type: "dictee", audio: "The film wasn't good.", traduction: "Le film n'était pas bon.", reponses: ["The film wasn't good. / The film was not good."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« la semaine dernière »", options: ["last week", "the last week", "week last"], reponse: "last week" },
  ],
});

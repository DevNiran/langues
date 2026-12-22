Cours.lecon("anglais", {
  id: "a1-u11-l02",
  titre: "Les verbes réguliers en -ed",
  objectifs: ["Former le passé régulier", "Bien l'écrire", "Prononcer -ed des trois façons"],
  vocabulaire: [
    { id: "en.worked", en: "worked", fr: "a travaillé", exemple: { en: "I worked late yesterday.", fr: "J'ai travaillé tard hier." } },
    { id: "en.watched", en: "watched", fr: "a regardé", exemple: { en: "We watched a film last night.", fr: "Nous avons regardé un film hier soir." } },
    { id: "en.played", en: "played", fr: "a joué", exemple: { en: "They played football on Saturday.", fr: "Ils ont joué au football samedi." } },
    { id: "en.wanted", en: "wanted", fr: "voulait / a voulu", note: "On entend « id » à la fin.", exemple: { en: "She wanted a new job.", fr: "Elle voulait un nouveau travail." } },
    { id: "en.visited", en: "visited", fr: "a visité", exemple: { en: "We visited London last year.", fr: "Nous avons visité Londres l'année dernière." } },
    { id: "en.stopped", en: "stopped", fr: "s'est arrêté", note: "Deux p.", exemple: { en: "The bus stopped here.", fr: "Le bus s'est arrêté ici." } },
    { id: "en.studied", en: "studied", fr: "a étudié", exemple: { en: "He studied English at school.", fr: "Il a étudié l'anglais à l'école." } },
    { id: "en.finished", en: "finished", fr: "a fini", exemple: { en: "I finished work at six.", fr: "J'ai fini le travail à six heures." } },
  ],
  grammaire: `## Verbe + -ed, pour tout le monde
*I worked, you worked, she worked…* : une seule forme. C'est le **prétérit**, pour une action **terminée** à un moment passé.

*I worked* traduit « j'ai travaillé », et souvent « je travaillais ».

## Orthographe
| Verbe | Passé |
|---|---|
| live | *lived* |
| study | *studied* |
| stop | *stopped* |
| play | *played* |

## Trois prononciations
| Après | On entend | Exemple |
|---|---|---|
| p, k, s, ch, sh, f | t | *worked*, *watched* |
| t, d | id | *wanted*, *needed* |
| le reste | d | *played*, *lived* |

Le « e » reste muet, sauf après t et d.`,
  exercices: [
    { type: "trous", question: "I ___ (work) yesterday.", indice: "travailler", reponses: ["worked"] },
    { type: "paires", paires: [["worked", "a travaillé"], ["watched", "a regardé"], ["played", "a joué"], ["wanted", "voulait / a voulu"], ["visited", "a visité"]] },
    { type: "trous", question: "He ___ (study) English at school.", indice: "étudier", reponses: ["studied"] },
    { type: "ordre", question: "J'ai travaillé tard hier.", mots: ["I", "worked", "late", "yesterday."], reponses: ["I worked late yesterday."] },
    { type: "trous", question: "The bus ___ (stop).", indice: "s'arrêter", reponses: ["stopped"] },
    { type: "dictee", audio: "We watched a film last night.", traduction: "Nous avons regardé un film hier soir.", reponses: ["We watched a film last night."] },
    { type: "traduction", sens: "fr-en", question: "Nous avons regardé un film.", reponses: ["We watched a film. / We watched a movie."] },
    { type: "ecoute", audio: "They played football on Saturday.", traduction: "Ils ont joué au football samedi.", options: ["They played football on Saturday.", "She wanted a new job.", "We visited London last year."], reponse: "They played football on Saturday." },
    { type: "traduction", sens: "fr-en", question: "J'ai joué au football hier.", reponses: ["I played football yesterday. / I played soccer yesterday."] },
    { type: "ordre", question: "J'ai fini le travail à six heures.", mots: ["I", "finished", "work", "at", "six."], reponses: ["I finished work at six."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Dans quel mot entend-on « id » à la fin ?", options: ["wanted", "worked", "played"], reponse: "wanted", explication: "On prononce « id » seulement après t et d." },
    { type: "dictee", audio: "He studied English at school.", traduction: "Il a étudié l'anglais à l'école.", reponses: ["He studied English at school."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Elle habitait à Paris. »", options: ["She lived in Paris.", "She lives in Paris.", "She was lived in Paris."], reponse: "She lived in Paris." },
  ],
});

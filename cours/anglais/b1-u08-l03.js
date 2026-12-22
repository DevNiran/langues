Cours.lecon("anglais", {
  id: "b1-u08-l03",
  titre: "Verbes à particule au quotidien",
  objectifs: ["Ajouter huit verbes très fréquents", "Reconnaître ceux en trois parties", "Choisir entre familier et soutenu"],
  vocabulaire: [
    { id: "en.set-up", en: "set up", fr: "créer / installer", exemple: { en: "She set up her own company.", fr: "Elle a créé sa propre entreprise." } },
    { id: "en.carry-on", en: "carry on", fr: "continuer", exemple: { en: "Carry on, I'm listening.", fr: "Continue, je t'écoute." } },
    { id: "en.turn-up", en: "turn up", fr: "arriver / se pointer", exemple: { en: "He turned up two hours late.", fr: "Il est arrivé avec deux heures de retard." } },
    { id: "en.work-out", en: "work out", fr: "trouver / résoudre / faire du sport", exemple: { en: "I can't work out the answer.", fr: "Je n'arrive pas à trouver la réponse." } },
    { id: "en.come-across", en: "come across", fr: "tomber sur", exemple: { en: "I came across an old photo.", fr: "Je suis tombé sur une vieille photo." } },
    { id: "en.put-up-with", en: "put up with", fr: "supporter", exemple: { en: "I can't put up with this noise.", fr: "Je ne supporte pas ce bruit." } },
    { id: "en.come-up-with", en: "come up with", fr: "trouver (une idée)", exemple: { en: "She came up with a great idea.", fr: "Elle a trouvé une super idée." } },
    { id: "en.let-down", en: "let down", fr: "décevoir / laisser tomber", exemple: { en: "Don't let me down.", fr: "Ne me laisse pas tomber." } },
  ],
  grammaire: `## Familier ou soutenu ?
Le verbe à particule est naturel à l'oral ; le verbe d'origine latine, plus formel :
| Courant | Formel |
|---|---|
| *put off* | *postpone* |
| *set up* | *establish* |
| *find out* | *discover* |
| *go up* | *increase* |
| *carry on* | *continue* |
| *put up with* | *tolerate* |

Un francophone a tendance à choisir la colonne de droite : on le comprend, mais il sonne un peu cérémonieux.

## Les verbes en trois parties
*put up with*, *come up with*, *look forward to*, *get on with*, *run out of* : ils ne se séparent **jamais**, même avec un pronom : *I can't put up with **it**.*`,
  exercices: [
    { type: "trous", question: "She came up ___ a great idea.", indice: "préposition", reponses: ["with"] },
    { type: "paires", paires: [["set up", "créer / installer"], ["carry on", "continuer"], ["turn up", "arriver / se pointer"], ["work out", "trouver / résoudre / faire du sport"], ["come across", "tomber sur"]] },
    { type: "trous", question: "Don't let me ___!", indice: "laisser tomber", reponses: ["down"] },
    { type: "ordre", question: "Elle a créé sa propre entreprise.", mots: ["She", "set", "up", "her", "own", "company."], reponses: ["She set up her own company."] },
    { type: "trous", question: "He turned ___ late.", indice: "arriver", reponses: ["up"] },
    { type: "dictee", audio: "Carry on, I'm listening.", traduction: "Continue, je t'écoute.", reponses: ["Carry on, I'm listening. / Carry on, I am listening."] },
    { type: "traduction", sens: "fr-en", question: "Elle a créé sa propre entreprise.", reponses: ["She set up her own company. / She set up her own business. / She started her own company."] },
    { type: "ecoute", audio: "He turned up two hours late.", traduction: "Il est arrivé avec deux heures de retard.", options: ["He turned up two hours late.", "I can't work out the answer.", "I came across an old photo."], reponse: "He turned up two hours late." },
    { type: "traduction", sens: "fr-en", question: "Je ne supporte pas ce bruit.", reponses: ["I can't put up with this noise. / I can't stand this noise. / I cannot put up with this noise. / I cannot stand this noise."] },
    { type: "ordre", question: "Ne me laisse pas tomber.", mots: ["Don't", "let", "me", "down."], reponses: ["Don't let me down."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "équivalent courant de « postpone »", options: ["put off", "put up", "put on"], reponse: "put off" },
    { type: "dictee", audio: "She came up with a great idea.", traduction: "Elle a trouvé une super idée.", reponses: ["She came up with a great idea."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je suis tombé sur une vieille photo. »", options: ["I came across an old photo.", "I fell on an old photo.", "I came up an old photo."], reponse: "I came across an old photo." },
  ],
});

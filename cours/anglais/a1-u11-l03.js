Cours.lecon("anglais", {
  id: "a1-u11-l03",
  titre: "Les 20 verbes irréguliers essentiels",
  objectifs: ["Mémoriser les irréguliers les plus utiles", "Les reconnaître à l'oreille", "Raconter une journée passée"],
  vocabulaire: [
    { id: "en.went", en: "went", fr: "est allé (go)", exemple: { en: "We went to the beach.", fr: "Nous sommes allés à la plage." } },
    { id: "en.had", en: "had", fr: "a eu / avait (have)", exemple: { en: "I had a good day.", fr: "J'ai passé une bonne journée." } },
    { id: "en.did", en: "did", fr: "a fait (do)", exemple: { en: "She did her homework.", fr: "Elle a fait ses devoirs." } },
    { id: "en.saw", en: "saw", fr: "a vu (see)", exemple: { en: "I saw your brother yesterday.", fr: "J'ai vu ton frère hier." } },
    { id: "en.came", en: "came", fr: "est venu (come)", exemple: { en: "They came by train.", fr: "Ils sont venus en train." } },
    { id: "en.got", en: "got", fr: "a reçu / a obtenu (get)", exemple: { en: "I got your message.", fr: "J'ai reçu ton message." } },
    { id: "en.made", en: "made", fr: "a fait / fabriqué (make)", exemple: { en: "He made a cake for me.", fr: "Il a fait un gâteau pour moi." } },
    { id: "en.took", en: "took", fr: "a pris (take)", exemple: { en: "We took a taxi.", fr: "Nous avons pris un taxi." } },
    { id: "en.said", en: "said", fr: "a dit (say)", note: "Se prononce « sed ».", exemple: { en: "She said hello.", fr: "Elle a dit bonjour." } },
    { id: "en.bought", en: "bought", fr: "a acheté (buy)", exemple: { en: "I bought a new phone.", fr: "J'ai acheté un nouveau téléphone." } },
    { id: "en.ate", en: "ate", fr: "a mangé (eat)", exemple: { en: "We ate at the restaurant.", fr: "Nous avons mangé au restaurant." } },
    { id: "en.found", en: "found", fr: "a trouvé (find)", exemple: { en: "I found my keys.", fr: "J'ai trouvé mes clés." } },
  ],
  grammaire: `## Pas de -ed : à apprendre par cœur
| Verbe | Passé | Verbe | Passé |
|---|---|---|---|
| go | *went* | say | *said* |
| have | *had* | buy | *bought* |
| do | *did* | eat | *ate* |
| see | *saw* | find | *found* |
| come | *came* | give | *gave* |
| get | *got* | know | *knew* |
| make | *made* | think | *thought* |
| take | *took* | tell | *told* |
| leave | *left* | drink | *drank* |
| write | *wrote* | speak | *spoke* |

La forme est la même pour toutes les personnes : *I went, she went, they went*.

## Astuce
Regroupez-les par son : *bought*, *thought* ; *drank*, *sang* ; *wrote*, *spoke*.`,
  exercices: [
    { type: "trous", question: "We ___ (go) to the beach.", indice: "aller", reponses: ["went"] },
    { type: "paires", paires: [["went", "est allé (go)"], ["had", "a eu / avait (have)"], ["did", "a fait (do)"], ["saw", "a vu (see)"], ["came", "est venu (come)"]] },
    { type: "trous", question: "I ___ (see) your brother.", indice: "voir", reponses: ["saw"] },
    { type: "ordre", question: "Nous sommes allés à la plage.", mots: ["We", "went", "to", "the", "beach."], reponses: ["We went to the beach."] },
    { type: "trous", question: "She ___ (buy) a car.", indice: "acheter", reponses: ["bought"] },
    { type: "dictee", audio: "I had a good day.", traduction: "J'ai passé une bonne journée.", reponses: ["I had a good day."] },
    { type: "traduction", sens: "fr-en", question: "J'ai pris un taxi.", reponses: ["I took a taxi. / I took a cab."] },
    { type: "ecoute", audio: "She did her homework.", traduction: "Elle a fait ses devoirs.", options: ["She did her homework.", "I saw your brother yesterday.", "They came by train."], reponse: "She did her homework." },
    { type: "traduction", sens: "fr-en", question: "Ils sont venus en train.", reponses: ["They came by train."] },
    { type: "ordre", question: "J'ai trouvé mes clés.", mots: ["I", "found", "my", "keys."], reponses: ["I found my keys."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai trouvé mes clés. »", options: ["I found my keys.", "I finded my keys.", "I find my keys."], reponse: "I found my keys." },
    { type: "dictee", audio: "We ate at the restaurant.", traduction: "Nous avons mangé au restaurant.", reponses: ["We ate at the restaurant."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "passé de « think »", options: ["thought", "thinked", "took"], reponse: "thought" },
  ],
});

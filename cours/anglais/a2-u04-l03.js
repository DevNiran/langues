Cours.lecon("anglais", {
  id: "a2-u04-l03",
  titre: "Present perfect ou prétérit ? (1)",
  objectifs: ["Choisir entre I saw et I've seen", "Repérer les mots qui imposent un temps", "Passer de l'un à l'autre"],
  vocabulaire: [
    { id: "en.so-far", en: "so far", fr: "jusqu'ici", exemple: { en: "I've read two chapters so far.", fr: "J'ai lu deux chapitres jusqu'ici." } },
    { id: "en.before", en: "before", fr: "avant / déjà", exemple: { en: "I've never been here before.", fr: "Je ne suis jamais venu ici avant." } },
    { id: "en.last-year", en: "last year", fr: "l'année dernière", exemple: { en: "I went to Greece last year.", fr: "Je suis allé en Grèce l'année dernière." } },
    { id: "en.in-2015", en: "in 2015", fr: "en 2015", exemple: { en: "We moved here in 2015.", fr: "Nous avons emménagé ici en 2015." } },
    { id: "en.recently", en: "recently", fr: "récemment", exemple: { en: "Have you seen her recently?", fr: "L'as-tu vue récemment ?" } },
    { id: "en.when-i-was-young", en: "when I was young", fr: "quand j'étais jeune", exemple: { en: "I lived there when I was young.", fr: "J'habitais là quand j'étais jeune." } },
    { id: "en.this-year", en: "this year", fr: "cette année", exemple: { en: "I've read ten books this year.", fr: "J'ai lu dix livres cette année." } },
    { id: "en.just", en: "just", fr: "venir de", exemple: { en: "I've just finished my homework.", fr: "Je viens de finir mes devoirs." } },
  ],
  grammaire: `## La question clé : quand ?
| Prétérit | Present perfect |
|---|---|
| moment **précis** et terminé | moment **non dit**, ou période pas finie |
| *I saw her yesterday.* | *I've seen her this week.* |
| yesterday, last…, ago, in 2015 | ever, never, just, so far, this week |

## Le piège français
« J'ai vu » a la forme de *I have seen*, mais avec « hier » il faut *I **saw***. « I have seen her yesterday » est **faux**.

## Une conversation typique
- *Have you ever been to Greece?* (expérience)
- *Yes, I **went** there last year.* (date → prétérit)
- *Did you like it?* (on continue au prétérit)`,
  exercices: [
    { type: "trous", question: "I ___ (see) her yesterday.", indice: "voir", reponses: ["saw"] },
    { type: "paires", paires: [["so far", "jusqu'ici"], ["before", "avant / déjà"], ["last year", "l'année dernière"], ["in 2015", "en 2015"], ["recently", "récemment"]] },
    { type: "trous", question: "I've ___ (read) ten books this year.", indice: "lire", reponses: ["read"] },
    { type: "ordre", question: "J'ai lu deux chapitres jusqu'ici.", mots: ["I've", "read", "two", "chapters", "so", "far."], reponses: ["I've read two chapters so far."] },
    { type: "trous", question: "We ___ (move) here in 2015.", indice: "emménager", reponses: ["moved"] },
    { type: "dictee", audio: "I've never been here before.", traduction: "Je ne suis jamais venu ici avant.", reponses: ["I've never been here before. / I have never been here before."] },
    { type: "traduction", sens: "fr-en", question: "J'ai vu ce film hier.", reponses: ["I saw this film yesterday. / I saw this movie yesterday. / I saw that film yesterday."] },
    { type: "ecoute", audio: "I went to Greece last year.", traduction: "Je suis allé en Grèce l'année dernière.", options: ["I went to Greece last year.", "We moved here in 2015.", "Have you seen her recently?"], reponse: "I went to Greece last year." },
    { type: "traduction", sens: "fr-en", question: "Je viens de finir.", reponses: ["I've just finished. / I just finished. / I have just finished."] },
    { type: "ordre", question: "Je viens de finir mes devoirs.", mots: ["I've", "just", "finished", "my", "homework."], reponses: ["I've just finished my homework."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Avec « last year » :", options: ["I went to Rome.", "I've been to Rome.", "I've gone to Rome."], reponse: "I went to Rome." },
    { type: "dictee", audio: "I've read ten books this year.", traduction: "J'ai lu dix livres cette année.", reponses: ["I've read ten books this year. / I have read ten books this year."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« When ___ you arrive? »", options: ["did", "have", "has"], reponse: "did", explication: "When demande un moment précis : prétérit." },
  ],
});

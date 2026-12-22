Cours.lecon("anglais", {
  id: "a2-u04-l01",
  titre: "Have you ever…? : le present perfect",
  objectifs: ["Parler de son expérience", "Former have + participe", "Répondre avec ever et never"],
  vocabulaire: [
    { id: "en.have-you-ever", en: "have you ever…?", fr: "as-tu déjà… ?", exemple: { en: "Have you ever eaten sushi?", fr: "As-tu déjà mangé des sushis ?" } },
    { id: "en.i-ve-never", en: "I've never", fr: "je n'ai jamais", exemple: { en: "I've never seen this film.", fr: "Je n'ai jamais vu ce film." } },
    { id: "en.seen", en: "seen", fr: "vu (see)", exemple: { en: "I've seen it three times.", fr: "Je l'ai vu trois fois." } },
    { id: "en.done", en: "done", fr: "fait (do)", exemple: { en: "What have you done?", fr: "Qu'as-tu fait ?" } },
    { id: "en.eaten", en: "eaten", fr: "mangé (eat)", exemple: { en: "She has never eaten snails.", fr: "Elle n'a jamais mangé d'escargots." } },
    { id: "en.met", en: "met", fr: "rencontré (meet)", exemple: { en: "Have you met my wife?", fr: "Avez-vous rencontré ma femme ?" } },
    { id: "en.once", en: "once", fr: "une fois", exemple: { en: "I've been there once.", fr: "J'y suis allé une fois." } },
    { id: "en.many-times", en: "many times", fr: "plusieurs fois / souvent", exemple: { en: "We've visited London many times.", fr: "Nous avons visité Londres de nombreuses fois." } },
  ],
  grammaire: `## Have / has + participe passé
| + | − | ? |
|---|---|---|
| *I've seen it* | *I haven't seen it* | *Have you seen it?* |
| *she's seen it* | *she hasn't seen it* | *Has she seen it?* |

On parle d'une **expérience**, sans dire **quand**.

## Le participe passé
- verbes réguliers : -ed, comme au prétérit (*visited*)
- irréguliers : la **troisième colonne**

| Base | Prétérit | Participe |
|---|---|---|
| see | *saw* | *seen* |
| do | *did* | *done* |
| eat | *ate* | *eaten* |
| go | *went* | *gone* |
| write | *wrote* | *written* |
| meet | *met* | *met* |

## Toujours have, jamais be
« Il **est** venu » = *He **has** come.*`,
  exercices: [
    { type: "trous", question: "Have you ever ___ (eat) sushi?", indice: "manger", reponses: ["eaten"] },
    { type: "paires", paires: [["have you ever…?", "as-tu déjà… ?"], ["I've never", "je n'ai jamais"], ["seen", "vu (see)"], ["done", "fait (do)"], ["eaten", "mangé (eat)"]] },
    { type: "trous", question: "She ___ never seen the sea.", indice: "auxiliaire", reponses: ["has / 's"] },
    { type: "ordre", question: "As-tu déjà mangé des sushis ?", mots: ["Have", "you", "ever", "eaten", "sushi?"], reponses: ["Have you ever eaten sushi?"] },
    { type: "trous", question: "I've ___ been to Japan.", indice: "jamais", reponses: ["never"] },
    { type: "dictee", audio: "I've never seen this film.", traduction: "Je n'ai jamais vu ce film.", reponses: ["I've never seen this film. / I have never seen this film."] },
    { type: "traduction", sens: "fr-en", question: "Je n'ai jamais vu ce film.", reponses: ["I've never seen this film. / I've never seen this movie. / I've never seen that film. / I have never seen this film. / I have never seen this movie. / I have never seen that film."] },
    { type: "ecoute", audio: "I've seen it three times.", traduction: "Je l'ai vu trois fois.", options: ["I've seen it three times.", "What have you done?", "She has never eaten snails."], reponse: "I've seen it three times." },
    { type: "traduction", sens: "fr-en", question: "As-tu déjà rencontré ma sœur ?", reponses: ["Have you ever met my sister? / Have you met my sister?"] },
    { type: "ordre", question: "Nous avons visité Londres de nombreuses fois.", mots: ["We've", "visited", "London", "many", "times."], reponses: ["We've visited London many times."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "participe de « write »", options: ["written", "wrote", "writed"], reponse: "written" },
    { type: "dictee", audio: "I've been there once.", traduction: "J'y suis allé une fois.", reponses: ["I've been there once. / I have been there once."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Have you ever been to Spain?", options: ["Yes, I have.", "Yes, I did.", "Yes, I am."], reponse: "Yes, I have." },
  ],
});

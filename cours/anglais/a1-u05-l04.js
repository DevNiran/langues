Cours.lecon("anglais", {
  id: "a1-u05-l04",
  titre: "Les 30 verbes les plus fréquents",
  objectifs: ["Connaître les verbes les plus utiles", "Les employer dans des phrases simples", "Éviter les prépositions en trop"],
  vocabulaire: [
    { id: "en.go", en: "go", fr: "aller", exemple: { en: "I go to work by train.", fr: "Je vais au travail en train." } },
    { id: "en.come", en: "come", fr: "venir", exemple: { en: "They come here every week.", fr: "Ils viennent ici chaque semaine." } },
    { id: "en.make", en: "make", fr: "faire / fabriquer", exemple: { en: "I make dinner at home.", fr: "Je prépare le dîner à la maison." } },
    { id: "en.take", en: "take", fr: "prendre", exemple: { en: "We take the bus every morning.", fr: "Nous prenons le bus tous les matins." } },
    { id: "en.give", en: "give", fr: "donner", exemple: { en: "I give him a book.", fr: "Je lui donne un livre." } },
    { id: "en.see", en: "see", fr: "voir", exemple: { en: "I see my friends on Saturday.", fr: "Je vois mes amis le samedi." } },
    { id: "en.look-at", en: "look at", fr: "regarder", exemple: { en: "They look at the photos.", fr: "Ils regardent les photos." } },
    { id: "en.listen-to", en: "listen to", fr: "écouter", exemple: { en: "I listen to music in bed.", fr: "J'écoute de la musique au lit." } },
    { id: "en.think", en: "think", fr: "penser", exemple: { en: "I think it's a good idea.", fr: "Je pense que c'est une bonne idée." } },
    { id: "en.want", en: "want", fr: "vouloir", exemple: { en: "I want a new phone.", fr: "Je veux un nouveau téléphone." } },
    { id: "en.say", en: "say", fr: "dire", exemple: { en: "They say hello every day.", fr: "Ils disent bonjour tous les jours." } },
    { id: "en.find", en: "find", fr: "trouver", exemple: { en: "I never find my keys.", fr: "Je ne trouve jamais mes clés." } },
  ],
  grammaire: `## 30 verbes à reconnaître
- **Être et avoir** : *be*, *have*
- **Bouger** : *go*, *come*, *leave* (partir), *walk* (marcher)
- **Agir** : *do*, *make*, *take*, *give*, *use* (utiliser), *put* (mettre), *work*, *play*
- **Parler** : *say*, *tell* (raconter), *ask* (demander), *speak*
- **Percevoir** : *see*, *look*, *hear* (entendre), *listen*
- **Penser** : *think*, *know*, *want*, *need*, *like*, *understand*, *find*, *feel* (se sentir)

## Verbes avec préposition
Certains verbes prennent une préposition là où le français n'en met pas :
- *look **at** a photo* — regarder une photo
- *listen **to** music* — écouter de la musique

Sans complément, pas de préposition : *Listen!* — Écoute !`,
  exercices: [
    { type: "trous", question: "I listen ___ music.", indice: "préposition", reponses: ["to"] },
    { type: "paires", paires: [["go", "aller"], ["come", "venir"], ["make", "faire / fabriquer"], ["take", "prendre"], ["give", "donner"]] },
    { type: "trous", question: "Look ___ this photo!", indice: "préposition", reponses: ["at"] },
    { type: "ordre", question: "Je vais au travail en train.", mots: ["I", "go", "to", "work", "by", "train."], reponses: ["I go to work by train."] },
    { type: "traduction", sens: "fr-en", question: "Je veux un café.", reponses: ["I want a coffee."] },
    { type: "dictee", audio: "They come here every week.", traduction: "Ils viennent ici chaque semaine.", reponses: ["They come here every week."] },
    { type: "traduction", sens: "fr-en", question: "Nous prenons le bus.", reponses: ["We take the bus."] },
    { type: "ecoute", audio: "I make dinner at home.", traduction: "Je prépare le dîner à la maison.", options: ["I make dinner at home.", "We take the bus every morning.", "I give him a book."], reponse: "I make dinner at home." },
    { type: "traduction", sens: "fr-en", question: "Je pense que c'est une bonne idée.", reponses: ["I think it's a good idea. / I think that it's a good idea. / I think it is a good idea. / I think that it is a good idea."] },
    { type: "ordre", question: "Je ne trouve jamais mes clés.", mots: ["I", "never", "find", "my", "keys."], reponses: ["I never find my keys."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'écoute de la musique. »", options: ["I listen to music.", "I listen music.", "I hear to music."], reponse: "I listen to music." },
    { type: "dictee", audio: "They say hello every day.", traduction: "Ils disent bonjour tous les jours.", reponses: ["They say hello every day."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "to give", options: ["donner", "prendre", "trouver"], reponse: "donner" },
  ],
});

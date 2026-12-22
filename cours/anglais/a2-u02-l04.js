Cours.lecon("anglais", {
  id: "a2-u02-l04",
  titre: "If it rains, I'll… : le premier conditionnel",
  objectifs: ["Exprimer une condition réelle", "Éviter will après if", "Donner un avertissement"],
  vocabulaire: [
    { id: "en.if", en: "if", fr: "si", exemple: { en: "If it rains, I'll stay home.", fr: "S'il pleut, je resterai à la maison." } },
    { id: "en.unless", en: "unless", fr: "à moins que / sauf si", exemple: { en: "I'll go unless it rains.", fr: "J'irai, sauf s'il pleut." } },
    { id: "en.hurry-up", en: "hurry up", fr: "se dépêcher", exemple: { en: "If we hurry up, we'll be on time.", fr: "Si on se dépêche, on sera à l'heure." } },
    { id: "en.miss", en: "miss", fr: "rater / manquer", exemple: { en: "You'll miss the train!", fr: "Tu vas rater le train !" } },
    { id: "en.otherwise", en: "otherwise", fr: "sinon", exemple: { en: "Eat now, otherwise you'll be hungry.", fr: "Mange maintenant, sinon tu auras faim." } },
    { id: "en.as-soon-as", en: "as soon as", fr: "dès que", exemple: { en: "I'll call you as soon as I arrive.", fr: "Je t'appellerai dès que j'arriverai." } },
    { id: "en.pass", en: "pass", fr: "réussir (un examen)", note: "Faux ami : passer un examen = take an exam.", exemple: { en: "If you study, you'll pass.", fr: "Si tu étudies, tu réussiras." } },
    { id: "en.until", en: "until", fr: "jusqu'à (ce que)", exemple: { en: "Wait here until I come back.", fr: "Attends ici jusqu'à ce que je revienne." } },
  ],
  grammaire: `## If + présent, will + verbe
*If it **rains**, I**'ll stay** at home.* Comme en français : « s'il **pleut**, je **resterai** ».

L'ordre peut changer, sans virgule : *I'll stay at home if it rains.*

## Jamais will juste après if
« If it will rain » est **faux**.

## Le piège : when et as soon as
Le français met le futur, l'anglais garde le **présent** :
- *I'll call you when I **arrive**.* — Je t'appellerai quand j'**arriverai**.
- *as soon as I **finish*** — dès que j'**aurai fini**

## Toujours vrai : présent + présent
*If you heat ice, it melts.* — Si on chauffe la glace, elle fond.`,
  exercices: [
    { type: "trous", question: "If it ___ (rain), I'll stay home.", indice: "pleuvoir", reponses: ["rains"] },
    { type: "paires", paires: [["if", "si"], ["unless", "à moins que / sauf si"], ["hurry up", "se dépêcher"], ["miss", "rater / manquer"], ["otherwise", "sinon"]] },
    { type: "trous", question: "I'll call you when I ___ (arrive).", indice: "arriver", reponses: ["arrive"] },
    { type: "ordre", question: "S'il pleut, je resterai à la maison.", mots: ["If", "it", "rains,", "I'll", "stay", "home."], reponses: ["If it rains, I'll stay home."] },
    { type: "trous", question: "If you study, you ___ pass.", indice: "futur", reponses: ["will / 'll"] },
    { type: "dictee", audio: "I'll go unless it rains.", traduction: "J'irai, sauf s'il pleut.", reponses: ["I'll go unless it rains. / I will go unless it rains."] },
    { type: "traduction", sens: "fr-en", question: "S'il pleut, je resterai à la maison.", reponses: ["If it rains, I'll stay at home. / If it rains, I'll stay home. / I'll stay at home if it rains. / I'll stay home if it rains. / If it rains, I will stay at home. / If it rains, I will stay home. / I will stay at home if it rains. / I will stay home if it rains."] },
    { type: "ecoute", audio: "If we hurry up, we'll be on time.", traduction: "Si on se dépêche, on sera à l'heure.", options: ["If we hurry up, we'll be on time.", "You'll miss the train!", "Eat now, otherwise you'll be hungry."], reponse: "If we hurry up, we'll be on time." },
    { type: "traduction", sens: "fr-en", question: "Tu vas rater le train !", reponses: ["You'll miss the train! / You're going to miss the train! / You will miss the train! / You are going to miss the train!"] },
    { type: "ordre", question: "Attends ici jusqu'à ce que je revienne.", mots: ["Wait", "here", "until", "I", "come", "back."], reponses: ["Wait here until I come back."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Quand je serai riche… »", options: ["When I'm rich…", "When I'll be rich…", "When I will rich…"], reponse: "When I'm rich…" },
    { type: "dictee", audio: "If you study, you'll pass.", traduction: "Si tu étudies, tu réussiras.", reponses: ["If you study, you'll pass. / If you study, you will pass."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I'll go unless it rains » veut dire :", options: ["J'irai s'il ne pleut pas.", "J'irai s'il pleut.", "J'irai même s'il pleut."], reponse: "J'irai s'il ne pleut pas." },
  ],
});

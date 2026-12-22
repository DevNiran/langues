Cours.lecon("anglais", {
  id: "b2-u07-l01",
  titre: "Les expressions idiomatiques",
  objectifs: ["Comprendre huit expressions courantes", "Ne pas traduire mot à mot", "Les placer au bon moment"],
  vocabulaire: [
    { id: "en.a-piece-of-cake", en: "a piece of cake", fr: "un jeu d'enfant", exemple: { en: "The test was a piece of cake.", fr: "Le test était un jeu d'enfant." } },
    { id: "en.once-in-a-blue-moon", en: "once in a blue moon", fr: "tous les 36 du mois", exemple: { en: "He calls once in a blue moon.", fr: "Il appelle tous les trente-six du mois." } },
    { id: "en.break-the-ice", en: "break the ice", fr: "briser la glace", exemple: { en: "He told a joke to break the ice.", fr: "Il a raconté une blague pour briser la glace." } },
    { id: "en.under-the-weather", en: "under the weather", fr: "patraque", exemple: { en: "I'm feeling a bit under the weather.", fr: "Je me sens un peu patraque." } },
    { id: "en.cost-an-arm-and-a-leg", en: "cost an arm and a leg", fr: "coûter les yeux de la tête", exemple: { en: "This watch cost an arm and a leg.", fr: "Cette montre a coûté les yeux de la tête." } },
    { id: "en.call-it-a-day", en: "call it a day", fr: "s'arrêter là (pour aujourd'hui)", exemple: { en: "Let's call it a day.", fr: "Arrêtons-nous là pour aujourd'hui." } },
    { id: "en.hit-the-nail-on-the-head", en: "hit the nail on the head", fr: "mettre le doigt dessus", exemple: { en: "You've hit the nail on the head.", fr: "Tu as mis le doigt dessus." } },
    { id: "en.it-s-up-to-you", en: "it's up to you", fr: "c'est toi qui vois", exemple: { en: "We can stay, it's up to you.", fr: "On peut rester, c'est toi qui vois." } },
  ],
  grammaire: `## Le sens est dans l'ensemble
Rien ne sert de traduire mot à mot : *It's raining cats and dogs* parle seulement de pluie, et fait d'ailleurs vieillot. Un natif dirait plutôt *It's pouring*.

## Petite collection
| Anglais | Français |
|---|---|
| *kill two birds with one stone* | faire d'une pierre deux coups |
| *when pigs fly* | quand les poules auront des dents |
| *let the cat out of the bag* | vendre la mèche |
| *it's not my cup of tea* | ce n'est pas mon truc |
| *better late than never* | mieux vaut tard que jamais |
| *speak of the devil* | quand on parle du loup |

## Conseils d'emploi
- Une expression bien placée vaut mieux que cinq.
- Elle est **figée** : on ne change ni l'ordre ni les mots.
- Le verbe, lui, se conjugue : *He **let** the cat out of the bag.*`,
  exercices: [
    { type: "trous", question: "The test was a piece of ___.", indice: "un jeu d'enfant", reponses: ["cake"] },
    { type: "paires", paires: [["a piece of cake", "un jeu d'enfant"], ["once in a blue moon", "tous les 36 du mois"], ["break the ice", "briser la glace"], ["under the weather", "patraque"], ["cost an arm and a leg", "coûter les yeux de la tête"]] },
    { type: "trous", question: "Let's call it a ___.", indice: "s'arrêter là", reponses: ["day"] },
    { type: "ordre", question: "Le test était un jeu d'enfant.", mots: ["The", "test", "was", "a", "piece", "of", "cake."], reponses: ["The test was a piece of cake."] },
    { type: "trous", question: "We can stay, it's up ___ you.", indice: "préposition", reponses: ["to"] },
    { type: "dictee", audio: "He calls once in a blue moon.", traduction: "Il appelle tous les trente-six du mois.", reponses: ["He calls once in a blue moon."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I'm under the weather. »", options: ["Je suis patraque.", "Je suis sous la pluie.", "Je suis météorologue."], reponse: "Je suis patraque." },
    { type: "ecoute", audio: "He told a joke to break the ice.", traduction: "Il a raconté une blague pour briser la glace.", options: ["He told a joke to break the ice.", "I'm feeling a bit under the weather.", "This watch cost an arm and a leg."], reponse: "He told a joke to break the ice." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ce n'est pas mon truc. »", options: ["It's not my cup of tea.", "It's not my piece of cake.", "It's not my blue moon."], reponse: "It's not my cup of tea." },
    { type: "ordre", question: "On peut rester, c'est toi qui vois.", mots: ["We", "can", "stay,", "it's", "up", "to", "you."], reponses: ["We can stay, it's up to you."] },
    { type: "traduction", sens: "fr-en", question: "Mieux vaut tard que jamais.", reponses: ["Better late than never."] },
    { type: "dictee", audio: "You've hit the nail on the head.", traduction: "Tu as mis le doigt dessus.", reponses: ["You've hit the nail on the head. / You have hit the nail on the head."] },
  ],
});

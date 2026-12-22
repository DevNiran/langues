Cours.lecon("anglais", {
  id: "a2-u02-l01",
  titre: "Will : décisions et promesses",
  objectifs: ["Décider sur le moment", "Promettre et proposer son aide", "Faire une prévision"],
  vocabulaire: [
    { id: "en.i-ll", en: "I'll", fr: "je vais / je (+ futur)", exemple: { en: "I'll help you with that.", fr: "Je vais t'aider avec ça." } },
    { id: "en.won-t", en: "won't", fr: "ne… pas (futur)", note: "won't = will not.", exemple: { en: "I won't tell anyone.", fr: "Je ne le dirai à personne." } },
    { id: "en.promise", en: "promise", fr: "promettre / promesse", exemple: { en: "I promise I'll call you.", fr: "Je promets que je t'appellerai." } },
    { id: "en.carry", en: "carry", fr: "porter", exemple: { en: "I'll carry your bag.", fr: "Je vais porter ton sac." } },
    { id: "en.probably", en: "probably", fr: "probablement", exemple: { en: "It will probably rain tomorrow.", fr: "Il pleuvra probablement demain." } },
    { id: "en.i-m-sure", en: "I'm sure", fr: "je suis sûr", exemple: { en: "I'm sure you'll love it.", fr: "Je suis sûr que tu vas adorer." } },
    { id: "en.later", en: "later", fr: "plus tard", exemple: { en: "I'll do it later.", fr: "Je le ferai plus tard." } },
    { id: "en.in-the-future", en: "in the future", fr: "à l'avenir", exemple: { en: "People will travel less in the future.", fr: "Les gens voyageront moins à l'avenir." } },
  ],
  grammaire: `## Will + verbe de base
| + | − | ? |
|---|---|---|
| *I'll go* | *I won't go* | *Will you go?* |

Même forme pour tous : *he will go*, sans -s.

## Quand l'utiliser ?
- **Décision immédiate** : *The phone is ringing. — I'll answer it!*
- **Promesse** : *I'll never forget you.*
- **Proposition** : *I'll carry that for you.*
- **Prévision, opinion** : *I think she'll win.*

## I think… won't ?
L'anglais met la négation au début : *I **don't think** he'll come.* — Je pense qu'il ne viendra pas.`,
  exercices: [
    { type: "trous", question: "I ___ tell anyone. (will not)", indice: "négation au futur", reponses: ["won't / will not"] },
    { type: "paires", paires: [["I'll", "je vais / je (+ futur)"], ["won't", "ne… pas (futur)"], ["promise", "promettre / promesse"], ["carry", "porter"], ["probably", "probablement"]] },
    { type: "trous", question: "I'm sure you ___ love it.", indice: "futur", reponses: ["will / 'll"] },
    { type: "ordre", question: "Je vais t'aider avec ça.", mots: ["I'll", "help", "you", "with", "that."], reponses: ["I'll help you with that."] },
    { type: "traduction", sens: "fr-en", question: "Je t'appellerai plus tard.", reponses: ["I'll call you later. / I will call you later."] },
    { type: "dictee", audio: "I won't tell anyone.", traduction: "Je ne le dirai à personne.", reponses: ["I won't tell anyone. / I will not tell anyone."] },
    { type: "traduction", sens: "fr-en", question: "Je pense qu'il va gagner.", reponses: ["I think he'll win. / I think he's going to win. / I think that he'll win. / I think he will win. / I think he is going to win. / I think that he will win."] },
    { type: "ecoute", audio: "I promise I'll call you.", traduction: "Je promets que je t'appellerai.", options: ["I promise I'll call you.", "I'll carry your bag.", "It will probably rain tomorrow."], reponse: "I promise I'll call you." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le téléphone sonne. Vous dites :", options: ["I'll answer it!", "I'm going to answer it tomorrow!", "I answer it!"], reponse: "I'll answer it!" },
    { type: "ordre", question: "Les gens voyageront moins à l'avenir.", mots: ["People", "will", "travel", "less", "in", "the", "future."], reponses: ["People will travel less in the future."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je pense qu'il ne viendra pas. »", options: ["I don't think he'll come.", "I think he doesn't will come.", "I don't think he won't come."], reponse: "I don't think he'll come." },
    { type: "dictee", audio: "I'll do it later.", traduction: "Je le ferai plus tard.", reponses: ["I'll do it later. / I will do it later."] },
  ],
});

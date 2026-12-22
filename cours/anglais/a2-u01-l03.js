Cours.lecon("anglais", {
  id: "a2-u01-l03",
  titre: "I was walking when… : le passé continu",
  objectifs: ["Décrire une action en cours dans le passé", "Combiner passé continu et prétérit", "Utiliser when et while"],
  vocabulaire: [
    { id: "en.i-was-walking", en: "I was walking", fr: "je marchais", exemple: { en: "I was walking in the park.", fr: "Je marchais dans le parc." } },
    { id: "en.when", en: "when", fr: "quand", exemple: { en: "I was sleeping when you called.", fr: "Je dormais quand tu as appelé." } },
    { id: "en.while", en: "while", fr: "pendant que", exemple: { en: "She called while I was cooking.", fr: "Elle a appelé pendant que je cuisinais." } },
    { id: "en.suddenly", en: "suddenly", fr: "soudain", exemple: { en: "Suddenly, the lights went out.", fr: "Soudain, les lumières se sont éteintes." } },
    { id: "en.ring", en: "ring", fr: "sonner", note: "Passé : rang.", exemple: { en: "The phone rang during dinner.", fr: "Le téléphone a sonné pendant le dîner." } },
    { id: "en.fall", en: "fall", fr: "tomber", note: "Passé : fell.", exemple: { en: "He fell while he was skiing.", fr: "Il est tombé pendant qu'il skiait." } },
    { id: "en.at-that-time", en: "at that time", fr: "à ce moment-là", exemple: { en: "What were you doing at that time?", fr: "Que faisais-tu à ce moment-là ?" } },
    { id: "en.during", en: "during", fr: "pendant (+ nom)", exemple: { en: "I fell asleep during the film.", fr: "Je me suis endormi pendant le film." } },
  ],
  grammaire: `## Was / were + -ing
Une action **en cours** dans le passé, souvent notre imparfait : *I was sleeping.* — Je dormais.

## L'action longue et l'action courte
| Longue (décor) | Courte (événement) |
|---|---|
| passé continu | prétérit |
| *I was having a shower…* | *…when the phone rang.* |

## When, while, during
- **when** + action courte : *when you arrived*
- **while** + action longue : *while I was eating*
- **during** + nom : *during the meal*

## Attention à l'imparfait
Pour une **habitude** passée, pas de passé continu : « Je jouais au foot tous les samedis » = *I played football every Saturday.*`,
  exercices: [
    { type: "trous", question: "I ___ sleeping when you called.", indice: "être, passé", reponses: ["was"] },
    { type: "paires", paires: [["I was walking", "je marchais"], ["when", "quand"], ["while", "pendant que"], ["suddenly", "soudain"], ["ring", "sonner"]] },
    { type: "trous", question: "They were eating when the phone ___ (ring).", indice: "sonner", reponses: ["rang"] },
    { type: "ordre", question: "Je marchais dans le parc.", mots: ["I", "was", "walking", "in", "the", "park."], reponses: ["I was walking in the park."] },
    { type: "trous", question: "I fell asleep ___ the film.", indice: "pendant, + nom", reponses: ["during"] },
    { type: "dictee", audio: "I was sleeping when you called.", traduction: "Je dormais quand tu as appelé.", reponses: ["I was sleeping when you called."] },
    { type: "traduction", sens: "fr-en", question: "Je dormais quand tu as appelé.", reponses: ["I was sleeping when you called. / I was asleep when you called."] },
    { type: "ecoute", audio: "She called while I was cooking.", traduction: "Elle a appelé pendant que je cuisinais.", options: ["She called while I was cooking.", "Suddenly, the lights went out.", "The phone rang during dinner."], reponse: "She called while I was cooking." },
    { type: "traduction", sens: "fr-en", question: "Que faisais-tu ?", reponses: ["What were you doing?"] },
    { type: "ordre", question: "Je me suis endormi pendant le film.", mots: ["I", "fell", "asleep", "during", "the", "film."], reponses: ["I fell asleep during the film."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il est tombé pendant qu'il courait. »", options: ["He fell while he was running.", "He was falling while he ran.", "He fell during he was running."], reponse: "He fell while he was running." },
    { type: "dictee", audio: "What were you doing at that time?", traduction: "Que faisais-tu à ce moment-là ?", reponses: ["What were you doing at that time?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Quand j'étais petit, je jouais au foot tous les samedis. »", options: ["When I was little, I played football every Saturday.", "When I was little, I was playing football every Saturday.", "When I were little, I play football every Saturday."], reponse: "When I was little, I played football every Saturday." },
  ],
});

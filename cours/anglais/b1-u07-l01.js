Cours.lecon("anglais", {
  id: "b1-u07-l01",
  titre: "Isn't it? Don't you? Les question tags",
  objectifs: ["Ajouter « n'est-ce pas »", "Reprendre le bon auxiliaire", "Montrer qu'on écoute"],
  vocabulaire: [
    { id: "en.isn-t-it", en: "isn't it?", fr: "n'est-ce pas ?", exemple: { en: "It's a nice day, isn't it?", fr: "Il fait beau, n'est-ce pas ?" } },
    { id: "en.don-t-you", en: "don't you?", fr: "n'est-ce pas ? / hein ?", exemple: { en: "You speak French, don't you?", fr: "Tu parles français, n'est-ce pas ?" } },
    { id: "en.are-you-b1-u07-l01", en: "are you?", fr: "ah bon ? / vraiment ?", exemple: { en: "You're moving? Are you really?", fr: "Tu déménages ? Ah bon, vraiment ?" } },
    { id: "en.didn-t-he", en: "didn't he?", fr: "n'est-ce pas ? (passé)", exemple: { en: "He called you, didn't he?", fr: "Il t'a appelé, n'est-ce pas ?" } },
    { id: "en.shall-we", en: "shall we?", fr: "d'accord ? (après let's)", exemple: { en: "Let's go, shall we?", fr: "On y va, d'accord ?" } },
    { id: "en.right-b1-u07-l01", en: "right?", fr: "hein ? / c'est ça ?", note: "Le plus simple, à l'oral.", exemple: { en: "You're from Canada, right?", fr: "Tu viens du Canada, c'est ça ?" } },
  ],
  grammaire: `## La bascule
Phrase positive → tag négatif, et inversement. On reprend l'**auxiliaire** :
| Phrase | Tag |
|---|---|
| *You**'re** tired,* | ***aren't** you?* |
| *She **doesn't** eat meat,* | ***does** she?* |
| *He **went** home,* | ***didn't** he?* |
| *You **can** swim,* | ***can't** you?* |
| *They **have** left,* | ***haven't** they?* |

Sans auxiliaire visible : *do, does* ou *did*.

## Les exceptions
- *I**'m** late, **aren't I**?*
- ***Let's** go, **shall we**?*
- *Nobody came, **did they**?* (*nobody* est déjà négatif)

## L'intonation
La voix **descend** si l'on est sûr, **monte** si l'on demande vraiment.

## S'intéresser
*I've bought a house. — **Have you?*** — Ah oui ? Cette reprise montre qu'on écoute.`,
  exercices: [
    { type: "trous", question: "You're French, ___ you?", indice: "(tag)", reponses: ["aren't"] },
    { type: "paires", paires: [["isn't it?", "n'est-ce pas ?"], ["don't you?", "n'est-ce pas ? / hein ?"], ["are you?", "ah bon ? / vraiment ?"], ["didn't he?", "n'est-ce pas ? (passé)"], ["shall we?", "d'accord ? (après let's)"]] },
    { type: "trous", question: "She doesn't smoke, ___ she?", indice: "(tag)", reponses: ["does"] },
    { type: "ordre", question: "Il fait beau, n'est-ce pas ?", mots: ["It's", "a", "nice", "day,", "isn't", "it?"], reponses: ["It's a nice day, isn't it?"] },
    { type: "traduction", sens: "fr-en", question: "Il fait froid, n'est-ce pas ?", reponses: ["It's cold, isn't it? / It is cold, is it not?"] },
    { type: "dictee", audio: "You speak French, don't you?", traduction: "Tu parles français, n'est-ce pas ?", reponses: ["You speak French, don't you? / You speak French, do you not?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« He lives here, … »", options: ["doesn't he?", "isn't he?", "does he not live?"], reponse: "doesn't he?" },
    { type: "ecoute", audio: "You're moving? Are you really?", traduction: "Tu déménages ? Ah bon, vraiment ?", options: ["You're moving? Are you really?", "He called you, didn't he?", "Let's go, shall we?"], reponse: "You're moving? Are you really?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I've bought a house. » Vous vous intéressez :", options: ["Have you?", "Do you?", "Are you?"], reponse: "Have you?" },
    { type: "ordre", question: "Tu viens du Canada, c'est ça ?", mots: ["You're", "from", "Canada,", "right?"], reponses: ["You're from Canada, right?"] },
    { type: "dictee", audio: "Let's go, shall we?", traduction: "On y va, d'accord ?", reponses: ["Let's go, shall we?"] },
  ],
});

Cours.lecon("anglais", {
  id: "b1-u07-l01",
  titre: "Isn't it? So do I! : converser",
  objectifs: ["Ajouter « n'est-ce pas »", "Dire « moi aussi » et « moi non plus »", "Relancer la conversation"],
  vocabulaire: [
    { id: "en.isn-t-it", en: "isn't it?", fr: "n'est-ce pas ?", exemple: { en: "It's a nice day, isn't it?", fr: "Il fait beau, n'est-ce pas ?" } },
    { id: "en.don-t-you", en: "don't you?", fr: "n'est-ce pas ? / hein ?", exemple: { en: "You speak French, don't you?", fr: "Tu parles français, n'est-ce pas ?" } },
    { id: "en.so-do-i", en: "so do I", fr: "moi aussi", exemple: { en: "I love jazz. So do I!", fr: "J'adore le jazz. Moi aussi !" } },
    { id: "en.neither-do-i", en: "neither do I", fr: "moi non plus", exemple: { en: "I don't smoke. Neither do I.", fr: "Je ne fume pas. Moi non plus." } },
    { id: "en.me-too", en: "me too", fr: "moi aussi (familier)", note: "Marche toujours à l'oral.", exemple: { en: "Me too, I love it!", fr: "Moi aussi, j'adore !" } },
    { id: "en.by-the-way", en: "by the way", fr: "au fait", exemple: { en: "By the way, how's your sister?", fr: "Au fait, comment va ta sœur ?" } },
    { id: "en.i-see", en: "I see", fr: "je vois / je comprends", exemple: { en: "I see what you mean.", fr: "Je vois ce que tu veux dire." } },
    { id: "en.are-you-b1-u07-l01", en: "are you?", fr: "ah bon ? / vraiment ?", exemple: { en: "You're moving? Are you really?", fr: "Tu déménages ? Ah bon, vraiment ?" } },
  ],
  grammaire: `## Les question tags
Phrase positive → tag négatif, et inversement. On reprend l'**auxiliaire** :
- *You**'re** tired, **aren't** you?*
- *She **doesn't** eat meat, **does** she?*
- *He **went** home, **didn't** he?*
- *I**'m** late, **aren't I**?* (exception)

**Intonation** : la voix descend si l'on est sûr, monte si l'on demande vraiment.

## Moi aussi, moi non plus
On reprend encore l'auxiliaire :
| On vous dit | Vous répondez |
|---|---|
| *I like tea.* | *So **do** I.* |
| *I'm tired.* | *So **am** I.* |
| *I can't swim.* | *Neither **can** I.* |
| *I went there.* | *So **did** I.* |

## S'intéresser
*I've bought a house. — **Have you?*** — Ah oui ? Cette reprise montre qu'on écoute.`,
  exercices: [
    { type: "trous", question: "You're French, ___ you?", indice: "tag", reponses: ["aren't"] },
    { type: "paires", paires: [["isn't it?", "n'est-ce pas ?"], ["don't you?", "n'est-ce pas ? / hein ?"], ["so do I", "moi aussi"], ["neither do I", "moi non plus"], ["me too", "moi aussi (familier)"]] },
    { type: "trous", question: "She doesn't smoke, ___ she?", indice: "tag", reponses: ["does"] },
    { type: "ordre", question: "Il fait beau, n'est-ce pas ?", mots: ["It's", "a", "nice", "day,", "isn't", "it?"], reponses: ["It's a nice day, isn't it?"] },
    { type: "trous", question: "« I'm hungry. » « So ___ I. »", indice: "moi aussi", reponses: ["am"] },
    { type: "dictee", audio: "You speak French, don't you?", traduction: "Tu parles français, n'est-ce pas ?", reponses: ["You speak French, don't you? / You speak French, do not you?"] },
    { type: "traduction", sens: "fr-en", question: "Il fait froid, n'est-ce pas ?", reponses: ["It's cold, isn't it? / It is cold, is not it?"] },
    { type: "ecoute", audio: "I love jazz. So do I!", traduction: "J'adore le jazz. Moi aussi !", options: ["I love jazz. So do I!", "I don't smoke. Neither do I.", "Me too, I love it!"], reponse: "I love jazz. So do I!" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I can't swim. » Vous non plus :", options: ["Neither can I.", "So can I.", "Neither do I."], reponse: "Neither can I." },
    { type: "ordre", question: "Tu déménages ? Ah bon, vraiment ?", mots: ["You're", "moving?", "Are", "you", "really?"], reponses: ["You're moving? Are you really?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I went to the party. » Vous aussi :", options: ["So did I.", "So do I.", "So went I."], reponse: "So did I." },
    { type: "dictee", audio: "I see what you mean.", traduction: "Je vois ce que tu veux dire.", reponses: ["I see what you mean."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« He lives here, … »", options: ["doesn't he?", "isn't he?", "does he not live?"], reponse: "doesn't he?" },
  ],
});

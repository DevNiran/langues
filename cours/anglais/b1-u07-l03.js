Cours.lecon("anglais", {
  id: "b1-u07-l03",
  titre: "So do I, neither do I : moi aussi, moi non plus",
  objectifs: ["Dire « moi aussi »", "Dire « moi non plus »", "Dire « pas moi »"],
  vocabulaire: [
    { id: "en.so-do-i", en: "so do I", fr: "moi aussi", exemple: { en: "I love jazz. So do I!", fr: "J'adore le jazz. Moi aussi !" } },
    { id: "en.neither-do-i", en: "neither do I", fr: "moi non plus", exemple: { en: "I don't smoke. Neither do I.", fr: "Je ne fume pas. Moi non plus." } },
    { id: "en.me-too", en: "me too", fr: "moi aussi (familier)", note: "Marche toujours à l'oral.", exemple: { en: "Me too, I love it!", fr: "Moi aussi, j'adore !" } },
    { id: "en.me-neither", en: "me neither", fr: "moi non plus (familier)", exemple: { en: "Me neither, I hate this song.", fr: "Moi non plus, je déteste cette chanson." } },
    { id: "en.by-the-way", en: "by the way", fr: "au fait", exemple: { en: "By the way, how's your sister?", fr: "Au fait, comment va ta sœur ?" } },
    { id: "en.i-see", en: "I see", fr: "je vois / je comprends", exemple: { en: "I see what you mean.", fr: "Je vois ce que tu veux dire." } },
  ],
  grammaire: `## On reprend l'auxiliaire
| On vous dit | Moi aussi / moi non plus |
|---|---|
| *I like tea.* | *So **do** I.* |
| *I'm tired.* | *So **am** I.* |
| *I went there.* | *So **did** I.* |
| *I've finished.* | *So **have** I.* |
| *I can't swim.* | *Neither **can** I.* |
| *I don't know.* | *Neither **do** I.* |

Ordre : **so / neither + auxiliaire + sujet**.

## Avec d'autres personnes
*She's French, and **so is he**.* — Elle est française, et lui aussi.

## Ne pas être pareil
- *I like tea. — **I don't**.* — Pas moi.
- *I can't swim. — **I can**.* — Moi, si.

## Plus simple
*Me too.* / *Me neither.* : toujours compris, un peu plus familier. Attention : après une phrase **négative**, jamais *me too*.`,
  exercices: [
    { type: "trous", question: "« I'm hungry. » « So ___ I. »", indice: "moi aussi", reponses: ["am"] },
    { type: "paires", paires: [["so do I", "moi aussi"], ["neither do I", "moi non plus"], ["me too", "moi aussi (familier)"], ["me neither", "moi non plus (familier)"], ["by the way", "au fait"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I can't swim. » Vous non plus :", options: ["Neither can I.", "So can I.", "Neither do I."], reponse: "Neither can I." },
    { type: "ordre", question: "J'adore le jazz. Moi aussi !", mots: ["I", "love", "jazz.", "So", "do", "I!"], reponses: ["I love jazz. So do I!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I went to the party. » Vous aussi :", options: ["So did I.", "So do I.", "So went I."], reponse: "So did I." },
    { type: "dictee", audio: "I don't smoke. Neither do I.", traduction: "Je ne fume pas. Moi non plus.", reponses: ["I don't smoke. Neither do I. / I do not smoke. Neither do I."] },
    { type: "trous", question: "« I don't like fish. » « ___ do I. »", indice: "moi non plus", reponses: ["Neither / Nor"] },
    { type: "ecoute", audio: "Me too, I love it!", traduction: "Moi aussi, j'adore !", options: ["Me too, I love it!", "Me neither, I hate this song.", "By the way, how's your sister?"], reponse: "Me too, I love it!" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I like tea. » Pas vous :", options: ["I don't.", "Neither do I.", "So don't I."], reponse: "I don't." },
    { type: "ordre", question: "Je vois ce que tu veux dire.", mots: ["I", "see", "what", "you", "mean."], reponses: ["I see what you mean."] },
    { type: "dictee", audio: "By the way, how's your sister?", traduction: "Au fait, comment va ta sœur ?", reponses: ["By the way, how's your sister? / By the way, how is your sister?"] },
  ],
});

Cours.lecon("anglais", {
  id: "b1-u01-l01",
  titre: "For ou since ? Depuis…",
  objectifs: ["Traduire « depuis » sans se tromper", "Dire ce qui dure encore", "Demander « depuis quand »"],
  vocabulaire: [
    { id: "en.for", en: "for", fr: "depuis / pendant (durée)", exemple: { en: "I've lived here for ten years.", fr: "J'habite ici depuis dix ans." } },
    { id: "en.since", en: "since", fr: "depuis (point de départ)", exemple: { en: "She's worked here since 2018.", fr: "Elle travaille ici depuis 2018." } },
    { id: "en.how-long", en: "how long", fr: "depuis combien de temps", exemple: { en: "How long have you known him?", fr: "Depuis combien de temps le connais-tu ?" } },
    { id: "en.known", en: "known", fr: "connu (know)", exemple: { en: "We've known each other for years.", fr: "Nous nous connaissons depuis des années." } },
    { id: "en.been-married", en: "been married", fr: "être marié (depuis)", exemple: { en: "They've been married since June.", fr: "Ils sont mariés depuis juin." } },
    { id: "en.ages", en: "ages", fr: "une éternité", exemple: { en: "I haven't seen you for ages!", fr: "Je ne t'ai pas vu depuis une éternité !" } },
    { id: "en.the-last-time", en: "the last time", fr: "la dernière fois", exemple: { en: "When was the last time you travelled?", fr: "À quand remonte ton dernier voyage ?" } },
    { id: "en.still", en: "still", fr: "encore / toujours", exemple: { en: "Do you still live in Rome?", fr: "Tu habites toujours à Rome ?" } },
  ],
  grammaire: `## Le grand piège du présent
Le français dit « j'**habite** ici depuis dix ans » (présent). L'anglais relie passé et présent : *I **have lived** here for ten years.*

« I live here since ten years » est **doublement faux**.

## For ou since ?
| Mot | Suivi de | Exemples |
|---|---|---|
| for | une durée | *for two hours*, *for a long time* |
| since | un point de départ | *since Monday*, *since 2010*, *since I was a child* |

## For avec le prétérit
Si c'est terminé : *I lived there **for** two years.* — J'y ai vécu **pendant** deux ans.

## Still ou always ?
« Toujours » = encore → *still*. « Toujours » = à chaque fois → *always*.`,
  exercices: [
    { type: "trous", question: "I've lived here ___ ten years.", indice: "depuis, durée", reponses: ["for"] },
    { type: "paires", paires: [["for", "depuis / pendant (durée)"], ["since", "depuis (point de départ)"], ["how long", "depuis combien de temps"], ["known", "connu (know)"], ["been married", "être marié (depuis)"]] },
    { type: "trous", question: "She's been ill ___ Monday.", indice: "depuis, point de départ", reponses: ["since"] },
    { type: "ordre", question: "J'habite ici depuis dix ans.", mots: ["I've", "lived", "here", "for", "ten", "years."], reponses: ["I've lived here for ten years."] },
    { type: "trous", question: "How long ___ you known him?", indice: "auxiliaire", reponses: ["have"] },
    { type: "dictee", audio: "She's worked here since 2018.", traduction: "Elle travaille ici depuis 2018.", reponses: ["She's worked here since 2018. / She has worked here since 2018."] },
    { type: "traduction", sens: "fr-en", question: "Je le connais depuis 2015.", reponses: ["I've known him since 2015. / I have known him since 2015."] },
    { type: "ecoute", audio: "How long have you known him?", traduction: "Depuis combien de temps le connais-tu ?", options: ["How long have you known him?", "We've known each other for years.", "They've been married since June."], reponse: "How long have you known him?" },
    { type: "traduction", sens: "fr-en", question: "Je travaille ici depuis trois ans.", reponses: ["I've worked here for three years. / I've been working here for three years. / I have worked here for three years. / I have been working here for three years."] },
    { type: "ordre", question: "Tu habites toujours à Rome ?", mots: ["Do", "you", "still", "live", "in", "Rome?"], reponses: ["Do you still live in Rome?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'habite ici depuis cinq ans. »", options: ["I've lived here for five years.", "I live here since five years.", "I live here for five years ago."], reponse: "I've lived here for five years." },
    { type: "dictee", audio: "When was the last time you travelled?", traduction: "À quand remonte ton dernier voyage ?", reponses: ["When was the last time you travelled?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I lived in Spain for two years. » : aujourd'hui…", options: ["je n'y habite plus", "j'y habite encore", "je vais y habiter"], reponse: "je n'y habite plus" },
  ],
});

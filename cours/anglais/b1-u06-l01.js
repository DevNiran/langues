Cours.lecon("anglais", {
  id: "b1-u06-l01",
  titre: "It must be, it might be : supposer",
  objectifs: ["Exprimer une quasi-certitude", "Dire qu'une chose est possible", "Dire qu'elle est impossible"],
  vocabulaire: [
    { id: "en.must-be", en: "must be", fr: "doit être (déduction)", exemple: { en: "You must be hungry.", fr: "Tu dois avoir faim." } },
    { id: "en.might", en: "might", fr: "il se peut que", exemple: { en: "It might snow tonight.", fr: "Il se peut qu'il neige ce soir." } },
    { id: "en.can-t-be", en: "can't be", fr: "ne peut pas être", exemple: { en: "That can't be true!", fr: "Ça ne peut pas être vrai !" } },
    { id: "en.could-be", en: "could be", fr: "pourrait être", exemple: { en: "It could be a mistake.", fr: "Ça pourrait être une erreur." } },
    { id: "en.may-b1-u06-l01", en: "may", fr: "il se peut que (plus soutenu)", exemple: { en: "She may be right.", fr: "Elle a peut-être raison." } },
    { id: "en.likely", en: "likely", fr: "probable", note: "Contraire : unlikely.", exemple: { en: "It's likely to rain.", fr: "Il va probablement pleuvoir." } },
    { id: "en.guess", en: "guess", fr: "deviner / supposer", exemple: { en: "I guess you're right.", fr: "Je suppose que tu as raison." } },
    { id: "en.obviously", en: "obviously", fr: "manifestement / évidemment", exemple: { en: "He's obviously lying.", fr: "Il ment, c'est évident." } },
  ],
  grammaire: `## Une échelle de certitude
| Certitude | Forme | Exemple |
|---|---|---|
| presque sûr que oui | must | *He **must be** at work.* |
| possible | may, might, could | *He **might be** at work.* |
| presque sûr que non | can't | *He **can't be** at work.* |

## Le contraire de must be est can't be
*He **can't** be English, he has a French accent.* Jamais « mustn't be » dans ce sens.

## Une action en cours
*must / might / can't* + **be + -ing** : *They must be sleeping.* — Ils doivent dormir.

## Maybe ou may be ?
- *Maybe she's right.* (en tête de phrase, un mot)
- *She may be right.* (verbe, deux mots)`,
  exercices: [
    { type: "trous", question: "You haven't eaten today? You ___ be hungry!", indice: "sûrement", reponses: ["must"] },
    { type: "paires", paires: [["must be", "doit être (déduction)"], ["might", "il se peut que"], ["can't be", "ne peut pas être"], ["could be", "pourrait être"], ["may", "il se peut que (plus soutenu)"]] },
    { type: "trous", question: "That ___ be true, it's impossible!", indice: "ne peut pas", reponses: ["can't / cannot"] },
    { type: "ordre", question: "Tu dois avoir faim.", mots: ["You", "must", "be", "hungry."], reponses: ["You must be hungry."] },
    { type: "trous", question: "She ___ be right, I'm not sure.", indice: "peut-être", reponses: ["may / might / could"] },
    { type: "dictee", audio: "It might snow tonight.", traduction: "Il se peut qu'il neige ce soir.", reponses: ["It might snow tonight."] },
    { type: "traduction", sens: "fr-en", question: "Tu dois être fatigué.", reponses: ["You must be tired."] },
    { type: "ecoute", audio: "That can't be true!", traduction: "Ça ne peut pas être vrai !", options: ["That can't be true!", "It could be a mistake.", "She may be right."], reponse: "That can't be true!" },
    { type: "traduction", sens: "fr-en", question: "Il se peut qu'il pleuve demain.", reponses: ["It might rain tomorrow. / It may rain tomorrow. / It could rain tomorrow."] },
    { type: "ordre", question: "Je suppose que tu as raison.", mots: ["I", "guess", "you're", "right."], reponses: ["I guess you're right."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Les lumières sont éteintes :", options: ["They must be sleeping.", "They mustn't be sleeping.", "They can't be sleeping, sure yes."], reponse: "They must be sleeping." },
    { type: "dictee", audio: "It's likely to rain.", traduction: "Il va probablement pleuvoir.", reponses: ["It's likely to rain. / It is likely to rain."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous n'êtes pas sûr :", options: ["It might be Tom.", "It must be Tom.", "It can't be Tom."], reponse: "It might be Tom." },
  ],
});

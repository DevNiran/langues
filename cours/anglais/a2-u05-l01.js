Cours.lecon("anglais", {
  id: "a2-u05-l01",
  titre: "Must / have to",
  objectifs: ["Exprimer une obligation", "Distinguer must et have to", "Parler d'obligation au passé"],
  vocabulaire: [
    { id: "en.must", en: "must", fr: "devoir (obligation)", exemple: { en: "I must call my mother.", fr: "Il faut que j'appelle ma mère." } },
    { id: "en.have-to", en: "have to", fr: "devoir / être obligé de", exemple: { en: "I have to work on Saturday.", fr: "Je dois travailler samedi." } },
    { id: "en.had-to", en: "had to", fr: "a dû / devait", exemple: { en: "We had to wait an hour.", fr: "Nous avons dû attendre une heure." } },
    { id: "en.rule", en: "rule", fr: "règle", exemple: { en: "You have to follow the rules.", fr: "Il faut suivre les règles." } },
    { id: "en.seat-belt", en: "seat belt", fr: "ceinture de sécurité", exemple: { en: "You must wear a seat belt.", fr: "Vous devez porter une ceinture de sécurité." } },
    { id: "en.uniform", en: "uniform", fr: "uniforme", exemple: { en: "Do you have to wear a uniform?", fr: "Dois-tu porter un uniforme ?" } },
    { id: "en.early", en: "early", fr: "tôt", exemple: { en: "She has to get up early.", fr: "Elle doit se lever tôt." } },
    { id: "en.pay", en: "pay", fr: "payer", exemple: { en: "You have to pay before Friday.", fr: "Vous devez payer avant vendredi." } },
  ],
  grammaire: `## Deux façons de dire « devoir »
| Forme | Idée | Exemple |
|---|---|---|
| must | je me l'impose, règle écrite | *I must stop smoking.* |
| have to | la situation m'y oblige | *I have to work today.* |

À l'oral, *have to* est de loin le plus courant.

## Conjugaison
- *must* ne change pas, pas de to : *she must go*
- *have to* se conjugue : *she **has to** go*, ***Do** you **have to** go?*

## Au passé et au futur : have to seulement
- *I **had to** leave.* — J'ai dû partir.
- *You**'ll have to** wait.* — Il faudra attendre.

## « Il faut »
L'anglais nomme la personne : *You have to pay.* — Il faut payer.`,
  exercices: [
    { type: "trous", question: "She ___ to get up early.", indice: "doit", reponses: ["has"] },
    { type: "paires", paires: [["must", "devoir (obligation)"], ["have to", "devoir / être obligé de"], ["had to", "a dû / devait"], ["rule", "règle"], ["seat belt", "ceinture de sécurité"]] },
    { type: "trous", question: "We ___ to wait an hour yesterday.", indice: "avons dû", reponses: ["had"] },
    { type: "ordre", question: "Il faut que j'appelle ma mère.", mots: ["I", "must", "call", "my", "mother."], reponses: ["I must call my mother."] },
    { type: "trous", question: "You must ___ (wear) a seat belt.", indice: "porter", reponses: ["wear"] },
    { type: "dictee", audio: "I have to work on Saturday.", traduction: "Je dois travailler samedi.", reponses: ["I have to work on Saturday."] },
    { type: "traduction", sens: "fr-en", question: "Je dois travailler demain.", reponses: ["I have to work tomorrow. / I must work tomorrow. / I've got to work tomorrow. / I have got to work tomorrow."] },
    { type: "ecoute", audio: "We had to wait an hour.", traduction: "Nous avons dû attendre une heure.", options: ["We had to wait an hour.", "You have to follow the rules.", "You must wear a seat belt."], reponse: "We had to wait an hour." },
    { type: "traduction", sens: "fr-en", question: "Est-ce que tu dois partir ?", reponses: ["Do you have to leave? / Do you have to go?"] },
    { type: "ordre", question: "Vous devez payer avant vendredi.", mots: ["You", "have", "to", "pay", "before", "Friday."], reponses: ["You have to pay before Friday."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Elle doit partir. »", options: ["She must go.", "She must to go.", "She musts go."], reponse: "She must go." },
    { type: "dictee", audio: "She has to get up early.", traduction: "Elle doit se lever tôt.", reponses: ["She has to get up early."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai dû payer. »", options: ["I had to pay.", "I must paid.", "I have must pay."], reponse: "I had to pay." },
  ],
});

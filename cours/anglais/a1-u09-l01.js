Cours.lecon("anglais", {
  id: "a1-u09-l01",
  titre: "Can / can't",
  objectifs: ["Dire ce qu'on sait ou peut faire", "Demander la permission", "Entendre can et can't"],
  vocabulaire: [
    { id: "en.can", en: "can", fr: "pouvoir / savoir (faire)", exemple: { en: "I can swim.", fr: "Je sais nager." } },
    { id: "en.can-t", en: "can't", fr: "ne pas pouvoir / ne pas savoir", exemple: { en: "She can't drive.", fr: "Elle ne sait pas conduire." } },
    { id: "en.drive", en: "drive", fr: "conduire", exemple: { en: "Can you drive a bus?", fr: "Sais-tu conduire un bus ?" } },
    { id: "en.swim", en: "swim", fr: "nager", exemple: { en: "They can swim very fast.", fr: "Ils savent nager très vite." } },
    { id: "en.help", en: "help", fr: "aider", exemple: { en: "Can you help me, please?", fr: "Peux-tu m'aider, s'il te plaît ?" } },
    { id: "en.open", en: "open", fr: "ouvrir", exemple: { en: "Can I open the window?", fr: "Puis-je ouvrir la fenêtre ?" } },
    { id: "en.of-course", en: "of course", fr: "bien sûr", exemple: { en: "Yes, of course you can.", fr: "Oui, bien sûr que tu peux." } },
    { id: "en.sing", en: "sing", fr: "chanter", exemple: { en: "He can't sing at all.", fr: "Il ne sait pas chanter du tout." } },
  ],
  grammaire: `## Can ne change jamais
| + | − | ? |
|---|---|---|
| *I can swim.* | *I can't swim.* | *Can you swim?* |
| *She can swim.* | *She can't swim.* | *Can she swim?* |

Pas de -s, pas de *do*, et **pas de to** après : *I can swim*, jamais « I can to swim ».

## Trois usages
- **Capacité** : *I can speak Spanish.* — Je sais parler espagnol.
- **Permission** : *Can I come in?* — Puis-je entrer ?
- **Demande** : *Can you help me?* — Peux-tu m'aider ?

*Could you help me?* est un peu plus poli.

## Entendre la différence
- *I can swim* : can est faible, presque « keun »
- *I can't swim* : can't est fort et long`,
  exercices: [
    { type: "trous", question: "She ___ drive. (négation)", indice: "ne sait pas", reponses: ["can't / cannot"] },
    { type: "paires", paires: [["can", "pouvoir / savoir (faire)"], ["can't", "ne pas pouvoir / ne pas savoir"], ["drive", "conduire"], ["swim", "nager"], ["help", "aider"]] },
    { type: "traduction", sens: "fr-en", question: "Je sais nager.", reponses: ["I can swim. / I know how to swim."] },
    { type: "ordre", question: "Sais-tu conduire un bus ?", mots: ["Can", "you", "drive", "a", "bus?"], reponses: ["Can you drive a bus?"] },
    { type: "traduction", sens: "fr-en", question: "Peux-tu m'aider ?", reponses: ["Can you help me? / Could you help me?"] },
    { type: "dictee", audio: "They can swim very fast.", traduction: "Ils savent nager très vite.", reponses: ["They can swim very fast."] },
    { type: "traduction", sens: "fr-en", question: "Puis-je ouvrir la fenêtre ?", reponses: ["Can I open the window? / May I open the window? / Could I open the window?"] },
    { type: "ecoute", audio: "Can you help me, please?", traduction: "Peux-tu m'aider, s'il te plaît ?", options: ["Can you help me, please?", "Can I open the window?", "Yes, of course you can."], reponse: "Can you help me, please?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Elle sait chanter. »", options: ["She can sing.", "She cans sing.", "She can to sing."], reponse: "She can sing.", explication: "Pas de -s et pas de to." },
    { type: "ordre", question: "Il ne sait pas chanter du tout.", mots: ["He", "can't", "sing", "at", "all."], reponses: ["He can't sing at all."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Can you drive?", options: ["No, I can't.", "No, I don't.", "No, I'm not."], reponse: "No, I can't." },
    { type: "dictee", audio: "Yes, of course you can.", traduction: "Oui, bien sûr que tu peux.", reponses: ["Yes, of course you can."] },
    { type: "traduction", sens: "en-fr", question: "Can you help me?", reponses: ["Peux-tu m'aider ? / Pouvez-vous m'aider ? / Est-ce que tu peux m'aider ? / Est-ce que vous pouvez m'aider ? / Tu peux m'aider ?"] },
  ],
});

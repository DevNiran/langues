Cours.lecon("anglais", {
  id: "a2-u09-l04",
  titre: "Au téléphone",
  objectifs: ["Se présenter au téléphone", "Demander quelqu'un", "Laisser un message"],
  vocabulaire: [
    { id: "en.speaking", en: "speaking", fr: "à l'appareil", exemple: { en: "Hello, this is Anna speaking.", fr: "Allô, Anna à l'appareil." } },
    { id: "en.hold-on", en: "hold on", fr: "patienter / ne quittez pas", exemple: { en: "Hold on, please, I'll check.", fr: "Ne quittez pas, je vérifie." } },
    { id: "en.leave-a-message", en: "leave a message", fr: "laisser un message", exemple: { en: "Can I leave a message?", fr: "Puis-je laisser un message ?" } },
    { id: "en.call-back", en: "call back", fr: "rappeler", exemple: { en: "I'll call you back in ten minutes.", fr: "Je te rappelle dans dix minutes." } },
    { id: "en.hang-up", en: "hang up", fr: "raccrocher", exemple: { en: "Don't hang up, please!", fr: "Ne raccrochez pas, s'il vous plaît !" } },
    { id: "en.wrong-number", en: "wrong number", fr: "mauvais numéro", exemple: { en: "Sorry, you have the wrong number.", fr: "Désolé, vous avez fait un mauvais numéro." } },
    { id: "en.voicemail", en: "voicemail", fr: "messagerie vocale", exemple: { en: "I left you a voicemail.", fr: "Je t'ai laissé un message vocal." } },
  ],
  grammaire: `## Se présenter
On dit ***This is** Anna*, pas « I am Anna ».

## Le déroulé d'un appel
| Étape | Phrase |
|---|---|
| demander | *Could I speak to Tom, please?* |
| identifier | *Who's calling?* — C'est de la part de qui ? |
| faire patienter | *Hold on a moment, please.* |
| absent | *I'm afraid he's not here.* |
| message | *Can I take a message?* — Je prends un message ? |
| finir | *Thanks for calling. Bye!* |

## Quand on n'entend pas
- *Sorry, could you repeat that?*
- *Could you speak up, please?* — Pourriez-vous parler plus fort ?
- *You're breaking up.* — Ça coupe.
- *I'll call you back.* — Je vous rappelle.

## Prendre ou laisser ?
Celui qui appelle ***leaves** a message* ; celui qui répond ***takes** a message*.`,
  exercices: [
    { type: "trous", question: "I'll call you ___ in ten minutes.", indice: "rappeler", reponses: ["back"] },
    { type: "paires", paires: [["speaking", "à l'appareil"], ["hold on", "patienter / ne quittez pas"], ["leave a message", "laisser un message"], ["call back", "rappeler"], ["hang up", "raccrocher"]] },
    { type: "traduction", sens: "fr-en", question: "Puis-je laisser un message ?", reponses: ["Can I leave a message? / Could I leave a message? / May I leave a message?"] },
    { type: "ordre", question: "Allô, Anna à l'appareil.", mots: ["Hello,", "this", "is", "Anna", "speaking."], reponses: ["Hello, this is Anna speaking."] },
    { type: "traduction", sens: "fr-en", question: "Pourrais-je parler à Tom, s'il vous plaît ?", reponses: ["Could I speak to Tom, please? / Can I speak to Tom, please? / May I speak to Tom, please? / Could I talk to Tom, please?"] },
    { type: "dictee", audio: "Hold on, please, I'll check.", traduction: "Ne quittez pas, je vérifie.", reponses: ["Hold on, please, I'll check. / Hold on, please, I will check."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous vous présentez au téléphone :", options: ["Hello, this is Paul.", "Hello, I am Paul here is.", "Hello, me is Paul."], reponse: "Hello, this is Paul." },
    { type: "ecoute", audio: "Can I leave a message?", traduction: "Puis-je laisser un message ?", options: ["Can I leave a message?", "I'll call you back in ten minutes.", "Don't hang up, please!"], reponse: "Can I leave a message?" },
    { type: "traduction", sens: "en-fr", question: "Who's calling?", reponses: ["C'est de la part de qui ? / Qui est à l'appareil ? / Qui appelle ?"] },
    { type: "ordre", question: "Je t'ai laissé un message vocal.", mots: ["I", "left", "you", "a", "voicemail."], reponses: ["I left you a voicemail."] },
    { type: "dictee", audio: "Sorry, you have the wrong number.", traduction: "Désolé, vous avez fait un mauvais numéro.", reponses: ["Sorry, you have the wrong number."] },
  ],
});

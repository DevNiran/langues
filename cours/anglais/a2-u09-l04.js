Cours.lecon("anglais", {
  id: "a2-u09-l04",
  titre: "Au téléphone et par e-mail",
  objectifs: ["Passer un appel", "Laisser un message", "Écrire un e-mail simple"],
  vocabulaire: [
    { id: "en.speaking", en: "speaking", fr: "à l'appareil", exemple: { en: "Hello, this is Anna speaking.", fr: "Allô, Anna à l'appareil." } },
    { id: "en.hold-on", en: "hold on", fr: "patienter / ne quittez pas", exemple: { en: "Hold on, please, I'll check.", fr: "Ne quittez pas, je vérifie." } },
    { id: "en.leave-a-message", en: "leave a message", fr: "laisser un message", exemple: { en: "Can I leave a message?", fr: "Puis-je laisser un message ?" } },
    { id: "en.call-back", en: "call back", fr: "rappeler", exemple: { en: "I'll call you back in ten minutes.", fr: "Je te rappelle dans dix minutes." } },
    { id: "en.attach", en: "attach", fr: "joindre", exemple: { en: "I've attached the document.", fr: "J'ai joint le document." } },
    { id: "en.reply", en: "reply", fr: "répondre / réponse", exemple: { en: "Thank you for your quick reply.", fr: "Merci pour votre réponse rapide." } },
    { id: "en.dear", en: "Dear", fr: "cher / chère", exemple: { en: "Dear Mr Brown, thank you for writing.", fr: "Cher Monsieur Brown, merci de m'avoir écrit." } },
    { id: "en.best-regards", en: "best regards", fr: "cordialement", exemple: { en: "Best regards, Claire Martin", fr: "Cordialement, Claire Martin" } },
  ],
  grammaire: `## Au téléphone
- *Could I speak to Tom, please?* — Pourrais-je parler à Tom ?
- *Who's calling?* — C'est de la part de qui ?
- *Sorry, could you repeat that?* — Pouvez-vous répéter ?

On dit ***this is** Anna*, pas « I am Anna ».

## L'e-mail
| Partie | Formel | Familier |
|---|---|---|
| début | *Dear Ms Brown,* | *Hi Tom,* |
| raison | *I'm writing to ask…* | *Just a quick question…* |
| fin | *I look forward to hearing from you.* | *Let me know!* |
| signature | *Best regards,* | *See you soon,* |

## Mr, Mrs, Ms
*Mr* (homme), *Ms* (femme, neutre), *Mrs* (femme mariée). *Ms* est le choix le plus sûr au travail.`,
  exercices: [
    { type: "trous", question: "I'll call you ___ in ten minutes.", indice: "rappeler", reponses: ["back"] },
    { type: "paires", paires: [["speaking", "à l'appareil"], ["hold on", "patienter / ne quittez pas"], ["leave a message", "laisser un message"], ["call back", "rappeler"], ["attach", "joindre"]] },
    { type: "trous", question: "I look forward to ___ (hear) from you.", indice: "avoir de vos nouvelles", reponses: ["hearing"] },
    { type: "ordre", question: "Allô, Anna à l'appareil.", mots: ["Hello,", "this", "is", "Anna", "speaking."], reponses: ["Hello, this is Anna speaking."] },
    { type: "traduction", sens: "fr-en", question: "Puis-je laisser un message ?", reponses: ["Can I leave a message? / Could I leave a message? / May I leave a message?"] },
    { type: "dictee", audio: "Hold on, please, I'll check.", traduction: "Ne quittez pas, je vérifie.", reponses: ["Hold on, please, I'll check. / Hold on, please, I will check."] },
    { type: "traduction", sens: "fr-en", question: "Pourrais-je parler à Tom, s'il vous plaît ?", reponses: ["Could I speak to Tom, please? / Can I speak to Tom, please? / May I speak to Tom, please? / Could I talk to Tom, please?"] },
    { type: "ecoute", audio: "Can I leave a message?", traduction: "Puis-je laisser un message ?", options: ["Can I leave a message?", "I'll call you back in ten minutes.", "I've attached the document."], reponse: "Can I leave a message?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous vous présentez au téléphone :", options: ["Hello, this is Paul.", "Hello, I am Paul here is.", "Hello, me is Paul."], reponse: "Hello, this is Paul." },
    { type: "ordre", question: "Cordialement, Claire Martin", mots: ["Best", "regards,", "Claire", "Martin"], reponses: ["Best regards, Claire Martin"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Fin d'un e-mail professionnel :", options: ["Best regards,", "Kisses,", "Bye bye,"], reponse: "Best regards," },
    { type: "dictee", audio: "Dear Mr Brown, thank you for writing.", traduction: "Cher Monsieur Brown, merci de m'avoir écrit.", reponses: ["Dear Mr Brown, thank you for writing."] },
    { type: "traduction", sens: "en-fr", question: "Who's calling?", reponses: ["C'est de la part de qui ? / Qui est à l'appareil ? / Qui appelle ?"] },
  ],
});

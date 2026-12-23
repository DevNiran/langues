Cours.lecon("anglais", {
  id: "a2-u09-l05",
  titre: "Écrire un e-mail simple",
  objectifs: ["Ouvrir et fermer un e-mail", "Choisir le bon ton", "Joindre un document"],
  vocabulaire: [
    { id: "en.attach", en: "attach", fr: "joindre", exemple: { en: "I've attached the document.", fr: "J'ai joint le document." } },
    { id: "en.reply", en: "reply", fr: "répondre / réponse", exemple: { en: "Thank you for your quick reply.", fr: "Merci pour votre réponse rapide." } },
    { id: "en.dear", en: "Dear", fr: "cher / chère", exemple: { en: "Dear Mr Brown, thank you for writing.", fr: "Cher Monsieur Brown, merci de m'avoir écrit." } },
    { id: "en.best-regards", en: "best regards", fr: "cordialement", exemple: { en: "Best regards, Claire Martin", fr: "Cordialement, Claire Martin" } },
    { id: "en.i-m-writing-to", en: "I'm writing to", fr: "je vous écris pour", exemple: { en: "I'm writing to ask for information.", fr: "Je vous écris pour demander des renseignements." } },
    { id: "en.let-me-know", en: "let me know", fr: "tiens-moi au courant / dites-moi", exemple: { en: "Let me know if you can come.", fr: "Dis-moi si tu peux venir." } },
  ],
  grammaire: `## Le modèle
| Partie | Formel | Familier |
|---|---|---|
| début | *Dear Ms Brown,* | *Hi Tom,* |
| raison | *I'm writing to ask…* | *Just a quick question…* |
| demande | *Could you please send me…?* | *Can you send me…?* |
| fin | *I look forward to hearing from you.* | *Let me know!* |
| signature | *Best regards,* | *See you soon,* |

## Mr, Mrs, Ms
*Mr* (homme), *Ms* (femme, neutre), *Mrs* (femme mariée). *Ms* est le choix le plus sûr au travail. Sans nom : *Dear Sir or Madam,*

## Look forward to + -ing
*I look forward to **hearing** from you.* — Dans l'attente de votre réponse.

## Trois réflexes
- après *Dear Tom,* : une virgule, puis une **majuscule** à la ligne
- *I've attached…* ou *Please find attached…* pour un document
- *Thank you in advance.* — Merci d'avance.`,
  exercices: [
    { type: "trous", question: "I look forward to ___ (hear) from you.", indice: "avoir de vos nouvelles", reponses: ["hearing"] },
    { type: "paires", paires: [["attach", "joindre"], ["reply", "répondre / réponse"], ["Dear", "cher / chère"], ["best regards", "cordialement"], ["I'm writing to", "je vous écris pour"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Fin d'un e-mail professionnel :", options: ["Best regards,", "Kisses,", "Bye bye,"], reponse: "Best regards," },
    { type: "ordre", question: "J'ai joint le document.", mots: ["I've", "attached", "the", "document."], reponses: ["I've attached the document."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Début, sans connaître le nom :", options: ["Dear Sir or Madam,", "Hi you,", "Dear Mister,"], reponse: "Dear Sir or Madam," },
    { type: "dictee", audio: "Thank you for your quick reply.", traduction: "Merci pour votre réponse rapide.", reponses: ["Thank you for your quick reply."] },
    { type: "traduction", sens: "fr-en", question: "J'ai joint le document.", reponses: ["I've attached the document. / I attached the document. / I have attached the document."] },
    { type: "ecoute", audio: "Dear Mr Brown, thank you for writing.", traduction: "Cher Monsieur Brown, merci de m'avoir écrit.", options: ["Dear Mr Brown, thank you for writing.", "Best regards, Claire Martin", "I'm writing to ask for information."], reponse: "Dear Mr Brown, thank you for writing." },
    { type: "trous", question: "I'm writing ___ ask for information.", indice: "pour", reponses: ["to"] },
    { type: "ordre", question: "Dis-moi si tu peux venir.", mots: ["Let", "me", "know", "if", "you", "can", "come."], reponses: ["Let me know if you can come."] },
    { type: "dictee", audio: "I'm writing to ask for information.", traduction: "Je vous écris pour demander des renseignements.", reponses: ["I'm writing to ask for information. / I am writing to ask for information."] },
  ],
});

Cours.lecon("anglais", {
  id: "a2-u07-l04",
  titre: "Les faux amis (2)",
  objectifs: ["Déjouer une deuxième série de faux amis", "Éviter les mots gênants", "Lire sans se tromper"],
  vocabulaire: [
    { id: "en.pretend", en: "pretend", fr: "faire semblant", note: "« Prétendre » = claim.", exemple: { en: "He pretended to be asleep.", fr: "Il a fait semblant de dormir." } },
    { id: "en.assist", en: "assist", fr: "aider", note: "« Assister à » = attend.", exemple: { en: "Our staff will assist you.", fr: "Notre personnel vous aidera." } },
    { id: "en.resume", en: "resume", fr: "reprendre", note: "« Résumer » = summarise.", exemple: { en: "Work will resume on Monday.", fr: "Le travail reprendra lundi." } },
    { id: "en.demand", en: "demand", fr: "exiger", note: "« Demander » = ask.", exemple: { en: "They demanded an explanation.", fr: "Ils ont exigé une explication." } },
    { id: "en.rest-a2-u07-l04", en: "rest", fr: "se reposer / le reste", note: "« Rester » = stay.", exemple: { en: "You need to rest.", fr: "Tu as besoin de te reposer." } },
    { id: "en.chance", en: "chance", fr: "possibilité / chance de", note: "« Avoir de la chance » = be lucky.", exemple: { en: "There's a chance of rain.", fr: "Il y a un risque de pluie." } },
    { id: "en.lucky", en: "lucky", fr: "chanceux", exemple: { en: "You're so lucky!", fr: "Tu as tellement de chance !" } },
    { id: "en.deceive", en: "deceive", fr: "tromper", note: "« Décevoir » = disappoint.", exemple: { en: "He deceived his friends.", fr: "Il a trompé ses amis." } },
  ],
  grammaire: `## Deuxième série
| Anglais | Sens réel | Le mot français se dit |
|---|---|---|
| *pretend* | faire semblant | *claim* (prétendre) |
| *resume* | reprendre | *summarise* (résumer) |
| *demand* | exiger | *ask* (demander) |
| *rest* | se reposer | *stay* (rester) |
| *deceive* | tromper | *disappoint* (décevoir) |
| *lecture* | conférence, cours | *reading* (lecture) |
| *large* | grand | *wide* (large) |
| *preservative* | conservateur | *condom* (préservatif) |

## Attention à deux adjectifs
- *excited* = enthousiaste, impatient : *I'm excited about the trip.*
- *terrible* = affreux, jamais « génial ».

## Demander
*ask someone **to do** something* : *I asked him to wait.* — Je lui ai demandé d'attendre.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« pretend »", options: ["faire semblant", "prétendre", "prendre"], reponse: "faire semblant" },
    { type: "paires", paires: [["pretend", "faire semblant"], ["assist", "aider"], ["resume", "reprendre"], ["demand", "exiger"], ["rest", "se reposer / le reste"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je suis déçu. »", options: ["I'm disappointed.", "I'm deceived.", "I'm deception."], reponse: "I'm disappointed." },
    { type: "ordre", question: "Il a fait semblant de dormir.", mots: ["He", "pretended", "to", "be", "asleep."], reponses: ["He pretended to be asleep."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je vais rester ici. »", options: ["I'm going to stay here.", "I'm going to rest here.", "I'm going to resume here."], reponse: "I'm going to stay here." },
    { type: "dictee", audio: "Our staff will assist you.", traduction: "Notre personnel vous aidera.", reponses: ["Our staff will assist you."] },
    { type: "trous", question: "I ___ him to wait. (passé)", indice: "ai demandé", reponses: ["asked"] },
    { type: "ecoute", audio: "Work will resume on Monday.", traduction: "Le travail reprendra lundi.", options: ["Work will resume on Monday.", "They demanded an explanation.", "You need to rest."], reponse: "Work will resume on Monday." },
    { type: "traduction", sens: "fr-en", question: "Tu as de la chance !", reponses: ["You're lucky! / You're so lucky! / You are lucky! / You are so lucky!"] },
    { type: "ordre", question: "Il a trompé ses amis.", mots: ["He", "deceived", "his", "friends."], reponses: ["He deceived his friends."] },
    { type: "traduction", sens: "fr-en", question: "Il a fait semblant de dormir.", reponses: ["He pretended to sleep. / He pretended to be asleep. / He pretended to be sleeping."] },
    { type: "dictee", audio: "There's a chance of rain.", traduction: "Il y a un risque de pluie.", reponses: ["There's a chance of rain. / There is a chance of rain."] },
  ],
});

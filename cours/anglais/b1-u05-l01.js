Cours.lecon("anglais", {
  id: "b1-u05-l01",
  titre: "He said that… : rapporter une phrase",
  objectifs: ["Rapporter une phrase", "Faire reculer le temps", "Changer les repères"],
  vocabulaire: [
    { id: "en.he-said-that", en: "he said that", fr: "il a dit que", exemple: { en: "He said that he was tired.", fr: "Il a dit qu'il était fatigué." } },
    { id: "en.she-told-me-that", en: "she told me that", fr: "elle m'a dit que", exemple: { en: "She told me that she would come.", fr: "Elle m'a dit qu'elle viendrait." } },
    { id: "en.explain", en: "explain", fr: "expliquer", note: "Toujours « to me » : jamais « explain me ».", exemple: { en: "She explained the problem to me.", fr: "Elle m'a expliqué le problème." } },
    { id: "en.the-next-day", en: "the next day", fr: "le lendemain", exemple: { en: "He called me the next day.", fr: "Il m'a appelé le lendemain." } },
    { id: "en.the-day-before", en: "the day before", fr: "la veille", exemple: { en: "We had met the day before.", fr: "Nous nous étions rencontrés la veille." } },
    { id: "en.admit", en: "admit", fr: "avouer / reconnaître", exemple: { en: "He admitted that he was wrong.", fr: "Il a reconnu qu'il avait tort." } },
  ],
  grammaire: `## Le temps recule d'un cran
| Paroles directes | Rapportées |
|---|---|
| *I **am** tired.* | *He said he **was** tired.* |
| *I **have finished**.* | *He said he **had finished**.* |
| *I **saw** her.* | *He said he **had seen** her.* |
| *I **will** call.* | *He said he **would** call.* |
| *I **can** help.* | *He said he **could** help.* |

Si c'est toujours vrai, on peut garder le présent : *He said he **lives** in Rome.*

## Si le verbe introducteur est au présent, rien ne change
*She **says** she **is** tired.*

## Les repères changent
| Direct | Rapporté |
|---|---|
| *tomorrow* | *the next day* |
| *yesterday* | *the day before* |
| *here* | *there* |
| *this* | *that* |
| *I, my* | *he, his…* |

## Varier dire
*explain, admit, add, claim* (prétendre), *promise* + *that*`,
  exercices: [
    { type: "trous", question: "He said he ___ tired. (I am tired)", indice: "être", reponses: ["was"] },
    { type: "paires", paires: [["he said that", "il a dit que"], ["she told me that", "elle m'a dit que"], ["explain", "expliquer"], ["the next day", "le lendemain"], ["the day before", "la veille"]] },
    { type: "trous", question: "She said she ___ call. (I will call)", indice: "futur dans le passé", reponses: ["would"] },
    { type: "ordre", question: "Il a dit qu'il était fatigué.", mots: ["He", "said", "that", "he", "was", "tired."], reponses: ["He said that he was tired."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il m'a expliqué le problème. »", options: ["He explained the problem to me.", "He explained me the problem.", "He explained to the problem me."], reponse: "He explained the problem to me." },
    { type: "dictee", audio: "She told me that she would come.", traduction: "Elle m'a dit qu'elle viendrait.", reponses: ["She told me that she would come."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I have finished » → He said he…", options: ["had finished", "has finish", "would finished"], reponse: "had finished" },
    { type: "ecoute", audio: "She explained the problem to me.", traduction: "Elle m'a expliqué le problème.", options: ["She explained the problem to me.", "He called me the next day.", "We had met the day before."], reponse: "She explained the problem to me." },
    { type: "traduction", sens: "fr-en", question: "Elle m'a dit qu'elle viendrait.", reponses: ["She told me that she would come. / She told me she would come. / She told me she'd come."] },
    { type: "ordre", question: "Il a reconnu qu'il avait tort.", mots: ["He", "admitted", "that", "he", "was", "wrong."], reponses: ["He admitted that he was wrong."] },
    { type: "dictee", audio: "We had met the day before.", traduction: "Nous nous étions rencontrés la veille.", reponses: ["We had met the day before."] },
  ],
});

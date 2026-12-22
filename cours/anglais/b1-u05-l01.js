Cours.lecon("anglais", {
  id: "b1-u05-l01",
  titre: "Il a dit que… : le discours rapporté",
  objectifs: ["Rapporter une phrase", "Rapporter une question", "Rapporter un ordre"],
  vocabulaire: [
    { id: "en.he-said-that", en: "he said that", fr: "il a dit que", exemple: { en: "He said that he was tired.", fr: "Il a dit qu'il était fatigué." } },
    { id: "en.she-told-me-that", en: "she told me that", fr: "elle m'a dit que", exemple: { en: "She told me that she would come.", fr: "Elle m'a dit qu'elle viendrait." } },
    { id: "en.ask-if", en: "ask if", fr: "demander si", exemple: { en: "He asked me if I was ready.", fr: "Il m'a demandé si j'étais prêt." } },
    { id: "en.wonder", en: "wonder", fr: "se demander", exemple: { en: "I wonder where he is.", fr: "Je me demande où il est." } },
    { id: "en.explain", en: "explain", fr: "expliquer", note: "Toujours « to me » : jamais « explain me ».", exemple: { en: "She explained the problem to me.", fr: "Elle m'a expliqué le problème." } },
    { id: "en.the-next-day", en: "the next day", fr: "le lendemain", exemple: { en: "He called me the next day.", fr: "Il m'a appelé le lendemain." } },
    { id: "en.the-day-before", en: "the day before", fr: "la veille", exemple: { en: "We had met the day before.", fr: "Nous nous étions rencontrés la veille." } },
    { id: "en.warn", en: "warn", fr: "avertir", exemple: { en: "They warned us not to go.", fr: "Ils nous ont avertis de ne pas y aller." } },
  ],
  grammaire: `## Le temps recule d'un cran
| Paroles directes | Rapportées |
|---|---|
| *I **am** tired.* | *He said he **was** tired.* |
| *I **have finished**.* | *He said he **had finished**.* |
| *I **will** call.* | *He said he **would** call.* |
| *I **can** help.* | *He said he **could** help.* |

Si c'est toujours vrai, on peut garder le présent : *He said he **lives** in Rome.*

## Les questions perdent leur inversion
- *« Where do you live? »* → *She asked me where I **lived**.*
- *« Are you ready? »* → *He asked **if** I was ready.*

## Les ordres : to + verbe
- *« Wait! »* → *He told me **to wait**.*
- *« Don't move! »* → *He told me **not to move**.*

## Les repères changent
*tomorrow → the next day*, *yesterday → the day before*, *here → there*`,
  exercices: [
    { type: "trous", question: "He said he ___ tired. (I am tired)", indice: "être", reponses: ["was"] },
    { type: "paires", paires: [["he said that", "il a dit que"], ["she told me that", "elle m'a dit que"], ["ask if", "demander si"], ["wonder", "se demander"], ["explain", "expliquer"]] },
    { type: "trous", question: "She said she ___ call. (I will call)", indice: "futur dans le passé", reponses: ["would"] },
    { type: "ordre", question: "Il a dit qu'il était fatigué.", mots: ["He", "said", "that", "he", "was", "tired."], reponses: ["He said that he was tired."] },
    { type: "trous", question: "He told me ___ to move.", indice: "ne pas", reponses: ["not"] },
    { type: "dictee", audio: "She told me that she would come.", traduction: "Elle m'a dit qu'elle viendrait.", reponses: ["She told me that she would come."] },
    { type: "traduction", sens: "fr-en", question: "Il m'a demandé si j'étais prêt.", reponses: ["He asked me if I was ready. / He asked if I was ready. / He asked me whether I was ready."] },
    { type: "ecoute", audio: "He asked me if I was ready.", traduction: "Il m'a demandé si j'étais prêt.", options: ["He asked me if I was ready.", "I wonder where he is.", "She explained the problem to me."], reponse: "He asked me if I was ready." },
    { type: "traduction", sens: "fr-en", question: "Je me demande où il est.", reponses: ["I wonder where he is."] },
    { type: "ordre", question: "Ils nous ont avertis de ne pas y aller.", mots: ["They", "warned", "us", "not", "to", "go."], reponses: ["They warned us not to go."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Elle m'a demandé où j'habitais. »", options: ["She asked me where I lived.", "She asked me where did I live.", "She asked me where lived I."], reponse: "She asked me where I lived." },
    { type: "dictee", audio: "We had met the day before.", traduction: "Nous nous étions rencontrés la veille.", reponses: ["We had met the day before."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il m'a expliqué le problème. »", options: ["He explained the problem to me.", "He explained me the problem.", "He explained to the problem me."], reponse: "He explained the problem to me." },
  ],
});

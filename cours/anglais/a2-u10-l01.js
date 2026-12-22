Cours.lecon("anglais", {
  id: "a2-u10-l01",
  titre: "Enjoy doing, decide to do",
  objectifs: ["Choisir entre -ing et to", "Retenir les verbes de chaque groupe", "Construire « vouloir que »"],
  vocabulaire: [
    { id: "en.enjoy", en: "enjoy", fr: "aimer / prendre plaisir à", note: "+ -ing.", exemple: { en: "I enjoy living here.", fr: "J'aime vivre ici." } },
    { id: "en.finish", en: "finish", fr: "finir de", note: "+ -ing.", exemple: { en: "Have you finished eating?", fr: "As-tu fini de manger ?" } },
    { id: "en.avoid", en: "avoid", fr: "éviter de", note: "+ -ing.", exemple: { en: "He avoids talking to me.", fr: "Il évite de me parler." } },
    { id: "en.hope", en: "hope", fr: "espérer", note: "+ to.", exemple: { en: "I hope to see you soon.", fr: "J'espère te voir bientôt." } },
    { id: "en.agree", en: "agree", fr: "accepter / être d'accord", note: "+ to.", exemple: { en: "She agreed to help us.", fr: "Elle a accepté de nous aider." } },
    { id: "en.learn-to", en: "learn to", fr: "apprendre à", exemple: { en: "I'm learning to drive.", fr: "J'apprends à conduire." } },
    { id: "en.mind", en: "mind", fr: "déranger", note: "+ -ing.", exemple: { en: "Do you mind waiting a minute?", fr: "Ça te dérange d'attendre une minute ?" } },
    { id: "en.stop", en: "stop", fr: "arrêter de", note: "+ -ing.", exemple: { en: "He stopped smoking last year.", fr: "Il a arrêté de fumer l'année dernière." } },
  ],
  grammaire: `## Deux groupes
| Verbe + -ing | Verbe + to |
|---|---|
| *enjoy*, *finish*, *avoid* | *want*, *decide*, *hope* |
| *mind*, *suggest*, *keep* | *agree*, *promise*, *learn* |
| *can't stand* | *need*, *plan*, *would like* |

## Toujours -ing après une préposition
*good **at** cook**ing***, *before leav**ing***, *without say**ing** goodbye*

## Stop change de sens
- *He stopped **smoking**.* — Il a arrêté de fumer.
- *He stopped **to smoke**.* — Il s'est arrêté **pour** fumer.

## Vouloir que quelqu'un…
*I want **you to come**.* — Je veux que tu viennes. Jamais « I want that you come ».`,
  exercices: [
    { type: "trous", question: "I enjoy ___ (live) here.", indice: "vivre", reponses: ["living"] },
    { type: "paires", paires: [["enjoy", "aimer / prendre plaisir à"], ["finish", "finir de"], ["avoid", "éviter de"], ["hope", "espérer"], ["agree", "accepter / être d'accord"]] },
    { type: "trous", question: "She agreed ___ help us.", indice: "petit mot", reponses: ["to"] },
    { type: "ordre", question: "J'aime vivre ici.", mots: ["I", "enjoy", "living", "here."], reponses: ["I enjoy living here."] },
    { type: "trous", question: "He left without ___ (say) goodbye.", indice: "dire", reponses: ["saying"] },
    { type: "dictee", audio: "Have you finished eating?", traduction: "As-tu fini de manger ?", reponses: ["Have you finished eating?"] },
    { type: "traduction", sens: "fr-en", question: "J'espère te voir bientôt.", reponses: ["I hope to see you soon."] },
    { type: "ecoute", audio: "He avoids talking to me.", traduction: "Il évite de me parler.", options: ["He avoids talking to me.", "I hope to see you soon.", "She agreed to help us."], reponse: "He avoids talking to me." },
    { type: "traduction", sens: "fr-en", question: "Il a arrêté de fumer.", reponses: ["He stopped smoking. / He has stopped smoking. / He quit smoking."] },
    { type: "ordre", question: "Il a arrêté de fumer l'année dernière.", mots: ["He", "stopped", "smoking", "last", "year."], reponses: ["He stopped smoking last year."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je veux que tu viennes. »", options: ["I want you to come.", "I want that you come.", "I want you come."], reponse: "I want you to come." },
    { type: "dictee", audio: "Do you mind waiting a minute?", traduction: "Ça te dérange d'attendre une minute ?", reponses: ["Do you mind waiting a minute?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« As-tu fini de manger ? »", options: ["Have you finished eating?", "Have you finished to eat?", "Have you finish eating?"], reponse: "Have you finished eating?" },
  ],
});

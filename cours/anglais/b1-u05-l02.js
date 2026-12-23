Cours.lecon("anglais", {
  id: "b1-u05-l02",
  titre: "He asked if, he told me to : questions et ordres",
  objectifs: ["Rapporter une question", "Rapporter un ordre", "Oublier l'inversion"],
  vocabulaire: [
    { id: "en.ask-if", en: "ask if", fr: "demander si", exemple: { en: "He asked me if I was ready.", fr: "Il m'a demandé si j'étais prêt." } },
    { id: "en.wonder", en: "wonder", fr: "se demander", exemple: { en: "I wonder where he is.", fr: "Je me demande où il est." } },
    { id: "en.warn", en: "warn", fr: "avertir", exemple: { en: "They warned us not to go.", fr: "Ils nous ont avertis de ne pas y aller." } },
    { id: "en.whether", en: "whether", fr: "si (oui ou non)", exemple: { en: "I don't know whether it's true.", fr: "Je ne sais pas si c'est vrai." } },
    { id: "en.tell-someone-to", en: "tell someone to", fr: "dire à quelqu'un de", exemple: { en: "She told me to wait outside.", fr: "Elle m'a dit d'attendre dehors." } },
    { id: "en.order-b1-u05-l02", en: "order", fr: "ordonner", exemple: { en: "The police ordered them to stop.", fr: "La police leur a ordonné de s'arrêter." } },
  ],
  grammaire: `## Les questions perdent leur inversion
| Question directe | Question rapportée |
|---|---|
| *« Where **do you live**? »* | *She asked me where I **lived**.* |
| *« Are you ready? »* | *He asked **if** I **was** ready.* |
| *« What **is** it? »* | *He asked what it **was**.* |

Plus de *do*, plus de point d'interrogation. Pour « si » : *if* ou *whether*.

## Les ordres : to + verbe
- *« Wait! »* → *He told me **to wait**.*
- *« Don't move! »* → *He told me **not to move**.*

## Demander : deux sens
| Phrase | Sens |
|---|---|
| *He asked me **if** I was ready.* | une question |
| *He asked me **to** wait.* | une demande |

## Se demander
*I **wonder** if she'll come.* — Je me demande si elle viendra. Jamais « I ask myself » pour une simple question.`,
  exercices: [
    { type: "trous", question: "He told me ___ to move.", indice: "ne pas", reponses: ["not"] },
    { type: "paires", paires: [["ask if", "demander si"], ["wonder", "se demander"], ["warn", "avertir"], ["whether", "si (oui ou non)"], ["tell someone to", "dire à quelqu'un de"]] },
    { type: "traduction", sens: "fr-en", question: "Il m'a demandé si j'étais prêt.", reponses: ["He asked me if I was ready. / He asked if I was ready. / He asked me whether I was ready."] },
    { type: "ordre", question: "Il m'a demandé si j'étais prêt.", mots: ["He", "asked", "me", "if", "I", "was", "ready."], reponses: ["He asked me if I was ready."] },
    { type: "traduction", sens: "fr-en", question: "Je me demande où il est.", reponses: ["I wonder where he is."] },
    { type: "dictee", audio: "I wonder where he is.", traduction: "Je me demande où il est.", reponses: ["I wonder where he is."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Elle m'a demandé où j'habitais. »", options: ["She asked me where I lived.", "She asked me where did I live.", "She asked me where lived I."], reponse: "She asked me where I lived." },
    { type: "ecoute", audio: "They warned us not to go.", traduction: "Ils nous ont avertis de ne pas y aller.", options: ["They warned us not to go.", "I don't know whether it's true.", "She told me to wait outside."], reponse: "They warned us not to go." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Elle m'a dit d'attendre. »", options: ["She told me to wait.", "She said me to wait.", "She told me that wait."], reponse: "She told me to wait." },
    { type: "ordre", question: "La police leur a ordonné de s'arrêter.", mots: ["The", "police", "ordered", "them", "to", "stop."], reponses: ["The police ordered them to stop."] },
    { type: "dictee", audio: "She told me to wait outside.", traduction: "Elle m'a dit d'attendre dehors.", reponses: ["She told me to wait outside."] },
  ],
});

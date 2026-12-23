Cours.lecon("anglais", {
  id: "c2-u04-l01",
  titre: "L'ironie et le second degré",
  objectifs: ["Repérer l'ironie", "Décoder la litote britannique", "Apprécier un jeu de mots"],
  vocabulaire: [
    { id: "en.understatement", en: "understatement", fr: "euphémisme / litote", exemple: { en: "That's the understatement of the year.", fr: "C'est l'euphémisme de l'année." } },
    { id: "en.tongue-in-cheek", en: "tongue in cheek", fr: "au second degré", exemple: { en: "His speech was very tongue in cheek.", fr: "Son discours était très second degré." } },
    { id: "en.not-bad-at-all", en: "not bad at all", fr: "pas mal du tout (= très bien)", exemple: { en: "This wine is not bad at all.", fr: "Ce vin n'est pas mal du tout." } },
    { id: "en.pun", en: "pun", fr: "jeu de mots", exemple: { en: "I love a good pun.", fr: "J'adore les bons jeux de mots." } },
    { id: "en.sarcastic", en: "sarcastic", fr: "sarcastique", exemple: { en: "Are you being sarcastic with me?", fr: "Tu es sarcastique avec moi ?" } },
    { id: "en.deadpan", en: "deadpan", fr: "pince-sans-rire", exemple: { en: "He told the joke in a deadpan voice.", fr: "Il a raconté la blague d'un ton pince-sans-rire." } },
  ],
  grammaire: `## Quand les mots disent l'inverse
*Oh, great.* devant un pneu crevé : c'est le ton et la situation qui parlent.

## Petit décodeur britannique
| On dit | On pense souvent |
|---|---|
| *That's an interesting idea.* | Je n'y crois pas. |
| *With all due respect…* | Vous avez tort. |
| *I'll bear it in mind.* | Je n'en ferai rien. |
| *It's a bit chilly.* | On gèle. |
| *Not bad.* | C'est très bien. |

C'est une tendance, pas une règle : regardez le contexte.

## Ironie, sarcasme
- *irony* : dire l'inverse, avec finesse
- *sarcasm* : la même chose, pour piquer
- *self-deprecating humour* : se moquer de soi — très britannique

## Le jeu de mots
*Time flies like an arrow; fruit flies like a banana.* — *flies* est un verbe, puis un nom (*fruit flies*, les mouches à fruits).`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I'll bear it in mind » peut cacher", options: ["un refus poli", "une promesse ferme", "une question"], reponse: "un refus poli" },
    { type: "paires", paires: [["understatement", "euphémisme / litote"], ["tongue in cheek", "au second degré"], ["not bad at all", "pas mal du tout (= très bien)"], ["pun", "jeu de mots"], ["sarcastic", "sarcastique"]] },
    { type: "traduction", sens: "fr-en", question: "Tu es sarcastique ? (en ce moment)", reponses: ["Are you being sarcastic?"] },
    { type: "ordre", question: "C'est l'euphémisme de l'année.", mots: ["That's", "the", "understatement", "of", "the", "year."], reponses: ["That's the understatement of the year."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« It's a bit chilly », dit un Anglais bleu de froid :", options: ["c'est une litote", "c'est une erreur", "c'est une plainte sévère"], reponse: "c'est une litote" },
    { type: "dictee", audio: "His speech was very tongue in cheek.", traduction: "Son discours était très second degré.", reponses: ["His speech was very tongue in cheek."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« With all due respect… » annonce", options: ["un désaccord", "un compliment", "un remerciement"], reponse: "un désaccord" },
    { type: "ecoute", audio: "This wine is not bad at all.", traduction: "Ce vin n'est pas mal du tout.", options: ["This wine is not bad at all.", "I love a good pun.", "Are you being sarcastic with me?"], reponse: "This wine is not bad at all." },
    { type: "trous", question: "His speech was very tongue in ___.", indice: "au second degré", reponses: ["cheek"] },
    { type: "ordre", question: "Il a raconté la blague d'un ton pince-sans-rire.", mots: ["He", "told", "the", "joke", "in", "a", "deadpan", "voice."], reponses: ["He told the joke in a deadpan voice."] },
    { type: "dictee", audio: "Are you being sarcastic with me?", traduction: "Tu es sarcastique avec moi ?", reponses: ["Are you being sarcastic with me?"] },
  ],
});

Cours.lecon("anglais", {
  id: "c2-u04-l01",
  titre: "Lire entre les lignes : ironie et euphémisme",
  objectifs: ["Repérer l'ironie", "Décoder l'euphémisme britannique", "Saisir quelques références"],
  vocabulaire: [
    { id: "en.understatement", en: "understatement", fr: "euphémisme / litote", exemple: { en: "That's the understatement of the year.", fr: "C'est l'euphémisme de l'année." } },
    { id: "en.tongue-in-cheek", en: "tongue in cheek", fr: "au second degré", exemple: { en: "His speech was very tongue in cheek.", fr: "Son discours était très second degré." } },
    { id: "en.pass-away", en: "pass away", fr: "s'éteindre / décéder", exemple: { en: "Her grandfather passed away last month.", fr: "Son grand-père s'est éteint le mois dernier." } },
    { id: "en.not-bad-at-all", en: "not bad at all", fr: "pas mal du tout (= très bien)", exemple: { en: "This wine is not bad at all.", fr: "Ce vin n'est pas mal du tout." } },
    { id: "en.between-jobs", en: "between jobs", fr: "sans emploi", exemple: { en: "I'm currently between jobs.", fr: "Je suis actuellement en recherche d'emploi." } },
    { id: "en.pun", en: "pun", fr: "jeu de mots", exemple: { en: "I love a good pun.", fr: "J'adore les bons jeux de mots." } },
    { id: "en.sarcastic", en: "sarcastic", fr: "sarcastique", exemple: { en: "Are you being sarcastic with me?", fr: "Tu es sarcastique avec moi ?" } },
    { id: "en.catch-22", en: "catch-22", fr: "situation sans issue", note: "D'après le roman de Joseph Heller.", exemple: { en: "It's a real catch-22 situation.", fr: "C'est une situation vraiment sans issue." } },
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

## L'euphémisme social
- *pass away* — mourir
- *let someone go* — licencier
- *economical with the truth* — menteur
- *a senior citizen* — une personne âgée

## Références fréquentes
- *Big Brother is watching you* — le roman *1984* de George Orwell
- *a catch-22* — un cercle vicieux
- *to be or not to be* — *Hamlet*, de Shakespeare
- *the elephant in the room* — le problème évident dont personne ne parle

## Le jeu de mots
*Time flies like an arrow; fruit flies like a banana.* — *flies* est un verbe, puis un nom (*fruit flies*, les mouches à fruits).`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« We had to let him go. » (au travail)", options: ["Il a été licencié.", "Il est parti en vacances.", "On l'a promu."], reponse: "Il a été licencié." },
    { type: "paires", paires: [["understatement", "euphémisme / litote"], ["tongue in cheek", "au second degré"], ["pass away", "s'éteindre / décéder"], ["not bad at all", "pas mal du tout (= très bien)"], ["between jobs", "sans emploi"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« He was economical with the truth. »", options: ["Il a menti.", "Il est avare.", "Il parle peu."], reponse: "Il a menti." },
    { type: "ordre", question: "C'est l'euphémisme de l'année.", mots: ["That's", "the", "understatement", "of", "the", "year."], reponses: ["That's the understatement of the year."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I'll bear it in mind » peut cacher", options: ["un refus poli", "une promesse ferme", "une question"], reponse: "un refus poli" },
    { type: "dictee", audio: "His speech was very tongue in cheek.", traduction: "Son discours était très second degré.", reponses: ["His speech was very tongue in cheek."] },
    { type: "trous", question: "The elephant in the ___", indice: "le sujet que tous évitent", reponses: ["room"] },
    { type: "ecoute", audio: "Her grandfather passed away last month.", traduction: "Son grand-père s'est éteint le mois dernier.", options: ["Her grandfather passed away last month.", "This wine is not bad at all.", "I'm currently between jobs."], reponse: "Her grandfather passed away last month." },
    { type: "trous", question: "Her grandfather passed ___ last month.", indice: "est décédé", reponses: ["away"] },
    { type: "ordre", question: "C'est une situation vraiment sans issue.", mots: ["It's", "a", "real", "catch-22", "situation."], reponses: ["It's a real catch-22 situation."] },
    { type: "traduction", sens: "fr-en", question: "Tu es sarcastique ? (en ce moment)", reponses: ["Are you being sarcastic?"] },
    { type: "dictee", audio: "Are you being sarcastic with me?", traduction: "Tu es sarcastique avec moi ?", reponses: ["Are you being sarcastic with me?"] },
  ],
});

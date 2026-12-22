Cours.lecon("anglais", {
  id: "a1-u10-l01",
  titre: "I'm working : le présent continu",
  objectifs: ["Dire ce qu'on fait en ce moment", "Former be + -ing", "Poser la question"],
  vocabulaire: [
    { id: "en.i-m-working", en: "I'm working", fr: "je travaille / je suis en train de travailler", exemple: { en: "I'm working at the moment.", fr: "Je travaille en ce moment." } },
    { id: "en.now", en: "now", fr: "maintenant", exemple: { en: "What are you doing now?", fr: "Que fais-tu maintenant ?" } },
    { id: "en.at-the-moment", en: "at the moment", fr: "en ce moment", exemple: { en: "She's sleeping at the moment.", fr: "Elle dort en ce moment." } },
    { id: "en.wait", en: "wait", fr: "attendre", exemple: { en: "We're waiting for the bus.", fr: "Nous attendons le bus." } },
    { id: "en.sleep", en: "sleep", fr: "dormir", exemple: { en: "The baby is sleeping.", fr: "Le bébé dort." } },
    { id: "en.write", en: "write", fr: "écrire", note: "Le -e tombe : writing.", exemple: { en: "He's writing an email.", fr: "Il écrit un e-mail." } },
    { id: "en.run", en: "run", fr: "courir", note: "Deux n : running.", exemple: { en: "They're running in the park.", fr: "Ils courent dans le parc." } },
    { id: "en.sit-a1-u10-l01", en: "sit", fr: "être assis / s'asseoir", note: "Deux t : sitting.", exemple: { en: "She's sitting next to me.", fr: "Elle est assise à côté de moi." } },
  ],
  grammaire: `## Be + verbe en -ing
| + | − | ? |
|---|---|---|
| *I'm working* | *I'm not working* | *Am I working?* |
| *she's working* | *she isn't working* | *Is she working?* |
| *they're working* | *they aren't working* | *Are they working?* |

## Quand ?
Pour une action **en cours**, maintenant : « être en train de ».
*What are you doing? — I'm cooking.*

## N'oubliez pas be
« I working » est faux : il faut *I**'m** working*.

## Orthographe du -ing
- *write → writing* (le -e tombe)
- *run → running*, *sit → sitting* (la consonne double)
- *study → studying* (le y reste)`,
  exercices: [
    { type: "trous", question: "She ___ sleeping.", indice: "être", reponses: ["is / 's"] },
    { type: "paires", paires: [["I'm working", "je travaille / je suis en train de travailler"], ["now", "maintenant"], ["at the moment", "en ce moment"], ["wait", "attendre"], ["sleep", "dormir"]] },
    { type: "trous", question: "They're ___ (run) in the park.", indice: "courir", reponses: ["running"] },
    { type: "ordre", question: "Je travaille en ce moment.", mots: ["I'm", "working", "at", "the", "moment."], reponses: ["I'm working at the moment."] },
    { type: "trous", question: "What ___ you doing?", indice: "être", reponses: ["are"] },
    { type: "dictee", audio: "What are you doing now?", traduction: "Que fais-tu maintenant ?", reponses: ["What are you doing now?"] },
    { type: "traduction", sens: "fr-en", question: "Je travaille en ce moment.", reponses: ["I'm working at the moment. / I'm working right now. / I'm working now. / I am working at the moment. / I am working right now. / I am working now."] },
    { type: "ecoute", audio: "She's sleeping at the moment.", traduction: "Elle dort en ce moment.", options: ["She's sleeping at the moment.", "We're waiting for the bus.", "The baby is sleeping."], reponse: "She's sleeping at the moment." },
    { type: "traduction", sens: "fr-en", question: "Que fais-tu ? (maintenant)", reponses: ["What are you doing? / What are you doing now?"] },
    { type: "ordre", question: "Elle est assise à côté de moi.", mots: ["She's", "sitting", "next", "to", "me."], reponses: ["She's sitting next to me."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Le bébé dort. » (maintenant)", options: ["The baby is sleeping.", "The baby sleeping.", "The baby is sleep."], reponse: "The baby is sleeping." },
    { type: "dictee", audio: "They're running in the park.", traduction: "Ils courent dans le parc.", reponses: ["They're running in the park. / They are running in the park."] },
    { type: "traduction", sens: "en-fr", question: "We're waiting for the bus.", reponses: ["Nous attendons le bus. / On attend le bus. / Nous sommes en train d'attendre le bus."] },
  ],
});

Cours.lecon("anglais", {
  id: "b1-u10-l01",
  titre: "Remember to call, remember calling",
  objectifs: ["Choisir entre -ing et to", "Sentir la différence de sens", "Penser à, oublier de"],
  vocabulaire: [
    { id: "en.stop-smoking", en: "stop smoking", fr: "arrêter de fumer", exemple: { en: "He stopped smoking last year.", fr: "Il a arrêté de fumer l'an dernier." } },
    { id: "en.stop-to-smoke", en: "stop to smoke", fr: "s'arrêter pour fumer", exemple: { en: "We stopped to smoke outside.", fr: "Nous nous sommes arrêtés pour fumer dehors." } },
    { id: "en.remember-to", en: "remember to", fr: "penser à (faire)", exemple: { en: "Remember to lock the door.", fr: "Pense à fermer la porte à clé." } },
    { id: "en.remember-doing", en: "remember doing", fr: "se souvenir d'avoir fait", exemple: { en: "I remember locking the door.", fr: "Je me souviens d'avoir fermé la porte à clé." } },
    { id: "en.forget-to", en: "forget to", fr: "oublier de", exemple: { en: "I forgot to call you, sorry.", fr: "J'ai oublié de t'appeler, désolé." } },
    { id: "en.try-doing", en: "try doing", fr: "essayer (pour voir)", exemple: { en: "Try restarting your computer.", fr: "Essaie de redémarrer ton ordinateur." } },
  ],
  grammaire: `## -ing regarde en arrière, to regarde en avant
| -ing | to |
|---|---|
| *I **remember locking** it.* (c'est fait) | ***Remember to lock** it!* (à faire) |
| *I'll never **forget meeting** her.* | *I **forgot to call** her.* |
| *He **stopped talking**.* il s'est tu | *He **stopped to talk**.* il s'est arrêté pour parler |
| ***Try restarting** it.* essaie ça | *I **tried to open** it.* j'ai fait l'effort |
| *I **regret saying** that.* | *I **regret to say**…* j'ai le regret de |

## Presque sans différence
*start, begin, continue, like, love, hate* : les deux sont possibles — *It started **raining*** = *It started **to rain***.

## Deux cas particuliers
- *The car **needs washing**.* — La voiture a besoin d'être lavée.
- *I **mean to call** her* (j'ai l'intention) ; *It **means waiting*** (cela implique d'attendre)`,
  exercices: [
    { type: "trous", question: "I forgot ___ (call) you, sorry!", indice: "de t'appeler", reponses: ["to call"] },
    { type: "paires", paires: [["stop smoking", "arrêter de fumer"], ["stop to smoke", "s'arrêter pour fumer"], ["remember to", "penser à (faire)"], ["remember doing", "se souvenir d'avoir fait"], ["forget to", "oublier de"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il s'est arrêté pour parler. »", options: ["He stopped to talk.", "He stopped talking.", "He stopped talk."], reponse: "He stopped to talk." },
    { type: "ordre", question: "Il a arrêté de fumer l'an dernier.", mots: ["He", "stopped", "smoking", "last", "year."], reponses: ["He stopped smoking last year."] },
    { type: "traduction", sens: "fr-en", question: "Pense à fermer la porte à clé.", reponses: ["Remember to lock the door. / Don't forget to lock the door. / Do not forget to lock the door."] },
    { type: "dictee", audio: "We stopped to smoke outside.", traduction: "Nous nous sommes arrêtés pour fumer dehors.", reponses: ["We stopped to smoke outside."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I remember locking the door. »", options: ["Je me souviens de l'avoir fermée.", "Je dois penser à la fermer.", "J'ai oublié de la fermer."], reponse: "Je me souviens de l'avoir fermée." },
    { type: "ecoute", audio: "Remember to lock the door.", traduction: "Pense à fermer la porte à clé.", options: ["Remember to lock the door.", "I remember locking the door.", "I forgot to call you, sorry."], reponse: "Remember to lock the door." },
    { type: "trous", question: "The car needs ___ (wash).", indice: "d'être lavée", reponses: ["washing"] },
    { type: "ordre", question: "Essaie de redémarrer ton ordinateur.", mots: ["Try", "restarting", "your", "computer."], reponses: ["Try restarting your computer."] },
    { type: "dictee", audio: "I forgot to call you, sorry.", traduction: "J'ai oublié de t'appeler, désolé.", reponses: ["I forgot to call you, sorry."] },
  ],
});

Cours.lecon("anglais", {
  id: "b1-u10-l01",
  titre: "Remember to call, remember calling",
  objectifs: ["Choisir entre -ing et to", "Distinguer used to et be used to", "Faire faire avec make, let, get"],
  vocabulaire: [
    { id: "en.stop-smoking", en: "stop smoking", fr: "arrêter de fumer", exemple: { en: "He stopped smoking last year.", fr: "Il a arrêté de fumer l'an dernier." } },
    { id: "en.stop-to-smoke", en: "stop to smoke", fr: "s'arrêter pour fumer", exemple: { en: "We stopped to smoke outside.", fr: "Nous nous sommes arrêtés pour fumer dehors." } },
    { id: "en.remember-to", en: "remember to", fr: "penser à (faire)", exemple: { en: "Remember to lock the door.", fr: "Pense à fermer la porte à clé." } },
    { id: "en.remember-doing", en: "remember doing", fr: "se souvenir d'avoir fait", exemple: { en: "I remember locking the door.", fr: "Je me souviens d'avoir fermé la porte à clé." } },
    { id: "en.be-used-to", en: "be used to", fr: "être habitué à", exemple: { en: "I'm used to getting up early.", fr: "J'ai l'habitude de me lever tôt." } },
    { id: "en.make-someone-do-b1-u10-l01", en: "make someone do", fr: "faire faire (obliger)", exemple: { en: "My boss made me work late.", fr: "Mon chef m'a fait travailler tard." } },
    { id: "en.let-someone-do-b1-u10-l01", en: "let someone do", fr: "laisser faire", exemple: { en: "Let me help you with that.", fr: "Laissez-moi vous aider." } },
  ],
  grammaire: `## -ing regarde en arrière, to regarde en avant
| -ing | to |
|---|---|
| *I **remember locking** it.* (c'est fait) | ***Remember to lock** it!* (à faire) |
| *I'll never **forget meeting** her.* | *I **forgot to call** her.* |
| *He **stopped talking**.* il s'est tu | *He **stopped to talk**.* il s'est arrêté pour parler |
| ***Try restarting** it.* essaie ça | *I **tried to open** it.* j'ai fait l'effort |
| *I **regret saying** that.* | *I **regret to say**…* j'ai le regret de |

## Trois « used »
- *I **used to live** in Leeds.* — J'habitais à Leeds (avant).
- *I'**m used to living** alone.* — J'ai l'habitude de vivre seul.
- *You'll **get used to it**.* — Tu t'y habitueras.

## Make, let, get, have
| Verbe | Construction | Sens |
|---|---|---|
| *make* | *make him **wait*** | obliger |
| *let* | *let him **go*** | permettre |
| *get* | *get him **to help*** | convaincre |
| *have* | *have him **call** me* | charger de |
| *help* | *help him **(to) carry*** | aider |

Au passif, *make* retrouve *to* : *I was **made to** wait.*`,
  exercices: [
    { type: "trous", question: "I forgot ___ (call) you, sorry!", indice: "de t'appeler", reponses: ["to call"] },
    { type: "paires", paires: [["stop smoking", "arrêter de fumer"], ["stop to smoke", "s'arrêter pour fumer"], ["remember to", "penser à (faire)"], ["remember doing", "se souvenir d'avoir fait"], ["be used to", "être habitué à"]] },
    { type: "trous", question: "I'm used to ___ (get) up early.", indice: "me lever", reponses: ["getting"] },
    { type: "ordre", question: "Il a arrêté de fumer l'an dernier.", mots: ["He", "stopped", "smoking", "last", "year."], reponses: ["He stopped smoking last year."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il s'est arrêté pour parler. »", options: ["He stopped to talk.", "He stopped talking.", "He stopped talk."], reponse: "He stopped to talk." },
    { type: "dictee", audio: "We stopped to smoke outside.", traduction: "Nous nous sommes arrêtés pour fumer dehors.", reponses: ["We stopped to smoke outside."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Mon chef m'a fait travailler tard. »", options: ["My boss made me work late.", "My boss made me to work late.", "My boss did me work late."], reponse: "My boss made me work late." },
    { type: "ecoute", audio: "Remember to lock the door.", traduction: "Pense à fermer la porte à clé.", options: ["Remember to lock the door.", "I remember locking the door.", "I'm used to getting up early."], reponse: "Remember to lock the door." },
    { type: "traduction", sens: "fr-en", question: "Pense à fermer la porte à clé.", reponses: ["Remember to lock the door. / Don't forget to lock the door. / Do not forget to lock the door."] },
    { type: "ordre", question: "Laissez-moi vous aider.", mots: ["Let", "me", "help", "you", "with", "that."], reponses: ["Let me help you with that."] },
    { type: "dictee", audio: "My boss made me work late.", traduction: "Mon chef m'a fait travailler tard.", reponses: ["My boss made me work late."] },
  ],
});

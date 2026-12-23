Cours.lecon("anglais", {
  id: "b1-u10-l02",
  titre: "Make, let, get : faire faire à quelqu'un",
  objectifs: ["Dire « faire faire » et « laisser faire »", "Choisir avec ou sans to", "Demander, convaincre, permettre"],
  vocabulaire: [
    { id: "en.make-someone-do-b2-u04-l01", en: "make someone do", fr: "faire faire (obliger)", exemple: { en: "My boss made me work late.", fr: "Mon chef m'a fait travailler tard." } },
    { id: "en.let-someone-do-b2-u04-l01", en: "let someone do", fr: "laisser faire", exemple: { en: "Let me help you with that.", fr: "Laissez-moi vous aider." } },
    { id: "en.get-someone-to-do", en: "get someone to do", fr: "convaincre quelqu'un de faire", exemple: { en: "I got him to help me.", fr: "Je l'ai convaincu de m'aider." } },
    { id: "en.have-someone-do", en: "have someone do", fr: "charger quelqu'un de", note: "Plutôt américain.", exemple: { en: "I'll have him call you back.", fr: "Je lui dirai de vous rappeler." } },
    { id: "en.help-someone-do", en: "help someone do", fr: "aider quelqu'un à faire", note: "Avec ou sans to.", exemple: { en: "She helped me move the table.", fr: "Elle m'a aidé à déplacer la table." } },
    { id: "en.allow-someone-to", en: "allow someone to", fr: "permettre à quelqu'un de", exemple: { en: "They allowed us to stay.", fr: "Ils nous ont permis de rester." } },
  ],
  grammaire: `## Avec ou sans to
| Verbe | Construction | Sens |
|---|---|---|
| *make* | *make him **wait*** | obliger, provoquer |
| *let* | *let him **go*** | permettre |
| *have* | *have him **call** me* | charger de |
| *get* | *get him **to help*** | convaincre |
| *allow* | *allow him **to go*** | permettre (soigné) |
| *help* | *help him **(to) carry*** | aider |

## Make : pas seulement obliger
- *She made me **laugh**.* — Elle m'a fait rire.
- *It makes me **happy**.* — Ça me rend heureux.

## Au passif, make retrouve to
*I was made **to wait**.* — On m'a obligé à attendre.

## Laisser : let ou leave ?
- *let* = permettre : *Let me go!*
- *leave* = laisser quelque part, partir : *I left my bag at home.*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Mon chef m'a fait travailler tard. »", options: ["My boss made me work late.", "My boss made me to work late.", "My boss did me work late."], reponse: "My boss made me work late." },
    { type: "paires", paires: [["make someone do", "faire faire (obliger)"], ["let someone do", "laisser faire"], ["get someone to do", "convaincre quelqu'un de faire"], ["have someone do", "charger quelqu'un de"], ["help someone do", "aider quelqu'un à faire"]] },
    { type: "trous", question: "I got him ___ help me.", indice: "(petit mot)", reponses: ["to"] },
    { type: "ordre", question: "Mon chef m'a fait travailler tard.", mots: ["My", "boss", "made", "me", "work", "late."], reponses: ["My boss made me work late."] },
    { type: "traduction", sens: "fr-en", question: "Elle m'a fait rire.", reponses: ["She made me laugh."] },
    { type: "dictee", audio: "Let me help you with that.", traduction: "Laissez-moi vous aider.", reponses: ["Let me help you with that."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ça me rend heureux. »", options: ["It makes me happy.", "It gives me happy.", "It lets me happy."], reponse: "It makes me happy." },
    { type: "ecoute", audio: "I got him to help me.", traduction: "Je l'ai convaincu de m'aider.", options: ["I got him to help me.", "I'll have him call you back.", "She helped me move the table."], reponse: "I got him to help me." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai laissé mon sac à la maison. »", options: ["I left my bag at home.", "I let my bag at home.", "I made my bag at home."], reponse: "I left my bag at home." },
    { type: "ordre", question: "Ils nous ont permis de rester.", mots: ["They", "allowed", "us", "to", "stay."], reponses: ["They allowed us to stay."] },
    { type: "dictee", audio: "She helped me move the table.", traduction: "Elle m'a aidé à déplacer la table.", reponses: ["She helped me move the table."] },
  ],
});

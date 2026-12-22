Cours.lecon("anglais", {
  id: "b2-u04-l01",
  titre: "Have something done : faire faire",
  objectifs: ["Dire qu'on fait faire quelque chose", "Distinguer make, let, have, get", "Utiliser le passif avancé"],
  vocabulaire: [
    { id: "en.have-something-done", en: "have something done", fr: "faire faire quelque chose", exemple: { en: "I had my hair cut.", fr: "Je me suis fait couper les cheveux." } },
    { id: "en.get-something-fixed", en: "get something fixed", fr: "faire réparer quelque chose", exemple: { en: "I need to get my car fixed.", fr: "Il faut que je fasse réparer ma voiture." } },
    { id: "en.make-someone-do", en: "make someone do", fr: "forcer / faire faire à quelqu'un", exemple: { en: "She made me laugh.", fr: "Elle m'a fait rire." } },
    { id: "en.let-someone-do", en: "let someone do", fr: "laisser quelqu'un faire", exemple: { en: "Let me explain the situation.", fr: "Laissez-moi expliquer la situation." } },
    { id: "en.get-someone-to-do", en: "get someone to do", fr: "convaincre quelqu'un de faire", exemple: { en: "I got him to help me.", fr: "Je l'ai convaincu de m'aider." } },
    { id: "en.is-said-to-be", en: "is said to be", fr: "on dit qu'il est", exemple: { en: "He's said to be very rich.", fr: "On dit qu'il est très riche." } },
    { id: "en.supposed-to", en: "supposed to", fr: "censé", exemple: { en: "You're supposed to be at school.", fr: "Tu es censé être à l'école." } },
    { id: "en.paint", en: "paint", fr: "peindre / repeindre", exemple: { en: "We're having the kitchen painted.", fr: "Nous faisons repeindre la cuisine." } },
  ],
  grammaire: `## Un professionnel le fait pour moi
**have / get + objet + participe passé**
- *I **had** my hair **cut**.* — Je me suis fait couper les cheveux.
- *I cut my hair.* — Je me suis coupé les cheveux **moi-même** !

L'**ordre** est essentiel : *have the car repaired*, pas « have repaired the car ».

## Faire faire à quelqu'un
| Verbe | Construction | Idée |
|---|---|---|
| make | make him **do** | obliger, provoquer |
| have | have him **do** | demander, charger |
| get | get him **to do** | convaincre |
| let | let him **do** | permettre |

Au passif, *make* prend **to** : *I was made **to wait**.*

## On dit que…
- *He is said to be rich.* — On dit qu'il est riche.
- *She is thought to have left.* — On pense qu'elle est partie.`,
  exercices: [
    { type: "trous", question: "I had my hair ___ yesterday.", indice: "couper", reponses: ["cut"] },
    { type: "paires", paires: [["have something done", "faire faire quelque chose"], ["get something fixed", "faire réparer quelque chose"], ["make someone do", "forcer / faire faire à quelqu'un"], ["let someone do", "laisser quelqu'un faire"], ["get someone to do", "convaincre quelqu'un de faire"]] },
    { type: "trous", question: "She made me ___ (laugh).", indice: "rire", reponses: ["laugh"] },
    { type: "ordre", question: "Je me suis fait couper les cheveux.", mots: ["I", "had", "my", "hair", "cut."], reponses: ["I had my hair cut."] },
    { type: "trous", question: "I got him ___ help me.", indice: "petit mot", reponses: ["to"] },
    { type: "dictee", audio: "I need to get my car fixed.", traduction: "Il faut que je fasse réparer ma voiture.", reponses: ["I need to get my car fixed."] },
    { type: "traduction", sens: "fr-en", question: "Je dois faire réparer ma voiture.", reponses: ["I need to get my car fixed. / I have to get my car repaired. / I need to have my car repaired. / I have to have my car repaired. / I must have my car repaired. / I need to get my car repaired."] },
    { type: "ecoute", audio: "She made me laugh.", traduction: "Elle m'a fait rire.", options: ["She made me laugh.", "Let me explain the situation.", "I got him to help me."], reponse: "She made me laugh." },
    { type: "traduction", sens: "fr-en", question: "On dit qu'il est très riche.", reponses: ["He's said to be very rich. / People say he's very rich. / They say he's very rich. / He is said to be very rich. / People say he is very rich. / They say he is very rich."] },
    { type: "ordre", question: "Nous faisons repeindre la cuisine.", mots: ["We're", "having", "the", "kitchen", "painted."], reponses: ["We're having the kitchen painted."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le coiffeur l'a fait :", options: ["I had my hair cut.", "I had cut my hair.", "I cut my hair."], reponse: "I had my hair cut." },
    { type: "dictee", audio: "You're supposed to be at school.", traduction: "Tu es censé être à l'école.", reponses: ["You're supposed to be at school. / You are supposed to be at school."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« On m'a obligé à attendre. »", options: ["I was made to wait.", "I was made wait.", "I was let to wait."], reponse: "I was made to wait." },
  ],
});

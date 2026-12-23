Cours.lecon("anglais", {
  id: "c2-u04-l02",
  titre: "L'euphémisme : dire sans heurter",
  objectifs: ["Annoncer une nouvelle délicate", "Comprendre la langue de l'entreprise", "Éviter les mots blessants"],
  vocabulaire: [
    { id: "en.pass-away", en: "pass away", fr: "s'éteindre / décéder", exemple: { en: "Her grandfather passed away last month.", fr: "Son grand-père s'est éteint le mois dernier." } },
    { id: "en.between-jobs", en: "between jobs", fr: "sans emploi", exemple: { en: "I'm currently between jobs.", fr: "Je suis actuellement en recherche d'emploi." } },
    { id: "en.let-someone-go", en: "let someone go", fr: "licencier", exemple: { en: "They had to let him go.", fr: "Ils ont dû se séparer de lui." } },
    { id: "en.a-senior-citizen", en: "a senior citizen", fr: "une personne âgée", exemple: { en: "Tickets are free for senior citizens.", fr: "Les billets sont gratuits pour les personnes âgées." } },
    { id: "en.economical-with-the-truth", en: "economical with the truth", fr: "peu soucieux de la vérité (menteur)", exemple: { en: "He was economical with the truth.", fr: "Il a pris des libertés avec la vérité." } },
    { id: "en.expecting", en: "expecting", fr: "enceinte", exemple: { en: "My sister is expecting her second child.", fr: "Ma sœur attend son deuxième enfant." } },
  ],
  grammaire: `## L'euphémisme social
| Euphémisme | Mot direct |
|---|---|
| *pass away* | *die* |
| *let someone go* | *fire, sack* (licencier) |
| *between jobs* | *unemployed* (au chômage) |
| *economical with the truth* | *lying* (menteur) |
| *a senior citizen* | *an old person* |
| *powder my nose* (vieilli) | aller aux toilettes |

## La langue de l'entreprise
- *a challenge* — un problème
- *to restructure, to downsize* — licencier
- *room for improvement* — c'est insuffisant

## Présenter ses condoléances
- *I'm so sorry for your loss.* — Toutes mes condoléances.
- *My thoughts are with you.* — Mes pensées vous accompagnent.

*I'm sorry* exprime ici la **peine**, pas l'excuse.

## Parler des personnes
On dit *a person **with** a disability* (une personne handicapée), *an elderly person* : la personne d'abord.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« We had to let him go. » (au travail)", options: ["Il a été licencié.", "Il est parti en vacances.", "On l'a promu."], reponse: "Il a été licencié." },
    { type: "paires", paires: [["pass away", "s'éteindre / décéder"], ["between jobs", "sans emploi"], ["let someone go", "licencier"], ["a senior citizen", "une personne âgée"], ["economical with the truth", "peu soucieux de la vérité (menteur)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« He was economical with the truth. »", options: ["Il a menti.", "Il est avare.", "Il parle peu."], reponse: "Il a menti." },
    { type: "ordre", question: "Son grand-père s'est éteint le mois dernier.", mots: ["Her", "grandfather", "passed", "away", "last", "month."], reponses: ["Her grandfather passed away last month."] },
    { type: "trous", question: "Her grandfather passed ___ last month.", indice: "est décédé", reponses: ["away"] },
    { type: "dictee", audio: "I'm currently between jobs.", traduction: "Je suis actuellement en recherche d'emploi.", reponses: ["I'm currently between jobs. / I am currently between jobs."] },
    { type: "traduction", sens: "fr-en", question: "Ma sœur attend un enfant.", reponses: ["My sister is expecting a child. / My sister is expecting a baby. / My sister is expecting. / My sister is pregnant."] },
    { type: "ecoute", audio: "They had to let him go.", traduction: "Ils ont dû se séparer de lui.", options: ["They had to let him go.", "Tickets are free for senior citizens.", "He was economical with the truth."], reponse: "They had to let him go." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I'm so sorry for your loss. »", options: ["Toutes mes condoléances.", "Désolé de t'avoir perdu.", "Désolé pour ta défaite."], reponse: "Toutes mes condoléances." },
    { type: "ordre", question: "Ma sœur attend son deuxième enfant.", mots: ["My", "sister", "is", "expecting", "her", "second", "child."], reponses: ["My sister is expecting her second child."] },
    { type: "dictee", audio: "He was economical with the truth.", traduction: "Il a pris des libertés avec la vérité.", reponses: ["He was economical with the truth."] },
  ],
});

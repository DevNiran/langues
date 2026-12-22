Cours.lecon("anglais", {
  id: "a1-u10-l02",
  titre: "Présent simple ou continu ?",
  objectifs: ["Choisir entre I work et I'm working", "Repérer les mots indices", "Connaître les verbes sans -ing"],
  vocabulaire: [
    { id: "en.right-now", en: "right now", fr: "en ce moment même", exemple: { en: "I'm eating right now.", fr: "Je mange en ce moment même." } },
    { id: "en.today", en: "today", fr: "aujourd'hui", exemple: { en: "He's working at home today.", fr: "Il travaille à la maison aujourd'hui." } },
    { id: "en.on-mondays", en: "on Mondays", fr: "le lundi (tous les lundis)", exemple: { en: "I play tennis on Mondays.", fr: "Je joue au tennis le lundi." } },
    { id: "en.normally", en: "normally", fr: "normalement", exemple: { en: "I normally take the train.", fr: "Normalement, je prends le train." } },
    { id: "en.believe", en: "believe", fr: "croire", note: "Verbe d'état : pas de -ing.", exemple: { en: "I don't believe you.", fr: "Je ne te crois pas." } },
    { id: "en.wear", en: "wear", fr: "porter (vêtement)", exemple: { en: "She's wearing a red dress.", fr: "Elle porte une robe rouge." } },
    { id: "en.this-week", en: "this week", fr: "cette semaine", exemple: { en: "I'm studying a lot this week.", fr: "J'étudie beaucoup cette semaine." } },
    { id: "en.usually", en: "usually", fr: "d'habitude", exemple: { en: "She usually wears jeans.", fr: "D'habitude, elle porte un jean." } },
  ],
  grammaire: `## Habitude ou maintenant ?
| Présent simple | Présent continu |
|---|---|
| habitude, vérité | action en cours, situation provisoire |
| *I work in a bank.* | *I'm working from home today.* |
| always, usually, every day | now, at the moment, today |

En français, « je travaille » traduit les deux. En anglais, il faut choisir.

## Verbes qui refusent le -ing
Ce sont des **états** : *know*, *want*, *like*, *love*, *need*, *believe*, *understand*.
- *I want a coffee.* ✔ — jamais « I'm wanting »
- *I don't understand.* ✔

## Deux sens
- *What do you do?* — Que faites-vous dans la vie ?
- *What are you doing?* — Que fais-tu là, maintenant ?`,
  exercices: [
    { type: "trous", question: "I usually ___ (take) the bus.", indice: "prendre", reponses: ["take"] },
    { type: "paires", paires: [["right now", "en ce moment même"], ["today", "aujourd'hui"], ["on Mondays", "le lundi (tous les lundis)"], ["normally", "normalement"], ["believe", "croire"]] },
    { type: "trous", question: "Look! It's ___ (rain).", indice: "pleuvoir", reponses: ["raining"] },
    { type: "ordre", question: "Je mange en ce moment même.", mots: ["I'm", "eating", "right", "now."], reponses: ["I'm eating right now."] },
    { type: "trous", question: "She ___ (know) my sister.", indice: "connaître", reponses: ["knows"] },
    { type: "dictee", audio: "He's working at home today.", traduction: "Il travaille à la maison aujourd'hui.", reponses: ["He's working at home today. / He is working at home today."] },
    { type: "traduction", sens: "fr-en", question: "Je ne comprends pas.", reponses: ["I don't understand. / I do not understand."] },
    { type: "ecoute", audio: "I play tennis on Mondays.", traduction: "Je joue au tennis le lundi.", options: ["I play tennis on Mondays.", "I normally take the train.", "I don't believe you."], reponse: "I play tennis on Mondays." },
    { type: "traduction", sens: "fr-en", question: "Elle porte une robe rouge. (maintenant)", reponses: ["She's wearing a red dress. / She is wearing a red dress."] },
    { type: "ordre", question: "D'habitude, elle porte un jean.", mots: ["She", "usually", "wears", "jeans."], reponses: ["She usually wears jeans."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Que faites-vous dans la vie ? »", options: ["What do you do?", "What are you doing?", "What you do?"], reponse: "What do you do?" },
    { type: "dictee", audio: "I'm studying a lot this week.", traduction: "J'étudie beaucoup cette semaine.", reponses: ["I'm studying a lot this week. / I am studying a lot this week."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je veux un café. »", options: ["I want a coffee.", "I'm wanting a coffee.", "I'm want a coffee."], reponse: "I want a coffee.", explication: "Want est un verbe d'état." },
  ],
});

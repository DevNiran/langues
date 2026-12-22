Cours.lecon("anglais", {
  id: "a1-u12-l01",
  titre: "I'm going to… : le futur proche",
  objectifs: ["Annoncer une intention", "Former be going to", "Prédire ce qu'on voit venir"],
  vocabulaire: [
    { id: "en.going-to", en: "going to", fr: "aller (futur proche)", exemple: { en: "I'm going to buy a car.", fr: "Je vais acheter une voiture." } },
    { id: "en.tomorrow", en: "tomorrow", fr: "demain", exemple: { en: "We're going to leave tomorrow.", fr: "Nous allons partir demain." } },
    { id: "en.next-week", en: "next week", fr: "la semaine prochaine", note: "Pas de « the ».", exemple: { en: "She's going to start next week.", fr: "Elle va commencer la semaine prochaine." } },
    { id: "en.tonight", en: "tonight", fr: "ce soir", exemple: { en: "What are you going to do tonight?", fr: "Que vas-tu faire ce soir ?" } },
    { id: "en.soon", en: "soon", fr: "bientôt", exemple: { en: "They're going to arrive soon.", fr: "Ils vont bientôt arriver." } },
    { id: "en.start", en: "start", fr: "commencer", exemple: { en: "The film is going to start.", fr: "Le film va commencer." } },
    { id: "en.plan", en: "plan", fr: "projet / plan", exemple: { en: "I have a plan for tomorrow.", fr: "J'ai un plan pour demain." } },
    { id: "en.learn", en: "learn", fr: "apprendre", exemple: { en: "I'm going to learn Italian.", fr: "Je vais apprendre l'italien." } },
  ],
  grammaire: `## Be + going to + verbe
| + | − | ? |
|---|---|---|
| *I'm going to eat* | *I'm not going to eat* | *Are you going to eat?* |
| *he's going to eat* | *he isn't going to eat* | *Is he going to eat?* |

## Deux usages
- **Une intention** déjà décidée : *I'm going to learn Italian.*
- **Une prédiction** avec un indice visible : *Look at the sky! It's going to rain.*

## Comme en français, à un détail près
« Je vais manger » = *I'm going to eat*. Jamais « I go to eat » pour le futur.

## À l'oral
*going to* devient souvent « gonna » : *I'm gonna call her.* À comprendre, mais à ne pas écrire dans un texte sérieux.`,
  exercices: [
    { type: "trous", question: "I'm going ___ buy a car.", indice: "petit mot", reponses: ["to"] },
    { type: "paires", paires: [["going to", "aller (futur proche)"], ["tomorrow", "demain"], ["next week", "la semaine prochaine"], ["tonight", "ce soir"], ["soon", "bientôt"]] },
    { type: "trous", question: "She ___ going to start next week.", indice: "être", reponses: ["is / 's"] },
    { type: "ordre", question: "Je vais acheter une voiture.", mots: ["I'm", "going", "to", "buy", "a", "car."], reponses: ["I'm going to buy a car."] },
    { type: "traduction", sens: "fr-en", question: "Je vais apprendre l'anglais.", reponses: ["I'm going to learn English. / I'm going to study English. / I am going to learn English. / I am going to study English."] },
    { type: "dictee", audio: "We're going to leave tomorrow.", traduction: "Nous allons partir demain.", reponses: ["We're going to leave tomorrow. / We are going to leave tomorrow."] },
    { type: "traduction", sens: "fr-en", question: "Que vas-tu faire demain ?", reponses: ["What are you going to do tomorrow?"] },
    { type: "ecoute", audio: "She's going to start next week.", traduction: "Elle va commencer la semaine prochaine.", options: ["She's going to start next week.", "What are you going to do tonight?", "They're going to arrive soon."], reponse: "She's going to start next week." },
    { type: "traduction", sens: "fr-en", question: "Il va pleuvoir.", reponses: ["It's going to rain. / It is going to rain."] },
    { type: "ordre", question: "Je vais apprendre l'italien.", mots: ["I'm", "going", "to", "learn", "Italian."], reponses: ["I'm going to learn Italian."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Nous allons partir. »", options: ["We're going to leave.", "We go to leave.", "We're go to leave."], reponse: "We're going to leave." },
    { type: "dictee", audio: "I have a plan for tomorrow.", traduction: "J'ai un plan pour demain.", reponses: ["I have a plan for tomorrow."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« la semaine prochaine »", options: ["next week", "the next week", "week next"], reponse: "next week" },
  ],
});

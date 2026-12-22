Cours.lecon("anglais", {
  id: "a2-u07-l01",
  titre: "Make ou do ?",
  objectifs: ["Choisir entre make et do", "Retenir les expressions fixes", "Corriger l'erreur la plus fréquente"],
  vocabulaire: [
    { id: "en.make-a-mistake", en: "make a mistake", fr: "faire une erreur", exemple: { en: "Everyone makes mistakes.", fr: "Tout le monde fait des erreurs." } },
    { id: "en.do-the-washing-up", en: "do the washing-up", fr: "faire la vaisselle", note: "Aux États-Unis : do the dishes.", exemple: { en: "He does the washing-up every evening.", fr: "Il fait la vaisselle tous les soirs." } },
    { id: "en.make-a-decision", en: "make a decision", fr: "prendre une décision", exemple: { en: "We need to make a decision.", fr: "Il faut prendre une décision." } },
    { id: "en.do-your-homework", en: "do your homework", fr: "faire ses devoirs", exemple: { en: "Did you do your homework?", fr: "As-tu fait tes devoirs ?" } },
    { id: "en.make-money", en: "make money", fr: "gagner de l'argent", exemple: { en: "She makes a lot of money.", fr: "Elle gagne beaucoup d'argent." } },
    { id: "en.do-sport", en: "do sport", fr: "faire du sport", exemple: { en: "I do sport twice a week.", fr: "Je fais du sport deux fois par semaine." } },
    { id: "en.make-friends", en: "make friends", fr: "se faire des amis", exemple: { en: "It's easy to make friends here.", fr: "C'est facile de se faire des amis ici." } },
    { id: "en.do-someone-a-favour", en: "do someone a favour", fr: "rendre un service à quelqu'un", exemple: { en: "Can you do me a favour?", fr: "Peux-tu me rendre un service ?" } },
  ],
  grammaire: `## L'idée générale
- **do** = une activité, une tâche : *do the shopping*, *do your job*
- **make** = créer, produire un résultat : *make a cake*, *make a noise*

## À apprendre par cœur
| do | make |
|---|---|
| *homework* | *a mistake* |
| *the housework* (le ménage) | *a decision* |
| *the shopping* | *a phone call* |
| *an exercise* | *an effort* |
| *business* | *money* |
| *your best* (de son mieux) | *a plan* |

## Et ni l'un ni l'autre
- *take a photo* — faire une photo
- *ask a question* — poser une question
- *go for a walk* — faire une promenade
- *It's cold.* — Il **fait** froid.`,
  exercices: [
    { type: "trous", question: "I ___ a mistake yesterday. (passé)", indice: "ai fait", reponses: ["made"] },
    { type: "paires", paires: [["make a mistake", "faire une erreur"], ["do the washing-up", "faire la vaisselle"], ["make a decision", "prendre une décision"], ["do your homework", "faire ses devoirs"], ["make money", "gagner de l'argent"]] },
    { type: "trous", question: "Can you ___ me a favour?", indice: "rendre", reponses: ["do"] },
    { type: "ordre", question: "Il fait la vaisselle tous les soirs.", mots: ["He", "does", "the", "washing-up", "every", "evening."], reponses: ["He does the washing-up every evening."] },
    { type: "trous", question: "We need to ___ a decision.", indice: "prendre", reponses: ["make"] },
    { type: "dictee", audio: "We need to make a decision.", traduction: "Il faut prendre une décision.", reponses: ["We need to make a decision."] },
    { type: "traduction", sens: "fr-en", question: "Je fais mes devoirs le soir.", reponses: ["I do my homework in the evening. / I do my homework at night."] },
    { type: "ecoute", audio: "Did you do your homework?", traduction: "As-tu fait tes devoirs ?", options: ["Did you do your homework?", "She makes a lot of money.", "I do sport twice a week."], reponse: "Did you do your homework?" },
    { type: "traduction", sens: "fr-en", question: "Elle gagne beaucoup d'argent.", reponses: ["She makes a lot of money. / She earns a lot of money."] },
    { type: "ordre", question: "Peux-tu me rendre un service ?", mots: ["Can", "you", "do", "me", "a", "favour?"], reponses: ["Can you do me a favour?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« faire une photo »", options: ["take a photo", "make a photo", "do a photo"], reponse: "take a photo" },
    { type: "dictee", audio: "It's easy to make friends here.", traduction: "C'est facile de se faire des amis ici.", reponses: ["It's easy to make friends here. / It is easy to make friends here."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Fais de ton mieux ! »", options: ["Do your best!", "Make your best!", "Take your best!"], reponse: "Do your best!" },
  ],
});

Cours.lecon("anglais", {
  id: "a1-u11-l04",
  titre: "Questions et négation : did",
  objectifs: ["Poser une question au passé", "Dire ce qu'on n'a pas fait", "Remettre le verbe à la base"],
  vocabulaire: [
    { id: "en.did-you", en: "did you…?", fr: "est-ce que tu as… ?", exemple: { en: "Did you see the film?", fr: "Est-ce que tu as vu le film ?" } },
    { id: "en.didn-t", en: "didn't", fr: "ne… pas (passé)", exemple: { en: "I didn't sleep well.", fr: "Je n'ai pas bien dormi." } },
    { id: "en.what-did-you-do", en: "what did you do?", fr: "qu'as-tu fait ?", exemple: { en: "What did you do yesterday?", fr: "Qu'as-tu fait hier ?" } },
    { id: "en.nothing", en: "nothing", fr: "rien", exemple: { en: "I did nothing on Sunday.", fr: "Je n'ai rien fait dimanche." } },
    { id: "en.happen", en: "happen", fr: "arriver / se passer", exemple: { en: "What happened?", fr: "Que s'est-il passé ?" } },
    { id: "en.at-the-weekend", en: "at the weekend", fr: "le week-end", note: "Aux États-Unis : on the weekend.", exemple: { en: "Did you work at the weekend?", fr: "As-tu travaillé ce week-end ?" } },
    { id: "en.meet", en: "meet", fr: "rencontrer", note: "Passé : met.", exemple: { en: "Where did you meet her?", fr: "Où l'as-tu rencontrée ?" } },
    { id: "en.arrive", en: "arrive", fr: "arriver", exemple: { en: "When did they arrive?", fr: "Quand sont-ils arrivés ?" } },
  ],
  grammaire: `## Did porte le passé
| | Forme | Exemple |
|---|---|---|
| ? | did + sujet + verbe de base | *Did you go?* |
| − | didn't + verbe de base | *I didn't go.* |

Le verbe revient à sa **base** : *Did you **go**?*, jamais « did you went ».

## Réponses courtes
*Yes, I did.* / *No, I didn't.*

## Avec un mot interrogatif
*Where did you go?* — *What did she say?*

## Avec was / were : pas de did
*Were you at home?* — *I wasn't tired.*

## Who et what sujets : pas de did
*Who called?* — Qui a appelé ? *What happened?* — Que s'est-il passé ?`,
  exercices: [
    { type: "trous", question: "___ you see the film?", indice: "auxiliaire du passé", reponses: ["Did"] },
    { type: "paires", paires: [["did you…?", "est-ce que tu as… ?"], ["didn't", "ne… pas (passé)"], ["what did you do?", "qu'as-tu fait ?"], ["nothing", "rien"], ["happen", "arriver / se passer"]] },
    { type: "trous", question: "I didn't ___ (go) to work.", indice: "aller", reponses: ["go"] },
    { type: "ordre", question: "Est-ce que tu as vu le film ?", mots: ["Did", "you", "see", "the", "film?"], reponses: ["Did you see the film?"] },
    { type: "trous", question: "What ___ she say?", indice: "auxiliaire du passé", reponses: ["did"] },
    { type: "dictee", audio: "I didn't sleep well.", traduction: "Je n'ai pas bien dormi.", reponses: ["I didn't sleep well. / I did not sleep well."] },
    { type: "traduction", sens: "fr-en", question: "Je n'ai pas bien dormi.", reponses: ["I didn't sleep well. / I did not sleep well."] },
    { type: "ecoute", audio: "What did you do yesterday?", traduction: "Qu'as-tu fait hier ?", options: ["What did you do yesterday?", "I did nothing on Sunday.", "Did you work at the weekend?"], reponse: "What did you do yesterday?" },
    { type: "traduction", sens: "fr-en", question: "Où es-tu allé ?", reponses: ["Where did you go?"] },
    { type: "ordre", question: "Quand sont-ils arrivés ?", mots: ["When", "did", "they", "arrive?"], reponses: ["When did they arrive?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il n'est pas venu. »", options: ["He didn't come.", "He didn't came.", "He wasn't come."], reponse: "He didn't come.", explication: "Après didn't : la base verbale." },
    { type: "dictee", audio: "Where did you meet her?", traduction: "Où l'as-tu rencontrée ?", reponses: ["Where did you meet her?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Que s'est-il passé ? »", options: ["What happened?", "What did happened?", "What was happen?"], reponse: "What happened?" },
  ],
});

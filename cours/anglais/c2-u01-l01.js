Cours.lecon("anglais", {
  id: "c2-u01-l01",
  titre: "I suggest that he see : le subjonctif",
  objectifs: ["Reconnaître le subjonctif anglais", "L'employer après suggest, insist, essential", "Le mettre à la forme négative"],
  vocabulaire: [
    { id: "en.insist-that", en: "insist that", fr: "insister pour que", exemple: { en: "They insist that he be present.", fr: "Ils insistent pour qu'il soit présent." } },
    { id: "en.it-is-essential-that", en: "it is essential that", fr: "il est essentiel que", exemple: { en: "It is essential that she know the truth.", fr: "Il est essentiel qu'elle connaisse la vérité." } },
    { id: "en.lest", en: "lest", fr: "de peur que", exemple: { en: "He whispered lest she wake up.", fr: "Il chuchotait de peur qu'elle ne se réveille." } },
    { id: "en.suggest-that", en: "suggest that", fr: "suggérer que", exemple: { en: "I suggest that he see a doctor.", fr: "Je suggère qu'il voie un médecin." } },
    { id: "en.recommend-that", en: "recommend that", fr: "recommander que", exemple: { en: "We recommend that she stay in bed.", fr: "Nous recommandons qu'elle reste au lit." } },
    { id: "en.vital", en: "vital", fr: "vital / essentiel", exemple: { en: "It is vital that everyone be there.", fr: "Il est essentiel que tout le monde soit là." } },
  ],
  grammaire: `## Une forme toute simple
Le subjonctif présent est la **base verbale**, pour toutes les personnes : *he **go***, *she **be***. Pas de -s !

## Après quoi ?
| Déclencheur | Exemple |
|---|---|
| *suggest, insist, demand, recommend that* | *I suggest that he **see** a doctor.* |
| *it is essential / vital / important that* | *It is vital that she **be** there.* |

Il ne change pas au passé : *They **insisted** that he **be** there.*

## La négation : not, sans do
*I insist that he **not come**.*

## Britannique et américain
Les Américains l'emploient volontiers. Les Britanniques disent souvent *that he **should see** a doctor*.

## Insist : deux sens
- exiger → subjonctif : *She insists that he **stay**.*
- affirmer → indicatif : *She insists that he **was** there.*

## Le subjonctif passé
*If I **were** you* ; *as if it **were** true* — *were* à toutes les personnes.`,
  exercices: [
    { type: "trous", question: "I suggest that he ___ (see) a doctor.", indice: "voir, subjonctif", reponses: ["see"] },
    { type: "paires", paires: [["insist that", "insister pour que"], ["it is essential that", "il est essentiel que"], ["lest", "de peur que"], ["suggest that", "suggérer que"], ["recommend that", "recommander que"]] },
    { type: "trous", question: "They insist that she ___ present.", indice: "être, subjonctif", reponses: ["be"] },
    { type: "ordre", question: "Ils insistent pour qu'il soit présent.", mots: ["They", "insist", "that", "he", "be", "present."], reponses: ["They insist that he be present."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Négation correcte :", options: ["I insist that he not come.", "I insist that he doesn't comes.", "I insist him not come that."], reponse: "I insist that he not come." },
    { type: "dictee", audio: "It is essential that she know the truth.", traduction: "Il est essentiel qu'elle connaisse la vérité.", reponses: ["It is essential that she know the truth."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« She insists that he was there. »", options: ["Elle affirme qu'il y était.", "Elle exige qu'il y soit.", "Elle insiste pour y aller."], reponse: "Elle affirme qu'il y était." },
    { type: "ecoute", audio: "He whispered lest she wake up.", traduction: "Il chuchotait de peur qu'elle ne se réveille.", options: ["He whispered lest she wake up.", "I suggest that he see a doctor.", "We recommend that she stay in bed."], reponse: "He whispered lest she wake up." },
    { type: "traduction", sens: "fr-en", question: "Je suggère qu'il voie un médecin.", reponses: ["I suggest that he see a doctor. / I suggest he see a doctor. / I suggest that he should see a doctor."] },
    { type: "ordre", question: "Il est essentiel que tout le monde soit là.", mots: ["It", "is", "vital", "that", "everyone", "be", "there."], reponses: ["It is vital that everyone be there."] },
    { type: "dictee", audio: "We recommend that she stay in bed.", traduction: "Nous recommandons qu'elle reste au lit.", reponses: ["We recommend that she stay in bed."] },
  ],
});

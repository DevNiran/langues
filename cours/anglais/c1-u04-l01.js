Cours.lecon("anglais", {
  id: "c1-u04-l01",
  titre: "Écrire : essai, rapport, lettre formelle",
  objectifs: ["Structurer un essai", "Employer un ton objectif", "Écrire une lettre formelle sans faute"],
  vocabulaire: [
    { id: "en.firstly", en: "firstly", fr: "premièrement", exemple: { en: "Firstly, we must consider the cost.", fr: "Premièrement, nous devons considérer le coût." } },
    { id: "en.furthermore", en: "furthermore", fr: "en outre", exemple: { en: "Furthermore, the results are clear.", fr: "En outre, les résultats sont clairs." } },
    { id: "en.it-could-be-argued", en: "it could be argued", fr: "on pourrait soutenir", exemple: { en: "It could be argued that he's right.", fr: "On pourrait soutenir qu'il a raison." } },
    { id: "en.draw-a-conclusion", en: "draw a conclusion", fr: "tirer une conclusion", exemple: { en: "We can draw a clear conclusion.", fr: "Nous pouvons tirer une conclusion claire." } },
    { id: "en.yours-sincerely", en: "yours sincerely", fr: "veuillez agréer… (nom connu)", note: "Avec « Dear Ms Brown ».", exemple: { en: "Yours sincerely, Paul Martin", fr: "Veuillez agréer mes salutations distinguées, Paul Martin" } },
    { id: "en.yours-faithfully", en: "yours faithfully", fr: "veuillez agréer… (nom inconnu)", note: "Avec « Dear Sir or Madam ».", exemple: { en: "Yours faithfully, Paul Martin", fr: "Je vous prie d'agréer mes salutations distinguées, Paul Martin" } },
    { id: "en.enquire-about", en: "enquire about", fr: "se renseigner sur", exemple: { en: "I am writing to enquire about prices.", fr: "Je vous écris pour me renseigner sur les prix." } },
    { id: "en.significant", en: "significant", fr: "important / notable", exemple: { en: "There was a significant increase.", fr: "Il y a eu une augmentation notable." } },
    { id: "en.apply-for", en: "apply for", fr: "postuler à", exemple: { en: "I wish to apply for this position.", fr: "Je souhaite postuler à ce poste." } },
  ],
  grammaire: `## L'essai en quatre temps
| Partie | Contenu | Formule utile |
|---|---|---|
| introduction | sujet et position | *This essay will argue that…* |
| arguments | une idée par paragraphe | *Firstly… Furthermore…* |
| objection | l'autre point de vue | *It could be argued that… However…* |
| conclusion | réponse, sans idée nouvelle | *In conclusion,…* |

Chaque paragraphe commence par une **topic sentence**, qui en annonce l'idée.

## Le ton académique
- pas de contractions, peu de *I*
- prudence : *This suggests that…* plutôt que « This proves… »
- précision : *significant* plutôt que « big »

## Le rapport
Titres courts, faits, puis recommandations : *It is recommended that…*

## La lettre formelle
- *Dear Sir or Madam,* → *Yours faithfully,*
- *Dear Ms Brown,* → *Yours sincerely,*

Aux États-Unis : *Sincerely,* dans tous les cas.

## Les pièges des francophones
- *an important increase* → *a **significant** increase*
- *Since ten years* → ***For** ten years*
- pas d'espace avant : ; ! ?`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Dear Sir or Madam » se termine par", options: ["Yours faithfully,", "Yours sincerely,", "Love,"], reponse: "Yours faithfully," },
    { type: "paires", paires: [["firstly", "premièrement"], ["furthermore", "en outre"], ["it could be argued", "on pourrait soutenir"], ["draw a conclusion", "tirer une conclusion"], ["yours sincerely", "veuillez agréer… (nom connu)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le plus académique :", options: ["This suggests that…", "I totally think that…", "It's obvious, right?"], reponse: "This suggests that…" },
    { type: "ordre", question: "Premièrement, nous devons considérer le coût.", mots: ["Firstly,", "we", "must", "consider", "the", "cost."], reponses: ["Firstly, we must consider the cost."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« une forte augmentation »", options: ["a significant increase", "an important augmentation", "a fat increase"], reponse: "a significant increase" },
    { type: "dictee", audio: "Furthermore, the results are clear.", traduction: "En outre, les résultats sont clairs.", reponses: ["Furthermore, the results are clear."] },
    { type: "trous", question: "I wish to apply ___ this position.", indice: "préposition", reponses: ["for"] },
    { type: "ecoute", audio: "It could be argued that he's right.", traduction: "On pourrait soutenir qu'il a raison.", options: ["It could be argued that he's right.", "We can draw a clear conclusion.", "Yours sincerely, Paul Martin"], reponse: "It could be argued that he's right." },
    { type: "trous", question: "In ___, both solutions have advantages.", indice: "conclusion", reponses: ["conclusion"] },
    { type: "ordre", question: "Je souhaite postuler à ce poste.", mots: ["I", "wish", "to", "apply", "for", "this", "position."], reponses: ["I wish to apply for this position."] },
    { type: "traduction", sens: "fr-en", question: "On pourrait soutenir qu'il a raison.", reponses: ["It could be argued that he is right."] },
    { type: "dictee", audio: "There was a significant increase.", traduction: "Il y a eu une augmentation notable.", reponses: ["There was a significant increase."] },
  ],
});

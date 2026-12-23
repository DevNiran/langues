Cours.lecon("anglais", {
  id: "c2-u05-l03",
  titre: "Droit, médecine, affaires : les mots de spécialité",
  objectifs: ["Comprendre un contrat", "Suivre une conversation médicale", "Parler d'argent en entreprise"],
  vocabulaire: [
    { id: "en.plaintiff", en: "plaintiff", fr: "plaignant (droit)", exemple: { en: "The plaintiff won the case.", fr: "Le plaignant a gagné le procès." } },
    { id: "en.side-effect", en: "side effect", fr: "effet secondaire (médecine)", exemple: { en: "This drug has several side effects.", fr: "Ce médicament a plusieurs effets secondaires." } },
    { id: "en.revenue", en: "revenue", fr: "chiffre d'affaires / recettes", exemple: { en: "Our revenue doubled last year.", fr: "Notre chiffre d'affaires a doublé l'année dernière." } },
    { id: "en.lawsuit", en: "lawsuit", fr: "procès / action en justice", exemple: { en: "They filed a lawsuit against the company.", fr: "Ils ont intenté un procès à l'entreprise." } },
    { id: "en.surgery", en: "surgery", fr: "opération / chirurgie", note: "Au Royaume-Uni, a surgery = un cabinet médical.", exemple: { en: "She needs surgery on her knee.", fr: "Elle doit être opérée du genou." } },
    { id: "en.stakeholder", en: "stakeholder", fr: "partie prenante", exemple: { en: "We must consult every stakeholder.", fr: "Nous devons consulter toutes les parties prenantes." } },
  ],
  grammaire: `## Trois domaines
| Droit | Médecine | Affaires |
|---|---|---|
| *lawsuit* (procès) | *symptom* (symptôme) | *revenue* (recettes) |
| *plaintiff* (plaignant) | *side effect* (effet secondaire) | *profit* (bénéfice) |
| *defendant* (accusé, défendeur) | *surgery* (opération) | *stakeholder* (partie prenante) |
| *guilty* (coupable) | *diagnosis* (diagnostic) | *turnover* (chiffre d'affaires, UK) |
| *a witness* (témoin) | *ward* (service d'hôpital) | *invoice* (facture) |

## Deux noms pour un avocat
- *solicitor* : conseille et prépare (Royaume-Uni)
- *barrister* : plaide au tribunal (Royaume-Uni)
- *attorney, lawyer* : aux États-Unis

## Le savant et le courant
| Savant | Courant |
|---|---|
| *hypertension* | *high blood pressure* |
| *myocardial infarction* | *heart attack* |
| *to terminate a contract* | *to end a contract* |

## Le conseil
Apprenez ceux de **votre** domaine : ce sont ceux que vous utiliserez.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« the plaintiff »", options: ["le plaignant", "l'accusé", "le juge"], reponse: "le plaignant" },
    { type: "paires", paires: [["plaintiff", "plaignant (droit)"], ["side effect", "effet secondaire (médecine)"], ["revenue", "chiffre d'affaires / recettes"], ["lawsuit", "procès / action en justice"], ["surgery", "opération / chirurgie"]] },
    { type: "traduction", sens: "fr-en", question: "Ce médicament a des effets secondaires.", reponses: ["This drug has side effects. / This medicine has side effects. / This medication has side effects."] },
    { type: "ordre", question: "Le plaignant a gagné le procès.", mots: ["The", "plaintiff", "won", "the", "case."], reponses: ["The plaintiff won the case."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« turnover » (UK, affaires)", options: ["chiffre d'affaires", "bénéfice", "faillite"], reponse: "chiffre d'affaires" },
    { type: "dictee", audio: "This drug has several side effects.", traduction: "Ce médicament a plusieurs effets secondaires.", reponses: ["This drug has several side effects."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Qui plaide au tribunal à Londres ?", options: ["a barrister", "a solicitor", "a defendant"], reponse: "a barrister" },
    { type: "ecoute", audio: "Our revenue doubled last year.", traduction: "Notre chiffre d'affaires a doublé l'année dernière.", options: ["Our revenue doubled last year.", "They filed a lawsuit against the company.", "She needs surgery on her knee."], reponse: "Our revenue doubled last year." },
    { type: "trous", question: "She needs ___ on her knee.", indice: "une opération", reponses: ["surgery"] },
    { type: "ordre", question: "Nous devons consulter toutes les parties prenantes.", mots: ["We", "must", "consult", "every", "stakeholder."], reponses: ["We must consult every stakeholder."] },
    { type: "dictee", audio: "She needs surgery on her knee.", traduction: "Elle doit être opérée du genou.", reponses: ["She needs surgery on her knee."] },
  ],
});

Cours.lecon("anglais", {
  id: "c2-u05-l01",
  titre: "Finitions : ponctuation, dialectes, spécialités",
  objectifs: ["Maîtriser la ponctuation anglaise", "Reconnaître des formes dialectales", "Aborder le vocabulaire de spécialité"],
  vocabulaire: [
    { id: "en.comma", en: "comma", fr: "virgule", exemple: { en: "You need a comma after this word.", fr: "Il faut une virgule après ce mot." } },
    { id: "en.semicolon", en: "semicolon", fr: "point-virgule", exemple: { en: "A semicolon links two related sentences.", fr: "Un point-virgule relie deux phrases proches." } },
    { id: "en.its", en: "its", fr: "son / sa / ses (chose, animal)", note: "It's = it is ou it has.", exemple: { en: "The dog hurt its leg.", fr: "Le chien s'est blessé à la patte." } },
    { id: "en.aye", en: "aye", fr: "oui (Écosse, nord de l'Angleterre)", exemple: { en: "Aye, that's right.", fr: "Oui, c'est ça." } },
    { id: "en.plaintiff", en: "plaintiff", fr: "plaignant (droit)", exemple: { en: "The plaintiff won the case.", fr: "Le plaignant a gagné le procès." } },
    { id: "en.side-effect", en: "side effect", fr: "effet secondaire (médecine)", exemple: { en: "This drug has several side effects.", fr: "Ce médicament a plusieurs effets secondaires." } },
    { id: "en.revenue", en: "revenue", fr: "chiffre d'affaires / recettes", exemple: { en: "Our revenue doubled last year.", fr: "Notre chiffre d'affaires a doublé l'année dernière." } },
    { id: "en.proofread", en: "proofread", fr: "relire (corriger)", exemple: { en: "Could you proofread my report?", fr: "Pourrais-tu relire mon rapport ?" } },
  ],
  grammaire: `## La ponctuation
| Signe | À savoir |
|---|---|
| **: ; ! ?** | pas d'espace avant, contrairement au français |
| **“ ”** | guillemets anglais, pas « » |
| **,** | *eggs, milk, and bread* : la virgule avant *and* est facultative |
| **1,000.50** | la virgule pour les milliers, le point pour les décimales |
| **’s** | *the boy's room* (un garçon), *the boys' room* (plusieurs) |

## La virgule qui change le sens
- *My brother**,** who lives in Rome**,** is a doctor.* — J'ai un seul frère.
- *My brother **who lives in Rome** is a doctor.* — J'en ai plusieurs.

## Its, it's ; whose, who's ; their, there, they're
L'apostrophe marque ici une **contraction**, jamais la possession : *it's* = *it is*.

## Dialectes
- Yorkshire : *nowt* (rien), *summat* (quelque chose)
- Écosse : *aye* (oui), *bairn* (enfant)
- Sud des États-Unis : *y'all*, *fixing to* (être sur le point de)

## Les mots de spécialité
| Domaine | Termes |
|---|---|
| droit | *lawsuit*, *plaintiff*, *defendant* |
| médecine | *side effect*, *symptom*, *surgery* |
| affaires | *revenue*, *profit*, *stakeholder* |

Apprenez ceux de **votre** domaine : ce sont ceux que vous utiliserez.`,
  exercices: [
    { type: "trous", question: "The dog hurt ___ leg.", indice: "sa", reponses: ["its"] },
    { type: "paires", paires: [["comma", "virgule"], ["semicolon", "point-virgule"], ["its", "son / sa / ses (chose, animal)"], ["aye", "oui (Écosse, nord de l'Angleterre)"], ["plaintiff", "plaignant (droit)"]] },
    { type: "trous", question: "___ raining again.", indice: "il pleut", reponses: ["It's / It is"] },
    { type: "ordre", question: "Il faut une virgule après ce mot.", mots: ["You", "need", "a", "comma", "after", "this", "word."], reponses: ["You need a comma after this word."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "1 234,5 s'écrit", options: ["1,234.5", "1.234,5", "1 234;5"], reponse: "1,234.5" },
    { type: "dictee", audio: "A semicolon links two related sentences.", traduction: "Un point-virgule relie deux phrases proches.", reponses: ["A semicolon links two related sentences."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "la chambre des garçons (plusieurs)", options: ["the boys' room", "the boy's room", "the boys room's"], reponse: "the boys' room" },
    { type: "ecoute", audio: "The dog hurt its leg.", traduction: "Le chien s'est blessé à la patte.", options: ["The dog hurt its leg.", "The plaintiff won the case.", "This drug has several side effects."], reponse: "The dog hurt its leg." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« My brother, who lives in Rome, is a doctor. »", options: ["J'ai un seul frère.", "J'ai plusieurs frères.", "Je n'ai pas de frère."], reponse: "J'ai un seul frère." },
    { type: "ordre", question: "Pourrais-tu relire mon rapport ?", mots: ["Could", "you", "proofread", "my", "report?"], reponses: ["Could you proofread my report?"] },
    { type: "traduction", sens: "fr-en", question: "Pourrais-tu relire mon rapport ?", reponses: ["Could you proofread my report? / Can you proofread my report? / Could you proofread my paper?"] },
    { type: "dictee", audio: "Our revenue doubled last year.", traduction: "Notre chiffre d'affaires a doublé l'année dernière.", reponses: ["Our revenue doubled last year."] },
  ],
});

Cours.lecon("italien", {
  id: "a1-u04-l01",
  titre: "La mia famiglia",
  objectifs: ["Nommer sa famille", "Présenter un proche", "Parler des frères et sœurs"],
  vocabulaire: [
    { id: "it.la-madre", en: "la madre", fr: "la mère", exemple: { en: "La madre di Luca è medico.", fr: "La mère de Luca est médecin." } },
    { id: "it.il-padre", en: "il padre", fr: "le père", exemple: { en: "Il padre di Sara è alto.", fr: "Le père de Sara est grand." } },
    { id: "it.il-fratello", en: "il fratello", fr: "le frère", exemple: { en: "Ho un fratello e una sorella.", fr: "J'ai un frère et une sœur." } },
    { id: "it.la-sorella", en: "la sorella", fr: "la sœur", exemple: { en: "La sorella di Marco studia a Pisa.", fr: "La sœur de Marco étudie à Pise." } },
    { id: "it.il-figlio", en: "il figlio", fr: "le fils", exemple: { en: "Hanno un figlio di sei anni.", fr: "Ils ont un fils de six ans." } },
    { id: "it.i-nonni", en: "i nonni", fr: "les grands-parents", exemple: { en: "I nonni abitano in campagna.", fr: "Les grands-parents habitent à la campagne." } },
  ],
  grammaire: `## La famille
| Masculin | Féminin |
|---|---|
| *padre, papà* | *madre, mamma* |
| *fratello* | *sorella* |
| *figlio* | *figlia* |
| *nonno* | *nonna* |
| *zio* oncle | *zia* tante |
| *cugino* cousin | *cugina* cousine |
| *marito* mari | *moglie* femme |

## Attention aux faux amis
- *i **genitori*** = les parents (père et mère)
- *i **parenti*** = la famille au sens large
- *il/la **nipote*** = neveu, nièce **et** petit-fils, petite-fille`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« mes parents » (père et mère)", options: ["i miei genitori", "i miei parenti", "i miei padri"], reponse: "i miei genitori" },
    { type: "paires", paires: [["la madre", "la mère"], ["il padre", "le père"], ["il fratello", "le frère"], ["la sorella", "la sœur"], ["il figlio", "le fils"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« nipote » ne veut PAS dire", options: ["cousin", "neveu", "petit-fils"], reponse: "cousin" },
    { type: "ordre", question: "La mère de Luca est médecin.", mots: ["La", "madre", "di", "Luca", "è", "medico."], reponses: ["La madre di Luca è medico."] },
    { type: "trous", question: "Ho un ___ e una sorella.", indice: "frère", reponses: ["fratello"] },
    { type: "dictee", audio: "Il padre di Sara è alto.", traduction: "Le père de Sara est grand.", reponses: ["Il padre di Sara è alto."] },
    { type: "traduction", sens: "fr-en", question: "J'ai une sœur.", reponses: ["Ho una sorella. / Io ho una sorella."] },
    { type: "ecoute", audio: "Ho un fratello e una sorella.", traduction: "J'ai un frère et une sœur.", options: ["Ho un fratello e una sorella.", "La sorella di Marco studia a Pisa.", "Hanno un figlio di sei anni."], reponse: "Ho un fratello e una sorella." },
    { type: "traduction", sens: "fr-en", question: "Les grands-parents habitent à Rome.", reponses: ["I nonni abitano a Roma."] },
    { type: "ordre", question: "Les grands-parents habitent à la campagne.", mots: ["I", "nonni", "abitano", "in", "campagna."], reponses: ["I nonni abitano in campagna."] },
    { type: "dictee", audio: "Hanno un figlio di sei anni.", traduction: "Ils ont un fils de six ans.", reponses: ["Hanno un figlio di sei anni."] },
  ],
});

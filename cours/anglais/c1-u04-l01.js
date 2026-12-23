Cours.lecon("anglais", {
  id: "c1-u04-l01",
  titre: "Écrire un essai",
  objectifs: ["Structurer un essai", "Employer un ton objectif", "Enchaîner les arguments"],
  vocabulaire: [
    { id: "en.firstly", en: "firstly", fr: "premièrement", exemple: { en: "Firstly, we must consider the cost.", fr: "Premièrement, nous devons considérer le coût." } },
    { id: "en.furthermore", en: "furthermore", fr: "en outre", exemple: { en: "Furthermore, the results are clear.", fr: "En outre, les résultats sont clairs." } },
    { id: "en.it-could-be-argued", en: "it could be argued", fr: "on pourrait soutenir", exemple: { en: "It could be argued that he's right.", fr: "On pourrait soutenir qu'il a raison." } },
    { id: "en.draw-a-conclusion", en: "draw a conclusion", fr: "tirer une conclusion", exemple: { en: "We can draw a clear conclusion.", fr: "Nous pouvons tirer une conclusion claire." } },
    { id: "en.to-sum-up", en: "to sum up", fr: "en résumé", exemple: { en: "To sum up, both sides are right.", fr: "En résumé, les deux camps ont raison." } },
    { id: "en.nevertheless", en: "nevertheless", fr: "néanmoins", exemple: { en: "Nevertheless, some questions remain open.", fr: "Néanmoins, certaines questions restent ouvertes." } },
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
- pas de contractions : *do not*, *it is*
- peu de *I* : *This essay shows…* plutôt que « I think »
- prudence : *This **suggests** that…* plutôt que « This proves… »
- précision : *significant* plutôt que « big »

## Citer
- ***According to** Smith,…* — selon Smith
- *Smith **claims / argues / points out** that…*

## Les pièges des francophones
- pas d'espace avant : ; ! ?
- *« In a first time »* n'existe pas : *First of all*
- pas de « we » de politesse : l'anglais préfère le passif`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le plus académique :", options: ["This suggests that…", "I totally think that…", "It's obvious, right?"], reponse: "This suggests that…" },
    { type: "paires", paires: [["firstly", "premièrement"], ["furthermore", "en outre"], ["it could be argued", "on pourrait soutenir"], ["draw a conclusion", "tirer une conclusion"], ["to sum up", "en résumé"]] },
    { type: "trous", question: "In ___, both solutions have advantages.", indice: "conclusion", reponses: ["conclusion"] },
    { type: "ordre", question: "Premièrement, nous devons considérer le coût.", mots: ["Firstly,", "we", "must", "consider", "the", "cost."], reponses: ["Firstly, we must consider the cost."] },
    { type: "traduction", sens: "fr-en", question: "On pourrait soutenir qu'il a raison.", reponses: ["It could be argued that he is right. / It could be argued that he's right."] },
    { type: "dictee", audio: "Furthermore, the results are clear.", traduction: "En outre, les résultats sont clairs.", reponses: ["Furthermore, the results are clear."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« en outre »", options: ["furthermore", "nevertheless", "whereas"], reponse: "furthermore" },
    { type: "ecoute", audio: "It could be argued that he's right.", traduction: "On pourrait soutenir qu'il a raison.", options: ["It could be argued that he's right.", "We can draw a clear conclusion.", "To sum up, both sides are right."], reponse: "It could be argued that he's right." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« dans un premier temps »", options: ["first of all", "in a first time", "at the first time"], reponse: "first of all" },
    { type: "ordre", question: "Néanmoins, certaines questions restent ouvertes.", mots: ["Nevertheless,", "some", "questions", "remain", "open."], reponses: ["Nevertheless, some questions remain open."] },
    { type: "dictee", audio: "To sum up, both sides are right.", traduction: "En résumé, les deux camps ont raison.", reponses: ["To sum up, both sides are right."] },
  ],
});

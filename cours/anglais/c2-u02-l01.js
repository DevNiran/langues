Cours.lecon("anglais", {
  id: "c2-u02-l01",
  titre: "In hospital, in the hospital : articles et prépositions",
  objectifs: ["Sentir ce que change un article", "Distinguer on time et in time", "Corriger les prépositions résistantes"],
  vocabulaire: [
    { id: "en.in-hospital", en: "in hospital", fr: "hospitalisé", note: "Britannique ; les Américains disent in the hospital.", exemple: { en: "She's been in hospital for a week.", fr: "Elle est hospitalisée depuis une semaine." } },
    { id: "en.in-time", en: "in time", fr: "à temps", exemple: { en: "We arrived just in time.", fr: "Nous sommes arrivés juste à temps." } },
    { id: "en.on-time", en: "on time", fr: "à l'heure", exemple: { en: "The trains always run on time.", fr: "Les trains sont toujours à l'heure." } },
    { id: "en.at-the-end-of", en: "at the end of", fr: "à la fin de", exemple: { en: "It's at the end of the street.", fr: "C'est au bout de la rue." } },
    { id: "en.in-the-end-c2-u02-l01", en: "in the end", fr: "finalement", exemple: { en: "In the end, we took a taxi.", fr: "Finalement, nous avons pris un taxi." } },
    { id: "en.go-to-prison", en: "go to prison", fr: "aller en prison (être condamné)", exemple: { en: "He went to prison for fraud.", fr: "Il est allé en prison pour fraude." } },
    { id: "en.on-the-bus", en: "on the bus", fr: "dans le bus", note: "Mais in the car, in a taxi.", exemple: { en: "I left my bag on the bus.", fr: "J'ai laissé mon sac dans le bus." } },
    { id: "en.responsible-for", en: "responsible for", fr: "responsable de", exemple: { en: "Who is responsible for this mess?", fr: "Qui est responsable de ce désordre ?" } },
  ],
  grammaire: `## Le lieu ou sa fonction ?
| Sans article : la fonction | Avec the : le bâtiment |
|---|---|
| *She's **in hospital**.* (malade) | *I work near **the hospital**.* |
| *He's **in prison**.* (condamné) | *We visited **the prison**.* |
| *They're **at school**.* (élèves) | *I'll meet you at **the school**.* |
| *I'm **in bed**.* (couché) | *She sat on **the bed**.* |

## Le temps
- *on time* — à l'heure prévue
- *in time* — assez tôt, à temps
- *at the end of* + nom ; *in the end* tout seul

## In ou on dans un transport ?
On peut s'y tenir debout → **on** : *on the bus, on the train, on the plane*. Sinon → **in** : *in the car, in a taxi*.

## Prépositions qui résistent
| Français | Anglais |
|---|---|
| dépendre **de** | *depend **on*** |
| responsable **de** | *responsible **for*** |
| marié **à / avec** | *married **to*** |
| participer **à** | *take part **in*** |
| entrer **dans** | *enter* (sans rien) |
| discuter **de** | *discuss* (sans rien) |

## Un sans-faute avec les noms propres
*the UK*, *the Alps*, *the Thames*, mais *France*, *Mont Blanc*, *Lake Geneva*.`,
  exercices: [
    { type: "trous", question: "I left my bag ___ the bus.", indice: "dans", reponses: ["on"] },
    { type: "paires", paires: [["in hospital", "hospitalisé"], ["in time", "à temps"], ["on time", "à l'heure"], ["at the end of", "à la fin de"], ["in the end", "finalement"]] },
    { type: "trous", question: "She's responsible ___ the project.", indice: "de", reponses: ["for"] },
    { type: "ordre", question: "Elle est hospitalisée depuis une semaine.", mots: ["She's", "been", "in", "hospital", "for", "a", "week."], reponses: ["She's been in hospital for a week."] },
    { type: "trous", question: "We arrived just ___ time to see the start.", indice: "juste à temps", reponses: ["in"] },
    { type: "dictee", audio: "We arrived just in time.", traduction: "Nous sommes arrivés juste à temps.", reponses: ["We arrived just in time."] },
    { type: "traduction", sens: "fr-en", question: "Finalement, nous avons pris un taxi.", reponses: ["In the end, we took a taxi. / Eventually, we took a taxi."] },
    { type: "ecoute", audio: "The trains always run on time.", traduction: "Les trains sont toujours à l'heure.", options: ["The trains always run on time.", "It's at the end of the street.", "In the end, we took a taxi."], reponse: "The trains always run on time." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Il est condamné :", options: ["He's in prison.", "He's in the prison to visit it.", "He's at the prison gate."], reponse: "He's in prison." },
    { type: "ordre", question: "Qui est responsable de ce désordre ?", mots: ["Who", "is", "responsible", "for", "this", "mess?"], reponses: ["Who is responsible for this mess?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Nous avons discuté du problème. »", options: ["We discussed the problem.", "We discussed about the problem.", "We discussed of the problem."], reponse: "We discussed the problem." },
    { type: "dictee", audio: "I left my bag on the bus.", traduction: "J'ai laissé mon sac dans le bus.", reponses: ["I left my bag on the bus."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle phrase est correcte ?", options: ["We crossed the Alps.", "We crossed Alps.", "We visited the France."], reponse: "We crossed the Alps." },
  ],
});

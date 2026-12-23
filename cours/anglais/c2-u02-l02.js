Cours.lecon("anglais", {
  id: "c2-u02-l02",
  titre: "On time, in time : les prépositions qui résistent",
  objectifs: ["Distinguer on time et in time", "Choisir in ou on dans un transport", "Corriger les prépositions résistantes"],
  vocabulaire: [
    { id: "en.in-time", en: "in time", fr: "à temps", exemple: { en: "We arrived just in time.", fr: "Nous sommes arrivés juste à temps." } },
    { id: "en.on-time", en: "on time", fr: "à l'heure", exemple: { en: "The trains always run on time.", fr: "Les trains sont toujours à l'heure." } },
    { id: "en.at-the-end-of", en: "at the end of", fr: "à la fin de", exemple: { en: "It's at the end of the street.", fr: "C'est au bout de la rue." } },
    { id: "en.in-the-end-c2-u02-l01", en: "in the end", fr: "finalement", exemple: { en: "In the end, we took a taxi.", fr: "Finalement, nous avons pris un taxi." } },
    { id: "en.on-the-bus", en: "on the bus", fr: "dans le bus", note: "Mais in the car, in a taxi.", exemple: { en: "I left my bag on the bus.", fr: "J'ai laissé mon sac dans le bus." } },
    { id: "en.responsible-for", en: "responsible for", fr: "responsable de", exemple: { en: "Who is responsible for this mess?", fr: "Qui est responsable de ce désordre ?" } },
    { id: "en.take-part-in", en: "take part in", fr: "participer à", exemple: { en: "Two hundred people took part in the race.", fr: "Deux cents personnes ont participé à la course." } },
  ],
  grammaire: `## Le temps
| Expression | Sens |
|---|---|
| *on time* | à l'heure prévue |
| *in time* | assez tôt, à temps |
| *at the end of* + nom | à la fin de |
| *in the end* | finalement |

## In ou on dans un transport ?
On peut s'y tenir debout → **on** : *on the bus, on the train, on the plane*. Sinon → **in** : *in the car, in a taxi*.

## Prépositions qui résistent
| Français | Anglais |
|---|---|
| dépendre **de** | *depend **on*** |
| responsable **de** | *responsible **for*** |
| marié **à / avec** | *married **to*** |
| participer **à** | *take part **in*** |
| accuser **de** | *accuse **of*** |
| bon **en** | *good **at*** |
| penser **à** | *think **about*** |

## Sans rien en anglais
*enter **the room*** (entrer dans), *discuss **the problem*** (discuter de), *answer **the question*** (répondre à), *phone **her*** (téléphoner à)

## Avec, alors que le français n'a rien
*listen **to***, *look **at***, *wait **for***, *pay **for***`,
  exercices: [
    { type: "trous", question: "I left my bag ___ the bus.", indice: "dans", reponses: ["on"] },
    { type: "paires", paires: [["in time", "à temps"], ["on time", "à l'heure"], ["at the end of", "à la fin de"], ["in the end", "finalement"], ["on the bus", "dans le bus"]] },
    { type: "trous", question: "She's responsible ___ the project.", indice: "de", reponses: ["for"] },
    { type: "ordre", question: "Nous sommes arrivés juste à temps.", mots: ["We", "arrived", "just", "in", "time."], reponses: ["We arrived just in time."] },
    { type: "trous", question: "We arrived just ___ time to see the start.", indice: "juste à temps", reponses: ["in"] },
    { type: "dictee", audio: "The trains always run on time.", traduction: "Les trains sont toujours à l'heure.", reponses: ["The trains always run on time."] },
    { type: "traduction", sens: "fr-en", question: "Finalement, nous avons pris un taxi.", reponses: ["In the end, we took a taxi. / Eventually, we took a taxi."] },
    { type: "ecoute", audio: "It's at the end of the street.", traduction: "C'est au bout de la rue.", options: ["It's at the end of the street.", "In the end, we took a taxi.", "I left my bag on the bus."], reponse: "It's at the end of the street." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Nous avons discuté du problème. »", options: ["We discussed the problem.", "We discussed about the problem.", "We discussed of the problem."], reponse: "We discussed the problem." },
    { type: "ordre", question: "Deux cents personnes ont participé à la course.", mots: ["Two", "hundred", "people", "took", "part", "in", "the", "race."], reponses: ["Two hundred people took part in the race."] },
    { type: "dictee", audio: "Who is responsible for this mess?", traduction: "Qui est responsable de ce désordre ?", reponses: ["Who is responsible for this mess?"] },
  ],
});

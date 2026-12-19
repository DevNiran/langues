Cours.lecon("anglais", {
  id: "a1-u02-l04",
  titre: "Pays et nationalités",
  objectifs: ["Nommer des pays et leurs nationalités", "Dire sa nationalité et d'où l'on vient", "Mettre la majuscule aux nationalités et aux langues"],
  vocabulaire: [
    { id: "en.france", en: "France", fr: "la France", exemple: { en: "I'm from France.", fr: "Je viens de France." } },
    { id: "en.french", en: "French", fr: "français / française", note: "Majuscule obligatoire en anglais, même pour l'adjectif ou la langue.", exemple: { en: "I'm French.", fr: "Je suis français." } },
    { id: "en.england", en: "England", fr: "l'Angleterre", exemple: { en: "London is in England.", fr: "Londres est en Angleterre." } },
    { id: "en.english", en: "English", fr: "anglais / anglaise", exemple: { en: "She's English.", fr: "Elle est anglaise." } },
    { id: "en.the-uk", en: "the UK", fr: "le Royaume-Uni", note: "Le Royaume-Uni = Angleterre + Écosse + pays de Galles + Irlande du Nord. Nationalité : « British ».", exemple: { en: "He's from the UK.", fr: "Il vient du Royaume-Uni." } },
    { id: "en.british", en: "British", fr: "britannique", exemple: { en: "They're British.", fr: "Ils sont britanniques." } },
    { id: "en.the-usa", en: "the USA", fr: "les États-Unis", exemple: { en: "We're from the USA.", fr: "Nous venons des États-Unis." } },
    { id: "en.american", en: "American", fr: "américain / américaine", exemple: { en: "Tom is American.", fr: "Tom est américain." } },
    { id: "en.spain", en: "Spain", fr: "l'Espagne", exemple: { en: "Madrid is in Spain.", fr: "Madrid est en Espagne." } },
    { id: "en.spanish", en: "Spanish", fr: "espagnol / espagnole", exemple: { en: "Maria is Spanish.", fr: "Maria est espagnole." } },
    { id: "en.germany", en: "Germany", fr: "l'Allemagne", exemple: { en: "Berlin is in Germany.", fr: "Berlin est en Allemagne." } },
    { id: "en.german", en: "German", fr: "allemand / allemande", exemple: { en: "He's German.", fr: "Il est allemand." } },
    { id: "en.italy", en: "Italy", fr: "l'Italie", exemple: { en: "Rome is in Italy.", fr: "Rome est en Italie." } },
    { id: "en.italian", en: "Italian", fr: "italien / italienne", exemple: { en: "She's Italian.", fr: "Elle est italienne." } },
    { id: "en.in", en: "in", fr: "dans / en / à", exemple: { en: "I'm in London.", fr: "Je suis à Londres." } },
  ],
  grammaire: `## Pays et nationalités
| Pays | Nationalité / langue |
|---|---|
| *France* | *French* |
| *England* | *English* |
| *the UK* | *British* |
| *the USA* | *American* |
| *Spain* | *Spanish* |
| *Germany* | *German* |
| *Italy* | *Italian* |

## Toujours une majuscule
En anglais, les nationalités et les langues prennent **toujours** une majuscule :
- *I'm **F**rench.* — Je suis français.
- *She speaks **E**nglish.* — Elle parle anglais.

## Pas d'article devant la plupart des pays
- *I'm from France.* — Je viens **de la** France / de France. (pas de *the*)
- Exception : les noms composés ou au pluriel : ***the** UK*, ***the** USA*.

## Nationalité : pas d'article non plus
- *He's German.* — Il est allemand. (pas *a German* dans ce sens)

## in (dans, en, à)
- *I'm **in** London.* — Je suis **à** Londres.
- *Rome is **in** Italy.* — Rome est **en** Italie.`,
  exercices: [
    { type: "paires", paires: [["Spain", "Spanish"], ["Germany", "German"], ["Italy", "Italian"], ["the USA", "American"], ["France", "French"]] },
    { type: "qcm", question: "England", options: ["l'Angleterre", "l'Allemagne", "l'Irlande"], reponse: "l'Angleterre" },
    { type: "traduction", sens: "fr-en", question: "Je suis français.", reponses: ["I'm French. / I am French."], explication: "Les nationalités prennent toujours une majuscule en anglais." },
    { type: "trous", question: "Berlin is in ___.", indice: "l'Allemagne", reponses: ["Germany"] },
    { type: "trous", question: "Maria is from Spain. She's ___.", indice: "espagnole", reponses: ["Spanish"] },
    { type: "ecoute", audio: "He's from the UK.", traduction: "Il vient du Royaume-Uni.", options: ["He's from the UK.", "He's from the USA.", "She's from the UK."], reponse: "He's from the UK." },
    { type: "traduction", sens: "fr-en", question: "Nous venons des États-Unis.", reponses: ["We're from the USA. / We are from the USA."] },
    { type: "ordre", question: "Elle n'est pas italienne.", mots: ["She", "isn't", "Italian."], reponses: ["She isn't Italian."] },
    { type: "qcm", consigne: "Quelle phrase est correcte ?", question: "« Je viens de France. »", options: ["I'm from France.", "I'm from the France.", "I'm of France."], reponse: "I'm from France." },
    { type: "traduction", sens: "en-fr", question: "Are you British?", reponses: ["Tu es britannique ? / Vous êtes britannique ? / Es-tu britannique ? / Êtes-vous britannique ?"] },
    { type: "dictee", audio: "I'm in London.", traduction: "Je suis à Londres.", reponses: ["I'm in London. / I am in London."] },
    { type: "traduction", sens: "fr-en", question: "Rome est en Italie.", reponses: ["Rome is in Italy."] },
    { type: "dictee", audio: "Tom is American.", traduction: "Tom est américain.", reponses: ["Tom is American."] },
    { type: "traduction", sens: "fr-en", question: "D'où viens-tu ? — Je viens d'Angleterre. Je suis anglaise.", reponses: ["Where are you from? I'm from England. I'm English. / Where are you from? I am from England. I am English."] },
  ],
});

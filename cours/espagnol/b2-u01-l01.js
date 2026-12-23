Cours.lecon("espagnol", {
  id: "b2-u01-l01",
  titre: "Si tuviera… : le subjonctif imparfait",
  objectifs: ["Former le subjonctif imparfait", "Imaginer l'irréel", "Exprimer un souhait"],
  vocabulaire: [
    { id: "es.si-tuviera", en: "si tuviera", fr: "si j'avais", exemple: { en: "Si tuviera dinero, viajaría más.", fr: "Si j'avais de l'argent, je voyagerais plus." } },
    { id: "es.si-pudiera", en: "si pudiera", fr: "si je pouvais", exemple: { en: "Si pudiera, me quedaría aquí.", fr: "Si je pouvais, je resterais ici." } },
    { id: "es.como-si", en: "como si", fr: "comme si", exemple: { en: "Habla como si fuera rico.", fr: "Il parle comme s'il était riche." } },
    { id: "es.ojala-pudiera", en: "ojalá pudiera", fr: "si seulement je pouvais", exemple: { en: "Ojalá pudiera ayudarte.", fr: "Si seulement je pouvais t'aider." } },
    { id: "es.si-fuera", en: "si fuera", fr: "si j'étais", exemple: { en: "Si fuera tú, aceptaría.", fr: "Si j'étais toi, j'accepterais." } },
    { id: "es.la-loteria", en: "la lotería", fr: "la loterie", exemple: { en: "Si ganara la lotería, dejaría el trabajo.", fr: "Si je gagnais au loto, je quitterais mon travail." } },
  ],
  grammaire: `## La recette
On part de **ellos** à l'indefinido, on remplace *-ron* par *-ra* :
| Verbe | ellos | Subjonctif imparfait |
|---|---|---|
| hablar | *hablaron* | *hablara* |
| tener | *tuvieron* | *tuviera* |
| ser, ir | *fueron* | *fuera* |
| decir | *dijeron* | *dijera* |

## Toutes les personnes
*tuviera, tuvieras, tuviera, tuv**ié**ramos, tuvierais, tuvieran*. Il existe une variante en *-se* : *hablase, tuviese*.

## Si + subjonctif imparfait, conditionnel
*Si **tuviera** tiempo, **iría**.* Le français dit « si j'**avais** » ; l'espagnol exige le **subjonctif**.

## Deux autres emplois
- ***como si*** : *como si no **pasara** nada* — comme si de rien n'était
- ***ojalá*** : *¡Ojalá **fuera** verdad!* — Si seulement c'était vrai !`,
  exercices: [
    { type: "trous", question: "Si ___ (tener, yo) dinero, viajaría.", indice: "avais", reponses: ["tuviera / tuviese"] },
    { type: "paires", paires: [["si tuviera", "si j'avais"], ["si pudiera", "si je pouvais"], ["como si", "comme si"], ["ojalá pudiera", "si seulement je pouvais"], ["si fuera", "si j'étais"]] },
    { type: "trous", question: "Habla como si ___ (ser) rico.", indice: "était", reponses: ["fuera / fuese"] },
    { type: "ordre", question: "Si j'avais de l'argent, je voyagerais plus.", mots: ["Si", "tuviera", "dinero,", "viajaría", "más."], reponses: ["Si tuviera dinero, viajaría más."] },
    { type: "traduction", sens: "fr-en", question: "Si je pouvais, je resterais.", reponses: ["Si pudiera, me quedaría. / Me quedaría si pudiera. / Si pudiese, me quedaría."] },
    { type: "dictee", audio: "Si pudiera, me quedaría aquí.", traduction: "Si je pouvais, je resterais ici.", reponses: ["Si pudiera, me quedaría aquí."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle phrase est correcte ?", options: ["Si fuera rico, viajaría.", "Si era rico, viajaría.", "Si sería rico, viajaría."], reponse: "Si fuera rico, viajaría." },
    { type: "ecoute", audio: "Habla como si fuera rico.", traduction: "Il parle comme s'il était riche.", options: ["Habla como si fuera rico.", "Ojalá pudiera ayudarte.", "Si fuera tú, aceptaría."], reponse: "Habla como si fuera rico." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "subjonctif imparfait de « decir » (yo)", options: ["dijera", "deciera", "dicera"], reponse: "dijera" },
    { type: "ordre", question: "Si je gagnais au loto, je quitterais mon travail.", mots: ["Si", "ganara", "la", "lotería,", "dejaría", "el", "trabajo."], reponses: ["Si ganara la lotería, dejaría el trabajo."] },
    { type: "dictee", audio: "Si fuera tú, aceptaría.", traduction: "Si j'étais toi, j'accepterais.", reponses: ["Si fuera tú, aceptaría."] },
  ],
});

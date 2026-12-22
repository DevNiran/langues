Cours.lecon("espagnol", {
  id: "b2-u01-l01",
  titre: "Si tuviera…",
  objectifs: ["Former le subjonctif imparfait", "Imaginer l'irréel", "Exprimer un regret"],
  vocabulaire: [
    { id: "es.si-tuviera", en: "si tuviera", fr: "si j'avais", exemple: { en: "Si tuviera dinero, viajaría más.", fr: "Si j'avais de l'argent, je voyagerais plus." } },
    { id: "es.si-pudiera", en: "si pudiera", fr: "si je pouvais", exemple: { en: "Si pudiera, me quedaría aquí.", fr: "Si je pouvais, je resterais ici." } },
    { id: "es.habria", en: "habría", fr: "aurais / aurait", exemple: { en: "Habría sido mejor esperar.", fr: "Il aurait mieux valu attendre." } },
    { id: "es.como-si", en: "como si", fr: "comme si", exemple: { en: "Habla como si fuera rico.", fr: "Il parle comme s'il était riche." } },
    { id: "es.ojala-pudiera", en: "ojalá pudiera", fr: "si seulement je pouvais", exemple: { en: "Ojalá pudiera ayudarte.", fr: "Si seulement je pouvais t'aider." } },
    { id: "es.arrepentirse-de", en: "arrepentirse de", fr: "regretter", exemple: { en: "Me arrepiento de lo que dije.", fr: "Je regrette ce que j'ai dit." } },
  ],
  grammaire: `## La recette
On part de **ellos** à l'indefinido, on remplace *-ron* par *-ra* :
| Verbe | ellos | Subjonctif imparfait |
|---|---|---|
| hablar | *hablaron* | *hablara* |
| tener | *tuvieron* | *tuviera* |
| ser, ir | *fueron* | *fuera* |
| decir | *dijeron* | *dijera* |

Il existe une variante en *-se* : *hablase, tuviese*.

## Si + subjonctif imparfait, conditionnel
*Si **tuviera** tiempo, **iría**.* Le français dit « si j'**avais** » ; l'espagnol exige le **subjonctif**.

## Le conditionnel passé
*habría, habrías, habría…* + participe : *Yo no lo **habría hecho**.*`,
  exercices: [
    { type: "trous", question: "Si ___ (tener, yo) dinero, viajaría.", indice: "avais", reponses: ["tuviera / tuviese"] },
    { type: "paires", paires: [["si tuviera", "si j'avais"], ["si pudiera", "si je pouvais"], ["habría", "aurais / aurait"], ["como si", "comme si"], ["ojalá pudiera", "si seulement je pouvais"]] },
    { type: "trous", question: "Habla como si ___ (ser) rico.", indice: "était", reponses: ["fuera / fuese"] },
    { type: "ordre", question: "Si j'avais de l'argent, je voyagerais plus.", mots: ["Si", "tuviera", "dinero,", "viajaría", "más."], reponses: ["Si tuviera dinero, viajaría más."] },
    { type: "traduction", sens: "fr-en", question: "Si je pouvais, je resterais.", reponses: ["Si pudiera, me quedaría. / Me quedaría si pudiera. / Si pudiese, me quedaría."] },
    { type: "dictee", audio: "Si pudiera, me quedaría aquí.", traduction: "Si je pouvais, je resterais ici.", reponses: ["Si pudiera, me quedaría aquí."] },
    { type: "traduction", sens: "fr-en", question: "Je ne l'aurais pas fait.", reponses: ["No lo habría hecho. / Yo no lo habría hecho. / No lo hubiera hecho."] },
    { type: "ecoute", audio: "Habría sido mejor esperar.", traduction: "Il aurait mieux valu attendre.", options: ["Habría sido mejor esperar.", "Habla como si fuera rico.", "Ojalá pudiera ayudarte."], reponse: "Habría sido mejor esperar." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle phrase est correcte ?", options: ["Si fuera rico, viajaría.", "Si era rico, viajaría.", "Si sería rico, viajaría."], reponse: "Si fuera rico, viajaría." },
    { type: "ordre", question: "Je regrette ce que j'ai dit.", mots: ["Me", "arrepiento", "de", "lo", "que", "dije."], reponses: ["Me arrepiento de lo que dije."] },
    { type: "dictee", audio: "Ojalá pudiera ayudarte.", traduction: "Si seulement je pouvais t'aider.", reponses: ["Ojalá pudiera ayudarte."] },
  ],
});

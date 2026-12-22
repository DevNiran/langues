Cours.lecon("espagnol", {
  id: "b1-u01-l01",
  titre: "Le subjonctif présent",
  objectifs: ["Former le subjonctif présent", "Savoir ce qui le déclenche", "Exprimer un souhait"],
  vocabulaire: [
    { id: "es.quiero-que", en: "quiero que", fr: "je veux que", exemple: { en: "Quiero que vengas conmigo.", fr: "Je veux que tu viennes avec moi." } },
    { id: "es.ojala", en: "ojalá", fr: "pourvu que / si seulement", exemple: { en: "Ojalá haga sol mañana.", fr: "Pourvu qu'il fasse beau demain." } },
    { id: "es.para-que", en: "para que", fr: "pour que", exemple: { en: "Te lo digo para que lo sepas.", fr: "Je te le dis pour que tu le saches." } },
    { id: "es.es-importante-que", en: "es importante que", fr: "il est important que", exemple: { en: "Es importante que descanses.", fr: "Il est important que tu te reposes." } },
    { id: "es.cuando-llegue", en: "cuando llegue", fr: "quand j'arriverai", exemple: { en: "Te llamaré cuando llegue.", fr: "Je t'appellerai quand j'arriverai." } },
    { id: "es.espero-que", en: "espero que", fr: "j'espère que", note: "Subjonctif, contrairement au français.", exemple: { en: "Espero que estés bien.", fr: "J'espère que tu vas bien." } },
  ],
  grammaire: `## On inverse la voyelle
| -ar → e | -er, -ir → a |
|---|---|
| *hable, hables, hable* | *coma, comas, coma* |
| *hablemos, habléis, hablen* | *comamos, comáis, coman* |

Le radical vient de **yo** : *tengo → **teng**a*, *hago → **hag**a*, *digo → **dig**a*

Irréguliers : *ser → sea*, *ir → vaya*, *estar → esté*, *saber → sepa*, *haber → haya*

## Ce qui le déclenche
Volonté, émotion, nécessité, but : *quiero que, me alegra que, es necesario que, para que*

## Le piège : cuando + avenir
*Cuando **llegue**, te llamo.* Le français met le futur, l'espagnol le **subjonctif**.`,
  exercices: [
    { type: "trous", question: "Quiero que tú ___ (venir).", indice: "viennes", reponses: ["vengas"] },
    { type: "paires", paires: [["quiero que", "je veux que"], ["ojalá", "pourvu que / si seulement"], ["para que", "pour que"], ["es importante que", "il est important que"], ["cuando llegue", "quand j'arriverai"]] },
    { type: "trous", question: "Ojalá ___ (hacer) sol.", indice: "fasse", reponses: ["haga"] },
    { type: "ordre", question: "Je veux que tu viennes avec moi.", mots: ["Quiero", "que", "vengas", "conmigo."], reponses: ["Quiero que vengas conmigo."] },
    { type: "trous", question: "Te llamaré cuando ___ (llegar, yo).", indice: "arriverai", reponses: ["llegue"] },
    { type: "dictee", audio: "Ojalá haga sol mañana.", traduction: "Pourvu qu'il fasse beau demain.", reponses: ["Ojalá haga sol mañana."] },
    { type: "traduction", sens: "fr-en", question: "J'espère que tu vas bien.", reponses: ["Espero que estés bien."] },
    { type: "ecoute", audio: "Te lo digo para que lo sepas.", traduction: "Je te le dis pour que tu le saches.", options: ["Te lo digo para que lo sepas.", "Es importante que descanses.", "Te llamaré cuando llegue."], reponse: "Te lo digo para que lo sepas." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Es importante que… »", options: ["estudies", "estudias", "estudiarás"], reponse: "estudies" },
    { type: "ordre", question: "J'espère que tu vas bien.", mots: ["Espero", "que", "estés", "bien."], reponses: ["Espero que estés bien."] },
    { type: "dictee", audio: "Te llamaré cuando llegue.", traduction: "Je t'appellerai quand j'arriverai.", reponses: ["Te llamaré cuando llegue."] },
  ],
});

Cours.lecon("espagnol", {
  id: "b1-u08-l01",
  titre: "Il a dit que…",
  objectifs: ["Rapporter une affirmation", "Rapporter une question", "Rapporter un ordre"],
  vocabulaire: [
    { id: "es.dice-que", en: "dice que", fr: "il dit que", exemple: { en: "Dice que está cansado.", fr: "Il dit qu'il est fatigué." } },
    { id: "es.dijo-que", en: "dijo que", fr: "il a dit que", exemple: { en: "Dijo que estaba enfermo.", fr: "Il a dit qu'il était malade." } },
    { id: "es.preguntar-si", en: "preguntar si", fr: "demander si", exemple: { en: "Me preguntó si tenía hambre.", fr: "Il m'a demandé si j'avais faim." } },
    { id: "es.pedir-que", en: "pedir que", fr: "demander de", exemple: { en: "Me pidió que esperara.", fr: "Il m'a demandé d'attendre." } },
    { id: "es.contestar", en: "contestar", fr: "répondre", exemple: { en: "Contestó que no podía.", fr: "Il a répondu qu'il ne pouvait pas." } },
    { id: "es.al-dia-siguiente", en: "al día siguiente", fr: "le lendemain", exemple: { en: "Dijo que volvería al día siguiente.", fr: "Il a dit qu'il reviendrait le lendemain." } },
  ],
  grammaire: `## Au passé, tout recule
| Paroles | Rapportées |
|---|---|
| *« **Estoy** cansado »* | *Dijo que **estaba** cansado.* |
| *« **Iré** »* | *Dijo que **iría**.* |
| *« **He comido** »* | *Dijo que **había comido**.* |

C'est le même système qu'en français.

## Questions
*« ¿Dónde vives? »* → *Me preguntó **dónde vivía**.* — *« ¿Vienes? »* → *Me preguntó **si** venía.*

## Ordres : que + subjonctif
- *Dice que **vengas**.* — Il dit que tu viennes, de venir.
- *Dijo que **vinieras**.* (subjonctif imparfait)`,
  exercices: [
    { type: "trous", question: "Dijo que ___ (estar) cansado. (« Estoy cansado »)", indice: "était", reponses: ["estaba"] },
    { type: "paires", paires: [["dice que", "il dit que"], ["dijo que", "il a dit que"], ["preguntar si", "demander si"], ["pedir que", "demander de"], ["contestar", "répondre"]] },
    { type: "trous", question: "Me preguntó ___ tenía hambre.", indice: "si", reponses: ["si"] },
    { type: "ordre", question: "Il dit qu'il est fatigué.", mots: ["Dice", "que", "está", "cansado."], reponses: ["Dice que está cansado."] },
    { type: "traduction", sens: "fr-en", question: "Il a dit qu'il viendrait.", reponses: ["Dijo que vendría."] },
    { type: "dictee", audio: "Dijo que estaba enfermo.", traduction: "Il a dit qu'il était malade.", reponses: ["Dijo que estaba enfermo."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Dis-lui de venir. »", options: ["Dile que venga.", "Dile que viene.", "Dile de venir."], reponse: "Dile que venga." },
    { type: "ecoute", audio: "Me preguntó si tenía hambre.", traduction: "Il m'a demandé si j'avais faim.", options: ["Me preguntó si tenía hambre.", "Me pidió que esperara.", "Contestó que no podía."], reponse: "Me preguntó si tenía hambre." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Me preguntó dónde vivía » : la question était", options: ["¿Dónde vives?", "¿Dónde viviste?", "¿Vives aquí?"], reponse: "¿Dónde vives?" },
    { type: "ordre", question: "Il a dit qu'il reviendrait le lendemain.", mots: ["Dijo", "que", "volvería", "al", "día", "siguiente."], reponses: ["Dijo que volvería al día siguiente."] },
    { type: "dictee", audio: "Contestó que no podía.", traduction: "Il a répondu qu'il ne pouvait pas.", reponses: ["Contestó que no podía."] },
  ],
});

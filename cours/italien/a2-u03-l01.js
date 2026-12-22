Cours.lecon("italien", {
  id: "a2-u03-l01",
  titre: "Andrò, farò",
  objectifs: ["Former le futur", "Retenir les futurs contractés", "Faire une supposition"],
  vocabulaire: [
    { id: "it.andro", en: "andrò", fr: "j'irai", exemple: { en: "Domani andrò al mare.", fr: "Demain, j'irai à la mer." } },
    { id: "it.faro", en: "farò", fr: "je ferai", exemple: { en: "Lo farò più tardi.", fr: "Je le ferai plus tard." } },
    { id: "it.saremo", en: "saremo", fr: "nous serons", exemple: { en: "Saremo a casa alle otto.", fr: "Nous serons à la maison à huit heures." } },
    { id: "it.se", en: "se", fr: "si", exemple: { en: "Se piove, resteremo qui.", fr: "S'il pleut, nous resterons ici." } },
    { id: "it.fra-poco", en: "fra poco", fr: "bientôt", exemple: { en: "Fra poco arriverà Paolo.", fr: "Paolo arrivera bientôt." } },
    { id: "it.sara", en: "sarà", fr: "il sera / c'est sans doute", exemple: { en: "Sarà stanco.", fr: "Il doit être fatigué." } },
  ],
  grammaire: `## Le futur
| | parlare | prendere | dormire |
|---|---|---|---|
| io | *parl**erò*** | *prend**erò*** | *dorm**irò*** |
| tu | *parl**erai*** | *prend**erai*** | *dorm**irai*** |
| lui, lei | *parl**erà*** | *prend**erà*** | *dorm**irà*** |
| noi | *parl**eremo*** | *prend**eremo*** | *dorm**iremo*** |
| voi | *parl**erete*** | *prend**erete*** | *dorm**irete*** |
| loro | *parl**eranno*** | *prend**eranno*** | *dorm**iranno*** |

Les verbes en **-are** passent à **e** : *parl**e**rò*.

## Contractés
*essere → sarò, avere → avrò, andare → andrò, potere → potrò, dovere → dovrò, vedere → vedrò, venire → verrò, volere → vorrò, fare → farò*

## Supposer
*Che ore sono? — **Saranno** le dieci.*`,
  exercices: [
    { type: "trous", question: "Domani io ___ (andare) a Pisa.", indice: "irai", reponses: ["andrò"] },
    { type: "paires", paires: [["andrò", "j'irai"], ["farò", "je ferai"], ["saremo", "nous serons"], ["se", "si"], ["fra poco", "bientôt"]] },
    { type: "trous", question: "Noi ___ (parlare) con lui.", indice: "parlerons", reponses: ["parleremo"] },
    { type: "ordre", question: "Demain, j'irai à la mer.", mots: ["Domani", "andrò", "al", "mare."], reponses: ["Domani andrò al mare."] },
    { type: "traduction", sens: "fr-en", question: "Je le ferai demain.", reponses: ["Lo farò domani. / Domani lo farò."] },
    { type: "dictee", audio: "Lo farò più tardi.", traduction: "Je le ferai plus tard.", reponses: ["Lo farò più tardi."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "futur de « venire » (io)", options: ["verrò", "venirò", "vengerò"], reponse: "verrò" },
    { type: "ecoute", audio: "Saremo a casa alle otto.", traduction: "Nous serons à la maison à huit heures.", options: ["Saremo a casa alle otto.", "Se piove, resteremo qui.", "Fra poco arriverà Paolo."], reponse: "Saremo a casa alle otto." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Sarà stanco. »", options: ["Il doit être fatigué.", "Il était fatigué.", "Soyez fatigué."], reponse: "Il doit être fatigué." },
    { type: "ordre", question: "Paolo arrivera bientôt.", mots: ["Fra", "poco", "arriverà", "Paolo."], reponses: ["Fra poco arriverà Paolo."] },
    { type: "dictee", audio: "Se piove, resteremo qui.", traduction: "S'il pleut, nous resterons ici.", reponses: ["Se piove, resteremo qui."] },
  ],
});

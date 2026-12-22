Cours.lecon("espagnol", {
  id: "a2-u07-l01",
  titre: "Iré, haré",
  objectifs: ["Former le futur simple", "Retenir les irréguliers", "Faire une supposition"],
  vocabulaire: [
    { id: "es.ire", en: "iré", fr: "j'irai", exemple: { en: "Mañana iré al dentista.", fr: "Demain, j'irai chez le dentiste." } },
    { id: "es.hare", en: "haré", fr: "je ferai", exemple: { en: "Lo haré más tarde.", fr: "Je le ferai plus tard." } },
    { id: "es.tendras", en: "tendrás", fr: "tu auras", exemple: { en: "Tendrás noticias pronto.", fr: "Tu auras des nouvelles bientôt." } },
    { id: "es.sera", en: "será", fr: "il sera", exemple: { en: "Todo será diferente.", fr: "Tout sera différent." } },
    { id: "es.si-llueve", en: "si llueve", fr: "s'il pleut", exemple: { en: "Si llueve, no saldremos.", fr: "S'il pleut, nous ne sortirons pas." } },
    { id: "es.quizas", en: "quizás", fr: "peut-être", exemple: { en: "Quizás iremos en verano.", fr: "Nous irons peut-être en été." } },
  ],
  grammaire: `## Infinitif + terminaisons
*hablar**é**, hablar**ás**, hablar**á**, hablar**emos**, hablar**éis**, hablar**án*** : les mêmes pour tous les verbes.

## Radicaux irréguliers
| Verbe | Futur |
|---|---|
| tener | *tendré* |
| venir | *vendré* |
| poder | *podré* |
| hacer | *haré* |
| decir | *diré* |
| salir | *saldré* |
| querer | *querré* |

## Si + présent, futur
*Si **tengo** tiempo, **iré**.* — comme en français.

## Supposer
*¿Qué hora es? — **Serán** las diez.* — Il doit être dix heures.`,
  exercices: [
    { type: "trous", question: "Mañana yo ___ (hablar) con él.", indice: "parlerai", reponses: ["hablaré"] },
    { type: "paires", paires: [["iré", "j'irai"], ["haré", "je ferai"], ["tendrás", "tu auras"], ["será", "il sera"], ["si llueve", "s'il pleut"]] },
    { type: "trous", question: "Ellos ___ (tener) hambre.", indice: "auront", reponses: ["tendrán"] },
    { type: "ordre", question: "Demain, j'irai chez le dentiste.", mots: ["Mañana", "iré", "al", "dentista."], reponses: ["Mañana iré al dentista."] },
    { type: "traduction", sens: "fr-en", question: "Je le ferai demain.", reponses: ["Lo haré mañana. / Mañana lo haré."] },
    { type: "dictee", audio: "Lo haré más tarde.", traduction: "Je le ferai plus tard.", reponses: ["Lo haré más tarde."] },
    { type: "traduction", sens: "fr-en", question: "Si j'ai le temps, j'irai.", reponses: ["Si tengo tiempo, iré. / Iré si tengo tiempo."] },
    { type: "ecoute", audio: "Tendrás noticias pronto.", traduction: "Tu auras des nouvelles bientôt.", options: ["Tendrás noticias pronto.", "Todo será diferente.", "Si llueve, no saldremos."], reponse: "Tendrás noticias pronto." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Serán las diez. »", options: ["Il doit être dix heures.", "Il était dix heures.", "Il ne sera pas dix heures."], reponse: "Il doit être dix heures." },
    { type: "ordre", question: "Nous irons peut-être en été.", mots: ["Quizás", "iremos", "en", "verano."], reponses: ["Quizás iremos en verano."] },
    { type: "dictee", audio: "Si llueve, no saldremos.", traduction: "S'il pleut, nous ne sortirons pas.", reponses: ["Si llueve, no saldremos."] },
  ],
});

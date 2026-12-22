Cours.lecon("anglais", {
  id: "a1-u05-l03",
  titre: "Questions et négation : do / does",
  objectifs: ["Poser une question avec do / does", "Dire non avec don't / doesn't", "Répondre court"],
  vocabulaire: [
    { id: "en.do-you", en: "do you…?", fr: "est-ce que tu… ?", exemple: { en: "Do you like coffee?", fr: "Est-ce que tu aimes le café ?" } },
    { id: "en.does-he", en: "does he…?", fr: "est-ce qu'il… ?", exemple: { en: "Does he live in Paris?", fr: "Est-ce qu'il habite à Paris ?" } },
    { id: "en.don-t", en: "don't", fr: "ne… pas (I, you, we, they)", exemple: { en: "I don't know.", fr: "Je ne sais pas." } },
    { id: "en.doesn-t", en: "doesn't", fr: "ne… pas (he, she, it)", exemple: { en: "She doesn't eat meat.", fr: "Elle ne mange pas de viande." } },
    { id: "en.know", en: "know", fr: "savoir / connaître", exemple: { en: "I know your brother.", fr: "Je connais ton frère." } },
    { id: "en.understand", en: "understand", fr: "comprendre", exemple: { en: "I don't understand this word.", fr: "Je ne comprends pas ce mot." } },
    { id: "en.meat", en: "meat", fr: "viande", exemple: { en: "They don't eat meat.", fr: "Ils ne mangent pas de viande." } },
    { id: "en.need", en: "need", fr: "avoir besoin de", note: "Pas de « of » : need help.", exemple: { en: "Do you need help?", fr: "As-tu besoin d'aide ?" } },
  ],
  grammaire: `## La question : do / does + sujet + verbe
| | Question | Réponses courtes |
|---|---|---|
| I, you, we, they | *Do you work?* | *Yes, I do.* / *No, I don't.* |
| he, she, it | *Does she work?* | *Yes, she does.* / *No, she doesn't.* |

## La négation : don't / doesn't + verbe
- *I don't work on Sunday.* — Je ne travaille pas le dimanche.
- *He doesn't work on Sunday.* — Il ne travaille pas le dimanche.

## Le -s ne se met qu'une fois
Il est déjà dans **does** : on dit *She doesn't eat*, jamais « doesn't eats ».

## Avec to be : pas de do
*Are you tired?*, *I'm not tired.*`,
  exercices: [
    { type: "trous", question: "___ you like coffee?", indice: "question, avec you", reponses: ["Do"] },
    { type: "paires", paires: [["do you…?", "est-ce que tu… ?"], ["does he…?", "est-ce qu'il… ?"], ["don't", "ne… pas (I, you, we, they)"], ["doesn't", "ne… pas (he, she, it)"], ["know", "savoir / connaître"]] },
    { type: "trous", question: "She ___ eat meat.", indice: "négation", reponses: ["doesn't / does not"] },
    { type: "ordre", question: "Est-ce que tu aimes le café ?", mots: ["Do", "you", "like", "coffee?"], reponses: ["Do you like coffee?"] },
    { type: "trous", question: "___ he live here?", indice: "question, avec he", reponses: ["Does"] },
    { type: "dictee", audio: "Does he live in Paris?", traduction: "Est-ce qu'il habite à Paris ?", reponses: ["Does he live in Paris?"] },
    { type: "traduction", sens: "fr-en", question: "Je ne comprends pas.", reponses: ["I don't understand. / I do not understand."] },
    { type: "ecoute", audio: "She doesn't eat meat.", traduction: "Elle ne mange pas de viande.", options: ["She doesn't eat meat.", "I know your brother.", "I don't understand this word."], reponse: "She doesn't eat meat." },
    { type: "traduction", sens: "fr-en", question: "Est-ce que tu parles français ?", reponses: ["Do you speak French?"] },
    { type: "ordre", question: "As-tu besoin d'aide ?", mots: ["Do", "you", "need", "help?"], reponses: ["Do you need help?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il ne travaille pas. »", options: ["He doesn't work.", "He doesn't works.", "He don't work."], reponse: "He doesn't work.", explication: "Le -s est déjà dans doesn't." },
    { type: "dictee", audio: "They don't eat meat.", traduction: "Ils ne mangent pas de viande.", reponses: ["They don't eat meat. / They do not eat meat."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Does she live in London?", options: ["Yes, she does.", "Yes, she lives.", "Yes, she is."], reponse: "Yes, she does.", explication: "On répond avec le même auxiliaire : does." },
  ],
});

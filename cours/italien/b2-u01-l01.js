Cours.lecon("italien", {
  id: "b2-u01-l01",
  titre: "Se avessi…",
  objectifs: ["Former le subjonctif imparfait", "Former le conditionnel passé", "Exprimer un regret"],
  vocabulaire: [
    { id: "it.se-avessi", en: "se avessi", fr: "si j'avais", exemple: { en: "Se avessi tempo, verrei.", fr: "Si j'avais le temps, je viendrais." } },
    { id: "it.se-fossi", en: "se fossi", fr: "si j'étais", exemple: { en: "Se fossi in te, accetterei.", fr: "Si j'étais toi, j'accepterais." } },
    { id: "it.avrei-voluto", en: "avrei voluto", fr: "j'aurais voulu", exemple: { en: "Avrei voluto vederti.", fr: "J'aurais voulu te voir." } },
    { id: "it.sarei-andato", en: "sarei andato", fr: "je serais allé", exemple: { en: "Sarei andato volentieri.", fr: "J'y serais allé volontiers." } },
    { id: "it.come-se", en: "come se", fr: "comme si", exemple: { en: "Parla come se sapesse tutto.", fr: "Il parle comme s'il savait tout." } },
    { id: "it.magari-potessi", en: "magari potessi", fr: "si seulement je pouvais", exemple: { en: "Magari potessi venire!", fr: "Si seulement je pouvais venir !" } },
  ],
  grammaire: `## Le subjonctif imparfait
| | parlare | avere | dormire |
|---|---|---|---|
| io, tu | *parl**assi*** | *av**essi*** | *dorm**issi*** |
| lui, lei | *parl**asse*** | *av**esse*** | *dorm**isse*** |
| noi | *parl**assimo*** | *av**essimo*** | *dorm**issimo*** |
| voi | *parl**aste*** | *av**este*** | *dorm**iste*** |
| loro | *parl**assero*** | *av**essero*** | *dorm**issero*** |

Irréguliers : *essere → fossi, fare → facessi, dire → dicessi, stare → stessi, dare → dessi*

## Se + subjonctif imparfait
Le français dit « si j'**avais** » (indicatif). L'italien : *se **avessi*** (subjonctif).

## Conditionnel passé
*avrei mangiato*, *sarei andato, -a*`,
  exercices: [
    { type: "trous", question: "Se io ___ (avere) tempo, verrei.", indice: "avais", reponses: ["avessi"] },
    { type: "paires", paires: [["se avessi", "si j'avais"], ["se fossi", "si j'étais"], ["avrei voluto", "j'aurais voulu"], ["sarei andato", "je serais allé"], ["come se", "comme si"]] },
    { type: "trous", question: "Se ___ (essere, io) ricco, viaggerei.", indice: "étais", reponses: ["fossi"] },
    { type: "ordre", question: "Si j'avais le temps, je viendrais.", mots: ["Se", "avessi", "tempo,", "verrei."], reponses: ["Se avessi tempo, verrei."] },
    { type: "trous", question: "___ voluto vederti.", indice: "j'aurais", reponses: ["Avrei"] },
    { type: "dictee", audio: "Se fossi in te, accetterei.", traduction: "Si j'étais toi, j'accepterais.", reponses: ["Se fossi in te, accetterei."] },
    { type: "traduction", sens: "fr-en", question: "Si j'étais toi, je partirais.", reponses: ["Se fossi in te, partirei. / Se io fossi in te, partirei."] },
    { type: "ecoute", audio: "Avrei voluto vederti.", traduction: "J'aurais voulu te voir.", options: ["Avrei voluto vederti.", "Sarei andato volentieri.", "Parla come se sapesse tutto."], reponse: "Avrei voluto vederti." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« comme s'il savait »", options: ["come se sapesse", "come se sapeva", "come se saprebbe"], reponse: "come se sapesse" },
    { type: "ordre", question: "Si seulement je pouvais venir !", mots: ["Magari", "potessi", "venire!"], reponses: ["Magari potessi venire!"] },
    { type: "dictee", audio: "Parla come se sapesse tutto.", traduction: "Il parle comme s'il savait tout.", reponses: ["Parla come se sapesse tutto."] },
  ],
});

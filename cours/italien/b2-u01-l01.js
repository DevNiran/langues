Cours.lecon("italien", {
  id: "b2-u01-l01",
  titre: "Se avessi… : le subjonctif imparfait",
  objectifs: ["Former le subjonctif imparfait", "L'employer après se", "Exprimer un souhait avec magari"],
  vocabulaire: [
    { id: "it.se-avessi", en: "se avessi", fr: "si j'avais", exemple: { en: "Se avessi tempo, verrei.", fr: "Si j'avais le temps, je viendrais." } },
    { id: "it.se-fossi", en: "se fossi", fr: "si j'étais", exemple: { en: "Se fossi in te, accetterei.", fr: "Si j'étais toi, j'accepterais." } },
    { id: "it.come-se", en: "come se", fr: "comme si", exemple: { en: "Parla come se sapesse tutto.", fr: "Il parle comme s'il savait tout." } },
    { id: "it.magari-potessi", en: "magari potessi", fr: "si seulement je pouvais", exemple: { en: "Magari potessi venire!", fr: "Si seulement je pouvais venir !" } },
    { id: "it.se-facesse", en: "se facesse", fr: "s'il faisait", exemple: { en: "Se facesse bello, usciremmo.", fr: "S'il faisait beau, nous sortirions." } },
    { id: "it.vincere", en: "vincere", fr: "gagner", exemple: { en: "Se vincessi, comprerei una barca.", fr: "Si je gagnais, j'achèterais un bateau." } },
  ],
  grammaire: `## Les formes
| | parlare | avere | dormire |
|---|---|---|---|
| io, tu | *parl**assi*** | *av**essi*** | *dorm**issi*** |
| lui, lei | *parl**asse*** | *av**esse*** | *dorm**isse*** |
| noi | *parl**assimo*** | *av**essimo*** | *dorm**issimo*** |
| voi | *parl**aste*** | *av**este*** | *dorm**iste*** |
| loro | *parl**assero*** | *av**essero*** | *dorm**issero*** |

Irréguliers : *essere → fossi, fare → facessi, dire → dicessi, stare → stessi, dare → dessi*

## Se + subjonctif imparfait
Le français dit « si j'**avais** » (indicatif). L'italien : *se **avessi*** (subjonctif). L'autre moitié est au conditionnel : *Se avessi tempo, **verrei**.*

## Souhaiter
***Magari** fosse vero!* — Si seulement c'était vrai ! ***Come se** niente fosse* — comme si de rien n'était.`,
  exercices: [
    { type: "trous", question: "Se io ___ (avere) tempo, verrei.", indice: "avais", reponses: ["avessi"] },
    { type: "paires", paires: [["se avessi", "si j'avais"], ["se fossi", "si j'étais"], ["come se", "comme si"], ["magari potessi", "si seulement je pouvais"], ["se facesse", "s'il faisait"]] },
    { type: "trous", question: "Se ___ (essere, io) ricco, viaggerei.", indice: "étais", reponses: ["fossi"] },
    { type: "ordre", question: "Si j'avais le temps, je viendrais.", mots: ["Se", "avessi", "tempo,", "verrei."], reponses: ["Se avessi tempo, verrei."] },
    { type: "traduction", sens: "fr-en", question: "Si j'étais toi, je partirais.", reponses: ["Se fossi in te, partirei. / Se io fossi in te, partirei."] },
    { type: "dictee", audio: "Se fossi in te, accetterei.", traduction: "Si j'étais toi, j'accepterais.", reponses: ["Se fossi in te, accetterei."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« comme s'il savait »", options: ["come se sapesse", "come se sapeva", "come se saprebbe"], reponse: "come se sapesse" },
    { type: "ecoute", audio: "Parla come se sapesse tutto.", traduction: "Il parle comme s'il savait tout.", options: ["Parla come se sapesse tutto.", "Magari potessi venire!", "Se facesse bello, usciremmo."], reponse: "Parla come se sapesse tutto." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "subjonctif imparfait de « fare » (lui)", options: ["facesse", "fasse", "faccia"], reponse: "facesse" },
    { type: "ordre", question: "Si je gagnais, j'achèterais un bateau.", mots: ["Se", "vincessi,", "comprerei", "una", "barca."], reponses: ["Se vincessi, comprerei una barca."] },
    { type: "dictee", audio: "Se facesse bello, usciremmo.", traduction: "S'il faisait beau, nous sortirions.", reponses: ["Se facesse bello, usciremmo."] },
  ],
});

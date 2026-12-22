Cours.lecon("italien", {
  id: "a1-u11-l01",
  titre: "Sto mangiando",
  objectifs: ["Dire ce qui est en cours", "Former le gérondif", "Le distinguer du présent"],
  vocabulaire: [
    { id: "it.sto-mangiando", en: "sto mangiando", fr: "je suis en train de manger", exemple: { en: "Adesso sto mangiando.", fr: "En ce moment, je mange." } },
    { id: "it.che-stai-facendo", en: "che stai facendo?", fr: "qu'est-ce que tu fais ?", exemple: { en: "Ciao, che stai facendo?", fr: "Salut, qu'est-ce que tu fais ?" } },
    { id: "it.piovere", en: "piovere", fr: "pleuvoir", exemple: { en: "Sta piovendo da un'ora.", fr: "Il pleut depuis une heure." } },
    { id: "it.aspettare", en: "aspettare", fr: "attendre", exemple: { en: "Stiamo aspettando il treno.", fr: "Nous attendons le train." } },
    { id: "it.cercare", en: "cercare", fr: "chercher", exemple: { en: "Sto cercando le chiavi.", fr: "Je cherche les clés." } },
    { id: "it.adesso", en: "adesso", fr: "maintenant", exemple: { en: "Adesso stanno dormendo.", fr: "Maintenant, ils dorment." } },
  ],
  grammaire: `## Stare + gérondif
| Verbe | Gérondif |
|---|---|
| -are : *parlare* | *parl**ando*** |
| -ere : *leggere* | *legg**endo*** |
| -ire : *dormire* | *dorm**endo*** |

Irréguliers : *fare → facendo*, *dire → dicendo*, *bere → bevendo*

## Quand l'utiliser ?
Seulement pour l'action en cours. Le présent simple marche aussi : *Mangio.*

## Être sur le point de
***Stare per** + infinitif* : *Il treno **sta per** partire.*`,
  exercices: [
    { type: "trous", question: "Sto ___ (parlare) con Anna.", indice: "en train de parler", reponses: ["parlando"] },
    { type: "paires", paires: [["sto mangiando", "je suis en train de manger"], ["che stai facendo?", "qu'est-ce que tu fais ?"], ["piovere", "pleuvoir"], ["aspettare", "attendre"], ["cercare", "chercher"]] },
    { type: "trous", question: "Loro ___ dormendo.", indice: "sont (stare)", reponses: ["stanno"] },
    { type: "ordre", question: "En ce moment, je mange.", mots: ["Adesso", "sto", "mangiando."], reponses: ["Adesso sto mangiando."] },
    { type: "traduction", sens: "fr-en", question: "Il pleut. (en ce moment)", reponses: ["Sta piovendo."] },
    { type: "dictee", audio: "Ciao, che stai facendo?", traduction: "Salut, qu'est-ce que tu fais ?", reponses: ["Ciao, che stai facendo?"] },
    { type: "traduction", sens: "fr-en", question: "Je suis en train de lire.", reponses: ["Sto leggendo."] },
    { type: "ecoute", audio: "Sta piovendo da un'ora.", traduction: "Il pleut depuis une heure.", options: ["Sta piovendo da un'ora.", "Stiamo aspettando il treno.", "Sto cercando le chiavi."], reponse: "Sta piovendo da un'ora." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "gérondif de « fare »", options: ["facendo", "fando", "farendo"], reponse: "facendo" },
    { type: "ordre", question: "Maintenant, ils dorment.", mots: ["Adesso", "stanno", "dormendo."], reponses: ["Adesso stanno dormendo."] },
    { type: "dictee", audio: "Sto cercando le chiavi.", traduction: "Je cherche les clés.", reponses: ["Sto cercando le chiavi."] },
  ],
});

Cours.lecon("italien", {
  id: "a1-u05-l02",
  titre: "Les verbes en -ere et -ire",
  objectifs: ["Conjuguer -ere et -ire", "Reconnaître les verbes en -isc-", "Parler du quotidien"],
  vocabulaire: [
    { id: "it.leggere", en: "leggere", fr: "lire", exemple: { en: "Leggo il giornale ogni mattina.", fr: "Je lis le journal chaque matin." } },
    { id: "it.scrivere", en: "scrivere", fr: "écrire", exemple: { en: "Scrivi un messaggio a Lucia?", fr: "Tu écris un message à Lucia ?" } },
    { id: "it.prendere", en: "prendere", fr: "prendre", exemple: { en: "Prendo un caffè, grazie.", fr: "Je prends un café, merci." } },
    { id: "it.dormire", en: "dormire", fr: "dormir", exemple: { en: "Dormiamo otto ore.", fr: "Nous dormons huit heures." } },
    { id: "it.capire", en: "capire", fr: "comprendre", exemple: { en: "Non capisco la domanda.", fr: "Je ne comprends pas la question." } },
    { id: "it.finire", en: "finire", fr: "finir", exemple: { en: "Il film finisce a mezzanotte.", fr: "Le film finit à minuit." } },
  ],
  grammaire: `## Trois modèles
| | prendere | dormire | capire |
|---|---|---|---|
| io | *prend**o*** | *dorm**o*** | *cap**isco*** |
| tu | *prend**i*** | *dorm**i*** | *cap**isci*** |
| lui, lei | *prend**e*** | *dorm**e*** | *cap**isce*** |
| noi | *prend**iamo*** | *dorm**iamo*** | *cap**iamo*** |
| voi | *prend**ete*** | *dorm**ite*** | *cap**ite*** |
| loro | *prend**ono*** | *dorm**ono*** | *cap**iscono*** |

## Verbes en -isc-
*capire, finire, preferire, pulire, spedire* : **-isc-** partout sauf avec *noi* et *voi*.

## Prononciation
*capi**sco*** = « sko » mais *capi**sci*** = « chi ».`,
  exercices: [
    { type: "trous", question: "Io non ___ (capire).", indice: "comprends", reponses: ["capisco"] },
    { type: "paires", paires: [["leggere", "lire"], ["scrivere", "écrire"], ["prendere", "prendre"], ["dormire", "dormir"], ["capire", "comprendre"]] },
    { type: "trous", question: "Loro ___ (prendere) il treno.", indice: "prennent", reponses: ["prendono"] },
    { type: "ordre", question: "Je lis le journal chaque matin.", mots: ["Leggo", "il", "giornale", "ogni", "mattina."], reponses: ["Leggo il giornale ogni mattina."] },
    { type: "trous", question: "Noi ___ (finire) alle sei.", indice: "finissons", reponses: ["finiamo"] },
    { type: "dictee", audio: "Scrivi un messaggio a Lucia?", traduction: "Tu écris un message à Lucia ?", reponses: ["Scrivi un messaggio a Lucia?"] },
    { type: "traduction", sens: "fr-en", question: "Je lis un livre.", reponses: ["Leggo un libro. / Io leggo un libro. / Sto leggendo un libro."] },
    { type: "ecoute", audio: "Prendo un caffè, grazie.", traduction: "Je prends un café, merci.", options: ["Prendo un caffè, grazie.", "Dormiamo otto ore.", "Non capisco la domanda."], reponse: "Prendo un caffè, grazie." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« elle préfère »", options: ["preferisce", "preferisca", "prefere"], reponse: "preferisce" },
    { type: "ordre", question: "Le film finit à minuit.", mots: ["Il", "film", "finisce", "a", "mezzanotte."], reponses: ["Il film finisce a mezzanotte."] },
    { type: "dictee", audio: "Non capisco la domanda.", traduction: "Je ne comprends pas la question.", reponses: ["Non capisco la domanda."] },
  ],
});

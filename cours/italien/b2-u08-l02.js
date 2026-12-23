Cours.lecon("italien", {
  id: "b2-u08-l02",
  titre: "Riuscire a, cercare di : a ou di ?",
  objectifs: ["Choisir entre a et di", "Exprimer réussite et essai", "Choisir entre di + infinitif et che"],
  vocabulaire: [
    { id: "it.riuscire-a", en: "riuscire a", fr: "réussir à", exemple: { en: "Non riesco a dormire.", fr: "Je n'arrive pas à dormir." } },
    { id: "it.cercare-di", en: "cercare di", fr: "essayer de", exemple: { en: "Cerco di capire il problema.", fr: "J'essaie de comprendre le problème." } },
    { id: "it.smettere-di", en: "smettere di", fr: "arrêter de", exemple: { en: "Ha smesso di fumare.", fr: "Il a arrêté de fumer." } },
    { id: "it.continuare-a", en: "continuare a", fr: "continuer à", exemple: { en: "Continua a piovere da ieri.", fr: "Il continue de pleuvoir depuis hier." } },
    { id: "it.decidere-di", en: "decidere di", fr: "décider de", exemple: { en: "Abbiamo deciso di partire.", fr: "Nous avons décidé de partir." } },
    { id: "it.imparare-a", en: "imparare a", fr: "apprendre à", exemple: { en: "Sto imparando a guidare.", fr: "J'apprends à conduire." } },
  ],
  grammaire: `## A, di, ou rien
| Verbe + **a** | Verbe + **di** | Sans préposition |
|---|---|---|
| *riuscire* | *cercare* | *volere* |
| *cominciare, iniziare* | *finire, smettere* | *potere* |
| *continuare* | *decidere* | *dovere* |
| *provare* (essayer) | *sperare* | *preferire* |
| *imparare* | *credere* | *sapere* |
| *andare, venire* | *ricordarsi, dimenticarsi* | *bisogna* |
| *aiutare* | *avere voglia, bisogno* | *basta* |

Astuce : début, mouvement, effort réussi : **a**. Fin, pensée, projet : **di**.

## Riuscire
*riesco, riesci, riesce, riusciamo, riuscite, riescono* ; au passé avec *essere* : *Non **sono riuscito** a dormire.*

## Même sujet : di + infinitif
- *Penso **di** partire.* — Je pense partir.
- *Penso **che** lui **parta**.* — Deux sujets : *che* + subjonctif.`,
  exercices: [
    { type: "trous", question: "Non riesco ___ dormire.", indice: "(préposition)", reponses: ["a"] },
    { type: "paires", paires: [["riuscire a", "réussir à"], ["cercare di", "essayer de"], ["smettere di", "arrêter de"], ["continuare a", "continuer à"], ["decidere di", "décider de"]] },
    { type: "trous", question: "Ha smesso ___ fumare.", indice: "(préposition)", reponses: ["di"] },
    { type: "ordre", question: "Je n'arrive pas à dormir.", mots: ["Non", "riesco", "a", "dormire."], reponses: ["Non riesco a dormire."] },
    { type: "trous", question: "Imparo ___ nuotare.", indice: "(préposition)", reponses: ["a"] },
    { type: "dictee", audio: "Cerco di capire il problema.", traduction: "J'essaie de comprendre le problème.", reponses: ["Cerco di capire il problema."] },
    { type: "traduction", sens: "fr-en", question: "J'essaie de comprendre.", reponses: ["Cerco di capire. / Provo a capire. / Sto cercando di capire."] },
    { type: "ecoute", audio: "Ha smesso di fumare.", traduction: "Il a arrêté de fumer.", options: ["Ha smesso di fumare.", "Continua a piovere da ieri.", "Abbiamo deciso di partire."], reponse: "Ha smesso di fumare." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je n'ai pas réussi à dormir. »", options: ["Non sono riuscito a dormire.", "Non ho riuscito di dormire.", "Non sono riuscito dormire."], reponse: "Non sono riuscito a dormire." },
    { type: "ordre", question: "J'apprends à conduire.", mots: ["Sto", "imparando", "a", "guidare."], reponses: ["Sto imparando a guidare."] },
    { type: "dictee", audio: "Abbiamo deciso di partire.", traduction: "Nous avons décidé de partir.", reponses: ["Abbiamo deciso di partire."] },
  ],
});

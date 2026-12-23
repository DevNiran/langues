Cours.lecon("italien", {
  id: "b2-u08-l01",
  titre: "Farsi tagliare i capelli",
  objectifs: ["Dire « faire faire »", "Choisir entre a et di", "Exprimer réussite et essai"],
  vocabulaire: [
    { id: "it.far-riparare", en: "far riparare", fr: "faire réparer", exemple: { en: "Ho fatto riparare la macchina.", fr: "J'ai fait réparer la voiture." } },
    { id: "it.farsi-tagliare-i-capelli", en: "farsi tagliare i capelli", fr: "se faire couper les cheveux", exemple: { en: "Mi faccio tagliare i capelli domani.", fr: "Je me fais couper les cheveux demain." } },
    { id: "it.riuscire-a", en: "riuscire a", fr: "réussir à", exemple: { en: "Non riesco a dormire.", fr: "Je n'arrive pas à dormir." } },
    { id: "it.cercare-di", en: "cercare di", fr: "essayer de", exemple: { en: "Cerco di capire il problema.", fr: "J'essaie de comprendre le problème." } },
    { id: "it.smettere-di", en: "smettere di", fr: "arrêter de", exemple: { en: "Ha smesso di fumare.", fr: "Il a arrêté de fumer." } },
    { id: "it.continuare-a", en: "continuare a", fr: "continuer à", exemple: { en: "Continua a piovere da ieri.", fr: "Il continue de pleuvoir depuis hier." } },
    { id: "it.lasciare", en: "lasciare", fr: "laisser", exemple: { en: "Lasciami parlare, per favore!", fr: "Laisse-moi parler, s'il te plaît !" } },
  ],
  grammaire: `## Fare + infinitif
- *Faccio **lavare** la macchina.* — Je fais laver la voiture.
- Avec la personne qui agit : ***a*** ou ***da*** : *Faccio lavare la macchina **a** mio figlio / **da** un professionista.*
- Les pronoms montent devant *fare* : ***La** faccio lavare.*

## A ou di ?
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

## Même sujet : di + infinitif
- *Penso **di** partire.* — Je pense partir.
- *Penso **che** lui **parta**.* — Deux sujets : *che* + subjonctif.`,
  exercices: [
    { type: "trous", question: "Non riesco ___ dormire.", indice: "(préposition)", reponses: ["a"] },
    { type: "paires", paires: [["far riparare", "faire réparer"], ["farsi tagliare i capelli", "se faire couper les cheveux"], ["riuscire a", "réussir à"], ["cercare di", "essayer de"], ["smettere di", "arrêter de"]] },
    { type: "trous", question: "Ha smesso ___ fumare.", indice: "(préposition)", reponses: ["di"] },
    { type: "ordre", question: "J'ai fait réparer la voiture.", mots: ["Ho", "fatto", "riparare", "la", "macchina."], reponses: ["Ho fatto riparare la macchina."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai fait réparer la voiture. »", options: ["Ho fatto riparare la macchina.", "Ho riparato fare la macchina.", "Ho fatto di riparare la macchina."], reponse: "Ho fatto riparare la macchina." },
    { type: "dictee", audio: "Mi faccio tagliare i capelli domani.", traduction: "Je me fais couper les cheveux demain.", reponses: ["Mi faccio tagliare i capelli domani."] },
    { type: "trous", question: "Imparo ___ nuotare.", indice: "(préposition)", reponses: ["a"] },
    { type: "ecoute", audio: "Non riesco a dormire.", traduction: "Je n'arrive pas à dormir.", options: ["Non riesco a dormire.", "Cerco di capire il problema.", "Ha smesso di fumare."], reponse: "Non riesco a dormire." },
    { type: "traduction", sens: "fr-en", question: "J'essaie de comprendre.", reponses: ["Cerco di capire. / Provo a capire. / Sto cercando di capire."] },
    { type: "ordre", question: "Laisse-moi parler, s'il te plaît !", mots: ["Lasciami", "parlare,", "per", "favore!"], reponses: ["Lasciami parlare, per favore!"] },
    { type: "dictee", audio: "Continua a piovere da ieri.", traduction: "Il continue de pleuvoir depuis hier.", reponses: ["Continua a piovere da ieri."] },
  ],
});

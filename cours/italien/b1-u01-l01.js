Cours.lecon("italien", {
  id: "b1-u01-l01",
  titre: "Le subjonctif présent",
  objectifs: ["Former le subjonctif présent", "Savoir ce qui le déclenche", "Donner un avis nuancé"],
  vocabulaire: [
    { id: "it.penso-che", en: "penso che", fr: "je pense que", note: "Subjonctif, contrairement au français.", exemple: { en: "Penso che sia vero.", fr: "Je pense que c'est vrai." } },
    { id: "it.voglio-che", en: "voglio che", fr: "je veux que", exemple: { en: "Voglio che tu venga.", fr: "Je veux que tu viennes." } },
    { id: "it.benche", en: "benché", fr: "bien que", exemple: { en: "Benché sia tardi, resto.", fr: "Bien qu'il soit tard, je reste." } },
    { id: "it.affinche", en: "affinché", fr: "afin que", exemple: { en: "Parlo piano affinché tu capisca.", fr: "Je parle doucement afin que tu comprennes." } },
    { id: "it.e-meglio-che", en: "è meglio che", fr: "il vaut mieux que", exemple: { en: "È meglio che andiamo via.", fr: "Il vaut mieux que nous partions." } },
    { id: "it.sperare", en: "sperare", fr: "espérer", exemple: { en: "Spero che tutto vada bene.", fr: "J'espère que tout ira bien." } },
  ],
  grammaire: `## Les formes
| | parlare | prendere | dormire | capire |
|---|---|---|---|---|
| io, tu, lui | *parl**i*** | *prend**a*** | *dorm**a*** | *cap**isca*** |
| noi | *parl**iamo*** | *prend**iamo*** | *dorm**iamo*** | *cap**iamo*** |
| voi | *parl**iate*** | *prend**iate*** | *dorm**iate*** | *cap**iate*** |
| loro | *parl**ino*** | *prend**ano*** | *dorm**ano*** | *cap**iscano*** |

Les trois personnes du singulier sont identiques : on garde donc *che **tu**…*

Irréguliers : *essere → sia, avere → abbia, andare → vada, fare → faccia, venire → venga, potere → possa*

## Après une opinion aussi !
*Penso che, credo che, mi sembra che, spero che* + **subjonctif**. Mais *so che, è vero che* + indicatif.

## Même sujet : di + infinitif
*Penso **di** partire.* — Je pense partir.`,
  exercices: [
    { type: "trous", question: "Penso che ___ (essere) vero.", indice: "c'est", reponses: ["sia"] },
    { type: "paires", paires: [["penso che", "je pense que"], ["voglio che", "je veux que"], ["benché", "bien que"], ["affinché", "afin que"], ["è meglio che", "il vaut mieux que"]] },
    { type: "trous", question: "Voglio che tu ___ (venire).", indice: "viennes", reponses: ["venga"] },
    { type: "ordre", question: "Je pense que c'est vrai.", mots: ["Penso", "che", "sia", "vero."], reponses: ["Penso che sia vero."] },
    { type: "trous", question: "Spero che loro ___ (avere) tempo.", indice: "aient", reponses: ["abbiano"] },
    { type: "dictee", audio: "Voglio che tu venga.", traduction: "Je veux que tu viennes.", reponses: ["Voglio che tu venga."] },
    { type: "traduction", sens: "fr-en", question: "Je pense qu'il est malade.", reponses: ["Penso che sia malato. / Penso che lui sia malato."] },
    { type: "ecoute", audio: "Benché sia tardi, resto.", traduction: "Bien qu'il soit tard, je reste.", options: ["Benché sia tardi, resto.", "Parlo piano affinché tu capisca.", "È meglio che andiamo via."], reponse: "Benché sia tardi, resto." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« So che… »", options: ["è vero", "sia vero", "fosse vero"], reponse: "è vero" },
    { type: "ordre", question: "J'espère que tout ira bien.", mots: ["Spero", "che", "tutto", "vada", "bene."], reponses: ["Spero che tutto vada bene."] },
    { type: "dictee", audio: "È meglio che andiamo via.", traduction: "Il vaut mieux que nous partions.", reponses: ["È meglio che andiamo via."] },
  ],
});

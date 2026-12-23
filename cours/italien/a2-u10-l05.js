Cours.lecon("italien", {
  id: "a2-u10-l05",
  titre: "Sto per uscire : juste avant, juste après",
  objectifs: ["Dire « être sur le point de »", "Dire « venir de »", "Dire « commencer à, finir de »"],
  vocabulaire: [
    { id: "it.stare-per", en: "stare per", fr: "être sur le point de", exemple: { en: "Sto per uscire.", fr: "Je suis sur le point de sortir." } },
    { id: "it.ho-appena-finito", en: "ho appena finito", fr: "je viens de finir", exemple: { en: "Ho appena finito di lavorare.", fr: "Je viens de finir de travailler." } },
    { id: "it.cominciare-a", en: "cominciare a", fr: "commencer à", exemple: { en: "Comincio a capire l'italiano.", fr: "Je commence à comprendre l'italien." } },
    { id: "it.finire-di", en: "finire di", fr: "finir de", exemple: { en: "Finisco di mangiare e arrivo.", fr: "Je finis de manger et j'arrive." } },
    { id: "it.smettere-di", en: "smettere di", fr: "arrêter de", exemple: { en: "Ho smesso di fumare.", fr: "J'ai arrêté de fumer." } },
    { id: "it.continuare-a", en: "continuare a", fr: "continuer à", exemple: { en: "Continua a piovere.", fr: "Il continue de pleuvoir." } },
  ],
  grammaire: `## Autour de l'action
| Moment | Forme | Exemple |
|---|---|---|
| juste avant | *stare **per*** + infinitif | *Il treno **sta per** partire.* |
| pendant | *stare* + gérondif | *Il treno **sta partendo**.* |
| juste après | *avere / essere **appena*** + participe | *Il treno **è appena partito**.* |

## Au passé
***Stavo per** chiamarti!* — J'allais t'appeler !

## A ou di ?
| *a* | *di* |
|---|---|
| *cominciare **a*** | *finire **di*** |
| *continuare **a*** | *smettere **di*** |
| *riuscire **a*** | *cercare **di*** |

On commence avec *a*, on finit avec *di*.

## Le piège français
« Je vais manger » (futur proche) n'est pas *vado mangiare* : on dit *mangio* ou *mangerò*. *Vado **a** mangiare* = je m'y rends.`,
  exercices: [
    { type: "trous", question: "Sto ___ uscire.", indice: "(petit mot)", reponses: ["per"] },
    { type: "paires", paires: [["stare per", "être sur le point de"], ["ho appena finito", "je viens de finir"], ["cominciare a", "commencer à"], ["finire di", "finir de"], ["smettere di", "arrêter de"]] },
    { type: "trous", question: "Ho ___ finito.", indice: "je viens de", reponses: ["appena"] },
    { type: "ordre", question: "Je suis sur le point de sortir.", mots: ["Sto", "per", "uscire."], reponses: ["Sto per uscire."] },
    { type: "trous", question: "Ho smesso ___ fumare.", indice: "de", reponses: ["di"] },
    { type: "dictee", audio: "Ho appena finito di lavorare.", traduction: "Je viens de finir de travailler.", reponses: ["Ho appena finito di lavorare."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Le train est sur le point de partir. »", options: ["Il treno sta per partire.", "Il treno sta partito.", "Il treno va partire."], reponse: "Il treno sta per partire." },
    { type: "ecoute", audio: "Comincio a capire l'italiano.", traduction: "Je commence à comprendre l'italien.", options: ["Comincio a capire l'italiano.", "Finisco di mangiare e arrivo.", "Ho smesso di fumare."], reponse: "Comincio a capire l'italiano." },
    { type: "traduction", sens: "fr-en", question: "Je commence à comprendre.", reponses: ["Comincio a capire. / Inizio a capire."] },
    { type: "ordre", question: "Il continue de pleuvoir.", mots: ["Continua", "a", "piovere."], reponses: ["Continua a piovere."] },
    { type: "dictee", audio: "Ho smesso di fumare.", traduction: "J'ai arrêté de fumer.", reponses: ["Ho smesso di fumare."] },
  ],
});

Cours.lecon("italien", {
  id: "a1-u02-l02",
  titre: "Noi, voi, loro",
  objectifs: ["Conjuguer essere au pluriel", "Parler d'un groupe", "Maîtriser voi"],
  vocabulaire: [
    { id: "it.siamo", en: "siamo", fr: "nous sommes", exemple: { en: "Siamo in vacanza.", fr: "Nous sommes en vacances." } },
    { id: "it.siete", en: "siete", fr: "vous êtes", exemple: { en: "Siete di Milano?", fr: "Vous êtes de Milan ?" } },
    { id: "it.noi", en: "noi", fr: "nous", exemple: { en: "Noi siamo i genitori.", fr: "Nous, nous sommes les parents." } },
    { id: "it.voi", en: "voi", fr: "vous (plusieurs)", exemple: { en: "Voi siete molto gentili.", fr: "Vous êtes très gentils." } },
    { id: "it.loro", en: "loro", fr: "ils / elles / eux", exemple: { en: "Loro sono i miei vicini.", fr: "Eux, ce sont mes voisins." } },
    { id: "it.insieme", en: "insieme", fr: "ensemble", exemple: { en: "Siamo sempre insieme.", fr: "Nous sommes toujours ensemble." } },
  ],
  grammaire: `## Essere au pluriel
| Pronom | Verbe |
|---|---|
| noi | *siamo* |
| voi | *siete* |
| loro | *sono* |

*sono* = « je suis » **et** « ils sont » : le contexte décide.

## Trois « vous »
- **Lei** : une personne qu'on vouvoie (verbe à la 3ᵉ personne du singulier)
- **voi** : plusieurs personnes, amis ou non
- *Lei è il signor Bianchi?* — Vous êtes M. Bianchi ?`,
  exercices: [
    { type: "trous", question: "Noi ___ in vacanza.", indice: "sommes", reponses: ["siamo"] },
    { type: "paires", paires: [["siamo", "nous sommes"], ["siete", "vous êtes"], ["noi", "nous"], ["voi", "vous (plusieurs)"], ["loro", "ils / elles / eux"]] },
    { type: "trous", question: "Loro ___ i miei vicini.", indice: "sont", reponses: ["sono"] },
    { type: "ordre", question: "Nous sommes en vacances.", mots: ["Siamo", "in", "vacanza."], reponses: ["Siamo in vacanza."] },
    { type: "traduction", sens: "fr-en", question: "Vous êtes très gentils.", reponses: ["Siete molto gentili. / Voi siete molto gentili."] },
    { type: "dictee", audio: "Siete di Milano?", traduction: "Vous êtes de Milan ?", reponses: ["Siete di Milano?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À M. Bianchi, on dit", options: ["Lei è di Roma?", "Voi siete di Roma, signore?", "Loro sono di Roma?"], reponse: "Lei è di Roma?" },
    { type: "ecoute", audio: "Noi siamo i genitori.", traduction: "Nous, nous sommes les parents.", options: ["Noi siamo i genitori.", "Voi siete molto gentili.", "Loro sono i miei vicini."], reponse: "Noi siamo i genitori." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Sono qui. » peut vouloir dire", options: ["je suis ici ou ils sont ici", "tu es ici", "nous sommes ici"], reponse: "je suis ici ou ils sont ici" },
    { type: "ordre", question: "Nous sommes toujours ensemble.", mots: ["Siamo", "sempre", "insieme."], reponses: ["Siamo sempre insieme."] },
    { type: "dictee", audio: "Loro sono i miei vicini.", traduction: "Eux, ce sont mes voisins.", reponses: ["Loro sono i miei vicini."] },
  ],
});

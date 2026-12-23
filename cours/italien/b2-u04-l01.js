Cours.lecon("italien", {
  id: "b2-u04-l01",
  titre: "Le passif",
  objectifs: ["Former le passif", "Choisir essere, venire ou andare", "Employer da"],
  vocabulaire: [
    { id: "it.e-stato-scritto", en: "è stato scritto", fr: "a été écrit", exemple: { en: "È stato scritto da un medico.", fr: "Ça a été écrit par un médecin." } },
    { id: "it.viene-servito", en: "viene servito", fr: "est servi (action)", exemple: { en: "Il vino viene servito freddo.", fr: "Le vin est servi froid." } },
    { id: "it.va-fatto", en: "va fatto", fr: "doit être fait", exemple: { en: "Questo lavoro va fatto oggi.", fr: "Ce travail doit être fait aujourd'hui." } },
    { id: "it.da", en: "da", fr: "par", exemple: { en: "La casa fu costruita da mio nonno.", fr: "La maison fut construite par mon grand-père." } },
    { id: "it.costruire", en: "costruire", fr: "construire", exemple: { en: "Il ponte è stato costruito nel 1900.", fr: "Le pont a été construit en 1900." } },
    { id: "it.andare-perso", en: "andare perso", fr: "se perdre / être perdu", exemple: { en: "Molti dati sono andati persi.", fr: "Beaucoup de données ont été perdues." } },
  ],
  grammaire: `## Trois auxiliaires
| Auxiliaire | Nuance | Exemple |
|---|---|---|
| essere | action ou résultat | *La porta **è** chiusa.* |
| venire | action, habitude | *La porta **viene** chiusa alle otto.* |
| andare | **obligation** | *La porta **va** chiusa.* |

*venire* et *andare* : seulement aux temps **simples** (sauf *andare perso, smarrito* : *sono andati persi*).

## Par = da
*scritto **da** Calvino, **dal** direttore, **dagli** studenti*

## Accord
Le participe s'accorde toujours : *Le lettere sono stat**e** scritt**e**.*

## À l'oral
On préfère *si* : *Si chiude alle otto.*`,
  exercices: [
    { type: "trous", question: "Questo ___ fatto subito. (obligation)", indice: "doit être", reponses: ["va"] },
    { type: "paires", paires: [["è stato scritto", "a été écrit"], ["viene servito", "est servi (action)"], ["va fatto", "doit être fait"], ["da", "par"], ["costruire", "construire"]] },
    { type: "trous", question: "La lettera è stata scritta ___ Anna.", indice: "par", reponses: ["da"] },
    { type: "ordre", question: "Ça a été écrit par un médecin.", mots: ["È", "stato", "scritto", "da", "un", "medico."], reponses: ["È stato scritto da un medico."] },
    { type: "trous", question: "Le case sono state costruit___", indice: "accord", reponses: ["e"] },
    { type: "dictee", audio: "Il vino viene servito freddo.", traduction: "Le vin est servi froid.", reponses: ["Il vino viene servito freddo."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il vino viene servito freddo. »", options: ["On sert le vin froid.", "Le vin vient froid.", "Le vin doit être froid."], reponse: "On sert le vin froid." },
    { type: "ecoute", audio: "Questo lavoro va fatto oggi.", traduction: "Ce travail doit être fait aujourd'hui.", options: ["Questo lavoro va fatto oggi.", "La casa fu costruita da mio nonno.", "Il ponte è stato costruito nel 1900."], reponse: "Questo lavoro va fatto oggi." },
    { type: "traduction", sens: "fr-en", question: "Le pont a été construit en 1900.", reponses: ["Il ponte è stato costruito nel 1900. / Il ponte fu costruito nel 1900."] },
    { type: "ordre", question: "Beaucoup de données ont été perdues.", mots: ["Molti", "dati", "sono", "andati", "persi."], reponses: ["Molti dati sono andati persi."] },
    { type: "dictee", audio: "Il ponte è stato costruito nel 1900.", traduction: "Le pont a été construit en 1900.", reponses: ["Il ponte è stato costruito nel 1900."] },
  ],
});

Cours.lecon("espagnol", {
  id: "a2-u11-l01",
  titre: "Desde, hace, llevo : la durée",
  objectifs: ["Dire depuis quand", "Dire il y a", "Dire pendant combien de temps"],
  vocabulaire: [
    { id: "es.desde-hace", en: "desde hace", fr: "depuis (+ durée)", exemple: { en: "Vivo aquí desde hace dos años.", fr: "J'habite ici depuis deux ans." } },
    { id: "es.desde", en: "desde", fr: "depuis (+ date)", exemple: { en: "Trabajo aquí desde enero.", fr: "Je travaille ici depuis janvier." } },
    { id: "es.hace-dos-anos", en: "hace dos años", fr: "il y a deux ans", exemple: { en: "Llegué hace dos años.", fr: "Je suis arrivé il y a deux ans." } },
    { id: "es.llevar-a2-u11-l01", en: "llevar", fr: "cela fait (+ durée) que", exemple: { en: "Llevo un año en Madrid.", fr: "Cela fait un an que je suis à Madrid." } },
    { id: "es.cuanto-tiempo", en: "cuánto tiempo", fr: "combien de temps", exemple: { en: "¿Cuánto tiempo llevas aquí?", fr: "Depuis combien de temps es-tu ici ?" } },
    { id: "es.dentro-de-a2-u11-l01", en: "dentro de", fr: "dans (+ durée)", exemple: { en: "El tren sale dentro de una hora.", fr: "Le train part dans une heure." } },
    { id: "es.durante", en: "durante", fr: "pendant", exemple: { en: "Viví allí durante tres años.", fr: "J'ai vécu là-bas pendant trois ans." } },
  ],
  grammaire: `## Depuis
| Suivi de | Mot | Exemple |
|---|---|---|
| une durée | ***desde hace*** | *desde hace un mes* |
| une date | ***desde*** | *desde el lunes* |
| une phrase | ***desde que*** | *desde que llegué* |

Le verbe reste au **présent** : ***Vivo** aquí desde hace un mes.*

## Llevar : la tournure des natifs
- *Llevo dos años **aquí**.* — Cela fait deux ans que je suis ici.
- *Llevo dos años **estudiando**.* — Cela fait deux ans que j'étudie.
- *Llevo dos días **sin** dormir.* — Je n'ai pas dormi depuis deux jours.

## Il y a : deux traductions
- ***Hay** un tren.* — Il y a un train.
- ***hace** una hora* — il y a une heure

## Dans : dentro de ou en ?
*Vuelvo **dentro de** una hora.* (dans une heure) ; *Lo hago **en** una hora.* (en une heure)`,
  exercices: [
    { type: "trous", question: "Trabajo aquí ___ enero.", indice: "depuis", reponses: ["desde"] },
    { type: "paires", paires: [["desde hace", "depuis (+ durée)"], ["desde", "depuis (+ date)"], ["hace dos años", "il y a deux ans"], ["llevar", "cela fait (+ durée) que"], ["cuánto tiempo", "combien de temps"]] },
    { type: "trous", question: "Llegué ___ dos años.", indice: "il y a", reponses: ["hace"] },
    { type: "ordre", question: "J'habite ici depuis deux ans.", mots: ["Vivo", "aquí", "desde", "hace", "dos", "años."], reponses: ["Vivo aquí desde hace dos años."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« depuis un mois »", options: ["desde hace un mes", "desde un mes hace", "de un mes"], reponse: "desde hace un mes" },
    { type: "dictee", audio: "Trabajo aquí desde enero.", traduction: "Je travaille ici depuis janvier.", reponses: ["Trabajo aquí desde enero."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Llevo dos años estudiando español. »", options: ["Cela fait deux ans que j'étudie l'espagnol.", "Je porte deux ans d'espagnol.", "J'étudierai l'espagnol dans deux ans."], reponse: "Cela fait deux ans que j'étudie l'espagnol." },
    { type: "ecoute", audio: "Llegué hace dos años.", traduction: "Je suis arrivé il y a deux ans.", options: ["Llegué hace dos años.", "Llevo un año en Madrid.", "¿Cuánto tiempo llevas aquí?"], reponse: "Llegué hace dos años." },
    { type: "traduction", sens: "fr-en", question: "J'habite ici depuis deux ans.", reponses: ["Vivo aquí desde hace dos años. / Llevo dos años viviendo aquí. / Llevo dos años aquí."] },
    { type: "ordre", question: "J'ai vécu là-bas pendant trois ans.", mots: ["Viví", "allí", "durante", "tres", "años."], reponses: ["Viví allí durante tres años."] },
    { type: "dictee", audio: "El tren sale dentro de una hora.", traduction: "Le train part dans une heure.", reponses: ["El tren sale dentro de una hora."] },
  ],
});

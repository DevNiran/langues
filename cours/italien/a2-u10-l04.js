Cours.lecon("italien", {
  id: "a2-u10-l04",
  titre: "Qualcuno, qualche, ogni, tutti",
  objectifs: ["Dire quelqu'un, quelque chose", "Dire quelques et plusieurs", "Dire chaque et tous"],
  vocabulaire: [
    { id: "it.qualcuno", en: "qualcuno", fr: "quelqu'un", exemple: { en: "Qualcuno bussa alla porta.", fr: "Quelqu'un frappe à la porte." } },
    { id: "it.qualcosa", en: "qualcosa", fr: "quelque chose", exemple: { en: "Vuoi qualcosa da bere?", fr: "Tu veux quelque chose à boire ?" } },
    { id: "it.qualche", en: "qualche", fr: "quelques", note: "Toujours suivi du singulier !", exemple: { en: "Resto qualche giorno.", fr: "Je reste quelques jours." } },
    { id: "it.ogni", en: "ogni", fr: "chaque / tous les", note: "Invariable, + singulier.", exemple: { en: "Corro ogni mattina.", fr: "Je cours tous les matins." } },
    { id: "it.tutti", en: "tutti", fr: "tous / tout le monde", note: "Pluriel en italien.", exemple: { en: "Tutti sono contenti.", fr: "Tout le monde est content." } },
    { id: "it.alcuni", en: "alcuni", fr: "certains / quelques", exemple: { en: "Alcuni amici vivono all'estero.", fr: "Certains amis vivent à l'étranger." } },
    { id: "it.stesso", en: "stesso", fr: "même", exemple: { en: "Abbiamo lo stesso problema.", fr: "Nous avons le même problème." } },
  ],
  grammaire: `## Quelques : deux façons
| Forme | Suivie du | Exemple |
|---|---|---|
| ***qualche*** | **singulier** | *qualche giorn**o*** |
| ***alcuni / alcune*** | pluriel | *alcuni giorn**i*** |

Même sens : quelques jours.

## Chaque et tous
- ***ogni** giorno* — chaque jour, tous les jours
- ***tutti i** giorni* — tous les jours (avec l'article)
- ***tutto il** giorno* — toute la journée

## Quelqu'un, quelque chose
- *qualcosa **di** bello* — quelque chose de beau
- *qualcosa **da** mangiare* — quelque chose à manger

Négation : *Non c'è **nessuno**. Non vedo **niente**.*

## Tout le monde
*Tutti* + verbe au **pluriel** : *Tutti **sanno**.* — Tout le monde sait.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« quelques jours »", options: ["qualche giorno", "qualche giorni", "alcuni giorno"], reponse: "qualche giorno" },
    { type: "paires", paires: [["qualcuno", "quelqu'un"], ["qualcosa", "quelque chose"], ["qualche", "quelques"], ["ogni", "chaque / tous les"], ["tutti", "tous / tout le monde"]] },
    { type: "trous", question: "Corro ___ mattina.", indice: "chaque", reponses: ["ogni"] },
    { type: "ordre", question: "Quelqu'un frappe à la porte.", mots: ["Qualcuno", "bussa", "alla", "porta."], reponses: ["Qualcuno bussa alla porta."] },
    { type: "trous", question: "Vuoi qualcosa ___ bere?", indice: "à", reponses: ["da"] },
    { type: "dictee", audio: "Vuoi qualcosa da bere?", traduction: "Tu veux quelque chose à boire ?", reponses: ["Vuoi qualcosa da bere?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« tous les jours »", options: ["tutti i giorni", "tutti giorni", "ogni giorni"], reponse: "tutti i giorni" },
    { type: "ecoute", audio: "Resto qualche giorno.", traduction: "Je reste quelques jours.", options: ["Resto qualche giorno.", "Corro ogni mattina.", "Tutti sono contenti."], reponse: "Resto qualche giorno." },
    { type: "traduction", sens: "fr-en", question: "Tout le monde est content.", reponses: ["Tutti sono contenti. / Sono tutti contenti."] },
    { type: "ordre", question: "Nous avons le même problème.", mots: ["Abbiamo", "lo", "stesso", "problema."], reponses: ["Abbiamo lo stesso problema."] },
    { type: "dictee", audio: "Alcuni amici vivono all'estero.", traduction: "Certains amis vivent à l'étranger.", reponses: ["Alcuni amici vivono all'estero."] },
  ],
});

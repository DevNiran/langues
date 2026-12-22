Cours.lecon("italien", {
  id: "b1-u05-l01",
  titre: "Il a dit que…",
  objectifs: ["Rapporter des paroles", "Reculer les temps", "Rapporter une question ou un ordre"],
  vocabulaire: [
    { id: "it.dice-che", en: "dice che", fr: "il dit que", exemple: { en: "Dice che è stanco.", fr: "Il dit qu'il est fatigué." } },
    { id: "it.ha-detto-che", en: "ha detto che", fr: "il a dit que", exemple: { en: "Ha detto che era stanco.", fr: "Il a dit qu'il était fatigué." } },
    { id: "it.chiedere-se", en: "chiedere se", fr: "demander si", exemple: { en: "Mi ha chiesto se avevo fame.", fr: "Il m'a demandé si j'avais faim." } },
    { id: "it.dire-di", en: "dire di", fr: "dire de", exemple: { en: "Mi ha detto di aspettare.", fr: "Il m'a dit d'attendre." } },
    { id: "it.rispondere", en: "rispondere", fr: "répondre", exemple: { en: "Ha risposto che non poteva.", fr: "Il a répondu qu'il ne pouvait pas." } },
    { id: "it.il-giorno-dopo", en: "il giorno dopo", fr: "le lendemain", exemple: { en: "Ha detto che partiva il giorno dopo.", fr: "Il a dit qu'il partait le lendemain." } },
  ],
  grammaire: `## Au passé
| Paroles | Rapportées |
|---|---|
| *« **Sono** stanco »* | *Ha detto che **era** stanco.* |
| *« **Ho mangiato** »* | *Ha detto che **aveva mangiato**.* |
| *« **Verrò** »* | *Ha detto che **sarebbe venuto**.* |

## Le piège du futur
Le français dit « il a dit qu'il **viendrait** » (conditionnel présent). L'italien met le conditionnel **passé** : *che **sarebbe venuto***.

## Ordres
*« Vieni! »* → *Mi ha detto **di venire**.*

## Mots de temps
*oggi → quel giorno, domani → il giorno dopo, ieri → il giorno prima, qui → lì*`,
  exercices: [
    { type: "trous", question: "Ha detto che ___ stanco. (« Sono stanco »)", indice: "était", reponses: ["era"] },
    { type: "paires", paires: [["dice che", "il dit que"], ["ha detto che", "il a dit que"], ["chiedere se", "demander si"], ["dire di", "dire de"], ["rispondere", "répondre"]] },
    { type: "trous", question: "Mi ha detto ___ aspettare.", indice: "de", reponses: ["di"] },
    { type: "ordre", question: "Il dit qu'il est fatigué.", mots: ["Dice", "che", "è", "stanco."], reponses: ["Dice che è stanco."] },
    { type: "traduction", sens: "fr-en", question: "Il m'a demandé si j'avais faim.", reponses: ["Mi ha chiesto se avevo fame. / Mi ha chiesto se avessi fame."] },
    { type: "dictee", audio: "Ha detto che era stanco.", traduction: "Il a dit qu'il était fatigué.", reponses: ["Ha detto che era stanco."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il a dit qu'il viendrait. »", options: ["Ha detto che sarebbe venuto.", "Ha detto che verrebbe ieri.", "Ha detto che è venuto domani."], reponse: "Ha detto che sarebbe venuto." },
    { type: "ecoute", audio: "Mi ha chiesto se avevo fame.", traduction: "Il m'a demandé si j'avais faim.", options: ["Mi ha chiesto se avevo fame.", "Mi ha detto di aspettare.", "Ha risposto che non poteva."], reponse: "Mi ha chiesto se avevo fame." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« domani » devient", options: ["il giorno dopo", "il giorno prima", "quel giorno"], reponse: "il giorno dopo" },
    { type: "ordre", question: "Il a dit qu'il partait le lendemain.", mots: ["Ha", "detto", "che", "partiva", "il", "giorno", "dopo."], reponses: ["Ha detto che partiva il giorno dopo."] },
    { type: "dictee", audio: "Ha risposto che non poteva.", traduction: "Il a répondu qu'il ne pouvait pas.", reponses: ["Ha risposto che non poteva."] },
  ],
});

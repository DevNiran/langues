Cours.lecon("italien", {
  id: "a1-u09-l01",
  titre: "Al bar e al ristorante",
  objectifs: ["Commander au bar", "Se débrouiller au restaurant", "Demander l'addition"],
  vocabulaire: [
    { id: "it.un-caffe", en: "un caffè", fr: "un expresso", exemple: { en: "Un caffè, per favore.", fr: "Un expresso, s'il vous plaît." } },
    { id: "it.il-cornetto", en: "il cornetto", fr: "le croissant", exemple: { en: "Un cappuccino e un cornetto.", fr: "Un cappuccino et un croissant." } },
    { id: "it.il-conto", en: "il conto", fr: "l'addition", exemple: { en: "Il conto, per favore.", fr: "L'addition, s'il vous plaît." } },
    { id: "it.il-primo", en: "il primo", fr: "le premier plat (pâtes, riz)", exemple: { en: "Come primo prendo la pasta.", fr: "En premier plat, je prends les pâtes." } },
    { id: "it.prenotare", en: "prenotare", fr: "réserver", exemple: { en: "Ho prenotato un tavolo per due.", fr: "J'ai réservé une table pour deux." } },
    { id: "it.il-cameriere", en: "il cameriere", fr: "le serveur", exemple: { en: "Il cameriere è molto gentile.", fr: "Le serveur est très gentil." } },
  ],
  grammaire: `## Au bar
On paie souvent d'abord à la caisse, puis on commande au comptoir (*al banco*).
| Italien | Ce que c'est |
|---|---|
| *un caffè* | un expresso |
| *un macchiato* | expresso avec une goutte de lait |
| *un latte* | un verre de **lait** ! |
| *un cappuccino* | le matin seulement, dit-on |

## Le repas
*l'antipasto* (entrée froide), *il primo* (pâtes, riz), *il secondo* (viande, poisson), *il contorno* (légumes), *il dolce*

## Phrases utiles
- *Che cosa ci consiglia?* — Que nous conseillez-vous ?
- *Sono allergico alle noci.* — Je suis allergique aux noix.
- *Buon appetito! — Altrettanto!* — Vous aussi !`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« un latte » en Italie, c'est", options: ["du lait", "un café au lait", "une latte de bois"], reponse: "du lait" },
    { type: "paires", paires: [["un caffè", "un expresso"], ["il cornetto", "le croissant"], ["il conto", "l'addition"], ["il primo", "le premier plat (pâtes, riz)"], ["prenotare", "réserver"]] },
    { type: "trous", question: "Il ___, per favore. (pour payer)", indice: "addition", reponses: ["conto"] },
    { type: "ordre", question: "Un expresso, s'il vous plaît.", mots: ["Un", "caffè,", "per", "favore."], reponses: ["Un caffè, per favore."] },
    { type: "trous", question: "Come ___ prendo la pasta.", indice: "premier plat", reponses: ["primo"] },
    { type: "dictee", audio: "Un cappuccino e un cornetto.", traduction: "Un cappuccino et un croissant.", reponses: ["Un cappuccino e un cornetto."] },
    { type: "traduction", sens: "fr-en", question: "Une table pour deux, s'il vous plaît.", reponses: ["Un tavolo per due, per favore. / Un tavolo per due, per piacere."] },
    { type: "ecoute", audio: "Il conto, per favore.", traduction: "L'addition, s'il vous plaît.", options: ["Il conto, per favore.", "Come primo prendo la pasta.", "Ho prenotato un tavolo per due."], reponse: "Il conto, per favore." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Buon appetito! » —", options: ["Altrettanto!", "Per favore!", "Permesso!"], reponse: "Altrettanto!" },
    { type: "ordre", question: "Le serveur est très gentil.", mots: ["Il", "cameriere", "è", "molto", "gentile."], reponses: ["Il cameriere è molto gentile."] },
    { type: "dictee", audio: "Ho prenotato un tavolo per due.", traduction: "J'ai réservé une table pour deux.", reponses: ["Ho prenotato un tavolo per due."] },
  ],
});

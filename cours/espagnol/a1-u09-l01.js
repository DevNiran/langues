Cours.lecon("espagnol", {
  id: "a1-u09-l01",
  titre: "Au restaurant",
  objectifs: ["Commander poliment", "Comprendre le menu", "Demander l'addition"],
  vocabulaire: [
    { id: "es.la-carta", en: "la carta", fr: "la carte / le menu", exemple: { en: "La carta, por favor.", fr: "La carte, s'il vous plaît." } },
    { id: "es.quisiera", en: "quisiera", fr: "je voudrais", exemple: { en: "Quisiera una mesa para dos.", fr: "Je voudrais une table pour deux." } },
    { id: "es.la-cuenta", en: "la cuenta", fr: "l'addition", exemple: { en: "¿Me trae la cuenta?", fr: "Vous m'apportez l'addition ?" } },
    { id: "es.de-primero", en: "de primero", fr: "en entrée", exemple: { en: "De primero, una sopa.", fr: "En entrée, une soupe." } },
    { id: "es.el-pescado", en: "el pescado", fr: "le poisson", exemple: { en: "De segundo, quiero pescado.", fr: "En plat, je veux du poisson." } },
    { id: "es.el-agua", en: "el agua", fr: "l'eau", note: "Féminin, mais el agua.", exemple: { en: "Una botella de agua, por favor.", fr: "Une bouteille d'eau, s'il vous plaît." } },
  ],
  grammaire: `## Commander
- *Para mí, la paella.* — Pour moi, la paella.
- *¿Me pone un café?* — Vous me mettez un café ? (très courant au bar)
- *¿Me trae más pan?* — Vous m'apportez encore du pain ?

## Le menú del día
| Espagnol | Français |
|---|---|
| *de primero* | en entrée |
| *de segundo* | en plat |
| *de postre* | en dessert |
| *para beber* | comme boisson |

**Faux ami** : *el menú* = la formule du jour ; *la carta* = la carte.

## Ça vous a plu ?
*¡Qué rico!* — Que c'est bon ! *¡Buen provecho!* ou *¡Que aproveche!* — Bon appétit !`,
  exercices: [
    { type: "trous", question: "La ___, por favor. (pour payer)", indice: "addition", reponses: ["cuenta"] },
    { type: "paires", paires: [["la carta", "la carte / le menu"], ["quisiera", "je voudrais"], ["la cuenta", "l'addition"], ["de primero", "en entrée"], ["el pescado", "le poisson"]] },
    { type: "trous", question: "¿Me ___ un café? (au bar)", indice: "mettez", reponses: ["pone"] },
    { type: "ordre", question: "La carte, s'il vous plaît.", mots: ["La", "carta,", "por", "favor."], reponses: ["La carta, por favor."] },
    { type: "traduction", sens: "fr-en", question: "Je voudrais une bouteille d'eau.", reponses: ["Quisiera una botella de agua. / Quiero una botella de agua. / Querría una botella de agua."] },
    { type: "dictee", audio: "Quisiera una mesa para dos.", traduction: "Je voudrais une table pour deux.", reponses: ["Quisiera una mesa para dos."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« en dessert »", options: ["de postre", "de primero", "de desierto"], reponse: "de postre" },
    { type: "ecoute", audio: "¿Me trae la cuenta?", traduction: "Vous m'apportez l'addition ?", options: ["¿Me trae la cuenta?", "De primero, una sopa.", "De segundo, quiero pescado."], reponse: "¿Me trae la cuenta?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Bon appétit ! »", options: ["¡Buen provecho!", "¡Buena suerte!", "¡Buen viaje!"], reponse: "¡Buen provecho!" },
    { type: "ordre", question: "Une bouteille d'eau, s'il vous plaît.", mots: ["Una", "botella", "de", "agua,", "por", "favor."], reponses: ["Una botella de agua, por favor."] },
    { type: "dictee", audio: "De segundo, quiero pescado.", traduction: "En plat, je veux du poisson.", reponses: ["De segundo, quiero pescado."] },
  ],
});

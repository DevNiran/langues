Cours.lecon("italien", {
  id: "a1-u01-l04",
  titre: "La politesse",
  objectifs: ["Demander poliment et remercier", "S'excuser et interpeller quelqu'un", "Comprendre les mille sens de « prego »"],
  vocabulaire: [
    { id: "it.per-favore", en: "per favore", fr: "s'il te plaît / s'il vous plaît", exemple: { en: "Un caffè, per favore.", fr: "Un café, s'il vous plaît." } },
    { id: "it.grazie-mille", en: "grazie mille", fr: "merci beaucoup", note: "Mot à mot : « mille mercis ». On dit aussi « grazie tante ».", exemple: { en: "Grazie mille, signora!", fr: "Merci beaucoup, madame !" } },
    { id: "it.prego", en: "prego", fr: "je vous en prie / de rien", note: "Réponse à « grazie », mais aussi « entrez », « allez-y », « je vous écoute ».", exemple: { en: "Grazie! Prego.", fr: "Merci ! De rien." } },
    { id: "it.scusi", en: "scusi", fr: "excusez-moi", note: "Avec « Lei », pour interpeller un inconnu. Avec « tu » : « scusa ».", exemple: { en: "Scusi, dov'è la stazione?", fr: "Excusez-moi, où est la gare ?" } },
    { id: "it.scusa", en: "scusa", fr: "excuse-moi / pardon", exemple: { en: "Scusa, Marco!", fr: "Pardon, Marco !" } },
    { id: "it.mi-dispiace", en: "mi dispiace", fr: "je suis désolé(e)", note: "Pour un vrai regret. Mot à mot : « ça me déplaît ».", exemple: { en: "Mi dispiace molto.", fr: "Je suis vraiment désolé." } },
    { id: "it.permesso", en: "permesso", fr: "pardon (pour passer) / je peux entrer ?", note: "Pour passer dans une foule, ou en entrant chez quelqu'un.", exemple: { en: "Permesso? Prego, entri!", fr: "Je peux entrer ? Je vous en prie, entrez !" } },
    { id: "it.si-no", en: "sì / no", fr: "oui / non", note: "« sì » (oui) prend un accent ; « si » sans accent est un pronom.", exemple: { en: "Sì, grazie.", fr: "Oui, merci." } },
    { id: "it.vorrei", en: "vorrei", fr: "je voudrais", note: "La forme polie pour demander, au bar ou en boutique.", exemple: { en: "Vorrei un caffè.", fr: "Je voudrais un café." } },
    { id: "it.va-bene", en: "va bene", fr: "d'accord / ça marche", exemple: { en: "Va bene, grazie.", fr: "D'accord, merci." } },
    { id: "it.un-momento", en: "un momento", fr: "un instant", exemple: { en: "Un momento, per favore.", fr: "Un instant, s'il vous plaît." } },
    { id: "it.caffe", en: "caffè", fr: "café (expresso)", note: "En Italie, « un caffè » est toujours un expresso. Double f, accent final.", exemple: { en: "Un caffè, per favore.", fr: "Un café, s'il vous plaît." } },
  ],
  grammaire: `## Demander et remercier
- *per favore* — s'il te plaît / s'il vous plaît
- *grazie* / *grazie mille* — merci / merci beaucoup
- *prego* — de rien

## Prego : un mot à tout faire
**Prego** répond à *grazie*, mais sert aussi à :
- inviter à entrer ou à passer : *Prego, entri!* (Entrez, je vous en prie !)
- demander ce que veut un client : *Prego?* (Je vous écoute ?)

## Trois façons de dire « pardon »
| Situation | Formule |
|---|---|
| Interpeller un inconnu | *scusi* (Lei) / *scusa* (tu) |
| Passer, entrer chez quelqu'un | *permesso* |
| Exprimer un vrai regret | *mi dispiace* |

## Demander poliment
*Vorrei…* (je voudrais) est la formule la plus naturelle : *vorrei un caffè*, *vorrei un gelato*.

## Sì et si
- **sì** (avec accent) = oui
- **si** (sans accent) = un pronom (*si chiama*, il s'appelle)`,
  exercices: [
    { type: "paires", paires: [["per favore", "s'il vous plaît"], ["mi dispiace", "je suis désolé"], ["va bene", "d'accord"], ["grazie mille", "merci beaucoup"]] },
    { type: "qcm", consigne: "Quelqu'un vous dit « grazie ». Que répondez-vous ?", question: "Répondre", options: ["Prego.", "Scusi.", "Permesso."], reponse: "Prego." },
    { type: "qcm", consigne: "Vous voulez demander votre chemin à un inconnu. Comment commencez-vous ?", question: "Interpeller", options: ["Scusi, …", "Prego, …", "Mi dispiace, …"], reponse: "Scusi, …" },
    { type: "traduction", sens: "fr-en", question: "Merci beaucoup, madame !", reponses: ["Grazie mille, signora! / Grazie tante, signora!"] },
    { type: "traduction", sens: "en-fr", question: "Un momento, per favore.", reponses: ["Un instant, s'il vous plaît. / Un moment, s'il vous plaît. / Un instant, s'il te plaît."] },
    { type: "ecoute", audio: "Vorrei un caffè.", traduction: "Je voudrais un café.", options: ["Vorrei un caffè.", "Vorrei un gelato.", "Voglio un caffè."], reponse: "Vorrei un caffè." },
    { type: "trous", question: "Grazie! — ___.", indice: "de rien", reponses: ["Prego"] },
    { type: "ordre", question: "Excusez-moi, où est la gare ?", mots: ["Scusi,", "dov'è", "la", "stazione?"], reponses: ["Scusi, dov'è la stazione?"] },
    { type: "traduction", sens: "fr-en", question: "Je suis vraiment désolé.", reponses: ["Mi dispiace molto."] },
    { type: "dictee", audio: "Va bene, grazie.", traduction: "D'accord, merci.", reponses: ["Va bene, grazie."] },
    { type: "qcm", consigne: "Vous arrivez chez des amis italiens et passez la porte. Que dites-vous ?", question: "Entrer", options: ["Permesso?", "Prego?", "Scusa!"], reponse: "Permesso?", explication: "« Permesso? » se dit en entrant chez quelqu'un ; l'hôte répond « Prego! »." },
    { type: "trous", question: "___ un gelato, per favore. (je voudrais)", indice: "je voudrais", reponses: ["Vorrei"] },
    { type: "traduction", sens: "fr-en", question: "Oui, merci.", reponses: ["Sì, grazie."] },
    { type: "dictee", audio: "Mi dispiace molto.", traduction: "Je suis vraiment désolé.", reponses: ["Mi dispiace molto."] },
    { type: "traduction", sens: "en-fr", question: "Scusi, dov'è la stazione?", reponses: ["Excusez-moi, où est la gare ?"] },
  ],
});

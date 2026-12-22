Cours.lecon("italien", {
  id: "a1-u08-l02",
  titre: "Vorrei…",
  objectifs: ["Demander poliment", "Exprimer une envie", "Proposer quelque chose"],
  vocabulaire: [
    { id: "it.vorrei", en: "vorrei", fr: "je voudrais", exemple: { en: "Vorrei un bicchiere d'acqua.", fr: "Je voudrais un verre d'eau." } },
    { id: "it.avere-voglia-di", en: "avere voglia di", fr: "avoir envie de", exemple: { en: "Ho voglia di un gelato.", fr: "J'ai envie d'une glace." } },
    { id: "it.ti-va-di", en: "ti va di", fr: "ça te dit de", exemple: { en: "Ti va di uscire stasera?", fr: "Ça te dit de sortir ce soir ?" } },
    { id: "it.volentieri", en: "volentieri", fr: "volontiers", exemple: { en: "Sì, vengo volentieri.", fr: "Oui, je viens volontiers." } },
    { id: "it.preferire", en: "preferire", fr: "préférer", exemple: { en: "Preferisco il tè al caffè.", fr: "Je préfère le thé au café." } },
    { id: "it.purtroppo", en: "purtroppo", fr: "malheureusement", exemple: { en: "Purtroppo non posso venire.", fr: "Malheureusement, je ne peux pas venir." } },
  ],
  grammaire: `## Voglio ou vorrei ?
*Voglio un caffè* sonne sec. *Vorrei un caffè* est poli.

| | |
|---|---|
| io | *vorrei* |
| tu | *vorresti* |
| lui, lei | *vorrebbe* |

## Proposer
- *Ti va un caffè?* — Un café, ça te dit ?
- *Andiamo al mare?* — On va à la mer ?
- *Perché non…?* — Pourquoi ne pas… ?

## Accepter, refuser
*Volentieri! Con piacere! Va bene.* / *Mi dispiace, non posso. Magari un'altra volta.*`,
  exercices: [
    { type: "trous", question: "___ un caffè, per favore.", indice: "je voudrais", reponses: ["Vorrei"] },
    { type: "paires", paires: [["vorrei", "je voudrais"], ["avere voglia di", "avoir envie de"], ["ti va di", "ça te dit de"], ["volentieri", "volontiers"], ["preferire", "préférer"]] },
    { type: "trous", question: "Ho ___ di dormire.", indice: "envie", reponses: ["voglia"] },
    { type: "ordre", question: "Je voudrais un verre d'eau.", mots: ["Vorrei", "un", "bicchiere", "d'acqua."], reponses: ["Vorrei un bicchiere d'acqua."] },
    { type: "traduction", sens: "fr-en", question: "Je préfère le thé.", reponses: ["Preferisco il tè."] },
    { type: "dictee", audio: "Ho voglia di un gelato.", traduction: "J'ai envie d'une glace.", reponses: ["Ho voglia di un gelato."] },
    { type: "traduction", sens: "fr-en", question: "Je suis désolé, je ne peux pas.", reponses: ["Mi dispiace, non posso."] },
    { type: "ecoute", audio: "Ti va di uscire stasera?", traduction: "Ça te dit de sortir ce soir ?", options: ["Ti va di uscire stasera?", "Sì, vengo volentieri.", "Preferisco il tè al caffè."], reponse: "Ti va di uscire stasera?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ça te dit ? »", options: ["Ti va?", "Ti dice?", "Ti vai?"], reponse: "Ti va?" },
    { type: "ordre", question: "Malheureusement, je ne peux pas venir.", mots: ["Purtroppo", "non", "posso", "venire."], reponses: ["Purtroppo non posso venire."] },
    { type: "dictee", audio: "Preferisco il tè al caffè.", traduction: "Je préfère le thé au café.", reponses: ["Preferisco il tè al caffè."] },
  ],
});

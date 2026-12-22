Cours.lecon("anglais", {
  id: "a2-u09-l02",
  titre: "Faire des achats",
  objectifs: ["Demander un prix, une taille", "Essayer et payer", "Rapporter un article"],
  vocabulaire: [
    { id: "en.size", en: "size", fr: "taille", exemple: { en: "What size are you?", fr: "Quelle taille faites-vous ?" } },
    { id: "en.try-on", en: "try on", fr: "essayer (un vêtement)", exemple: { en: "Can I try this on?", fr: "Puis-je l'essayer ?" } },
    { id: "en.it-fits", en: "it fits", fr: "ça me va (taille)", exemple: { en: "It doesn't fit me.", fr: "Ce n'est pas ma taille." } },
    { id: "en.it-suits-you", en: "it suits you", fr: "ça te va bien (style)", exemple: { en: "That colour really suits you.", fr: "Cette couleur te va vraiment bien." } },
    { id: "en.by-card", en: "by card", fr: "par carte", exemple: { en: "Can I pay by card?", fr: "Puis-je payer par carte ?" } },
    { id: "en.cash", en: "cash", fr: "espèces", exemple: { en: "Do you take cash?", fr: "Acceptez-vous les espèces ?" } },
    { id: "en.receipt", en: "receipt", fr: "ticket de caisse / reçu", note: "Le p est muet : « rissite ».", exemple: { en: "Could I have a receipt, please?", fr: "Puis-je avoir un reçu, s'il vous plaît ?" } },
    { id: "en.refund", en: "refund", fr: "remboursement", exemple: { en: "I'd like a refund, please.", fr: "Je voudrais être remboursé, s'il vous plaît." } },
  ],
  grammaire: `## Avec le vendeur
- *Can I help you? — I'm just looking, thanks.* — Je regarde seulement.
- *Do you have this in a medium?* — L'avez-vous en taille M ?
- *Where are the fitting rooms?* — Où sont les cabines ?
- *I'll take it.* — Je le prends.

## Fit ou suit ?
| Verbe | On parle de |
|---|---|
| *fit* | la **taille** : *These shoes don't fit.* |
| *suit* | le **style** : *Blue suits you.* |

## Bonnes affaires
*the sales* (les soldes), *on sale* (en promotion), *a bargain* (une affaire)

## Rapporter un article
*I'd like to return this. It's broken.* — Je voudrais rendre ceci. C'est cassé.`,
  exercices: [
    { type: "trous", question: "Can I ___ this on?", indice: "essayer", reponses: ["try"] },
    { type: "paires", paires: [["size", "taille"], ["try on", "essayer (un vêtement)"], ["it fits", "ça me va (taille)"], ["it suits you", "ça te va bien (style)"], ["by card", "par carte"]] },
    { type: "trous", question: "These shoes don't ___ me, they're too small.", indice: "aller (taille)", reponses: ["fit"] },
    { type: "ordre", question: "Quelle taille faites-vous ?", mots: ["What", "size", "are", "you?"], reponses: ["What size are you?"] },
    { type: "traduction", sens: "fr-en", question: "Puis-je payer par carte ?", reponses: ["Can I pay by card? / Can I pay with a card?"] },
    { type: "dictee", audio: "Can I try this on?", traduction: "Puis-je l'essayer ?", reponses: ["Can I try this on?"] },
    { type: "traduction", sens: "fr-en", question: "Je le prends. (dans un magasin)", reponses: ["I'll take it. / I'll have it. / I will take it. / I will have it."] },
    { type: "ecoute", audio: "It doesn't fit me.", traduction: "Ce n'est pas ma taille.", options: ["It doesn't fit me.", "That colour really suits you.", "Can I pay by card?"], reponse: "It doesn't fit me." },
    { type: "traduction", sens: "fr-en", question: "Je regarde seulement, merci.", reponses: ["I'm just looking, thanks. / I'm just looking, thank you. / I am just looking, thanks. / I am just looking, thank you."] },
    { type: "ordre", question: "Je voudrais être remboursé, s'il vous plaît.", mots: ["I'd", "like", "a", "refund,", "please."], reponses: ["I'd like a refund, please."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Le bleu te va bien. » (style)", options: ["Blue suits you.", "Blue fits you well on.", "Blue goes you."], reponse: "Blue suits you." },
    { type: "dictee", audio: "Could I have a receipt, please?", traduction: "Puis-je avoir un reçu, s'il vous plaît ?", reponses: ["Could I have a receipt, please?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "receipt : quelle lettre est muette ?", options: ["p", "c", "t"], reponse: "p" },
  ],
});

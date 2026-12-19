Cours.lecon("anglais", {
  id: "a1-u01-l04",
  titre: "La politesse",
  objectifs: ["Dire s'il te plaît, merci, de rien", "S'excuser et interpeller quelqu'un", "Distinguer « sorry » et « excuse me »"],
  vocabulaire: [
    { id: "en.please", en: "please", fr: "s'il te plaît / s'il vous plaît", note: "Les anglophones l'utilisent beaucoup : une demande sans « please » paraît sèche.", exemple: { en: "A coffee, please.", fr: "Un café, s'il vous plaît." } },
    { id: "en.thank-you", en: "thank you", fr: "merci", note: "Plus poli que « thanks ». Le « th » : langue entre les dents, comme un « s » zézayé.", exemple: { en: "Thank you, Mrs Smith.", fr: "Merci, madame Smith." } },
    { id: "en.thank-you-very-much", en: "thank you very much", fr: "merci beaucoup", exemple: { en: "Thank you very much!", fr: "Merci beaucoup !" } },
    { id: "en.you-re-welcome", en: "you're welcome", fr: "de rien / je vous en prie", note: "Réponse standard à « thank you ».", exemple: { en: "Thank you! — You're welcome.", fr: "Merci ! — De rien." } },
    { id: "en.sorry", en: "sorry", fr: "pardon / désolé(e)", note: "Pour s'excuser APRÈS une faute (bousculer quelqu'un, être en retard).", exemple: { en: "Sorry, I'm late.", fr: "Désolé, je suis en retard." } },
    { id: "en.excuse-me", en: "excuse me", fr: "excusez-moi", note: "Pour attirer l'attention AVANT de demander quelque chose.", exemple: { en: "Excuse me, where is the station?", fr: "Excusez-moi, où est la gare ?" } },
    { id: "en.a-coffee", en: "a coffee", fr: "un café", exemple: { en: "A coffee, please.", fr: "Un café, s'il vous plaît." } },
    { id: "en.yes", en: "yes", fr: "oui", exemple: { en: "Yes, please.", fr: "Oui, s'il vous plaît." } },
    { id: "en.no", en: "no", fr: "non", exemple: { en: "No, thank you.", fr: "Non, merci." } },
    { id: "en.late", en: "late", fr: "en retard", exemple: { en: "Sorry, I'm late!", fr: "Désolé, je suis en retard !" } },
    { id: "en.no-problem", en: "no problem", fr: "pas de problème", exemple: { en: "Sorry! — No problem.", fr: "Pardon ! — Pas de problème." } },
    { id: "en.pardon", en: "pardon?", fr: "pardon ? (je n'ai pas compris)", note: "Pour demander de répéter. On dit aussi « Sorry? » avec une intonation montante.", exemple: { en: "Pardon? Can you repeat, please?", fr: "Pardon ? Vous pouvez répéter, s'il vous plaît ?" } },
  ],
  grammaire: `## Remercier et répondre
| On dit | On répond |
|---|---|
| *Thanks.* / *Thank you.* | *You're welcome.* |
| *Thank you very much.* | *You're welcome.* / *No problem.* |

## Accepter ou refuser poliment
- *Yes, please.* — Oui, s'il vous plaît.
- *No, thank you.* / *No, thanks.* — Non, merci.

En anglais, on ne répond **jamais** juste « Yes » ou « No » à une offre : on ajoute *please* ou *thank you*.

## Sorry ou excuse me ?
C'est le piège principal de la leçon :
- **Excuse me** : **avant**, pour attirer l'attention ou passer. *Excuse me, where is the station?*
- **Sorry** : **après**, pour s'excuser d'une faute. *Sorry, I'm late.*
- **Pardon?** ou **Sorry?** : pour faire répéter.

*You're* = *You are*.`,
  exercices: [
    { type: "paires", paires: [["please", "s'il vous plaît"], ["yes", "oui"], ["no", "non"], ["late", "en retard"], ["no problem", "pas de problème"]] },
    { type: "qcm", consigne: "Vous voulez demander votre chemin à un passant. Vous commencez par :", question: "Interpeller quelqu'un", options: ["Excuse me…", "Sorry…", "You're welcome…"], reponse: "Excuse me…", explication: "« Excuse me » sert à attirer l'attention AVANT de demander. « Sorry » s'utilise pour s'excuser après une faute." },
    { type: "qcm", consigne: "Vous marchez sur le pied de quelqu'un. Vous dites :", question: "S'excuser", options: ["Sorry!", "Excuse me!", "Please!"], reponse: "Sorry!" },
    { type: "traduction", sens: "fr-en", question: "Merci beaucoup !", reponses: ["Thank you very much!"] },
    { type: "trous", question: "Thank you! — You're ___.", indice: "de rien", reponses: ["welcome"] },
    { type: "traduction", sens: "fr-en", question: "Non, merci.", reponses: ["No, thank you. / No, thanks."] },
    { type: "ecoute", audio: "Yes, please.", traduction: "Oui, s'il vous plaît.", options: ["Yes, please.", "No, thanks.", "Excuse me."], reponse: "Yes, please." },
    { type: "ordre", question: "Désolé, je suis en retard.", mots: ["Sorry,", "I'm", "late."], reponses: ["Sorry, I'm late."] },
    { type: "traduction", sens: "en-fr", question: "You're welcome.", reponses: ["De rien. / Je vous en prie. / Je t'en prie. / Avec plaisir."] },
    { type: "dictee", audio: "Excuse me, Mr Smith.", traduction: "Excusez-moi, monsieur Smith.", reponses: ["Excuse me, Mr Smith."] },
    { type: "traduction", sens: "fr-en", question: "Un café, s'il vous plaît.", reponses: ["A coffee, please. / One coffee, please."] },
    { type: "qcm", consigne: "Vous n'avez pas compris ce qu'on vous a dit. Vous dites :", question: "Faire répéter", options: ["Pardon?", "No problem.", "You're welcome."], reponse: "Pardon?" },
    { type: "dictee", audio: "Sorry! — No problem.", traduction: "Pardon ! — Pas de problème.", reponses: ["Sorry! No problem."] },
    { type: "traduction", sens: "fr-en", question: "Merci, madame Brown. Au revoir !", reponses: ["Thank you, Mrs Brown. Goodbye! / Thanks, Mrs Brown. Goodbye! / Thank you, Mrs Brown. Bye!"] },
  ],
});

Cours.lecon("neerlandais", {
  id: "a1-u01-l04",
  titre: "La politesse",
  objectifs: ["Demander poliment et remercier", "S'excuser et interpeller quelqu'un", "Comprendre les sens de « alsjeblieft »"],
  vocabulaire: [
    { id: "nl.alsjeblieft", en: "alsjeblieft", fr: "s'il te plaît / voilà", note: "Avec « jij ». Sert aussi à tendre quelque chose : « voilà ». Se dit « alsyeblift ».", exemple: { en: "Een koffie, alsjeblieft.", fr: "Un café, s'il te plaît." } },
    { id: "nl.alstublieft", en: "alstublieft", fr: "s'il vous plaît / voilà", note: "Avec « u ». Les deux formes s'abrègent « a.u.b. » et « a.j.b. » à l'écrit.", exemple: { en: "Een thee, alstublieft.", fr: "Un thé, s'il vous plaît." } },
    { id: "nl.dank-je-wel", en: "dank je wel", fr: "merci beaucoup", note: "Avec « u » : « dank u wel ». Aussi : « bedankt ».", exemple: { en: "Dank je wel, Sanne!", fr: "Merci beaucoup, Sanne !" } },
    { id: "nl.bedankt", en: "bedankt", fr: "merci", exemple: { en: "Bedankt voor de koffie!", fr: "Merci pour le café !" } },
    { id: "nl.graag-gedaan", en: "graag gedaan", fr: "de rien / avec plaisir", exemple: { en: "Dank je wel! Graag gedaan.", fr: "Merci beaucoup ! De rien." } },
    { id: "nl.sorry", en: "sorry", fr: "pardon / désolé", note: "Très courant, pour presque toutes les excuses.", exemple: { en: "Sorry, ik ben te laat.", fr: "Désolé, je suis en retard." } },
    { id: "nl.pardon", en: "pardon", fr: "pardon / excusez-moi", note: "Pour passer ou interpeller. Accent sur la 2e syllabe.", exemple: { en: "Pardon, waar is het station?", fr: "Excusez-moi, où est la gare ?" } },
    { id: "nl.het-spijt-me", en: "het spijt me", fr: "je suis désolé(e)", note: "Pour un vrai regret.", exemple: { en: "Het spijt me heel erg.", fr: "Je suis vraiment désolé." } },
    { id: "nl.ja-nee", en: "ja / nee", fr: "oui / non", note: "« ja » = « ya », « nee » = « né ».", exemple: { en: "Ja, graag.", fr: "Oui, volontiers." } },
    { id: "nl.graag", en: "graag", fr: "volontiers / avec plaisir", note: "Mot clé pour demander poliment : « ik wil graag… » (je voudrais…).", exemple: { en: "Ik wil graag een koffie.", fr: "Je voudrais un café." } },
    { id: "nl.oke", en: "oké", fr: "d'accord", exemple: { en: "Oké, tot straks!", fr: "D'accord, à tout à l'heure !" } },
    { id: "nl.koffie", en: "de koffie", fr: "le café", exemple: { en: "De koffie is lekker.", fr: "Le café est bon." } },
  ],
  grammaire: `## Alsjeblieft : s'il te plaît ET voilà
- *Een koffie, alsjeblieft.* — Un café, s'il te plaît.
- En tendant quelque chose : *Alsjeblieft!* — Voilà !

Avec **u** : *alstublieft*. Le serveur qui vous apporte votre café dira souvent *alstublieft* (voilà).

## Remercier
*dank je* / *bedankt* (merci) → *dank je wel* (merci beaucoup). Avec **u** : *dank u*, *dank u wel*. Réponse : *graag gedaan* (de rien).

## S'excuser
| Situation | Formule |
|---|---|
| Interpeller, passer | *pardon* |
| Petite excuse | *sorry* |
| Vrai regret | *het spijt me* |

## Demander poliment : graag
**Graag** (volontiers) est le mot magique :
- *Ik wil graag een koffie.* — Je voudrais un café.
- *Ja, graag!* — Oui, volontiers !

Les Néerlandais sont **directs** : une demande simple et claire, avec *graag* et *alsjeblieft*, est parfaitement polie.`,
  exercices: [
    { type: "paires", paires: [["graag gedaan", "de rien"], ["het spijt me", "je suis désolé"], ["bedankt", "merci"], ["ja, graag", "oui, volontiers"]] },
    { type: "qcm", consigne: "Quelqu'un vous dit « dank je wel ». Que répondez-vous ?", question: "Répondre", options: ["Graag gedaan!", "Pardon!", "Het spijt me!"], reponse: "Graag gedaan!" },
    { type: "qcm", consigne: "Le serveur pose votre café devant vous et dit « Alstublieft! ». Que veut-il dire ?", question: "Alstublieft!", audio: "Alstublieft!", options: ["Voilà !", "S'il vous plaît, payez !", "Pardon !"], reponse: "Voilà !", explication: "« Alstublieft / alsjeblieft » veut dire « s'il vous plaît » mais aussi « voilà » en tendant quelque chose." },
    { type: "traduction", sens: "fr-en", question: "Merci beaucoup, Sanne !", reponses: ["Dank je wel, Sanne!"] },
    { type: "traduction", sens: "en-fr", question: "Sorry, ik ben te laat.", reponses: ["Désolé, je suis en retard. / Pardon, je suis en retard."] },
    { type: "ecoute", audio: "Ik wil graag een koffie.", traduction: "Je voudrais un café.", options: ["Ik wil graag een koffie.", "Ik wil graag een thee.", "Ik heb graag een koffie."], reponse: "Ik wil graag een koffie." },
    { type: "trous", question: "Dank je wel! — Graag ___.", indice: "fait (de rien)", reponses: ["gedaan"] },
    { type: "ordre", question: "Excusez-moi, où est la gare ?", mots: ["Pardon,", "waar", "is", "het", "station?"], reponses: ["Pardon, waar is het station?"] },
    { type: "traduction", sens: "fr-en", question: "Un café, s'il te plaît.", reponses: ["Een koffie, alsjeblieft."] },
    { type: "dictee", audio: "Oké, tot straks!", traduction: "D'accord, à tout à l'heure !", reponses: ["Oké, tot straks! / Oke, tot straks!"] },
    { type: "qcm", consigne: "Vous devez annoncer une mauvaise nouvelle. Comment exprimer un vrai regret ?", question: "Regret", options: ["Het spijt me.", "Pardon.", "Graag gedaan."], reponse: "Het spijt me." },
    { type: "trous", question: "Ik wil ___ een thee. (volontiers)", indice: "volontiers", reponses: ["graag"] },
    { type: "traduction", sens: "fr-en", question: "Oui, volontiers.", reponses: ["Ja, graag."] },
    { type: "dictee", audio: "Het spijt me heel erg.", traduction: "Je suis vraiment désolé.", reponses: ["Het spijt me heel erg."] },
    { type: "traduction", sens: "en-fr", question: "Bedankt voor de koffie!", reponses: ["Merci pour le café !"] },
  ],
});

Cours.lecon("allemand", {
  id: "a1-u01-l04",
  titre: "La politesse",
  objectifs: ["Demander poliment et remercier", "S'excuser et interpeller quelqu'un", "Comprendre les sens de « bitte »"],
  vocabulaire: [
    { id: "de.bitte", en: "bitte", fr: "s'il te plaît / s'il vous plaît", note: "Aussi « de rien » et « je vous en prie ».", exemple: { en: "Einen Kaffee, bitte.", fr: "Un café, s'il vous plaît." } },
    { id: "de.danke-schoen", en: "danke schön", fr: "merci beaucoup", note: "Aussi : « vielen Dank ».", exemple: { en: "Danke schön, Frau Müller!", fr: "Merci beaucoup, madame Müller !" } },
    { id: "de.bitte-schoen", en: "bitte schön", fr: "je vous en prie", note: "Réponse à « danke schön », ou en tendant quelque chose : « voilà ».", exemple: { en: "Danke! Bitte schön.", fr: "Merci ! Je vous en prie." } },
    { id: "de.gern-geschehen", en: "gern geschehen", fr: "avec plaisir / de rien", exemple: { en: "Vielen Dank! Gern geschehen.", fr: "Merci beaucoup ! Avec plaisir." } },
    { id: "de.entschuldigung", en: "Entschuldigung", fr: "pardon / excusez-moi", note: "Pour interpeller quelqu'un ou pour une petite gêne.", exemple: { en: "Entschuldigung, wo ist der Bahnhof?", fr: "Excusez-moi, où est la gare ?" } },
    { id: "de.es-tut-mir-leid", en: "es tut mir leid", fr: "je suis désolé(e)", note: "Pour un vrai regret. Mot à mot : « ça me fait de la peine ».", exemple: { en: "Es tut mir leid.", fr: "Je suis désolé." } },
    { id: "de.ja-nein", en: "ja / nein", fr: "oui / non", note: "« ja » se dit « ya ».", exemple: { en: "Ja, bitte.", fr: "Oui, s'il vous plaît." } },
    { id: "de.ich-moechte", en: "ich möchte", fr: "je voudrais", note: "La formule polie pour demander.", exemple: { en: "Ich möchte einen Kaffee.", fr: "Je voudrais un café." } },
    { id: "de.okay", en: "okay", fr: "d'accord", note: "Très courant. Plus allemand : « alles klar » (c'est clair, entendu).", exemple: { en: "Okay, danke.", fr: "D'accord, merci." } },
    { id: "de.alles-klar", en: "alles klar", fr: "entendu / c'est noté", exemple: { en: "Alles klar, bis morgen!", fr: "Entendu, à demain !" } },
    { id: "de.moment", en: "einen Moment", fr: "un instant", exemple: { en: "Einen Moment, bitte.", fr: "Un instant, s'il vous plaît." } },
    { id: "de.kaffee", en: "der Kaffee", fr: "le café", note: "Masculin : « einen Kaffee » quand on le commande.", exemple: { en: "Der Kaffee ist heiß.", fr: "Le café est chaud." } },
  ],
  grammaire: `## Bitte : le mot à tout faire
**Bitte** veut dire :
- **s'il vous plaît** : *Einen Kaffee, bitte.*
- **de rien / je vous en prie** : *Danke! — Bitte!*
- **pardon ?** (pour faire répéter) : *Wie bitte?*
- **voilà** (en tendant quelque chose) : *Bitte schön.*

## Remercier
*danke* → *danke schön* / *vielen Dank* (merci beaucoup). Réponse : *bitte*, *bitte schön*, *gern geschehen*.

## S'excuser
| Situation | Formule |
|---|---|
| Interpeller, petite gêne | *Entschuldigung* |
| Vrai regret | *Es tut mir leid* |
| Faire répéter | *Wie bitte?* |

## Demander poliment
*Ich möchte…* (je voudrais) : *Ich möchte einen Kaffee.*

Vous remarquez **einen** et non **ein** : *der Kaffee* est masculin, et quand il est l'objet de la phrase, l'article change. C'est l'**accusatif** : on le verra en détail. Pour l'instant, retenez *einen Kaffee*.`,
  exercices: [
    { type: "paires", paires: [["bitte", "s'il vous plaît"], ["es tut mir leid", "je suis désolé"], ["alles klar", "entendu"], ["danke schön", "merci beaucoup"]] },
    { type: "qcm", consigne: "Quelqu'un vous dit « danke ». Que répondez-vous ?", question: "Répondre", options: ["Bitte!", "Entschuldigung!", "Tschüss!"], reponse: "Bitte!" },
    { type: "qcm", consigne: "Vous n'avez pas compris. Comment faire répéter poliment ?", question: "Faire répéter", options: ["Wie bitte?", "Danke schön?", "Alles klar?"], reponse: "Wie bitte?", explication: "« Wie bitte? » = « Pardon ? / Comment ? » : la formule polie pour faire répéter. « Was? » (quoi ?) est familier." },
    { type: "traduction", sens: "fr-en", question: "Merci beaucoup, madame Müller !", reponses: ["Danke schön, Frau Müller! / Vielen Dank, Frau Müller!"] },
    { type: "traduction", sens: "en-fr", question: "Einen Moment, bitte.", reponses: ["Un instant, s'il vous plaît. / Un moment, s'il vous plaît. / Un instant, s'il te plaît."] },
    { type: "ecoute", audio: "Ich möchte einen Kaffee.", traduction: "Je voudrais un café.", options: ["Ich möchte einen Kaffee.", "Ich mache einen Kaffee.", "Ich möchte ein Wasser."], reponse: "Ich möchte einen Kaffee." },
    { type: "trous", question: "Vielen Dank! — Gern ___.", indice: "avec plaisir", reponses: ["geschehen"] },
    { type: "ordre", question: "Excusez-moi, où est la gare ?", mots: ["Entschuldigung,", "wo", "ist", "der", "Bahnhof?"], reponses: ["Entschuldigung, wo ist der Bahnhof?"] },
    { type: "traduction", sens: "fr-en", question: "Je suis désolé.", reponses: ["Es tut mir leid."] },
    { type: "dictee", audio: "Alles klar, bis morgen!", traduction: "Entendu, à demain !", reponses: ["Alles klar, bis morgen!"] },
    { type: "qcm", consigne: "Un ami vous annonce une mauvaise nouvelle. Que dites-vous ?", question: "Exprimer un regret", options: ["Es tut mir leid.", "Entschuldigung.", "Bitte schön."], reponse: "Es tut mir leid.", explication: "« Entschuldigung » sert à interpeller ou pour une petite gêne ; « es tut mir leid » exprime un vrai regret." },
    { type: "trous", question: "Ich ___ einen Kaffee, bitte. (voudrais)", indice: "voudrais", reponses: ["möchte / moechte"] },
    { type: "traduction", sens: "fr-en", question: "Oui, s'il vous plaît.", reponses: ["Ja, bitte."] },
    { type: "dictee", audio: "Es tut mir leid.", traduction: "Je suis désolé.", reponses: ["Es tut mir leid."] },
    { type: "traduction", sens: "en-fr", question: "Entschuldigung, wo ist der Bahnhof?", reponses: ["Excusez-moi, où est la gare ?"] },
  ],
});

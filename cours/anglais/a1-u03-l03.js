Cours.lecon("anglais", {
  id: "a1-u03-l03",
  titre: "L'heure",
  objectifs: ["Demander l'heure", "Dire l'heure avec o'clock, half past, quarter past/to", "Utiliser a.m. et p.m."],
  vocabulaire: [
    { id: "en.what-time-is-it", en: "what time is it?", fr: "quelle heure est-il ?", exemple: { en: "Excuse me, what time is it?", fr: "Excusez-moi, quelle heure est-il ?" } },
    { id: "en.it-s", en: "it's", fr: "il est (pour l'heure)", note: "Pour l'heure, on utilise toujours « it ».", exemple: { en: "It's ten o'clock.", fr: "Il est dix heures." } },
    { id: "en.o-clock", en: "o'clock", fr: "heure(s) pile", note: "Seulement pour les heures pile : « three o'clock ».", exemple: { en: "It's three o'clock.", fr: "Il est trois heures." } },
    { id: "en.half-past", en: "half past", fr: "et demie", note: "« half past two » = 2 h 30 (mot à mot : la moitié après deux).", exemple: { en: "It's half past two.", fr: "Il est deux heures et demie." } },
    { id: "en.quarter-past", en: "quarter past", fr: "et quart", exemple: { en: "It's quarter past six.", fr: "Il est six heures et quart." } },
    { id: "en.quarter-to", en: "quarter to", fr: "moins le quart", note: "« quarter to nine » = 8 h 45 (le quart AVANT neuf).", exemple: { en: "It's quarter to nine.", fr: "Il est neuf heures moins le quart." } },
    { id: "en.past", en: "past", fr: "après / et (minutes)", exemple: { en: "It's ten past four.", fr: "Il est quatre heures dix." } },
    { id: "en.to", en: "to", fr: "moins (minutes)", exemple: { en: "It's five to eleven.", fr: "Il est onze heures moins cinq." } },
    { id: "en.am", en: "a.m.", fr: "du matin (de minuit à midi)", exemple: { en: "It's 7 a.m.", fr: "Il est 7 h du matin." } },
    { id: "en.pm", en: "p.m.", fr: "de l'après-midi / du soir (de midi à minuit)", note: "Les anglophones utilisent peu le format 24 h à l'oral : 15 h = 3 p.m.", exemple: { en: "It's 3 p.m.", fr: "Il est 15 h." } },
    { id: "en.midday", en: "midday", fr: "midi", exemple: { en: "It's midday.", fr: "Il est midi." } },
    { id: "en.midnight", en: "midnight", fr: "minuit", exemple: { en: "It's midnight. Good night!", fr: "Il est minuit. Bonne nuit !" } },
    { id: "en.at", en: "at", fr: "à (une heure)", exemple: { en: "See you at five!", fr: "À cinq heures !" } },
  ],
  grammaire: `## Demander l'heure
- ***What time is it?*** — Quelle heure est-il ?
- Réponse : ***It's** …* — Il est …

## Les heures pile : o'clock
- 3 h 00 → *It's three o'clock.*

## Les minutes : past et to
On part de l'heure la plus proche :
- **past** = après l'heure (de 1 à 30 minutes)
- **to** = avant l'heure suivante (de 31 à 59 minutes)

| Heure | En anglais |
|---|---|
| 6 h 10 | *ten past six* |
| 6 h 15 | *quarter past six* |
| 6 h 30 | *half past six* |
| 6 h 45 | *quarter to seven* |
| 6 h 55 | *five to seven* |

Piège : 6 h 45 se dit avec l'heure **suivante** : *quarter to **seven***.

## La manière « digitale », plus simple
On peut aussi lire l'heure comme sur un écran : 6 h 45 → *six forty-five*. C'est très courant et toujours correct.

## Matin ou soir : a.m. / p.m.
- *7 a.m.* = 7 h · *7 p.m.* = 19 h

## à + heure : at
- *See you **at** five.* — À cinq heures.`,
  exercices: [
    { type: "paires", paires: [["o'clock", "heure pile"], ["half past", "et demie"], ["quarter past", "et quart"], ["quarter to", "moins le quart"], ["midnight", "minuit"]] },
    { type: "qcm", consigne: "Quelle heure est-il ?", question: "It's half past two.", audio: "It's half past two.", options: ["2 h 30", "1 h 30", "2 h 15"], reponse: "2 h 30" },
    { type: "qcm", consigne: "Quelle heure est-il ?", question: "It's quarter to nine.", audio: "It's quarter to nine.", options: ["8 h 45", "9 h 15", "9 h 45"], reponse: "8 h 45", explication: "« quarter to nine » = le quart avant neuf heures = 8 h 45." },
    { type: "traduction", sens: "fr-en", question: "Quelle heure est-il ?", reponses: ["What time is it?"] },
    { type: "traduction", sens: "fr-en", consigne: "Dites l'heure en anglais (avec o'clock)", question: "Il est dix heures.", reponses: ["It's ten o'clock. / It is ten o'clock."] },
    { type: "trous", question: "6 h 15 → It's quarter ___ six.", indice: "après", reponses: ["past"] },
    { type: "trous", question: "4 h 50 → It's ten ___ five.", indice: "moins", reponses: ["to"] },
    { type: "ecoute", consigne: "Quelle heure entendez-vous ?", audio: "It's quarter past seven.", traduction: "Il est sept heures et quart.", options: ["7 h 15", "6 h 45", "7 h 45"], reponse: "7 h 15" },
    { type: "traduction", sens: "fr-en", consigne: "Dites l'heure en anglais (avec half past)", question: "Il est trois heures et demie.", reponses: ["It's half past three. / It is half past three."] },
    { type: "qcm", consigne: "Comment dit-on 19 h ?", question: "19 h", options: ["7 p.m.", "7 a.m.", "9 p.m."], reponse: "7 p.m." },
    { type: "dictee", audio: "It's midday.", traduction: "Il est midi.", reponses: ["It's midday. / It is midday."] },
    { type: "ordre", question: "Excusez-moi, quelle heure est-il ?", mots: ["Excuse", "me,", "what", "time", "is", "it?"], reponses: ["Excuse me, what time is it?"] },
    { type: "traduction", sens: "fr-en", question: "À cinq heures !", reponses: ["See you at five! / At five! / See you at five o'clock! / At five o'clock!"] },
    { type: "dictee", audio: "It's five to eleven.", traduction: "Il est onze heures moins cinq.", reponses: ["It's five to eleven. / It is five to eleven."] },
    { type: "traduction", sens: "en-fr", question: "It's ten past four.", reponses: ["Il est quatre heures dix. / Il est 4 h 10. / Il est 16 h 10."] },
  ],
});

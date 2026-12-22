Cours.lecon("allemand", {
  id: "a1-u07-l01",
  titre: "Wie spät ist es?",
  objectifs: ["Demander l'heure", "Dire l'heure", "Éviter le piège de halb"],
  vocabulaire: [
    { id: "de.wie-spat-ist-es", en: "wie spät ist es?", fr: "quelle heure est-il ?", exemple: { en: "Entschuldigung, wie spät ist es?", fr: "Excusez-moi, quelle heure est-il ?" } },
    { id: "de.es-ist-drei-uhr", en: "es ist drei Uhr", fr: "il est trois heures", exemple: { en: "Es ist drei Uhr nachts.", fr: "Il est trois heures du matin." } },
    { id: "de.halb", en: "halb", fr: "et demie (de l'heure suivante)", note: "halb acht = 7 h 30.", exemple: { en: "Es ist halb acht.", fr: "Il est sept heures et demie." } },
    { id: "de.viertel-nach", en: "Viertel nach", fr: "et quart", exemple: { en: "Es ist Viertel nach neun.", fr: "Il est neuf heures et quart." } },
    { id: "de.viertel-vor", en: "Viertel vor", fr: "moins le quart", exemple: { en: "Es ist Viertel vor zwei.", fr: "Il est deux heures moins le quart." } },
    { id: "de.um", en: "um", fr: "à (heure)", exemple: { en: "Der Film beginnt um acht.", fr: "Le film commence à huit heures." } },
  ],
  grammaire: `## Halb regarde l'heure suivante
| Heure | Allemand |
|---|---|
| 7 h 00 | *sieben Uhr* |
| 7 h 10 | *zehn nach sieben* |
| 7 h 15 | *Viertel nach sieben* |
| **7 h 30** | ***halb acht*** |
| 7 h 45 | *Viertel vor acht* |
| 7 h 55 | *fünf vor acht* |

*halb acht* = « à moitié de huit ». C'est l'erreur qui fait rater les rendez-vous !

## Officiel
*19.30 Uhr = neunzehn Uhr dreißig* (gares, radio)

## À quelle heure ?
***Um** wie viel Uhr…? — **Um** sieben.* ; *von neun **bis** fünf* : de neuf à cinq`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "7 h 30", options: ["halb acht", "halb sieben", "acht halb"], reponse: "halb acht" },
    { type: "paires", paires: [["wie spät ist es?", "quelle heure est-il ?"], ["es ist drei Uhr", "il est trois heures"], ["halb", "et demie (de l'heure suivante)"], ["Viertel nach", "et quart"], ["Viertel vor", "moins le quart"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "14 h 45", options: ["Viertel vor drei", "Viertel nach drei", "Viertel vor zwei"], reponse: "Viertel vor drei" },
    { type: "ordre", question: "Excusez-moi, quelle heure est-il ?", mots: ["Entschuldigung,", "wie", "spät", "ist", "es?"], reponses: ["Entschuldigung, wie spät ist es?"] },
    { type: "trous", question: "Der Kurs beginnt ___ neun.", indice: "à", reponses: ["um"] },
    { type: "dictee", audio: "Es ist drei Uhr nachts.", traduction: "Il est trois heures du matin.", reponses: ["Es ist drei Uhr nachts."] },
    { type: "traduction", sens: "fr-en", question: "Quelle heure est-il ?", reponses: ["Wie spät ist es? / Wie viel Uhr ist es?"] },
    { type: "ecoute", audio: "Es ist halb acht.", traduction: "Il est sept heures et demie.", options: ["Es ist halb acht.", "Es ist Viertel nach neun.", "Es ist Viertel vor zwei."], reponse: "Es ist halb acht." },
    { type: "traduction", sens: "fr-en", question: "Il est neuf heures et quart.", reponses: ["Es ist Viertel nach neun."] },
    { type: "ordre", question: "Le film commence à huit heures.", mots: ["Der", "Film", "beginnt", "um", "acht."], reponses: ["Der Film beginnt um acht."] },
    { type: "dictee", audio: "Es ist Viertel vor zwei.", traduction: "Il est deux heures moins le quart.", reponses: ["Es ist Viertel vor zwei."] },
  ],
});

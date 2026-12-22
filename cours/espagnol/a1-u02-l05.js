Cours.lecon("espagnol", {
  id: "a1-u02-l05",
  titre: "L'alphabet et l'accent écrit",
  objectifs: ["Épeler son nom", "Savoir où accentuer un mot", "Comprendre l'accent écrit"],
  vocabulaire: [
    { id: "es.la-letra", en: "la letra", fr: "la lettre", exemple: { en: "Es la letra eñe.", fr: "C'est la lettre ñ." } },
    { id: "es.el-apellido", en: "el apellido", fr: "le nom de famille", exemple: { en: "Mi apellido es García.", fr: "Mon nom de famille est García." } },
    { id: "es.como-se-escribe", en: "¿cómo se escribe?", fr: "comment ça s'écrit ?", exemple: { en: "¿Cómo se escribe tu nombre?", fr: "Comment s'écrit ton prénom ?" } },
    { id: "es.el-nombre", en: "el nombre", fr: "le prénom / le nom", exemple: { en: "Mi nombre es Julia.", fr: "Mon prénom est Julia." } },
    { id: "es.la-palabra", en: "la palabra", fr: "le mot", exemple: { en: "Es una palabra difícil.", fr: "C'est un mot difficile." } },
    { id: "es.el-cafe", en: "el café", fr: "le café", exemple: { en: "El café está caliente.", fr: "Le café est chaud." } },
  ],
  grammaire: `## Quelques lettres
| Lettre | Nom |
|---|---|
| h | *hache* (toujours muette) |
| j | *jota* |
| ñ | *eñe* |
| v | *uve* |
| y | *ye* |
| z | *zeta* |

## Où tombe l'accent ?
- mot fini par voyelle, **n** ou **s** : avant-dernière syllabe — *CAsa*, *HAblan*
- mot fini par une autre consonne : dernière — *hoTEL*, *espaÑOL*
- sinon, on **écrit** l'accent — *café*, *música*, *difícil*

## L'accent qui distingue
*tú* (toi) / *tu* (ton) ; *él* (il) / *el* (le) ; *sí* (oui) / *si* (si)`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Dans « hotel », on accentue", options: ["la dernière syllabe", "la première", "aucune"], reponse: "la dernière syllabe" },
    { type: "paires", paires: [["la letra", "la lettre"], ["el apellido", "le nom de famille"], ["¿cómo se escribe?", "comment ça s'écrit ?"], ["el nombre", "le prénom / le nom"], ["la palabra", "le mot"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« tú » veut dire", options: ["tu, toi", "ton", "tout"], reponse: "tu, toi" },
    { type: "ordre", question: "C'est la lettre ñ.", mots: ["Es", "la", "letra", "eñe."], reponses: ["Es la letra eñe."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle lettre est muette ?", options: ["h", "j", "ñ"], reponse: "h" },
    { type: "dictee", audio: "Mi apellido es García.", traduction: "Mon nom de famille est García.", reponses: ["Mi apellido es García."] },
    { type: "trous", question: "Mi ___ es García.", indice: "nom de famille", reponses: ["apellido"] },
    { type: "ecoute", audio: "¿Cómo se escribe tu nombre?", traduction: "Comment s'écrit ton prénom ?", options: ["¿Cómo se escribe tu nombre?", "Mi nombre es Julia.", "Es una palabra difícil."], reponse: "¿Cómo se escribe tu nombre?" },
    { type: "traduction", sens: "fr-en", question: "Comment ça s'écrit ?", reponses: ["¿Cómo se escribe?"] },
    { type: "ordre", question: "Le café est chaud.", mots: ["El", "café", "está", "caliente."], reponses: ["El café está caliente."] },
    { type: "dictee", audio: "Es una palabra difícil.", traduction: "C'est un mot difficile.", reponses: ["Es una palabra difícil."] },
  ],
});

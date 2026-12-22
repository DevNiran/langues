Cours.lecon("italien", {
  id: "a1-u07-l01",
  titre: "Che ore sono?",
  objectifs: ["Demander l'heure", "Dire l'heure", "Donner un horaire"],
  vocabulaire: [
    { id: "it.che-ore-sono", en: "che ore sono?", fr: "quelle heure est-il ?", exemple: { en: "Scusi, che ore sono?", fr: "Pardon, quelle heure est-il ?" } },
    { id: "it.sono-le-tre", en: "sono le tre", fr: "il est trois heures", exemple: { en: "Sono le tre e dieci.", fr: "Il est trois heures dix." } },
    { id: "it.e-l-una", en: "è l'una", fr: "il est une heure", exemple: { en: "È l'una e mezza.", fr: "Il est une heure et demie." } },
    { id: "it.meno", en: "meno", fr: "moins", exemple: { en: "Sono le otto meno un quarto.", fr: "Il est huit heures moins le quart." } },
    { id: "it.alle-nove", en: "alle nove", fr: "à neuf heures", exemple: { en: "Il negozio apre alle nove.", fr: "Le magasin ouvre à neuf heures." } },
    { id: "it.mezzogiorno", en: "mezzogiorno", fr: "midi", exemple: { en: "Pranziamo a mezzogiorno.", fr: "Nous déjeunons à midi." } },
  ],
  grammaire: `## Sono le…, è…
| Heure | Italien |
|---|---|
| 1 h 00 | *è l'una* |
| 12 h 00 | *è mezzogiorno* |
| 0 h 00 | *è mezzanotte* |
| 4 h 00 | *sono le quattro* |
| 4 h 15 | *sono le quattro e un quarto* |
| 4 h 30 | *sono le quattro e mezza* |
| 4 h 45 | *sono le cinque meno un quarto* |

## À quelle heure ?
*A che ora…? — **Alle** sette.* — *All'una.* — *A mezzogiorno.*

*dalle nove alle cinque* : de neuf heures à cinq heures

## Che ora è?
Aussi correct que *Che ore sono?*`,
  exercices: [
    { type: "trous", question: "___ le cinque.", indice: "il est", reponses: ["Sono"] },
    { type: "paires", paires: [["che ore sono?", "quelle heure est-il ?"], ["sono le tre", "il est trois heures"], ["è l'una", "il est une heure"], ["meno", "moins"], ["alle nove", "à neuf heures"]] },
    { type: "trous", question: "Il film inizia ___ otto.", indice: "à", reponses: ["alle"] },
    { type: "ordre", question: "Pardon, quelle heure est-il ?", mots: ["Scusi,", "che", "ore", "sono?"], reponses: ["Scusi, che ore sono?"] },
    { type: "traduction", sens: "fr-en", question: "Quelle heure est-il ?", reponses: ["Che ore sono? / Che ora è?"] },
    { type: "dictee", audio: "Sono le tre e dieci.", traduction: "Il est trois heures dix.", reponses: ["Sono le tre e dieci."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il est une heure. »", options: ["È l'una.", "Sono l'una.", "Sono le una."], reponse: "È l'una." },
    { type: "ecoute", audio: "È l'una e mezza.", traduction: "Il est une heure et demie.", options: ["È l'una e mezza.", "Sono le otto meno un quarto.", "Il negozio apre alle nove."], reponse: "È l'una e mezza." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "4 h 45", options: ["le cinque meno un quarto", "le quattro meno un quarto", "le cinque e un quarto"], reponse: "le cinque meno un quarto" },
    { type: "ordre", question: "Nous déjeunons à midi.", mots: ["Pranziamo", "a", "mezzogiorno."], reponses: ["Pranziamo a mezzogiorno."] },
    { type: "dictee", audio: "Il negozio apre alle nove.", traduction: "Le magasin ouvre à neuf heures.", reponses: ["Il negozio apre alle nove."] },
  ],
});

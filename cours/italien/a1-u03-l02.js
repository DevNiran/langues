Cours.lecon("italien", {
  id: "a1-u03-l02",
  titre: "Les nombres de 20 à 100",
  objectifs: ["Compter jusqu'à 100", "Attacher les unités", "Lire les centaines et les milliers"],
  vocabulaire: [
    { id: "it.cento", en: "cento", fr: "cent", exemple: { en: "Mio nonno ha cento anni.", fr: "Mon grand-père a cent ans." } },
    { id: "it.trenta", en: "trenta", fr: "trente", exemple: { en: "Aprile ha trenta giorni.", fr: "Avril a trente jours." } },
    { id: "it.cinquanta", en: "cinquanta", fr: "cinquante", exemple: { en: "Costa cinquanta euro.", fr: "Ça coûte cinquante euros." } },
    { id: "it.ventuno", en: "ventuno", fr: "vingt et un", exemple: { en: "Siamo in ventuno in classe.", fr: "Nous sommes vingt et un en classe." } },
    { id: "it.ottantotto", en: "ottantotto", fr: "quatre-vingt-huit", exemple: { en: "Il pianoforte ha ottantotto tasti.", fr: "Le piano a quatre-vingt-huit touches." } },
    { id: "it.mille", en: "mille", fr: "mille", note: "Pluriel : duemila, tremila.", exemple: { en: "Mille grazie a tutti!", fr: "Mille mercis à tous !" } },
  ],
  grammaire: `## Les dizaines
| | | |
|---|---|---|
| 20 *venti* | 50 *cinquanta* | 80 *ottanta* |
| 30 *trenta* | 60 *sessanta* | 90 *novanta* |
| 40 *quaranta* | 70 *settanta* | 100 *cento* |

70 et 90 sont réguliers : pas de « soixante-dix » ici !

## Tout s'attache
*ventidue, trentacinque, novantanove*.
- devant **uno** et **otto**, la voyelle tombe : *vent**uno**, vent**otto***
- avec **tre**, un accent : *ventitr**é***

## Au-delà
| | |
|---|---|
| 200 | *duecento* |
| 1 000 | *mille* |
| 2 000 | *due**mila*** |
| 1 000 000 | *un milione* |

*cento* ne change jamais. L'année se lit d'un bloc : 1995 *millenovecentonovantacinque*.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "28", options: ["ventotto", "ventiotto", "venteotto"], reponse: "ventotto" },
    { type: "paires", paires: [["cento", "cent"], ["trenta", "trente"], ["cinquanta", "cinquante"], ["ventuno", "vingt et un"], ["ottantotto", "quatre-vingt-huit"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "75", options: ["settantacinque", "sessantacinque", "settecinque"], reponse: "settantacinque" },
    { type: "ordre", question: "Mon grand-père a cent ans.", mots: ["Mio", "nonno", "ha", "cento", "anni."], reponses: ["Mio nonno ha cento anni."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "3 000", options: ["tremila", "tremille", "tre mille"], reponse: "tremila" },
    { type: "dictee", audio: "Aprile ha trenta giorni.", traduction: "Avril a trente jours.", reponses: ["Aprile ha trenta giorni."] },
    { type: "trous", question: "90 = ___", indice: "quatre-vingt-dix", reponses: ["novanta"] },
    { type: "ecoute", audio: "Costa cinquanta euro.", traduction: "Ça coûte cinquante euros.", options: ["Costa cinquanta euro.", "Siamo in ventuno in classe.", "Il pianoforte ha ottantotto tasti."], reponse: "Costa cinquanta euro." },
    { type: "traduction", sens: "fr-en", question: "trente-trois", reponses: ["trentatré / trentatrè"] },
    { type: "ordre", question: "Mille mercis à tous !", mots: ["Mille", "grazie", "a", "tutti!"], reponses: ["Mille grazie a tutti!"] },
    { type: "dictee", audio: "Il pianoforte ha ottantotto tasti.", traduction: "Le piano a quatre-vingt-huit touches.", reponses: ["Il pianoforte ha ottantotto tasti."] },
  ],
});

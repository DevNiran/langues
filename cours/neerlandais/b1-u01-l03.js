Cours.lecon("neerlandais", {
  id: "b1-u01-l03",
  titre: "Hoewel, zodra, zodat, totdat",
  objectifs: ["Exprimer la concession", "Exprimer le but et la conséquence", "Situer dans le temps"],
  vocabulaire: [
    { id: "nl.hoewel", en: "hoewel", fr: "bien que", exemple: { en: "Hoewel het regent, ga ik uit.", fr: "Bien qu'il pleuve, je sors." } },
    { id: "nl.zodra", en: "zodra", fr: "dès que", exemple: { en: "Ik bel zodra ik er ben.", fr: "J'appelle dès que j'y suis." } },
    { id: "nl.zodat", en: "zodat", fr: "pour que, si bien que", exemple: { en: "Praat luid, zodat ik je hoor.", fr: "Parle fort, pour que je t'entende." } },
    { id: "nl.totdat", en: "totdat", fr: "jusqu'à ce que", exemple: { en: "Wacht totdat ik terugkom.", fr: "Attends jusqu'à ce que je revienne." } },
    { id: "nl.sinds", en: "sinds", fr: "depuis (que)", exemple: { en: "Sinds ik hier woon, ben ik gelukkig.", fr: "Depuis que j'habite ici, je suis heureux." } },
    { id: "nl.voor-het-geval-dat", en: "voor het geval dat", fr: "au cas où", exemple: { en: "Neem geld mee, voor het geval dat.", fr: "Prends de l'argent, au cas où." } },
  ],
  grammaire: `## Toutes renvoient le verbe à la fin
| Idée | Mot | Sens |
|---|---|---|
| concession | *hoewel* | bien que |
| but, conséquence | *zodat* | pour que, si bien que |
| temps | *zodra* | dès que |
| | *totdat, tot* | jusqu'à ce que |
| | *sinds* | depuis que |
| | *voordat* | avant que |
| condition | *mits* | à condition que |
| | *tenzij* | à moins que |

## Jamais de subjonctif
« bien qu'il **pleuve** » → *hoewel het **regent***

## Hoewel ou toch ?
- ***Hoewel** het regent, ga ik uit.*
- *Het regent, maar **toch** ga ik uit.* — à l'oral, plus fréquent`,
  exercices: [
    { type: "traduction", sens: "fr-en", question: "Bien qu'il pleuve, je sors.", reponses: ["Hoewel het regent, ga ik uit. / Hoewel het regent, ga ik naar buiten."] },
    { type: "paires", paires: [["hoewel", "bien que"], ["zodra", "dès que"], ["zodat", "pour que, si bien que"], ["totdat", "jusqu'à ce que"], ["sinds", "depuis (que)"]] },
    { type: "trous", question: "Wacht ___ ik terugkom.", indice: "jusqu'à ce que", reponses: ["totdat / tot"] },
    { type: "ordre", question: "Bien qu'il pleuve, je sors.", mots: ["Hoewel", "het", "regent,", "ga", "ik", "uit."], reponses: ["Hoewel het regent, ga ik uit."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« dès que »", options: ["zodra", "zodat", "totdat"], reponse: "zodra" },
    { type: "dictee", audio: "Ik bel zodra ik er ben.", traduction: "J'appelle dès que j'y suis.", reponses: ["Ik bel zodra ik er ben."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Hoewel het regent, … »", options: ["ga ik uit", "ik ga uit", "ik uit ga"], reponse: "ga ik uit" },
    { type: "ecoute", audio: "Praat luid, zodat ik je hoor.", traduction: "Parle fort, pour que je t'entende.", options: ["Praat luid, zodat ik je hoor.", "Wacht totdat ik terugkom.", "Sinds ik hier woon, ben ik gelukkig."], reponse: "Praat luid, zodat ik je hoor." },
    { type: "trous", question: "Praat luid, ___ ik je hoor.", indice: "pour que", reponses: ["zodat"] },
    { type: "ordre", question: "Prends de l'argent, au cas où.", mots: ["Neem", "geld", "mee,", "voor", "het", "geval", "dat."], reponses: ["Neem geld mee, voor het geval dat."] },
    { type: "dictee", audio: "Sinds ik hier woon, ben ik gelukkig.", traduction: "Depuis que j'habite ici, je suis heureux.", reponses: ["Sinds ik hier woon, ben ik gelukkig."] },
  ],
});

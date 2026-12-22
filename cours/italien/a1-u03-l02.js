Cours.lecon("italien", {
  id: "a1-u03-l02",
  titre: "De 20 à 100, avere et l'âge",
  objectifs: ["Compter jusqu'à 100", "Conjuguer avere", "Dire son âge"],
  vocabulaire: [
    { id: "it.avere", en: "avere", fr: "avoir", exemple: { en: "Avete una macchina?", fr: "Vous avez une voiture ?" } },
    { id: "it.ho-anni", en: "ho … anni", fr: "j'ai … ans", exemple: { en: "Ho trent'anni.", fr: "J'ai trente ans." } },
    { id: "it.quanti-anni-hai", en: "quanti anni hai?", fr: "quel âge as-tu ?", exemple: { en: "Scusa, quanti anni hai?", fr: "Excuse-moi, quel âge as-tu ?" } },
    { id: "it.cento", en: "cento", fr: "cent", exemple: { en: "Mio nonno ha cento anni.", fr: "Mon grand-père a cent ans." } },
    { id: "it.ho-fame", en: "ho fame", fr: "j'ai faim", exemple: { en: "Ho fame e ho sete.", fr: "J'ai faim et j'ai soif." } },
    { id: "it.il-compleanno", en: "il compleanno", fr: "l'anniversaire", exemple: { en: "Oggi è il mio compleanno.", fr: "Aujourd'hui, c'est mon anniversaire." } },
  ],
  grammaire: `## Les dizaines
*venti* 20, *trenta* 30, *quaranta* 40, *cinquanta* 50, *sessanta* 60, *settanta* 70, *ottanta* 80, *novanta* 90, *cento* 100

Tout s'attache : *ventidue, trentacinque*. Devant **uno** et **otto**, la voyelle tombe : *ventuno, ventotto*.

## Avere
| | |
|---|---|
| io | *ho* |
| tu | *hai* |
| lui, lei | *ha* |
| noi | *abbiamo* |
| voi | *avete* |
| loro | *hanno* |

Le **h** ne se prononce pas : il distingue *ho* (j'ai) de *o* (ou).

## Avoir faim, soif, froid
*ho fame, ho sete, ho freddo, ho caldo, ho sonno, ho paura*`,
  exercices: [
    { type: "trous", question: "Io ___ venti anni.", indice: "ai", reponses: ["ho"] },
    { type: "paires", paires: [["avere", "avoir"], ["ho … anni", "j'ai … ans"], ["quanti anni hai?", "quel âge as-tu ?"], ["cento", "cent"], ["ho fame", "j'ai faim"]] },
    { type: "trous", question: "Loro ___ fame.", indice: "ont", reponses: ["hanno"] },
    { type: "ordre", question: "Vous avez une voiture ?", mots: ["Avete", "una", "macchina?"], reponses: ["Avete una macchina?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "28", options: ["ventotto", "ventiotto", "venteotto"], reponse: "ventotto" },
    { type: "dictee", audio: "Scusa, quanti anni hai?", traduction: "Excuse-moi, quel âge as-tu ?", reponses: ["Scusa, quanti anni hai?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "75", options: ["settantacinque", "sessantacinque", "settecinque"], reponse: "settantacinque" },
    { type: "ecoute", audio: "Mio nonno ha cento anni.", traduction: "Mon grand-père a cent ans.", options: ["Mio nonno ha cento anni.", "Ho fame e ho sete.", "Oggi è il mio compleanno."], reponse: "Mio nonno ha cento anni." },
    { type: "traduction", sens: "fr-en", question: "Quel âge as-tu ?", reponses: ["Quanti anni hai?"] },
    { type: "ordre", question: "Aujourd'hui, c'est mon anniversaire.", mots: ["Oggi", "è", "il", "mio", "compleanno."], reponses: ["Oggi è il mio compleanno."] },
    { type: "dictee", audio: "Ho fame e ho sete.", traduction: "J'ai faim et j'ai soif.", reponses: ["Ho fame e ho sete."] },
  ],
});

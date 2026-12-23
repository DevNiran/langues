Cours.lecon("italien", {
  id: "a1-u03-l01",
  titre: "Les nombres de 0 à 20",
  objectifs: ["Compter de 0 à 20", "Donner un numéro", "Prononcer les doubles consonnes"],
  vocabulaire: [
    { id: "it.uno", en: "uno", fr: "un", exemple: { en: "Uno, due, tre.", fr: "Un, deux, trois." } },
    { id: "it.cinque", en: "cinque", fr: "cinq", note: "Euro ne change pas au pluriel.", exemple: { en: "Ho cinque euro.", fr: "J'ai cinq euros." } },
    { id: "it.otto", en: "otto", fr: "huit", exemple: { en: "Siamo in otto stasera.", fr: "Nous sommes huit ce soir." } },
    { id: "it.dieci", en: "dieci", fr: "dix", exemple: { en: "Ci vediamo tra dieci minuti.", fr: "On se voit dans dix minutes." } },
    { id: "it.venti", en: "venti", fr: "vingt", exemple: { en: "Il biglietto costa venti euro.", fr: "Le billet coûte vingt euros." } },
    { id: "it.il-numero", en: "il numero", fr: "le numéro / le nombre", exemple: { en: "Qual è il tuo numero?", fr: "Quel est ton numéro ?" } },
  ],
  grammaire: `## De 0 à 20
| | | | |
|---|---|---|---|
| 0 *zero* | 1 *uno* | 2 *due* | 3 *tre* |
| 4 *quattro* | 5 *cinque* | 6 *sei* | 7 *sette* |
| 8 *otto* | 9 *nove* | 10 *dieci* | 11 *undici* |
| 12 *dodici* | 13 *tredici* | 14 *quattordici* | 15 *quindici* |
| 16 *sedici* | 17 *diciassette* | 18 *diciotto* | 19 *diciannove* |

20 se dit *venti*.

## Le bon repère
De 11 à 16, le mot **finit** par *-dici* ; de 17 à 19, il **commence** par *dici-*.

## Prononciation
Dans *quattro, sette, otto*, on tient la consonne double.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "16", options: ["sedici", "seidici", "diciassei"], reponse: "sedici" },
    { type: "paires", paires: [["uno", "un"], ["cinque", "cinq"], ["otto", "huit"], ["dieci", "dix"], ["venti", "vingt"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "17", options: ["diciassette", "settedici", "sedici"], reponse: "diciassette" },
    { type: "ordre", question: "Un, deux, trois.", mots: ["Uno,", "due,", "tre."], reponses: ["Uno, due, tre."] },
    { type: "trous", question: "Due più tre fa ___.", indice: "5", reponses: ["cinque"] },
    { type: "dictee", audio: "Ho cinque euro.", traduction: "J'ai cinq euros.", reponses: ["Ho cinque euro."] },
    { type: "traduction", sens: "fr-en", question: "J'ai dix euros.", reponses: ["Ho dieci euro. / Io ho dieci euro."] },
    { type: "ecoute", audio: "Siamo in otto stasera.", traduction: "Nous sommes huit ce soir.", options: ["Siamo in otto stasera.", "Ci vediamo tra dieci minuti.", "Il biglietto costa venti euro."], reponse: "Siamo in otto stasera." },
    { type: "traduction", sens: "fr-en", question: "onze, douze, treize", reponses: ["undici, dodici, tredici"] },
    { type: "ordre", question: "Quel est ton numéro ?", mots: ["Qual", "è", "il", "tuo", "numero?"], reponses: ["Qual è il tuo numero?"] },
    { type: "dictee", audio: "Il biglietto costa venti euro.", traduction: "Le billet coûte vingt euros.", reponses: ["Il biglietto costa venti euro."] },
  ],
});

Cours.lecon("allemand", {
  id: "a1-u03-l02",
  titre: "Les nombres de 20 à 1000",
  objectifs: ["Compter jusqu'à 100", "Lire les nombres à l'envers", "Lire les centaines"],
  vocabulaire: [
    { id: "de.einundzwanzig", en: "einundzwanzig", fr: "vingt et un", exemple: { en: "Das macht einundzwanzig Euro.", fr: "Ça fait vingt et un euros." } },
    { id: "de.drei-ig", en: "dreißig", fr: "trente", note: "Avec ß, les autres dizaines avec z.", exemple: { en: "Der Kurs hat dreißig Plätze.", fr: "Le cours a trente places." } },
    { id: "de.funfzig", en: "fünfzig", fr: "cinquante", exemple: { en: "Ich wohne in Zimmer fünfzig.", fr: "J'habite dans la chambre cinquante." } },
    { id: "de.hundert", en: "hundert", fr: "cent", exemple: { en: "Das kostet hundert Euro.", fr: "Ça coûte cent euros." } },
    { id: "de.tausend", en: "tausend", fr: "mille", exemple: { en: "Hier wohnen tausend Menschen.", fr: "Mille personnes habitent ici." } },
    { id: "de.die-zahl", en: "die Zahl", fr: "le nombre, le chiffre", exemple: { en: "Schreiben Sie die Zahl bitte auf.", fr: "Notez le nombre, s'il vous plaît." } },
  ],
  grammaire: `## Les dizaines
| | | |
|---|---|---|
| 20 *zwanzig* | 50 *fünfzig* | 80 *achtzig* |
| 30 *drei**ß**ig* | 60 ***sech**zig* | 90 *neunzig* |
| 40 *vierzig* | 70 ***sieb**zig* | 100 *hundert* |

## À l'envers !
On dit l'unité **d'abord**, en un seul mot :
- 21 = *ein**und**zwanzig* (un-et-vingt)
- 45 = *fünf**und**vierzig*
- 98 = *acht**und**neunzig*

Pour noter un numéro, écrivez l'unité, puis la dizaine **devant**.

## Au-delà de cent
| | |
|---|---|
| 105 | *hundertfünf* |
| 230 | *zweihundertdreißig* |
| 1000 | *tausend* |
| 3400 | *dreitausendvierhundert* |

## Les années
Jusqu'à 1999, par centaines : *1989 = neunzehn**hundert**neunundachtzig*. Ensuite : *2026 = zweitausendsechsundzwanzig*.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "45", options: ["fünfundvierzig", "vierundfünfzig", "vierzigfünf"], reponse: "fünfundvierzig" },
    { type: "paires", paires: [["einundzwanzig", "vingt et un"], ["dreißig", "trente"], ["fünfzig", "cinquante"], ["hundert", "cent"], ["tausend", "mille"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "82", options: ["zweiundachtzig", "achtundzwanzig", "achtzigzwei"], reponse: "zweiundachtzig" },
    { type: "ordre", question: "Ça fait vingt et un euros.", mots: ["Das", "macht", "einundzwanzig", "Euro."], reponses: ["Das macht einundzwanzig Euro."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "230", options: ["zweihundertdreißig", "zweihundertdreizehn", "dreihundertzwanzig"], reponse: "zweihundertdreißig" },
    { type: "dictee", audio: "Der Kurs hat dreißig Plätze.", traduction: "Le cours a trente places.", reponses: ["Der Kurs hat dreißig Plätze."] },
    { type: "trous", question: "sechs___dreißig (36)", indice: "et", reponses: ["und"] },
    { type: "ecoute", audio: "Ich wohne in Zimmer fünfzig.", traduction: "J'habite dans la chambre cinquante.", options: ["Ich wohne in Zimmer fünfzig.", "Das kostet hundert Euro.", "Hier wohnen tausend Menschen."], reponse: "Ich wohne in Zimmer fünfzig." },
    { type: "traduction", sens: "fr-en", question: "cent euros", reponses: ["hundert Euro / einhundert Euro"] },
    { type: "ordre", question: "Notez le nombre, s'il vous plaît.", mots: ["Schreiben", "Sie", "die", "Zahl", "bitte", "auf."], reponses: ["Schreiben Sie die Zahl bitte auf."] },
    { type: "dictee", audio: "Hier wohnen tausend Menschen.", traduction: "Mille personnes habitent ici.", reponses: ["Hier wohnen tausend Menschen."] },
  ],
});

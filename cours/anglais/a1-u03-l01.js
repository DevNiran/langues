Cours.lecon("anglais", {
  id: "a1-u03-l01",
  titre: "Les nombres de 0 à 20",
  objectifs: ["Compter de 0 à 20", "Distinguer thirteen et thirty", "Donner un numéro de téléphone"],
  vocabulaire: [
    { id: "en.zero", en: "zero", fr: "zéro", note: "Dans un numéro de téléphone, on dit souvent « oh » comme la lettre O.", exemple: { en: "Zero, one, two.", fr: "Zéro, un, deux." } },
    { id: "en.one", en: "one", fr: "un", note: "Se prononce « wann ».", exemple: { en: "One coffee, please.", fr: "Un café, s'il vous plaît." } },
    { id: "en.two", en: "two", fr: "deux", note: "Se prononce « tou », comme « too ».", exemple: { en: "Two students.", fr: "Deux étudiants." } },
    { id: "en.three", en: "three", fr: "trois", note: "« th » : langue entre les dents.", exemple: { en: "Three cats.", fr: "Trois chats." } },
    { id: "en.four", en: "four", fr: "quatre", exemple: { en: "Four friends.", fr: "Quatre amis." } },
    { id: "en.five", en: "five", fr: "cinq", exemple: { en: "Five dogs.", fr: "Cinq chiens." } },
    { id: "en.six", en: "six", fr: "six", exemple: { en: "Six teachers.", fr: "Six professeurs." } },
    { id: "en.seven", en: "seven", fr: "sept", exemple: { en: "Seven men.", fr: "Sept hommes." } },
    { id: "en.eight", en: "eight", fr: "huit", note: "Se prononce « eït » : le « gh » est muet.", exemple: { en: "Eight women.", fr: "Huit femmes." } },
    { id: "en.nine", en: "nine", fr: "neuf", exemple: { en: "Nine students.", fr: "Neuf étudiants." } },
    { id: "en.ten", en: "ten", fr: "dix", exemple: { en: "Ten cats.", fr: "Dix chats." } },
    { id: "en.eleven", en: "eleven", fr: "onze", exemple: { en: "Eleven friends.", fr: "Onze amis." } },
    { id: "en.twelve", en: "twelve", fr: "douze", exemple: { en: "Twelve dogs.", fr: "Douze chiens." } },
    { id: "en.thirteen", en: "thirteen", fr: "treize", note: "Les nombres en -teen (13 à 19) s'accentuent à la FIN : « thir-TEEN ».", exemple: { en: "Thirteen students.", fr: "Treize étudiants." } },
    { id: "en.fifteen", en: "fifteen", fr: "quinze", note: "Attention : « fif- », pas « five- ».", exemple: { en: "Fifteen men.", fr: "Quinze hommes." } },
    { id: "en.twenty", en: "twenty", fr: "vingt", exemple: { en: "Twenty women.", fr: "Vingt femmes." } },
    { id: "en.number", en: "number", fr: "numéro / nombre", exemple: { en: "Twelve is a number.", fr: "Douze est un nombre." } },
    { id: "en.phone-number", en: "phone number", fr: "numéro de téléphone", exemple: { en: "What's your phone number?", fr: "Quel est ton numéro de téléphone ?" } },
  ],
  grammaire: `## De 0 à 12 : à apprendre par cœur
| | | | |
|---|---|---|---|
| 0 *zero* | 1 *one* | 2 *two* | 3 *three* |
| 4 *four* | 5 *five* | 6 *six* | 7 *seven* |
| 8 *eight* | 9 *nine* | 10 *ten* | 11 *eleven* |
| 12 *twelve* | | | |

## De 13 à 19 : on ajoute -teen
| | |
|---|---|
| 13 *thirteen* | 17 *seventeen* |
| 14 *fourteen* | 18 *eighteen* |
| 15 *fifteen* | 19 *nineteen* |
| 16 *sixteen* | 20 *twenty* |

Formes particulières : **thir**teen (et non « threeteen »), **fif**teen (et non « fiveteen »), eigh**teen** (un seul *t*).

## Le piège -teen / -ty
- *thir**teen*** (13) : accent **à la fin**, son long « tiiin ».
- ***thir**ty* (30) : accent **au début**, terminaison courte.

## Donner un numéro de téléphone
On lit les chiffres **un par un**. 0 se dit souvent « oh ». Deux chiffres identiques : *double*.
- 0 7 7 1 2 → *oh, double seven, one, two*
- *What's your phone number?* — Quel est ton numéro de téléphone ?`,
  exercices: [
    { type: "paires", paires: [["three", "3"], ["eight", "8"], ["eleven", "11"], ["twelve", "12"], ["fifteen", "15"]] },
    { type: "ecoute", consigne: "Quel nombre entendez-vous ?", audio: "thirteen", traduction: "13", options: ["13", "30", "3"], reponse: "13", explication: "Thirteen (13) est accentué à la fin ; thirty (30) au début." },
    { type: "ecoute", consigne: "Quel nombre entendez-vous ?", audio: "seven", traduction: "7", options: ["7", "11", "17"], reponse: "7" },
    { type: "traduction", sens: "fr-en", consigne: "Écrivez le nombre en lettres, en anglais", question: "8", reponses: ["eight"] },
    { type: "traduction", sens: "fr-en", consigne: "Écrivez le nombre en lettres, en anglais", question: "12", reponses: ["twelve"] },
    { type: "traduction", sens: "fr-en", consigne: "Écrivez le nombre en lettres, en anglais", question: "15", reponses: ["fifteen"], explication: "15 = fifteen (et non « fiveteen »)." },
    { type: "dictee", consigne: "Écrivez en lettres le nombre que vous entendez", audio: "eighteen", traduction: "18", reponses: ["eighteen"] },
    { type: "qcm", consigne: "Combien font « four + six » ?", question: "four + six", options: ["ten", "nine", "eleven"], reponse: "ten" },
    { type: "trous", question: "One, two, ___, four.", indice: "3", reponses: ["three"] },
    { type: "traduction", sens: "fr-en", question: "Quel est ton numéro de téléphone ?", reponses: ["What's your phone number? / What is your phone number?"] },
    { type: "dictee", consigne: "Écrivez le numéro en chiffres", audio: "Oh, one, four, double five.", traduction: "01455", reponses: ["01455 / 0 1 4 5 5"] },
    { type: "qcm", consigne: "Comment dit-on 13 ?", question: "13", options: ["thirteen", "threeteen", "thirty"], reponse: "thirteen" },
    { type: "traduction", sens: "en-fr", consigne: "Écrivez le nombre en chiffres", question: "twenty", reponses: ["20 / vingt"] },
    { type: "dictee", audio: "Two coffees, please.", traduction: "Deux cafés, s'il vous plaît.", reponses: ["Two coffees, please."] },
  ],
});

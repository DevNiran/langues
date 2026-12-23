Cours.lecon("anglais", {
  id: "a1-u03-l02",
  titre: "Les nombres de 20 à 100",
  objectifs: ["Compter les dizaines jusqu'à 100", "Former les nombres composés avec un tiret", "Ne plus confondre thirteen et thirty"],
  vocabulaire: [
    { id: "en.thirty", en: "thirty", fr: "trente", note: "Accent au début : « THIR-ty ». À ne pas confondre avec thirteen.", exemple: { en: "Thirty students.", fr: "Trente étudiants." } },
    { id: "en.forty", en: "forty", fr: "quarante", note: "Attention à l'orthographe : « forty », sans « u » (alors que four s'écrit avec un « u »).", exemple: { en: "My mother is forty today.", fr: "Ma mère a quarante ans aujourd'hui." } },
    { id: "en.fifty", en: "fifty", fr: "cinquante", exemple: { en: "Fifty people are here.", fr: "Cinquante personnes sont ici." } },
    { id: "en.sixty", en: "sixty", fr: "soixante", exemple: { en: "Sixty minutes.", fr: "Soixante minutes." } },
    { id: "en.seventy", en: "seventy", fr: "soixante-dix", note: "Plus simple qu'en français : on dit « seventy », pas « sixty-ten ».", exemple: { en: "Seventy dogs.", fr: "Soixante-dix chiens." } },
    { id: "en.eighty", en: "eighty", fr: "quatre-vingts", exemple: { en: "Eighty students are in London.", fr: "Quatre-vingts étudiants sont à Londres." } },
    { id: "en.ninety", en: "ninety", fr: "quatre-vingt-dix", exemple: { en: "Ninety cats.", fr: "Quatre-vingt-dix chats." } },
    { id: "en.a-hundred", en: "a hundred", fr: "cent", note: "On dit « a hundred » ou « one hundred ».", exemple: { en: "A hundred students.", fr: "Cent étudiants." } },
    { id: "en.twenty-one", en: "twenty-one", fr: "vingt et un", exemple: { en: "Twenty-one students are here today.", fr: "Vingt et un étudiants sont ici aujourd'hui." } },
  ],
  grammaire: `## Les dizaines : -ty
| | |
|---|---|
| 20 *twenty* | 60 *sixty* |
| 30 *thirty* | 70 *seventy* |
| 40 *forty* | 80 *eighty* |
| 50 *fifty* | 90 *ninety* |
| 100 *a hundred* | |

Bonne nouvelle : pas de « soixante-dix » ni de « quatre-vingts » à l'anglaise. La logique est toujours la même.

## Les nombres composés : un tiret
Dizaine + tiret + unité, sans « et » :
- 21 *twenty-one* · 35 *thirty-five* · 99 *ninety-nine*

## Thirteen ou thirty ?
| -teen : la fin est forte | -ty : le début est fort |
|---|---|
| 13 *thir**TEEN*** | 30 ***THIR**ty* |
| 14 *four**TEEN*** | 40 ***FOR**ty* |
| 15 *fif**TEEN*** | 50 ***FIF**ty* |

En cas de doute, faites répéter : *One three or three zero?*`,
  exercices: [
    { type: "trous", question: "40 = ___", indice: "en lettres", reponses: ["forty"] },
    { type: "paires", paires: [["thirty", "trente"], ["forty", "quarante"], ["fifty", "cinquante"], ["sixty", "soixante"], ["seventy", "soixante-dix"]] },
    { type: "trous", question: "21 = twenty-___", indice: "1", reponses: ["one"] },
    { type: "ordre", question: "Ma mère a quarante ans aujourd'hui.", mots: ["My", "mother", "is", "forty", "today."], reponses: ["My mother is forty today."] },
    { type: "traduction", sens: "fr-en", question: "99", reponses: ["ninety-nine / ninety nine"] },
    { type: "dictee", audio: "Fifty people are here.", traduction: "Cinquante personnes sont ici.", reponses: ["Fifty people are here."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "70", options: ["seventy", "sixty-ten", "seventeen"], reponse: "seventy" },
    { type: "ecoute", audio: "Eighty students are in London.", traduction: "Quatre-vingts étudiants sont à Londres.", options: ["Eighty students are in London.", "Twenty-one students are here today.", "Thirty students."], reponse: "Eighty students are in London." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "fifteen", options: ["15", "50", "5"], reponse: "15" },
    { type: "ordre", question: "Trente étudiants.", mots: ["Thirty", "students."], reponses: ["Thirty students."] },
    { type: "traduction", sens: "fr-en", question: "35", reponses: ["thirty-five / thirty five"] },
    { type: "dictee", audio: "Twenty-one students are here today.", traduction: "Vingt et un étudiants sont ici aujourd'hui.", reponses: ["Twenty-one students are here today."] },
  ],
});

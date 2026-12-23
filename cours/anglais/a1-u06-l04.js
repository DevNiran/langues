Cours.lecon("anglais", {
  id: "a1-u06-l04",
  titre: "First, second, third : les dates",
  objectifs: ["Dire premier, deuxième, troisième", "Lire et dire une date", "Donner son année de naissance"],
  vocabulaire: [
    { id: "en.first-a1-u06-l04", en: "first", fr: "premier", note: "S'écrit 1st.", exemple: { en: "It's my first day here.", fr: "C'est mon premier jour ici." } },
    { id: "en.second", en: "second", fr: "deuxième", note: "S'écrit 2nd.", exemple: { en: "The second house is my house.", fr: "La deuxième maison est ma maison." } },
    { id: "en.third", en: "third", fr: "troisième", note: "S'écrit 3rd.", exemple: { en: "He's their third child.", fr: "C'est leur troisième enfant." } },
    { id: "en.fifth", en: "fifth", fr: "cinquième", note: "S'écrit 5th : « five » devient « fifth ».", exemple: { en: "Today is the fifth of May.", fr: "Aujourd'hui, on est le cinq mai." } },
    { id: "en.the-date", en: "the date", fr: "la date", exemple: { en: "What's the date today?", fr: "Quelle est la date d'aujourd'hui ?" } },
    { id: "en.last", en: "last", fr: "dernier", exemple: { en: "December is the last month.", fr: "Décembre est le dernier mois." } },
    { id: "en.year", en: "year", fr: "année / an", exemple: { en: "A year has twelve months.", fr: "Une année a douze mois." } },
  ],
  grammaire: `## Premier, deuxième… : on ajoute -th
| | | |
|---|---|---|
| 1st *first* | 4th *fourth* | 9th *ninth* |
| 2nd *second* | 5th *fifth* | 12th *twelfth* |
| 3rd *third* | 8th *eighth* | 20th *twentieth* |

Les trois premiers sont à part. Pour 21, 22, 23, ils reviennent : *twenty-**first**, twenty-**second**, twenty-**third***.

## La date : un nombre ordinal
Le français dit « le **cinq** mai » ; l'anglais dit « le **cinquième** de mai » :
| On écrit | On dit |
|---|---|
| *5 May* | ***the** fifth **of** May* |
| *May 5* (États-Unis) | *May fifth* |

Attention : *05/06* veut dire **5 juin** à Londres, mais **6 mai** à New York !

## Les années : deux par deux
- 1998 → *nineteen ninety-eight*
- 2024 → *twenty twenty-four*
- 2005 → *two thousand and five*

## On ou in ?
- ***on** the fifth of May* — un jour précis
- ***in** May, **in** 2024* — un mois, une année`,
  exercices: [
    { type: "trous", question: "1st = ___", indice: "premier", reponses: ["first"] },
    { type: "paires", paires: [["first", "premier"], ["second", "deuxième"], ["third", "troisième"], ["fifth", "cinquième"], ["the date", "la date"]] },
    { type: "trous", question: "5 May: the ___ of May", indice: "cinquième", reponses: ["fifth"] },
    { type: "ordre", question: "C'est mon premier jour ici.", mots: ["It's", "my", "first", "day", "here."], reponses: ["It's my first day here."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "3rd", options: ["third", "three", "thirteenth"], reponse: "third" },
    { type: "dictee", audio: "The second house is my house.", traduction: "La deuxième maison est ma maison.", reponses: ["The second house is my house."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 1998 » se dit", options: ["nineteen ninety-eight", "one nine nine eight", "a thousand ninety-eight"], reponse: "nineteen ninety-eight" },
    { type: "ecoute", audio: "He's their third child.", traduction: "C'est leur troisième enfant.", options: ["He's their third child.", "Today is the fifth of May.", "What's the date today?"], reponse: "He's their third child." },
    { type: "trous", question: "My birthday is ___ the third of July.", indice: "(petit mot)", reponses: ["on"] },
    { type: "ordre", question: "Une année a douze mois.", mots: ["A", "year", "has", "twelve", "months."], reponses: ["A year has twelve months."] },
    { type: "traduction", sens: "fr-en", question: "Quelle est la date d'aujourd'hui ?", reponses: ["What's the date today? / What is today's date? / What's today's date? / What is the date today?"] },
    { type: "dictee", audio: "December is the last month.", traduction: "Décembre est le dernier mois.", reponses: ["December is the last month."] },
  ],
});

Cours.lecon("russe", {
  id: "a1-u05-l01",
  titre: "Les nombres de 0 à 20",
  objectifs: ["Compter de 0 à 20", "Donner un numéro", "Accorder один et два"],
  vocabulaire: [
    { id: "ru.odin", en: "один", fr: "un", exemple: { en: "У меня один брат.", fr: "J'ai un frère." } },
    { id: "ru.dva", en: "два", fr: "deux", exemple: { en: "У нас два билета.", fr: "Nous avons deux billets." } },
    { id: "ru.pyat", en: "пять", fr: "cinq", exemple: { en: "Сейчас пять часов.", fr: "Il est cinq heures maintenant." } },
    { id: "ru.desyat", en: "десять", fr: "dix", exemple: { en: "Там десять человек.", fr: "Il y a dix personnes là-bas." } },
    { id: "ru.dvadtsat", en: "двадцать", fr: "vingt", note: "« DVAT-sat' ».", exemple: { en: "Ему двадцать лет.", fr: "Il a vingt ans." } },
    { id: "ru.nomer", en: "номер", fr: "numéro", exemple: { en: "Какой у вас номер?", fr: "Quel est votre numéro ?" } },
  ],
  grammaire: `## De 0 à 10
| | | |
|---|---|---|
| 0 *ноль* | 1 *один* | 2 *два* |
| 3 *три* | 4 *четыре* | 5 *пять* |
| 6 *шесть* | 7 *семь* | 8 *восемь* |
| 9 *девять* | 10 *десять* | |

## De 11 à 19 : + надцать
*одиннадцать, двенадцать, тринадцать, четырнадцать, пятнадцать, шестнадцать, семнадцать, восемнадцать, девятнадцать*

*-надцать* vient de « sur dix » et se dit « NAT-sat' ».

## Deux nombres s'accordent
- *один* (m.), *одна* (f.), *одно* (n.)
- *два* (m., n.), *две* (f.) : *два брата, **две** сестры*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "7", options: ["семь", "восемь", "семнадцать"], reponse: "семь" },
    { type: "paires", paires: [["один", "un"], ["два", "deux"], ["пять", "cinq"], ["десять", "dix"], ["двадцать", "vingt"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "12", options: ["двенадцать", "двадцать", "два десять"], reponse: "двенадцать" },
    { type: "ordre", question: "J'ai un frère.", mots: ["У", "меня", "один", "брат."], reponses: ["У меня один брат."] },
    { type: "trous", question: "Два и три — ___.", indice: "5", reponses: ["пять"] },
    { type: "dictee", audio: "У нас два билета.", traduction: "Nous avons deux billets.", reponses: ["У нас два билета."] },
    { type: "trous", question: "___ сестры (féminin)", indice: "deux", reponses: ["две"] },
    { type: "ecoute", audio: "Сейчас пять часов.", traduction: "Il est cinq heures maintenant.", options: ["Сейчас пять часов.", "Там десять человек.", "Ему двадцать лет."], reponse: "Сейчас пять часов." },
    { type: "traduction", sens: "fr-en", question: "un, deux, trois", reponses: ["один, два, три"] },
    { type: "ordre", question: "Quel est votre numéro ?", mots: ["Какой", "у", "вас", "номер?"], reponses: ["Какой у вас номер?"] },
    { type: "dictee", audio: "Ему двадцать лет.", traduction: "Il a vingt ans.", reponses: ["Ему двадцать лет."] },
  ],
});

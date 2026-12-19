Cours.lecon("anglais", {
  id: "a1-u03-l02",
  titre: "De 20 à 100 et l'âge",
  objectifs: ["Compter les dizaines jusqu'à 100", "Former les nombres composés avec un tiret", "Demander et dire son âge avec « to be »"],
  vocabulaire: [
    { id: "en.thirty", en: "thirty", fr: "trente", note: "Accent au début : « THIR-ty ». À ne pas confondre avec thirteen.", exemple: { en: "Thirty students.", fr: "Trente étudiants." } },
    { id: "en.forty", en: "forty", fr: "quarante", note: "Attention à l'orthographe : « forty », sans « u » (alors que four s'écrit avec un « u »).", exemple: { en: "She's forty.", fr: "Elle a quarante ans." } },
    { id: "en.fifty", en: "fifty", fr: "cinquante", exemple: { en: "He's fifty.", fr: "Il a cinquante ans." } },
    { id: "en.sixty", en: "sixty", fr: "soixante", exemple: { en: "Sixty minutes.", fr: "Soixante minutes." } },
    { id: "en.seventy", en: "seventy", fr: "soixante-dix", note: "Plus simple qu'en français : on dit « seventy », pas « sixty-ten ».", exemple: { en: "Seventy dogs.", fr: "Soixante-dix chiens." } },
    { id: "en.eighty", en: "eighty", fr: "quatre-vingts", exemple: { en: "He's eighty.", fr: "Il a quatre-vingts ans." } },
    { id: "en.ninety", en: "ninety", fr: "quatre-vingt-dix", exemple: { en: "Ninety cats.", fr: "Quatre-vingt-dix chats." } },
    { id: "en.a-hundred", en: "a hundred", fr: "cent", note: "On dit « a hundred » ou « one hundred ».", exemple: { en: "A hundred students.", fr: "Cent étudiants." } },
    { id: "en.how-old-are-you", en: "how old are you?", fr: "quel âge as-tu ? / quel âge avez-vous ?", note: "Mot à mot : « combien vieux es-tu ? ».", exemple: { en: "How old are you? — I'm twenty.", fr: "Quel âge as-tu ? — J'ai vingt ans." } },
    { id: "en.years-old", en: "years old", fr: "ans (âge)", note: "Facultatif : « I'm twenty » ou « I'm twenty years old ». Jamais « I have twenty years ».", exemple: { en: "I'm thirty years old.", fr: "J'ai trente ans." } },
    { id: "en.young", en: "young", fr: "jeune", exemple: { en: "You're very young!", fr: "Tu es très jeune !" } },
    { id: "en.old", en: "old", fr: "vieux / âgé", exemple: { en: "The dog is old.", fr: "Le chien est vieux." } },
  ],
  grammaire: `## Les dizaines : -ty
| | |
|---|---|
| 20 *twenty* | 60 *sixty* |
| 30 *thirty* | 70 *seventy* |
| 40 *forty* | 80 *eighty* |
| 50 *fifty* | 90 *ninety* |
| 100 *a hundred* | |

Bonne nouvelle : pas de « soixante-dix » ou « quatre-vingts » à l'anglaise. La logique est toujours la même.

## Les nombres composés : un tiret
Dizaine + tiret + unité :
- 21 *twenty-one* · 35 *thirty-five* · 99 *ninety-nine*

## L'âge : avec to be, pas avec avoir !
C'est l'erreur la plus fréquente des francophones :
- ✘ *I have twenty years.*
- ✔ *I'm twenty.* / *I'm twenty years old.*

Pour poser la question :
- ***How old are you?*** — Quel âge as-tu ?
- ***How old is she?*** — Quel âge a-t-elle ?`,
  exercices: [
    { type: "paires", paires: [["thirty", "30"], ["forty", "40"], ["seventy", "70"], ["eighty", "80"], ["a hundred", "100"]] },
    { type: "ecoute", consigne: "Quel nombre entendez-vous ?", audio: "thirty", traduction: "30", options: ["30", "13", "33"], reponse: "30" },
    { type: "ecoute", consigne: "Quel nombre entendez-vous ?", audio: "forty-five", traduction: "45", options: ["45", "54", "40"], reponse: "45" },
    { type: "traduction", sens: "fr-en", consigne: "Écrivez le nombre en lettres, en anglais", question: "40", reponses: ["forty"], explication: "40 = forty, sans « u »." },
    { type: "traduction", sens: "fr-en", consigne: "Écrivez le nombre en lettres, en anglais", question: "21", reponses: ["twenty-one / twenty one"] },
    { type: "traduction", sens: "fr-en", consigne: "Écrivez le nombre en lettres, en anglais", question: "99", reponses: ["ninety-nine / ninety nine"] },
    { type: "qcm", consigne: "Quelle phrase est correcte ?", question: "« J'ai vingt ans. »", options: ["I'm twenty.", "I have twenty years.", "I have twenty."], reponse: "I'm twenty.", explication: "L'âge se dit avec « to be » : I'm twenty." },
    { type: "traduction", sens: "fr-en", question: "Quel âge as-tu ?", reponses: ["How old are you?"] },
    { type: "traduction", sens: "fr-en", question: "J'ai trente ans.", reponses: ["I'm thirty. / I am thirty. / I'm thirty years old. / I am thirty years old."] },
    { type: "trous", question: "How ___ is she? — She's fifty.", indice: "âgé", reponses: ["old"] },
    { type: "ordre", question: "Le chien a douze ans.", mots: ["The", "dog", "is", "twelve."], reponses: ["The dog is twelve."] },
    { type: "dictee", consigne: "Écrivez en chiffres l'âge que vous entendez", audio: "He's sixty-two years old.", traduction: "62", reponses: ["62"] },
    { type: "traduction", sens: "en-fr", question: "You're very young!", reponses: ["Tu es très jeune ! / Vous êtes très jeune ! / Vous êtes très jeunes !"] },
    { type: "dictee", audio: "How old is he?", traduction: "Quel âge a-t-il ? / Quel âge il a ?", reponses: ["How old is he?"] },
    { type: "traduction", sens: "fr-en", question: "Elle a quarante-huit ans.", reponses: ["She's forty-eight. / She is forty-eight. / She's forty-eight years old. / She is forty-eight years old. / She's forty eight. / She is forty eight."] },
  ],
});

Cours.lecon("russe", {
  id: "a1-u01-l01",
  titre: "Здравствуйте : saluer",
  objectifs: ["Saluer poliment ou entre amis", "Prendre congé", "Se présenter : Меня зовут…"],
  vocabulaire: [
    { id: "ru.zdravstvuyte", en: "Здравствуйте", fr: "bonjour (poli)", note: "Le premier « в » ne se prononce pas : « zdrast-vouy-tie ». C'est la formule polie, à dire à un inconnu ou à plusieurs personnes.", exemple: { en: "Здравствуйте, Анна!", fr: "Bonjour, Anna !" } },
    { id: "ru.privet", en: "Привет", fr: "salut", note: "Entre amis, en famille, entre jeunes.", exemple: { en: "Привет, Иван!", fr: "Salut, Ivan !" } },
    { id: "ru.dobroe-utro", en: "Доброе утро", fr: "bonjour (le matin)" },
    { id: "ru.dobryy-den", en: "Добрый день", fr: "bonjour (la journée)", note: "Très courant au travail, au téléphone, dans les magasins." },
    { id: "ru.dobryy-vecher", en: "Добрый вечер", fr: "bonsoir" },
    { id: "ru.do-svidaniya", en: "До свидания", fr: "au revoir", note: "Se dit d'un seul souffle : « da-svi-da-ni-ya ». Le « о » sans accent se prononce « a »." },
    { id: "ru.poka", en: "Пока", fr: "salut / à plus (en partant)", note: "Familier, pour quitter des amis." },
    { id: "ru.spokoynoy-nochi", en: "Спокойной ночи", fr: "bonne nuit" },
    { id: "ru.menya-zovut", en: "Меня зовут…", fr: "je m'appelle…", note: "Mot à mot : « on me nomme… ».", exemple: { en: "Меня зовут Анна.", fr: "Je m'appelle Anna." } },
    { id: "ru.kak-vas-zovut", en: "Как вас зовут?", fr: "comment vous appelez-vous ?", note: "Entre amis : « Как тебя зовут? » (comment t'appelles-tu ?)." },
    { id: "ru.ochen-priyatno", en: "Очень приятно", fr: "enchanté(e)", note: "Mot à mot : « très agréable »." },
    { id: "ru.kak-dela", en: "Как дела?", fr: "comment ça va ?", exemple: { en: "Привет! Как дела?", fr: "Salut ! Comment ça va ?" } },
    { id: "ru.khorosho", en: "Хорошо", fr: "bien", note: "« Х » se prononce comme la jota espagnole, un « r » raclé doux : « kha-ra-cho »." },
  ],
  romanisation: { "Анна": "Anna", "Иван": "Ivan" },
  grammaire: `## Poli ou familier ?
Comme en français avec « vous » et « tu », le russe distingue deux registres :

| | Poli (вы) | Familier (ты) |
|---|---|---|
| Saluer | *Здравствуйте* | *Привет* |
| Partir | *До свидания* | *Пока* |
| Le nom | *Как вас зовут?* | *Как тебя зовут?* |

## Selon le moment de la journée
- *Доброе утро* : le matin
- *Добрый день* : dans la journée
- *Добрый вечер* : le soir
- *Спокойной ночи* : avant d'aller dormir (seulement pour prendre congé)

## Se présenter
*Меня зовут Анна.* : je m'appelle Anna. Le verbe « être » ne s'utilise pas au présent en russe : on n'en a pas besoin ici.

## Lire la romanisation
Sous chaque mot russe, l'appli affiche sa lecture en lettres latines : **kh** = le son raclé de « Х », **zh** = « j » de « jour », **ch** = « tch », **sh** = « ch », **y** = « i » bref ou le son « ы ». Vous pouvez aussi répondre en lettres latines.`,
  exercices: [
    { type: "paires", paires: [["Привет", "salut"], ["До свидания", "au revoir"], ["Спокойной ночи", "bonne nuit"], ["Хорошо", "bien"]] },
    { type: "qcm", question: "Здравствуйте", audio: "Здравствуйте", options: ["bonjour (poli)", "salut", "au revoir"], reponse: "bonjour (poli)" },
    { type: "qcm", consigne: "Vous entrez dans un magasin à 15 h. Que dites-vous ?", question: "Saluer la vendeuse", options: ["Добрый день!", "Привет!", "Спокойной ночи!"], reponse: "Добрый день!", explication: "Avec une inconnue, on reste poli : « Добрый день » ou « Здравствуйте ». « Привет » est réservé aux proches." },
    { type: "ecoute", audio: "Добрый вечер", traduction: "bonsoir", options: ["Добрый вечер", "Добрый день", "Доброе утро"], reponse: "Добрый вечер" },
    { type: "traduction", sens: "en-fr", question: "Как дела?", reponses: ["Comment ça va ? / Ça va ? / Comment vas-tu ? / Comment allez-vous ?"] },
    { type: "traduction", sens: "fr-en", question: "Salut !", reponses: ["Привет!"] },
    { type: "ordre", question: "Je m'appelle Anna.", mots: ["Меня", "зовут", "Анна."], reponses: ["Меня зовут Анна."] },
    { type: "qcm", consigne: "Il est 23 h, vous quittez vos amis. Que dites-vous ?", question: "Prendre congé", options: ["Спокойной ночи!", "Добрый вечер!", "Здравствуйте!"], reponse: "Спокойной ночи!", explication: "« Добрый вечер » sert à saluer en arrivant ; pour partir le soir, on dit « Спокойной ночи »." },
    { type: "trous", question: "Как ___ зовут? (poli)", indice: "vous", reponses: ["вас"] },
    { type: "dictee", audio: "Очень приятно", traduction: "Enchanté(e)", reponses: ["Очень приятно"] },
    { type: "traduction", sens: "fr-en", question: "Au revoir !", reponses: ["До свидания!"] },
    { type: "ecoute", audio: "Пока", traduction: "salut (en partant)", options: ["Пока", "Привет", "Хорошо"], reponse: "Пока" },
    { type: "traduction", sens: "en-fr", question: "Доброе утро!", reponses: ["Bonjour ! / Bonjour (le matin) !"] },
    { type: "trous", question: "Привет! Как ___?", indice: "comment ça va ?", reponses: ["дела"] },
    { type: "traduction", sens: "fr-en", question: "Comment vous appelez-vous ?", reponses: ["Как вас зовут?"] },
  ],
});

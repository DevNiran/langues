Cours.lecon("russe", {
  id: "b2-u08-l01",
  titre: "Бояться чего, помогать кому",
  objectifs: ["Retenir les verbes avec leur cas", "Éviter le calque du français", "Employer les verbes à préposition"],
  vocabulaire: [
    { id: "ru.boyatsya", en: "бояться", fr: "avoir peur de (+ génitif)", exemple: { en: "Моя дочь боится собак.", fr: "Ma fille a peur des chiens." } },
    { id: "ru.pomogat-b2-u08-l01", en: "помогать", fr: "aider (+ datif)", exemple: { en: "Он всегда помогает соседям.", fr: "Il aide toujours ses voisins." } },
    { id: "ru.polzovatsya", en: "пользоваться", fr: "utiliser (+ instrumental)", exemple: { en: "Можно пользоваться словарём?", fr: "Peut-on utiliser un dictionnaire ?" } },
    { id: "ru.interesovatsya", en: "интересоваться", fr: "s'intéresser à (+ instrumental)", exemple: { en: "Она интересуется историей.", fr: "Elle s'intéresse à l'histoire." } },
    { id: "ru.nadeyatsya-na", en: "надеяться на", fr: "compter sur, espérer (+ accusatif)", exemple: { en: "Я надеюсь на твою помощь.", fr: "Je compte sur ton aide." } },
    { id: "ru.privyknut-k", en: "привыкнуть к", fr: "s'habituer à (+ datif)", exemple: { en: "Мы привыкли к холоду.", fr: "Nous nous sommes habitués au froid." } },
    { id: "ru.otkazatsya-ot", en: "отказаться от", fr: "renoncer à (+ génitif)", exemple: { en: "Он отказался от сахара.", fr: "Il a renoncé au sucre." } },
  ],
  grammaire: `## Sans préposition
| Cas | Verbes |
|---|---|
| génitif | *бояться, хотеть, желать, избегать, достигать, требовать* |
| datif | *помогать, верить, мешать, советовать, звонить, учиться* (une matière) |
| instrumental | *пользоваться, интересоваться, заниматься, гордиться, стать, быть, руководить* |

**Attention** : on dit *звонить **маме*** et *помогать **маме***, au datif.

## Avec une préposition
| Verbe | Construction |
|---|---|
| *ждать, смотреть* | *ждать автобус* ; *смотреть **на** часы* |
| *надеяться, влиять* | *влиять **на** + acc.* : influencer |
| *думать, мечтать* | *мечтать **о** + prép.* : rêver de |
| *привыкнуть, готовиться* | ***к** + datif* |
| *отказаться, зависеть* | ***от** + génitif* |
| *участвовать* | ***в** + prép.* : participer à |
| *извиниться* | ***за** + acc.* : s'excuser de |

## Vouloir + génitif
*Желаю вам **счастья** и **здоровья**!* C'est pourquoi on dit *Приятного аппетита!* et *Спокойной ночи!*, au génitif.`,
  exercices: [
    { type: "trous", question: "Она гордится ___ (сын).", indice: "de son fils", reponses: ["сыном"] },
    { type: "paires", paires: [["бояться", "avoir peur de (+ génitif)"], ["помогать", "aider (+ datif)"], ["пользоваться", "utiliser (+ instrumental)"], ["интересоваться", "s'intéresser à (+ instrumental)"], ["надеяться на", "compter sur, espérer (+ accusatif)"]] },
    { type: "trous", question: "Я звоню ___ (брат).", indice: "mon frère", reponses: ["брату"] },
    { type: "ordre", question: "Ma fille a peur des chiens.", mots: ["Моя", "дочь", "боится", "собак."], reponses: ["Моя дочь боится собак."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je rêve de vacances. »", options: ["Я мечтаю об отпуске.", "Я мечтаю отпуск.", "Я мечтаю от отпуска."], reponse: "Я мечтаю об отпуске." },
    { type: "dictee", audio: "Он всегда помогает соседям.", traduction: "Il aide toujours ses voisins.", reponses: ["Он всегда помогает соседям."] },
    { type: "traduction", sens: "fr-en", question: "Je me suis habitué au froid.", reponses: ["Я привык к холоду. / Я привыкла к холоду."] },
    { type: "ecoute", audio: "Можно пользоваться словарём?", traduction: "Peut-on utiliser un dictionnaire ?", options: ["Можно пользоваться словарём?", "Она интересуется историей.", "Я надеюсь на твою помощь."], reponse: "Можно пользоваться словарём?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Приятного аппетита » est au", options: ["génitif (on souhaite)", "datif", "nominatif"], reponse: "génitif (on souhaite)" },
    { type: "ordre", question: "Il a renoncé au sucre.", mots: ["Он", "отказался", "от", "сахара."], reponses: ["Он отказался от сахара."] },
    { type: "dictee", audio: "Мы привыкли к холоду.", traduction: "Nous nous sommes habitués au froid.", reponses: ["Мы привыкли к холоду."] },
  ],
});

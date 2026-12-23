Cours.lecon("russe", {
  id: "b2-u06-l01",
  titre: "Же, ведь, разве, неужели",
  objectifs: ["Comprendre les particules", "Marquer l'étonnement", "Jouer sur l'ordre des mots"],
  vocabulaire: [
    { id: "ru.zhe", en: "же", fr: "donc, enfin (insistance)", exemple: { en: "Я же тебе говорил!", fr: "Je te l'avais bien dit !" } },
    { id: "ru.ved", en: "ведь", fr: "car, tu sais bien que", exemple: { en: "Не спеши, ведь ещё рано.", fr: "Ne te presse pas, il est encore tôt." } },
    { id: "ru.razve", en: "разве", fr: "est-ce que vraiment (doute)", exemple: { en: "Разве ты не знал?", fr: "Tu ne le savais donc pas ?" } },
    { id: "ru.neuzheli", en: "неужели", fr: "pas possible que", exemple: { en: "Неужели это правда?", fr: "Ce n'est pas possible, c'est vrai ?" } },
    { id: "ru.vot-eto-da", en: "вот это да", fr: "ça alors", exemple: { en: "Вот это да! Какой красивый дом!", fr: "Ça alors ! Quelle belle maison !" } },
    { id: "ru.kak-raz", en: "как раз", fr: "justement", exemple: { en: "Я как раз хотел тебе позвонить.", fr: "Je voulais justement t'appeler." } },
    { id: "ru.khot", en: "хоть", fr: "au moins", exemple: { en: "Скажи хоть слово!", fr: "Dis au moins un mot !" } },
  ],
  grammaire: `## Les particules
| Particule | Effet | Place |
|---|---|---|
| *же* | insiste, reproche doucement | après le mot souligné |
| *ведь* | rappelle une évidence | début de phrase |
| *-то* | reprend un sujet connu | *Книгу-**то** ты прочитал?* |
| *-ка* | adoucit un ordre | *Дай-**ка** посмотреть.* |
| *вот* | montre | *Вот поэтому!* |

## S'étonner
- *Разве он врач?* — Il est médecin ? Je croyais que non.
- *Неужели он врач?* — Lui, médecin ? Incroyable !

## L'ordre des mots
Le russe met **le connu d'abord, le nouveau à la fin**.
| Phrase | Répond à |
|---|---|
| *Иван купил **машину**.* | Qu'a acheté Ivan ? |
| *Машину купил **Иван**.* | Qui a acheté la voiture ? |
| *В комнату вошёл **мужчина**.* | **Un** homme est entré. |
| ***Мужчина** вошёл в комнату.* | **L'**homme est entré. |

C'est ainsi que le russe se passe d'articles.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Un homme est entré dans la pièce. »", options: ["В комнату вошёл мужчина.", "Мужчина вошёл в комнату.", "Мужчину вошёл в комнату."], reponse: "В комнату вошёл мужчина." },
    { type: "paires", paires: [["же", "donc, enfin (insistance)"], ["ведь", "car, tu sais bien que"], ["разве", "est-ce que vraiment (doute)"], ["неужели", "pas possible que"], ["вот это да", "ça alors"]] },
    { type: "trous", question: "Я ___ тебе говорил!", indice: "reproche", reponses: ["же"] },
    { type: "ordre", question: "Je te l'avais bien dit !", mots: ["Я", "же", "тебе", "говорил!"], reponses: ["Я же тебе говорил!"] },
    { type: "trous", question: "___ это правда?", indice: "étonnement fort", reponses: ["Неужели"] },
    { type: "dictee", audio: "Не спеши, ведь ещё рано.", traduction: "Ne te presse pas, il est encore tôt.", reponses: ["Не спеши, ведь ещё рано."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Réponse à « Кто купил хлеб? »", options: ["Хлеб купила мама.", "Мама купила хлеб в магазине вчера.", "Хлеб купить мама."], reponse: "Хлеб купила мама." },
    { type: "ecoute", audio: "Разве ты не знал?", traduction: "Tu ne le savais donc pas ?", options: ["Разве ты не знал?", "Неужели это правда?", "Вот это да! Какой красивый дом!"], reponse: "Разве ты не знал?" },
    { type: "traduction", sens: "fr-en", question: "Je voulais justement t'appeler.", reponses: ["Я как раз хотел тебе позвонить. / Я как раз хотела тебе позвонить."] },
    { type: "ordre", question: "Dis au moins un mot !", mots: ["Скажи", "хоть", "слово!"], reponses: ["Скажи хоть слово!"] },
    { type: "dictee", audio: "Я как раз хотел тебе позвонить.", traduction: "Je voulais justement t'appeler.", reponses: ["Я как раз хотел тебе позвонить."] },
  ],
});

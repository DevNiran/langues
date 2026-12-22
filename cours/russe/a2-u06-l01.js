Cours.lecon("russe", {
  id: "a2-u06-l01",
  titre: "В ресторане, в магазине",
  objectifs: ["Commander", "Faire des achats", "Payer"],
  vocabulaire: [
    { id: "ru.schyot", en: "счёт", fr: "addition", exemple: { en: "Счёт, пожалуйста.", fr: "L'addition, s'il vous plaît." } },
    { id: "ru.zakazat", en: "заказать", fr: "commander", exemple: { en: "Я хочу заказать борщ.", fr: "Je voudrais commander un bortsch." } },
    { id: "ru.vkusno", en: "вкусно", fr: "bon / délicieux", exemple: { en: "Спасибо, было очень вкусно!", fr: "Merci, c'était délicieux !" } },
    { id: "ru.dorogo", en: "дорого", fr: "cher", exemple: { en: "Это слишком дорого.", fr: "C'est trop cher." } },
    { id: "ru.kartoy", en: "картой", fr: "par carte", exemple: { en: "Можно платить картой?", fr: "On peut payer par carte ?" } },
    { id: "ru.razmer", en: "размер", fr: "taille", exemple: { en: "Есть другой размер?", fr: "Y a-t-il une autre taille ?" } },
  ],
  grammaire: `## Au restaurant
- *Дайте, пожалуйста, меню.* — Le menu, s'il vous plaît.
- *Мне борщ и чай.* — Pour moi, un bortsch et un thé.
- *Что вы посоветуете?* — Que conseillez-vous ?
- *Приятного аппетита!* — Bon appétit !

## Au magasin
| Russe | Français |
|---|---|
| *Сколько это стоит?* | Combien ça coûte ? |
| *Покажите, пожалуйста…* | Montrez-moi… |
| *Можно примерить?* | Puis-je essayer ? |
| *Я это возьму.* | Je le prends. |
| *Я просто смотрю.* | Je regarde seulement. |

## À goûter
*борщ* (soupe de betterave), *пельмени* (raviolis), *блины* (crêpes), *квас* (boisson de pain)`,
  exercices: [
    { type: "trous", question: "___, пожалуйста. (pour payer)", indice: "addition", reponses: ["Счёт"] },
    { type: "paires", paires: [["счёт", "addition"], ["заказать", "commander"], ["вкусно", "bon / délicieux"], ["дорого", "cher"], ["картой", "par carte"]] },
    { type: "trous", question: "Это слишком ___.", indice: "cher", reponses: ["дорого"] },
    { type: "ordre", question: "Je voudrais commander un bortsch.", mots: ["Я", "хочу", "заказать", "борщ."], reponses: ["Я хочу заказать борщ."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Приятного аппетита! »", options: ["Bon appétit !", "Enchanté !", "À votre santé !"], reponse: "Bon appétit !" },
    { type: "dictee", audio: "Спасибо, было очень вкусно!", traduction: "Merci, c'était délicieux !", reponses: ["Спасибо, было очень вкусно!"] },
    { type: "traduction", sens: "fr-en", question: "On peut payer par carte ?", reponses: ["Можно платить картой? / Можно заплатить картой? / Можно картой?"] },
    { type: "ecoute", audio: "Это слишком дорого.", traduction: "C'est trop cher.", options: ["Это слишком дорого.", "Можно платить картой?", "Есть другой размер?"], reponse: "Это слишком дорого." },
    { type: "traduction", sens: "fr-en", question: "C'était très bon.", reponses: ["Было очень вкусно."] },
    { type: "ordre", question: "Y a-t-il une autre taille ?", mots: ["Есть", "другой", "размер?"], reponses: ["Есть другой размер?"] },
    { type: "dictee", audio: "Можно платить картой?", traduction: "On peut payer par carte ?", reponses: ["Можно платить картой?"] },
  ],
});

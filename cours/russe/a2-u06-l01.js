Cours.lecon("russe", {
  id: "a2-u06-l01",
  titre: "В ресторане : au restaurant",
  objectifs: ["Commander un repas", "Demander un conseil", "Régler l'addition"],
  vocabulaire: [
    { id: "ru.schyot", en: "счёт", fr: "addition", exemple: { en: "Счёт, пожалуйста.", fr: "L'addition, s'il vous plaît." } },
    { id: "ru.zakazat", en: "заказать", fr: "commander", exemple: { en: "Я хочу заказать борщ.", fr: "Je voudrais commander un bortsch." } },
    { id: "ru.vkusno", en: "вкусно", fr: "bon / délicieux", exemple: { en: "Спасибо, было очень вкусно!", fr: "Merci, c'était délicieux !" } },
    { id: "ru.stolik", en: "столик", fr: "table (au restaurant)", exemple: { en: "Столик на двоих, пожалуйста.", fr: "Une table pour deux, s'il vous plaît." } },
    { id: "ru.posovetovat", en: "посоветовать", fr: "conseiller", exemple: { en: "Что вы посоветуете?", fr: "Que conseillez-vous ?" } },
    { id: "ru.ofitsiant", en: "официант", fr: "serveur", exemple: { en: "Официант уже принёс меню.", fr: "Le serveur a déjà apporté le menu." } },
    { id: "ru.bez-myasa", en: "без мяса", fr: "sans viande", exemple: { en: "У вас есть блюда без мяса?", fr: "Avez-vous des plats sans viande ?" } },
  ],
  grammaire: `## Du début à la fin
| Moment | Phrase |
|---|---|
| arriver | *Столик на двоих, пожалуйста.* |
| demander la carte | *Дайте, пожалуйста, меню.* |
| commander | *Мне борщ и чай.* |
| demander conseil | *Что вы посоветуете?* |
| payer | *Счёт, пожалуйста.* |

## Мне… : la façon simple de commander
*Мне* + ce qu'on veut, à l'accusatif : *Мне рыб**у** и салат.* — Pour moi, du poisson et une salade.

## Avec ou sans
- ***с*** + instrumental : *чай **с** лимон**ом***
- ***без*** + génitif : *чай **без** сахар**а***

## Les mots de la table
*Приятного аппетита!* — Bon appétit ! *За ваше здоровье!* — À votre santé !

## À goûter
*борщ* (soupe de betterave), *пельмени* (raviolis), *блины* (crêpes), *квас* (boisson de pain)`,
  exercices: [
    { type: "trous", question: "___, пожалуйста. (pour payer)", indice: "addition", reponses: ["Счёт"] },
    { type: "paires", paires: [["счёт", "addition"], ["заказать", "commander"], ["вкусно", "bon / délicieux"], ["столик", "table (au restaurant)"], ["посоветовать", "conseiller"]] },
    { type: "trous", question: "Чай ___ сахара, пожалуйста.", indice: "sans", reponses: ["без"] },
    { type: "ordre", question: "Je voudrais commander un bortsch.", mots: ["Я", "хочу", "заказать", "борщ."], reponses: ["Я хочу заказать борщ."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Приятного аппетита! »", options: ["Bon appétit !", "Enchanté !", "À votre santé !"], reponse: "Bon appétit !" },
    { type: "dictee", audio: "Спасибо, было очень вкусно!", traduction: "Merci, c'était délicieux !", reponses: ["Спасибо, было очень вкусно!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour commander simplement :", options: ["Мне борщ, пожалуйста.", "Я борщ, пожалуйста.", "Меня борщ, пожалуйста."], reponse: "Мне борщ, пожалуйста." },
    { type: "ecoute", audio: "Столик на двоих, пожалуйста.", traduction: "Une table pour deux, s'il vous plaît.", options: ["Столик на двоих, пожалуйста.", "Что вы посоветуете?", "Официант уже принёс меню."], reponse: "Столик на двоих, пожалуйста." },
    { type: "traduction", sens: "fr-en", question: "C'était très bon.", reponses: ["Было очень вкусно."] },
    { type: "ordre", question: "Avez-vous des plats sans viande ?", mots: ["У", "вас", "есть", "блюда", "без", "мяса?"], reponses: ["У вас есть блюда без мяса?"] },
    { type: "dictee", audio: "Официант уже принёс меню.", traduction: "Le serveur a déjà apporté le menu.", reponses: ["Официант уже принёс меню."] },
  ],
});

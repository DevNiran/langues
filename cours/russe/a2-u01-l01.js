Cours.lecon("russe", {
  id: "a2-u01-l01",
  titre: "Нет времени : l'absence",
  objectifs: ["Former le génitif singulier", "Exprimer l'absence", "Dire l'appartenance"],
  vocabulaire: [
    { id: "ru.net-a2-u01-l01", en: "нет", fr: "il n'y a pas", exemple: { en: "Здесь нет магазина.", fr: "Il n'y a pas de magasin ici." } },
    { id: "ru.dom-brata", en: "дом брата", fr: "la maison du frère", exemple: { en: "Это дом брата.", fr: "C'est la maison de mon frère." } },
    { id: "ru.bez", en: "без", fr: "sans", exemple: { en: "Я пью чай без сахара.", fr: "Je bois le thé sans sucre." } },
    { id: "ru.iz", en: "из", fr: "de (provenance)", exemple: { en: "Она приехала из Москвы.", fr: "Elle est arrivée de Moscou." } },
    { id: "ru.dlya", en: "для", fr: "pour", exemple: { en: "Это подарок для мамы.", fr: "C'est un cadeau pour maman." } },
    { id: "ru.posle", en: "после", fr: "après", exemple: { en: "После работы я иду домой.", fr: "Après le travail, je rentre à la maison." } },
  ],
  grammaire: `## Les formes au singulier
| Nom | Génitif |
|---|---|
| masculin *брат* | *брат**а*** |
| neutre *окно* | *окн**а*** |
| masculin *учитель* | *учител**я*** |
| féminin *сестра* | *сестр**ы*** |
| féminin *книга* | *книг**и*** |
| féminin *неделя* | *недел**и*** |

## Quatre emplois
1. **absence** : *нет хлеб**а***
2. **appartenance** : *машина Анн**ы***
3. après *без, для, из, от, до, после, у, около*
4. après un nombre : *два брат**а***

## Il n'y avait pas
*Не **было** хлеба.* — au futur : *не **будет** хлеба*`,
  exercices: [
    { type: "trous", question: "Здесь нет ___ (магазин).", indice: "magasin", reponses: ["магазина"] },
    { type: "paires", paires: [["нет", "il n'y a pas"], ["дом брата", "la maison du frère"], ["без", "sans"], ["из", "de (provenance)"], ["для", "pour"]] },
    { type: "trous", question: "Чай без ___ (сахар)", indice: "sucre", reponses: ["сахара"] },
    { type: "ordre", question: "Il n'y a pas de magasin ici.", mots: ["Здесь", "нет", "магазина."], reponses: ["Здесь нет магазина."] },
    { type: "trous", question: "Подарок для ___ (мама)", indice: "maman", reponses: ["мамы"] },
    { type: "dictee", audio: "Это дом брата.", traduction: "C'est la maison de mon frère.", reponses: ["Это дом брата."] },
    { type: "traduction", sens: "fr-en", question: "C'est la voiture d'Anna.", reponses: ["Это машина Анны."] },
    { type: "ecoute", audio: "Я пью чай без сахара.", traduction: "Je bois le thé sans sucre.", options: ["Я пью чай без сахара.", "Она приехала из Москвы.", "Это подарок для мамы."], reponse: "Я пью чай без сахара." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« après le travail »", options: ["после работы", "после работа", "после работу"], reponse: "после работы" },
    { type: "ordre", question: "Après le travail, je rentre à la maison.", mots: ["После", "работы", "я", "иду", "домой."], reponses: ["После работы я иду домой."] },
    { type: "dictee", audio: "Это подарок для мамы.", traduction: "C'est un cadeau pour maman.", reponses: ["Это подарок для мамы."] },
  ],
});

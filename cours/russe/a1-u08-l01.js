Cours.lecon("russe", {
  id: "a1-u08-l01",
  titre: "Где ? В Москве, на работе",
  objectifs: ["Dire où l'on est", "Former le prépositionnel", "Choisir в ou на"],
  vocabulaire: [
    { id: "ru.v-moskve", en: "в Москве", fr: "à Moscou", exemple: { en: "Мы живём в Москве.", fr: "Nous vivons à Moscou." } },
    { id: "ru.na-rabote", en: "на работе", fr: "au travail", exemple: { en: "Папа сейчас на работе.", fr: "Papa est au travail en ce moment." } },
    { id: "ru.doma", en: "дома", fr: "à la maison", exemple: { en: "Сегодня я дома.", fr: "Aujourd'hui, je suis à la maison." } },
    { id: "ru.magazin", en: "магазин", fr: "magasin", exemple: { en: "Мама в магазине.", fr: "Maman est au magasin." } },
    { id: "ru.ulitsa", en: "улица", fr: "rue", exemple: { en: "Дети играют на улице.", fr: "Les enfants jouent dehors." } },
    { id: "ru.stol", en: "стол", fr: "table", exemple: { en: "Книга лежит на столе.", fr: "Le livre est sur la table." } },
  ],
  grammaire: `## Le nom change de fin
| Nom | Où ? |
|---|---|
| *стол* | *на стол**е*** |
| *Москва* | *в Москв**е*** |
| *письмо* | *в письм**е*** |
| *Росс**ия*** | *в Росс**ии*** |
| *площад**ь*** (f.) | *на площад**и*** |

Presque toujours **-е**.

## В ou на ?
| в : dans | на : sur, et une liste |
|---|---|
| *в доме, в школе, в парке* | *на столе* |
| pays, villes : *в Париже* | *на работе, на вокзале* (gare) |
| | *на почте, на рынке, на концерте* |
| | *на улице* |

## Des masculins en -у
*в лес**у*** (forêt), *в сад**у*** (jardin), *на берег**у*** (rive), *в аэропорт**у***`,
  exercices: [
    { type: "trous", question: "Мы живём в ___ (Москва).", indice: "Moscou", reponses: ["Москве"] },
    { type: "paires", paires: [["в Москве", "à Moscou"], ["на работе", "au travail"], ["дома", "à la maison"], ["магазин", "magasin"], ["улица", "rue"]] },
    { type: "trous", question: "Папа ___ работе.", indice: "au", reponses: ["на"] },
    { type: "ordre", question: "Nous vivons à Moscou.", mots: ["Мы", "живём", "в", "Москве."], reponses: ["Мы живём в Москве."] },
    { type: "trous", question: "Книга на ___ (стол).", indice: "table", reponses: ["столе"] },
    { type: "dictee", audio: "Папа сейчас на работе.", traduction: "Papa est au travail en ce moment.", reponses: ["Папа сейчас на работе."] },
    { type: "trous", question: "Он живёт в ___ (Россия).", indice: "Russie", reponses: ["России"] },
    { type: "ecoute", audio: "Сегодня я дома.", traduction: "Aujourd'hui, je suis à la maison.", options: ["Сегодня я дома.", "Мама в магазине.", "Дети играют на улице."], reponse: "Сегодня я дома." },
    { type: "traduction", sens: "fr-en", question: "Je suis à la maison.", reponses: ["Я дома."] },
    { type: "ordre", question: "Le livre est sur la table.", mots: ["Книга", "лежит", "на", "столе."], reponses: ["Книга лежит на столе."] },
    { type: "dictee", audio: "Дети играют на улице.", traduction: "Les enfants jouent dehors.", reponses: ["Дети играют на улице."] },
  ],
});

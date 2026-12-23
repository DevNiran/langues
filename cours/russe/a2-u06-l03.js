Cours.lecon("russe", {
  id: "a2-u06-l03",
  titre: "В магазине : faire des achats",
  objectifs: ["Demander un prix", "Essayer et choisir", "Payer"],
  vocabulaire: [
    { id: "ru.dorogo", en: "дорого", fr: "cher", exemple: { en: "Это слишком дорого.", fr: "C'est trop cher." } },
    { id: "ru.kartoy", en: "картой", fr: "par carte", exemple: { en: "Можно платить картой?", fr: "On peut payer par carte ?" } },
    { id: "ru.razmer", en: "размер", fr: "taille", exemple: { en: "Есть другой размер?", fr: "Y a-t-il une autre taille ?" } },
    { id: "ru.primerit", en: "примерить", fr: "essayer (un vêtement)", exemple: { en: "Можно примерить эту куртку?", fr: "Puis-je essayer cette veste ?" } },
    { id: "ru.deshyovyy", en: "дешёвый", fr: "bon marché", exemple: { en: "Есть что-нибудь более дешёвое?", fr: "Y a-t-il quelque chose de moins cher ?" } },
    { id: "ru.skidka", en: "скидка", fr: "réduction", exemple: { en: "Сегодня большие скидки.", fr: "Aujourd'hui, il y a de grosses réductions." } },
    { id: "ru.chek", en: "чек", fr: "ticket de caisse", exemple: { en: "Дайте, пожалуйста, чек.", fr: "Donnez-moi le ticket, s'il vous plaît." } },
  ],
  grammaire: `## Les phrases utiles
| Russe | Français |
|---|---|
| *Сколько это стоит?* | Combien ça coûte ? |
| *Покажите, пожалуйста…* | Montrez-moi… |
| *Можно примерить?* | Puis-je essayer ? |
| *Я это возьму.* | Je le prends. |
| *Я просто смотрю.* | Je regarde seulement. |

## Trop grand, trop petit
| Russe | Français |
|---|---|
| *Мне велико.* | C'est trop grand pour moi. |
| *Мне мало.* | C'est trop petit pour moi. |
| *Мне идёт?* | Est-ce que ça me va ? |

## Payer
- *платить **картой*** — par carte (instrumental : le moyen)
- *платить **наличными*** — en espèces

## Du plus cher au moins cher
*дорогой → **дороже*** (plus cher) ; *дешёвый → **дешевле*** (moins cher)`,
  exercices: [
    { type: "trous", question: "Это слишком ___.", indice: "cher", reponses: ["дорого"] },
    { type: "paires", paires: [["дорого", "cher"], ["картой", "par carte"], ["размер", "taille"], ["примерить", "essayer (un vêtement)"], ["дешёвый", "bon marché"]] },
    { type: "trous", question: "Мне ___, есть другой размер? (la veste vous serre)", indice: "petit", reponses: ["мало / мала"] },
    { type: "ordre", question: "C'est trop cher.", mots: ["Это", "слишком", "дорого."], reponses: ["Это слишком дорого."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Я просто смотрю. »", options: ["Je regarde seulement.", "Je regarde la télé.", "Je cherche la caisse."], reponse: "Je regarde seulement." },
    { type: "dictee", audio: "Можно платить картой?", traduction: "On peut payer par carte ?", reponses: ["Можно платить картой?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "moins cher", options: ["дешевле", "дороже", "больше"], reponse: "дешевле" },
    { type: "ecoute", audio: "Есть другой размер?", traduction: "Y a-t-il une autre taille ?", options: ["Есть другой размер?", "Можно примерить эту куртку?", "Есть что-нибудь более дешёвое?"], reponse: "Есть другой размер?" },
    { type: "traduction", sens: "fr-en", question: "On peut payer par carte ?", reponses: ["Можно платить картой? / Можно заплатить картой? / Можно картой?"] },
    { type: "ordre", question: "Donnez-moi le ticket, s'il vous plaît.", mots: ["Дайте,", "пожалуйста,", "чек."], reponses: ["Дайте, пожалуйста, чек."] },
    { type: "dictee", audio: "Сегодня большие скидки.", traduction: "Aujourd'hui, il y a de grosses réductions.", reponses: ["Сегодня большие скидки."] },
  ],
});

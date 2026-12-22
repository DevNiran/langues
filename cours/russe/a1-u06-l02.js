Cours.lecon("russe", {
  id: "a1-u06-l02",
  titre: "У меня есть : avoir",
  objectifs: ["Dire j'ai", "Demander si quelqu'un a", "Dire je n'ai pas"],
  vocabulaire: [
    { id: "ru.u-menya-yest", en: "у меня есть", fr: "j'ai", exemple: { en: "У меня есть собака.", fr: "J'ai un chien." } },
    { id: "ru.u-tebya-yest", en: "у тебя есть", fr: "tu as", exemple: { en: "У тебя есть время?", fr: "Tu as le temps ?" } },
    { id: "ru.u-nego", en: "у него", fr: "il a / chez lui", exemple: { en: "У него есть машина.", fr: "Il a une voiture." } },
    { id: "ru.u-menya-net", en: "у меня нет", fr: "je n'ai pas", exemple: { en: "У меня нет времени.", fr: "Je n'ai pas le temps." } },
    { id: "ru.koshka", en: "кошка", fr: "chat / chatte", exemple: { en: "У неё есть чёрная кошка.", fr: "Elle a un chat noir." } },
    { id: "ru.klyuch", en: "ключ", fr: "clé", exemple: { en: "У вас есть ключ?", fr: "Avez-vous la clé ?" } },
  ],
  grammaire: `## « Chez moi il y a »
Le russe n'utilise pas de verbe « avoir » :

***У меня есть** брат.* = chez moi est un frère

| | |
|---|---|
| *у меня* | j'ai |
| *у тебя* | tu as |
| *у него / у неё* | il / elle a |
| *у нас* | nous avons |
| *у вас* | vous avez |
| *у них* | ils ont |

## Есть disparaît…
quand on décrit au lieu d'annoncer : *У неё голубые глаза.* — Elle a les yeux bleus.

## Je n'ai pas : нет + génitif
*У меня **нет** брат**а**, сестр**ы**, времен**и**.*

## Pour une personne
*У **Анны** есть дом.* — Anna a une maison.`,
  exercices: [
    { type: "trous", question: "У ___ есть собака.", indice: "j'ai (moi)", reponses: ["меня"] },
    { type: "paires", paires: [["у меня есть", "j'ai"], ["у тебя есть", "tu as"], ["у него", "il a / chez lui"], ["у меня нет", "je n'ai pas"], ["кошка", "chat / chatte"]] },
    { type: "trous", question: "У меня ___ времени.", indice: "pas", reponses: ["нет"] },
    { type: "ordre", question: "J'ai un chien.", mots: ["У", "меня", "есть", "собака."], reponses: ["У меня есть собака."] },
    { type: "trous", question: "___ вас есть ключ?", indice: "(chez)", reponses: ["У"] },
    { type: "dictee", audio: "У тебя есть время?", traduction: "Tu as le temps ?", reponses: ["У тебя есть время?"] },
    { type: "traduction", sens: "fr-en", question: "J'ai un frère.", reponses: ["У меня есть брат."] },
    { type: "ecoute", audio: "У него есть машина.", traduction: "Il a une voiture.", options: ["У него есть машина.", "У меня нет времени.", "У неё есть чёрная кошка."], reponse: "У него есть машина." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Elle a une voiture. »", options: ["У неё есть машина.", "Она есть машина.", "У него есть машина."], reponse: "У неё есть машина." },
    { type: "ordre", question: "Avez-vous la clé ?", mots: ["У", "вас", "есть", "ключ?"], reponses: ["У вас есть ключ?"] },
    { type: "dictee", audio: "У неё есть чёрная кошка.", traduction: "Elle a un chat noir.", reponses: ["У неё есть чёрная кошка."] },
  ],
});

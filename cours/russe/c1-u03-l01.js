Cours.lecon("russe", {
  id: "c1-u03-l01",
  titre: "Уважаемый Иван Петрович !",
  objectifs: ["Rédiger un courriel formel", "Employer les tournures administratives", "Conclure poliment"],
  vocabulaire: [
    { id: "ru.uvazhayemyy", en: "уважаемый", fr: "cher (formel)", exemple: { en: "Уважаемая Анна Сергеевна, добрый день!", fr: "Chère Anna Sergueïevna, bonjour !" } },
    { id: "ru.obrashchatsya", en: "обращаться", fr: "s'adresser, écrire (à)", exemple: { en: "Обращаюсь к вам по следующему вопросу.", fr: "Je vous écris au sujet de la question suivante." } },
    { id: "ru.v-svyazi-s-c1-u03-l01", en: "в связи с", fr: "en raison de, suite à", exemple: { en: "В связи с ремонтом офис закрыт.", fr: "En raison de travaux, le bureau est fermé." } },
    { id: "ru.prilagat", en: "прилагать", fr: "joindre", exemple: { en: "Прилагаю копию договора.", fr: "Je joins une copie du contrat." } },
    { id: "ru.soobshchit", en: "сообщить", fr: "communiquer, informer", exemple: { en: "Просим вас сообщить дату приезда.", fr: "Nous vous prions de nous communiquer votre date d'arrivée." } },
    { id: "ru.zaraneye-blagodaryu", en: "заранее благодарю", fr: "je vous remercie d'avance", exemple: { en: "Заранее благодарю вас за ответ.", fr: "Je vous remercie d'avance de votre réponse." } },
    { id: "ru.s-uvazheniyem", en: "с уважением", fr: "cordialement", exemple: { en: "С уважением, Пьер Мартен.", fr: "Cordialement, Pierre Martin." } },
  ],
  grammaire: `## La charpente
1. *Уважаемый Иван Петрович!* — prénom + **patronyme**, jamais *Уважаемый господин Иван*
2. *Обращаюсь к вам с просьбой…* — Je vous écris pour vous demander…
3. *В связи с этим прошу вас…* — Je vous prie donc de…
4. *Заранее благодарю.* / *Буду признателен за ответ.*
5. *С уважением,* + nom

On écrit **Вы** avec une majuscule quand on s'adresse à une seule personne.

## Nominaliser
| Courant | Administratif |
|---|---|
| *когда он приехал* | *по приезде* |
| *потому что он болен* | *в связи с болезнью* |
| *мы решили* | *было принято решение* |
| *помочь* | *оказать помощь* |
| *проверить* | *осуществить проверку* |

Ce style s'appelle *канцелярит*. On doit le comprendre ; mieux vaut l'employer avec mesure.

## Formules utiles
- *Довожу до вашего сведения, что…* — Je porte à votre connaissance que…
- *согласно договору* — conformément au contrat (**datif**)
- *в течение недели* — dans un délai d'une semaine
- *в случае необходимости* — en cas de besoin`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Écrire à son professeur, Olga Ivanovna :", options: ["Уважаемая Ольга Ивановна!", "Дорогая Ольга!", "Привет, Ивановна!"], reponse: "Уважаемая Ольга Ивановна!" },
    { type: "paires", paires: [["уважаемый", "cher (formel)"], ["обращаться", "s'adresser, écrire (à)"], ["в связи с", "en raison de, suite à"], ["прилагать", "joindre"], ["сообщить", "communiquer, informer"]] },
    { type: "trous", question: "___ с болезнью он не сможет приехать.", indice: "en raison de (deux mots)", reponses: ["В связи"] },
    { type: "ordre", question: "Chère Anna Sergueïevna, bonjour !", mots: ["Уважаемая", "Анна", "Сергеевна,", "добрый", "день!"], reponses: ["Уважаемая Анна Сергеевна, добрый день!"] },
    { type: "trous", question: "Согласно ___ (договор) вы платите в мае.", indice: "contrat", reponses: ["договору"] },
    { type: "dictee", audio: "Обращаюсь к вам по следующему вопросу.", traduction: "Je vous écris au sujet de la question suivante.", reponses: ["Обращаюсь к вам по следующему вопросу."] },
    { type: "traduction", sens: "fr-en", question: "Je vous remercie d'avance de votre réponse.", reponses: ["Заранее благодарю вас за ответ. / Заранее благодарю за ответ."] },
    { type: "ecoute", audio: "В связи с ремонтом офис закрыт.", traduction: "En raison de travaux, le bureau est fermé.", options: ["В связи с ремонтом офис закрыт.", "Прилагаю копию договора.", "Просим вас сообщить дату приезда."], reponse: "В связи с ремонтом офис закрыт." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« оказать помощь » en russe courant :", options: ["помочь", "сказать", "попросить"], reponse: "помочь" },
    { type: "ordre", question: "Cordialement, Pierre Martin.", mots: ["С", "уважением,", "Пьер", "Мартен."], reponses: ["С уважением, Пьер Мартен."] },
    { type: "dictee", audio: "Заранее благодарю вас за ответ.", traduction: "Je vous remercie d'avance de votre réponse.", reponses: ["Заранее благодарю вас за ответ."] },
  ],
});

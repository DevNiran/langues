Cours.lecon("russe", {
  id: "b2-u07-l01",
  titre: "Texte : quitter la grande ville",
  objectifs: ["Suivre une argumentation", "Repérer les connecteurs", "Résumer un point de vue"],
  vocabulaire: [
    { id: "ru.pereyekhat", en: "переехать", fr: "déménager", exemple: { en: "Мы решили переехать в деревню.", fr: "Nous avons décidé de déménager à la campagne." } },
    { id: "ru.preimushchestvo", en: "преимущество", fr: "avantage", exemple: { en: "У деревни много преимуществ.", fr: "La campagne a beaucoup d'avantages." } },
    { id: "ru.nedostatok", en: "недостаток", fr: "inconvénient", exemple: { en: "Главный недостаток — это дорога.", fr: "Le principal inconvénient, c'est la route." } },
    { id: "ru.udalyonno", en: "удалённо", fr: "à distance", exemple: { en: "Муж работает удалённо.", fr: "Mon mari travaille à distance." } },
    { id: "ru.skuchat-po", en: "скучать по", fr: "s'ennuyer de", exemple: { en: "Иногда я скучаю по театрам.", fr: "Parfois, les théâtres me manquent." } },
    { id: "ru.zhalet", en: "жалеть", fr: "regretter", exemple: { en: "Мы ни разу не пожалели.", fr: "Nous ne l'avons pas regretté une seule fois." } },
  ],
  grammaire: `## Le texte
*Два года назад мы с мужем решили переехать из Москвы в деревню.* *Друзья говорили, что мы сошли с ума.*

*Честно говоря, я тоже сомневалась.* *С одной стороны, в городе всё под рукой: магазины, врачи, театры.* *С другой стороны, мы почти не видели друг друга из-за работы и пробок.*

*Благодаря интернету муж теперь работает удалённо.* *Что касается меня, я открыла маленькую пекарню.*

*Конечно, есть и недостатки.* *Зимой дорогу заносит снегом, а до ближайшей больницы сорок километров.* *Иногда я скучаю по театрам и друзьям.*

*Тем не менее мы ни разу не пожалели о своём решении.* *Дети растут на свежем воздухе, а по вечерам мы ужинаем вместе.* *По-моему, это и есть счастье.*

## La traduction
Il y a deux ans, mon mari et moi avons décidé de quitter Moscou pour la campagne. Nos amis disaient que nous étions devenus fous. Franchement, je doutais aussi. D'un côté, en ville tout est à portée de main : magasins, médecins, théâtres. De l'autre, nous ne nous voyions presque plus à cause du travail et des embouteillages. Grâce à Internet, mon mari travaille maintenant à distance. Quant à moi, j'ai ouvert une petite boulangerie. Bien sûr, il y a des inconvénients. L'hiver, la neige recouvre la route, et l'hôpital le plus proche est à quarante kilomètres. Parfois, les théâtres et les amis me manquent. Néanmoins, nous n'avons pas regretté une seule fois notre décision. Les enfants grandissent au grand air et le soir nous dînons ensemble. À mon avis, c'est cela, le bonheur.

## À réutiliser
*честно говоря* franchement ; *что касается + génitif* quant à ; *тем не менее* néanmoins ; *это и есть* c'est précisément`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Почему они почти не видели друг друга?", options: ["Из-за работы и пробок.", "Из-за снега.", "Из-за детей."], reponse: "Из-за работы и пробок." },
    { type: "paires", paires: [["переехать", "déménager"], ["преимущество", "avantage"], ["недостаток", "inconvénient"], ["удалённо", "à distance"], ["скучать по", "s'ennuyer de"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Чем теперь занимается героиня?", options: ["У неё своя пекарня.", "Она работает удалённо.", "Она врач в больнице."], reponse: "У неё своя пекарня." },
    { type: "ordre", question: "Nous avons décidé de déménager à la campagne.", mots: ["Мы", "решили", "переехать", "в", "деревню."], reponses: ["Мы решили переехать в деревню."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Чего ей не хватает в деревне?", options: ["Театров и друзей.", "Свежего воздуха.", "Интернета."], reponse: "Театров и друзей." },
    { type: "dictee", audio: "У деревни много преимуществ.", traduction: "La campagne a beaucoup d'avantages.", reponses: ["У деревни много преимуществ."] },
    { type: "trous", question: "Что ___ меня, я согласна.", indice: "quant à", reponses: ["касается"] },
    { type: "ecoute", audio: "Главный недостаток — это дорога.", traduction: "Le principal inconvénient, c'est la route.", options: ["Главный недостаток — это дорога.", "Муж работает удалённо.", "Иногда я скучаю по театрам."], reponse: "Главный недостаток — это дорога." },
    { type: "traduction", sens: "fr-en", question: "Nous n'avons pas regretté une seule fois.", reponses: ["Мы ни разу не пожалели. / Мы ни разу не пожалели об этом."] },
    { type: "ordre", question: "Nous ne l'avons pas regretté une seule fois.", mots: ["Мы", "ни", "разу", "не", "пожалели."], reponses: ["Мы ни разу не пожалели."] },
    { type: "dictee", audio: "Иногда я скучаю по театрам.", traduction: "Parfois, les théâtres me manquent.", reponses: ["Иногда я скучаю по театрам."] },
  ],
});

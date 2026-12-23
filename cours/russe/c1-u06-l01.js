Cours.lecon("russe", {
  id: "c1-u06-l01",
  titre: "Texte : parler deux langues",
  objectifs: ["Lire un texte de niveau journal", "Repérer participes et nominalisations", "Défendre une idée"],
  vocabulaire: [
    { id: "ru.issledovaniye", en: "исследование", fr: "étude, recherche", exemple: { en: "Исследование показало интересный результат.", fr: "L'étude a montré un résultat intéressant." } },
    { id: "ru.dvuyazychnyy", en: "двуязычный", fr: "bilingue", exemple: { en: "Она выросла в двуязычной семье.", fr: "Elle a grandi dans une famille bilingue." } },
    { id: "ru.sposobnost", en: "способность", fr: "capacité", exemple: { en: "Эта способность развивается с детства.", fr: "Cette capacité se développe dès l'enfance." } },
    { id: "ru.utverzhdat", en: "утверждать", fr: "affirmer", exemple: { en: "Учёные утверждают, что это миф.", fr: "Les chercheurs affirment que c'est un mythe." } },
    { id: "ru.pereklyuchatsya", en: "переключаться", fr: "passer de l'un à l'autre", exemple: { en: "Он легко переключается между языками.", fr: "Il passe facilement d'une langue à l'autre." } },
    { id: "ru.skoreye", en: "скорее", fr: "plutôt", exemple: { en: "Это скорее привычка, чем талант.", fr: "C'est plutôt une habitude qu'un talent." } },
  ],
  grammaire: `## Le texte
*Долгое время считалось, что двуязычие мешает развитию ребёнка.* *Сегодня учёные утверждают обратное.*

*Человек, говорящий на двух языках, постоянно выбирает между ними, даже не замечая этого.* *Как показывают исследования, такая тренировка развивает внимание.*

*Впрочем, не следует преувеличивать.* *Двуязычие не делает человека умнее: оно лишь открывает перед ним ещё одну дверь.*

*Распространено мнение, что настоящим билингвом можно стать только в детстве.* *На самом деле всё зависит от того, как часто человек пользуется языком.*

*Говорить на другом языке — значит не просто переводить слова, а смотреть на мир другими глазами.* *Возможно, именно поэтому, выучив новый язык, мы лучше понимаем свой собственный.*

## La traduction
On a longtemps cru que le bilinguisme gênait le développement de l'enfant. Aujourd'hui, les chercheurs affirment le contraire. Une personne qui parle deux langues choisit constamment entre elles, sans même s'en apercevoir. Comme le montrent les études, cet entraînement développe l'attention. Il ne faut toutefois pas exagérer : le bilinguisme ne rend pas plus intelligent, il ouvre seulement une porte de plus. L'idée est répandue qu'on ne peut devenir vraiment bilingue que dans l'enfance. En réalité, tout dépend de la fréquence à laquelle on emploie la langue. Parler une autre langue, ce n'est pas simplement traduire des mots, c'est regarder le monde avec d'autres yeux. C'est peut-être pour cela qu'en apprenant une nouvelle langue nous comprenons mieux la nôtre.

## La langue soignée, à repérer
- *считалось, что* — on croyait que (impersonnel en -ся)
- *говорящий* = *который говорит* (participe présent)
- *не замечая* = sans remarquer (gérondif présent) ; *выучив* = ayant appris (gérondif passé)
- *не следует* + infinitif — il ne faut pas
- *не просто…, а…* — pas seulement…, mais…`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Что раньше думали о двуязычии?", options: ["Что оно мешает развитию ребёнка.", "Что оно делает умнее.", "Что оно открывает двери."], reponse: "Что оно мешает развитию ребёнка." },
    { type: "paires", paires: [["исследование", "étude, recherche"], ["двуязычный", "bilingue"], ["способность", "capacité"], ["утверждать", "affirmer"], ["переключаться", "passer de l'un à l'autre"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Согласно тексту, можно ли стать билингвом взрослым?", options: ["Да, если часто пользоваться языком.", "Нет, только в детстве.", "Да, но только с хорошим учителем."], reponse: "Да, если часто пользоваться языком." },
    { type: "ordre", question: "L'étude a montré un résultat intéressant.", mots: ["Исследование", "показало", "интересный", "результат."], reponses: ["Исследование показало интересный результат."] },
    { type: "trous", question: "Человек, ___ (говорить) на двух языках.", indice: "qui parle (participe)", reponses: ["говорящий"] },
    { type: "dictee", audio: "Она выросла в двуязычной семье.", traduction: "Elle a grandi dans une famille bilingue.", reponses: ["Она выросла в двуязычной семье."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« выучив новый язык »", options: ["ayant appris une nouvelle langue", "pour apprendre une nouvelle langue", "sans apprendre une nouvelle langue"], reponse: "ayant appris une nouvelle langue" },
    { type: "ecoute", audio: "Эта способность развивается с детства.", traduction: "Cette capacité se développe dès l'enfance.", options: ["Эта способность развивается с детства.", "Учёные утверждают, что это миф.", "Он легко переключается между языками."], reponse: "Эта способность развивается с детства." },
    { type: "traduction", sens: "fr-en", question: "Tout dépend du temps. (météo)", reponses: ["Всё зависит от погоды."] },
    { type: "ordre", question: "C'est plutôt une habitude qu'un talent.", mots: ["Это", "скорее", "привычка,", "чем", "талант."], reponses: ["Это скорее привычка, чем талант."] },
    { type: "dictee", audio: "Он легко переключается между языками.", traduction: "Il passe facilement d'une langue à l'autre.", reponses: ["Он легко переключается между языками."] },
  ],
});

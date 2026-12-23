Cours.lecon("russe", {
  id: "b1-u10-l01",
  titre: "Texte : une journée ratée",
  objectifs: ["Suivre un récit complet", "Repérer les aspects dans une histoire", "Raconter à son tour"],
  vocabulaire: [
    { id: "ru.prospat", en: "проспать", fr: "ne pas se réveiller à temps", exemple: { en: "Сегодня утром я проспал.", fr: "Ce matin, je ne me suis pas réveillé à temps." } },
    { id: "ru.opozdat", en: "опоздать", fr: "arriver en retard", exemple: { en: "Я опоздал на работу на час.", fr: "Je suis arrivé au travail avec une heure de retard." } },
    { id: "ru.okazalos-chto", en: "оказалось, что", fr: "il s'est avéré que", exemple: { en: "Оказалось, что сегодня суббота.", fr: "Il s'est avéré qu'on était samedi." } },
    { id: "ru.vdrug", en: "вдруг", fr: "soudain", exemple: { en: "Вдруг начался сильный дождь.", fr: "Soudain, une forte pluie a commencé." } },
    { id: "ru.zont", en: "зонт", fr: "parapluie", exemple: { en: "Я забыл зонт дома.", fr: "J'ai oublié mon parapluie à la maison." } },
    { id: "ru.smeyatsya", en: "смеяться", fr: "rire", exemple: { en: "Жена долго смеялась.", fr: "Ma femme a longtemps ri." } },
  ],
  grammaire: `## Le texte
Touchez chaque phrase pour l'écouter. Essayez de comprendre avant de lire la traduction.

*Сегодня утром я проспал.* *Будильник не зазвонил, и я проснулся только в девять часов.*

*Я быстро оделся, выпил холодный кофе и выбежал на улицу.* *Вдруг начался сильный дождь, а зонт я забыл дома.*

*Автобус ушёл прямо перед моим носом.* *Пришлось идти пешком.*

*Когда я наконец пришёл в офис, там никого не было.* *Дверь была закрыта.*

*Я позвонил коллеге и спросил, где все.* *«Ты что? — сказал он. — Сегодня суббота!»*

*Жена долго смеялась, когда я вернулся домой.*

## La traduction
Ce matin, je ne me suis pas réveillé. Le réveil n'a pas sonné et je n'ai ouvert l'œil qu'à neuf heures. Je me suis vite habillé, j'ai bu un café froid et je suis sorti en courant. Soudain, une forte pluie a commencé, et j'avais oublié mon parapluie à la maison. Le bus est parti juste sous mon nez. J'ai dû marcher. Quand je suis enfin arrivé au bureau, il n'y avait personne. La porte était fermée. J'ai appelé un collègue et demandé où ils étaient tous. « Mais enfin, m'a-t-il dit, on est samedi ! » Ma femme a longtemps ri quand je suis rentré.

## À remarquer
- Les actions qui s'enchaînent sont **perfectives** : *оделся, выпил, выбежал*.
- Le décor et la durée sont **imperfectifs** : *никого не было, долго смеялась*.
- *Пришлось* + infinitif : j'ai été obligé de.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Почему он проспал?", options: ["Будильник не зазвонил.", "Он поздно вернулся домой.", "Он заболел."], reponse: "Будильник не зазвонил.", explication: "« Будильник не зазвонил, и я проснулся только в девять часов. »" },
    { type: "paires", paires: [["проспать", "ne pas se réveiller à temps"], ["опоздать", "arriver en retard"], ["оказалось, что", "il s'est avéré que"], ["вдруг", "soudain"], ["зонт", "parapluie"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Почему в офисе никого не было?", options: ["Потому что была суббота.", "Потому что шёл дождь.", "Потому что было девять часов."], reponse: "Потому что была суббота." },
    { type: "ordre", question: "Ce matin, je ne me suis pas réveillé à temps.", mots: ["Сегодня", "утром", "я", "проспал."], reponses: ["Сегодня утром я проспал."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Как он добрался до офиса?", options: ["Пешком.", "На автобусе.", "На такси."], reponse: "Пешком." },
    { type: "dictee", audio: "Я опоздал на работу на час.", traduction: "Je suis arrivé au travail avec une heure de retard.", reponses: ["Я опоздал на работу на час."] },
    { type: "trous", question: "Пришлось ___ пешком.", indice: "aller", reponses: ["идти"] },
    { type: "ecoute", audio: "Оказалось, что сегодня суббота.", traduction: "Il s'est avéré qu'on était samedi.", options: ["Оказалось, что сегодня суббота.", "Вдруг начался сильный дождь.", "Я забыл зонт дома."], reponse: "Оказалось, что сегодня суббота." },
    { type: "traduction", sens: "fr-en", question: "J'ai oublié mon parapluie à la maison.", reponses: ["Я забыл зонт дома. / Я забыла зонт дома. / Я забыл дома зонт."] },
    { type: "ordre", question: "Ma femme a longtemps ri.", mots: ["Жена", "долго", "смеялась."], reponses: ["Жена долго смеялась."] },
    { type: "dictee", audio: "Я забыл зонт дома.", traduction: "J'ai oublié mon parapluie à la maison.", reponses: ["Я забыл зонт дома."] },
  ],
});

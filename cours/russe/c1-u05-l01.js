Cours.lecon("russe", {
  id: "c1-u05-l01",
  titre: "Вешать лапшу на уши",
  objectifs: ["Comprendre vingt expressions", "Les employer à bon escient", "Deviner l'image"],
  vocabulaire: [
    { id: "ru.veshat-lapshu-na-ushi-c1-u05-l01", en: "вешать лапшу на уши", fr: "mener en bateau (mettre des nouilles sur les oreilles)", exemple: { en: "Не вешай мне лапшу на уши!", fr: "Ne me raconte pas d'histoires !" } },
    { id: "ru.ni-pukha-ni-pera-c1-u05-l01", en: "ни пуха ни пера", fr: "bonne chance, merde", note: "On répond « К чёрту! » (au diable).", exemple: { en: "Завтра экзамен? Ни пуха ни пера!", fr: "Tu as un examen demain ? Merde !" } },
    { id: "ru.delat-iz-mukhi-slona", en: "делать из мухи слона", fr: "faire une montagne d'un rien", exemple: { en: "Ты делаешь из мухи слона.", fr: "Tu en fais toute une montagne." } },
    { id: "ru.vzyat-sebya-v-ruki", en: "взять себя в руки", fr: "se ressaisir", exemple: { en: "Возьми себя в руки!", fr: "Ressaisis-toi !" } },
    { id: "ru.rukoy-podat", en: "рукой подать", fr: "tout près", exemple: { en: "До метро рукой подать.", fr: "Le métro est à deux pas." } },
    { id: "ru.v-dvukh-slovakh", en: "в двух словах", fr: "en deux mots", exemple: { en: "Расскажи мне в двух словах.", fr: "Raconte-moi en deux mots." } },
    { id: "ru.spustya-rukava", en: "спустя рукава", fr: "par-dessus la jambe", exemple: { en: "Он работает спустя рукава.", fr: "Il travaille par-dessus la jambe." } },
  ],
  grammaire: `## Le corps
| Expression | Sens |
|---|---|
| *сломя голову* | à toute vitesse |
| *держать язык за зубами* | tenir sa langue |
| *положа руку на сердце* | en toute franchise |
| *зарубить на носу* | se le tenir pour dit |
| *сидеть сложа руки* | rester les bras croisés |
| *водить за нос* | mener par le bout du nez |

## Les animaux
| Expression | Sens |
|---|---|
| *когда рак на горе свистнет* | quand les poules auront des dents |
| *как рыба в воде* | comme un poisson dans l'eau |
| *купить кота в мешке* | acheter les yeux fermés |
| *белая ворона* | mouton noir (corbeau blanc) |
| *медвежья услуга* | cadeau empoisonné |

## La cuisine
*каши мало ел* — n'est pas assez costaud ; *заварить кашу* — semer la pagaille ; *как сыр в масле кататься* — vivre comme un coq en pâte ; *проще простого* — simple comme bonjour`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À « Ни пуха ни пера! », on répond :", options: ["К чёрту!", "Спасибо большое!", "Пожалуйста!"], reponse: "К чёрту!" },
    { type: "paires", paires: [["вешать лапшу на уши", "mener en bateau (mettre des nouilles sur les oreilles)"], ["ни пуха ни пера", "bonne chance, merde"], ["делать из мухи слона", "faire une montagne d'un rien"], ["взять себя в руки", "se ressaisir"], ["рукой подать", "tout près"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« белая ворона »", options: ["une personne à part, différente des autres", "une femme élégante", "un mauvais présage"], reponse: "une personne à part, différente des autres" },
    { type: "ordre", question: "Ne me raconte pas d'histoires !", mots: ["Не", "вешай", "мне", "лапшу", "на", "уши!"], reponses: ["Не вешай мне лапшу на уши!"] },
    { type: "trous", question: "Не делай из ___ слона.", indice: "mouche", reponses: ["мухи"] },
    { type: "dictee", audio: "Завтра экзамен? Ни пуха ни пера!", traduction: "Tu as un examen demain ? Merde !", reponses: ["Завтра экзамен? Ни пуха ни пера!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Когда рак на горе свистнет »", options: ["jamais", "très bientôt", "à l'aube"], reponse: "jamais" },
    { type: "ecoute", audio: "Ты делаешь из мухи слона.", traduction: "Tu en fais toute une montagne.", options: ["Ты делаешь из мухи слона.", "Возьми себя в руки!", "До метро рукой подать."], reponse: "Ты делаешь из мухи слона." },
    { type: "traduction", sens: "fr-en", question: "Le métro est à deux pas.", reponses: ["До метро рукой подать."] },
    { type: "ordre", question: "Il travaille par-dessus la jambe.", mots: ["Он", "работает", "спустя", "рукава."], reponses: ["Он работает спустя рукава."] },
    { type: "dictee", audio: "Расскажи мне в двух словах.", traduction: "Raconte-moi en deux mots.", reponses: ["Расскажи мне в двух словах."] },
  ],
});

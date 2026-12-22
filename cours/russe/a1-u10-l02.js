Cours.lecon("russe", {
  id: "a1-u10-l02",
  titre: "Les jours et les mois",
  objectifs: ["Dire le jour", "Dire le mois", "Parler des saisons"],
  vocabulaire: [
    { id: "ru.ponedelnik", en: "понедельник", fr: "lundi", exemple: { en: "Сегодня понедельник.", fr: "Aujourd'hui, c'est lundi." } },
    { id: "ru.v-subbotu", en: "в субботу", fr: "samedi (ce jour-là)", exemple: { en: "В субботу мы отдыхаем.", fr: "Samedi, nous nous reposons." } },
    { id: "ru.zavtra", en: "завтра", fr: "demain", exemple: { en: "Завтра я не работаю.", fr: "Demain, je ne travaille pas." } },
    { id: "ru.vchera", en: "вчера", fr: "hier", exemple: { en: "Вчера был праздник.", fr: "Hier, c'était fête." } },
    { id: "ru.v-yanvare", en: "в январе", fr: "en janvier", exemple: { en: "В январе очень холодно.", fr: "En janvier, il fait très froid." } },
    { id: "ru.letom", en: "летом", fr: "en été", exemple: { en: "Летом мы едем на море.", fr: "En été, nous allons à la mer." } },
  ],
  grammaire: `## Les jours, sans majuscule
| | | |
|---|---|---|
| *понедельник* lundi | *вторник* mardi | *среда* mercredi |
| *четверг* jeudi | *пятница* vendredi | *суббота* samedi |
| *воскресенье* dimanche | | |

**в** + accusatif : *в понедельник, в сред**у**, в пятниц**у***. Mardi : ***во** вторник*.

## Les mois
*январь, февраль, март, апрель, май, июнь, июль, август, сентябрь, октябрь, ноябрь, декабрь*

**в** + prépositionnel : *в январ**е**, в ма**е***

## Les saisons
| Saison | En… |
|---|---|
| *весна* | *весной* |
| *лето* | *летом* |
| *осень* | *осенью* |
| *зима* | *зимой* |

Même modèle : *утром* (le matin), *днём, вечером, ночью*.`,
  exercices: [
    { type: "trous", question: "В ___ (среда) я работаю.", indice: "mercredi", reponses: ["среду"] },
    { type: "paires", paires: [["понедельник", "lundi"], ["в субботу", "samedi (ce jour-là)"], ["завтра", "demain"], ["вчера", "hier"], ["в январе", "en janvier"]] },
    { type: "trous", question: "В ___ (май) тепло.", indice: "mai", reponses: ["мае"] },
    { type: "ordre", question: "Samedi, nous nous reposons.", mots: ["В", "субботу", "мы", "отдыхаем."], reponses: ["В субботу мы отдыхаем."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« en hiver »", options: ["зимой", "зима", "в зима"], reponse: "зимой" },
    { type: "dictee", audio: "Завтра я не работаю.", traduction: "Demain, je ne travaille pas.", reponses: ["Завтра я не работаю."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "après « вторник »", options: ["среда", "четверг", "понедельник"], reponse: "среда" },
    { type: "ecoute", audio: "Вчера был праздник.", traduction: "Hier, c'était fête.", options: ["Вчера был праздник.", "В январе очень холодно.", "Летом мы едем на море."], reponse: "Вчера был праздник." },
    { type: "traduction", sens: "fr-en", question: "Aujourd'hui, c'est vendredi.", reponses: ["Сегодня пятница."] },
    { type: "ordre", question: "En été, nous allons à la mer.", mots: ["Летом", "мы", "едем", "на", "море."], reponses: ["Летом мы едем на море."] },
    { type: "dictee", audio: "В январе очень холодно.", traduction: "En janvier, il fait très froid.", reponses: ["В январе очень холодно."] },
  ],
});

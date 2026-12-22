Cours.lecon("russe", {
  id: "b2-u02-l01",
  titre: "Registres et expressions",
  objectifs: ["Passer du familier au soutenu", "Comprendre des expressions imagées", "Employer les diminutifs"],
  vocabulaire: [
    { id: "ru.ni-pukha-ni-pera", en: "ни пуха ни пера", fr: "bonne chance (merde !)", note: "On répond toujours : к чёрту!", exemple: { en: "Ни пуха ни пера! К чёрту!", fr: "Bonne chance ! Au diable !" } },
    { id: "ru.veshat-lapshu-na-ushi", en: "вешать лапшу на уши", fr: "raconter des salades", exemple: { en: "Не вешай мне лапшу на уши!", fr: "Ne me raconte pas de salades !" } },
    { id: "ru.kogda-rak-na-gore-svistnet", en: "когда рак на горе свистнет", fr: "quand les poules auront des dents", exemple: { en: "Он придёт, когда рак на горе свистнет.", fr: "Il viendra quand les poules auront des dents." } },
    { id: "ru.davay", en: "давай", fr: "allez / salut (familier)", exemple: { en: "Ну давай, пока!", fr: "Allez, salut !" } },
    { id: "ru.uvazhayemyy", en: "уважаемый", fr: "cher (formel)", exemple: { en: "Уважаемый Иван Петрович!", fr: "Cher Ivan Petrovitch," } },
    { id: "ru.chayok", en: "чаёк", fr: "un petit thé", exemple: { en: "Выпьем чайку? Да, чаёк!", fr: "On boit un petit thé ? Oui, un petit thé !" } },
  ],
  grammaire: `## Trois niveaux
| Familier | Neutre | Soutenu |
|---|---|---|
| *привет* | *здравствуйте* | *приветствую вас* |
| *чё?* | *что?* | *простите?* |
| *сейчас* → « щас » | *сейчас* | *в настоящее время* |
| *классно, круто* | *хорошо* | *превосходно* |

## Le prénom et le patronyme
En situation formelle : *Анна **Сергеевна*** (fille de Sergueï), *Иван **Петрович*** (fils de Piotr). Entre amis : *Аня, Ваня*. Chaque prénom a ses diminutifs : *Александр → Саша, Мария → Маша*.

## Expressions
| Russe | Mot à mot | Sens |
|---|---|---|
| *делать из мухи слона* | faire d'une mouche un éléphant | en faire une montagne |
| *как рыба в воде* | comme un poisson dans l'eau | pareil ! |
| *у чёрта на куличках* | chez le diable | au bout du monde |
| *без труда* | sans peine | facilement |

## Les diminutifs
*чай → чаёк, стол → столик, минута → минуточка* : petit, ou simplement **gentil**.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "On répond à « Ни пуха ни пера! »", options: ["К чёрту!", "Спасибо!", "Пожалуйста!"], reponse: "К чёрту!" },
    { type: "paires", paires: [["ни пуха ни пера", "bonne chance (merde !)"], ["вешать лапшу на уши", "raconter des salades"], ["когда рак на горе свистнет", "quand les poules auront des dents"], ["давай", "allez / salut (familier)"], ["уважаемый", "cher (formel)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« делать из мухи слона »", options: ["exagérer", "dompter", "cuisiner"], reponse: "exagérer" },
    { type: "ordre", question: "Bonne chance ! Au diable !", mots: ["Ни", "пуха", "ни", "пера!", "К", "чёрту!"], reponses: ["Ни пуха ни пера! К чёрту!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À un professeur :", options: ["Анна Сергеевна", "Аня", "Анечка"], reponse: "Анна Сергеевна" },
    { type: "dictee", audio: "Не вешай мне лапшу на уши!", traduction: "Ne me raconte pas de salades !", reponses: ["Не вешай мне лапшу на уши!"] },
    { type: "trous", question: "Когда ___ на горе свистнет", indice: "écrevisse", reponses: ["рак"] },
    { type: "ecoute", audio: "Он придёт, когда рак на горе свистнет.", traduction: "Il viendra quand les poules auront des dents.", options: ["Он придёт, когда рак на горе свистнет.", "Ну давай, пока!", "Уважаемый Иван Петрович!"], reponse: "Он придёт, когда рак на горе свистнет." },
    { type: "traduction", sens: "fr-en", question: "Une petite minute ! (minuta)", reponses: ["Минуточку! / Одну минуточку!"] },
    { type: "ordre", question: "On boit un petit thé ? Oui, un petit thé !", mots: ["Выпьем", "чайку?", "Да,", "чаёк!"], reponses: ["Выпьем чайку? Да, чаёк!"] },
    { type: "dictee", audio: "Уважаемый Иван Петрович!", traduction: "Cher Ivan Petrovitch,", reponses: ["Уважаемый Иван Петрович!"] },
  ],
});

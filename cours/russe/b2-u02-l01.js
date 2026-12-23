Cours.lecon("russe", {
  id: "b2-u02-l01",
  titre: "Familier, neutre, soutenu",
  objectifs: ["Passer du familier au soutenu", "Employer prénom et patronyme", "Employer les formes affectueuses"],
  vocabulaire: [
    { id: "ru.davay", en: "давай", fr: "allez / salut (familier)", exemple: { en: "Ну давай, пока!", fr: "Allez, salut !" } },
    { id: "ru.uvazhayemyy", en: "уважаемый", fr: "cher (formel)", exemple: { en: "Уважаемый Иван Петрович!", fr: "Cher Ivan Petrovitch," } },
    { id: "ru.chayok", en: "чаёк", fr: "un petit thé", exemple: { en: "Какой вкусный чаёк!", fr: "Quel bon petit thé !" } },
    { id: "ru.otchestvo", en: "отчество", fr: "patronyme", exemple: { en: "Как ваше отчество?", fr: "Quel est votre patronyme ?" } },
    { id: "ru.kruto", en: "круто", fr: "génial, cool (familier)", exemple: { en: "Это было очень круто!", fr: "C'était vraiment génial !" } },
    { id: "ru.prevoskhodno", en: "превосходно", fr: "excellent, à merveille (soutenu)", exemple: { en: "Вы превосходно говорите по-русски.", fr: "Vous parlez russe à merveille." } },
  ],
  grammaire: `## Trois niveaux
| Familier | Neutre | Soutenu |
|---|---|---|
| *привет* | *здравствуйте* | *приветствую вас* |
| *чё?* | *что?* | *простите?* |
| *сейчас* → « щас » | *сейчас* | *в настоящее время* |
| *классно, круто* | *хорошо* | *превосходно* |

## Le prénom et le patronyme
En situation formelle : *Анна **Сергеевна*** (fille de Sergueï), *Иван **Петрович*** (fils de Piotr). Entre amis : *Аня, Ваня*.

| Prénom | Entre amis |
|---|---|
| *Александр, Александра* | *Саша* |
| *Мария* | *Маша* |
| *Дмитрий* | *Дима* |
| *Екатерина* | *Катя* |

## Les petits mots gentils
*чай → чаёк, стол → столик, минута → минуточка* : petit, ou simplement **gentil**.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À un professeur :", options: ["Анна Сергеевна", "Аня", "Анечка"], reponse: "Анна Сергеевна" },
    { type: "paires", paires: [["давай", "allez / salut (familier)"], ["уважаемый", "cher (formel)"], ["чаёк", "un petit thé"], ["отчество", "patronyme"], ["круто", "génial, cool (familier)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Soutenu pour « хорошо » :", options: ["превосходно", "круто", "классно"], reponse: "превосходно" },
    { type: "ordre", question: "Allez, salut !", mots: ["Ну", "давай,", "пока!"], reponses: ["Ну давай, пока!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Маша » est le petit nom de", options: ["Мария", "Дмитрий", "Екатерина"], reponse: "Мария" },
    { type: "dictee", audio: "Уважаемый Иван Петрович!", traduction: "Cher Ivan Petrovitch,", reponses: ["Уважаемый Иван Петрович!"] },
    { type: "traduction", sens: "fr-en", question: "Une petite minute ! (forme gentille)", reponses: ["Минуточку! / Одну минуточку!"] },
    { type: "ecoute", audio: "Какой вкусный чаёк!", traduction: "Quel bon petit thé !", options: ["Какой вкусный чаёк!", "Как ваше отчество?", "Это было очень круто!"], reponse: "Какой вкусный чаёк!" },
    { type: "ordre", question: "Vous parlez russe à merveille.", mots: ["Вы", "превосходно", "говорите", "по-русски."], reponses: ["Вы превосходно говорите по-русски."] },
    { type: "dictee", audio: "Это было очень круто!", traduction: "C'était vraiment génial !", reponses: ["Это было очень круто!"] },
  ],
});

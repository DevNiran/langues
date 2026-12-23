Cours.lecon("russe", {
  id: "a2-u07-l02",
  titre: "Больше, лучше, самый : comparer",
  objectifs: ["Dire plus… que", "Retenir les formes courtes irrégulières", "Dire « le plus »"],
  vocabulaire: [
    { id: "ru.bolshe", en: "больше", fr: "plus / plus grand", exemple: { en: "Москва больше, чем Казань.", fr: "Moscou est plus grande que Kazan." } },
    { id: "ru.menshe", en: "меньше", fr: "moins / plus petit", exemple: { en: "Я ем меньше, чем раньше.", fr: "Je mange moins qu'avant." } },
    { id: "ru.luchshe", en: "лучше", fr: "mieux / meilleur", exemple: { en: "Сегодня мне лучше.", fr: "Aujourd'hui, je vais mieux." } },
    { id: "ru.khuzhe", en: "хуже", fr: "pire / plus mal", exemple: { en: "Погода стала хуже.", fr: "Le temps s'est dégradé." } },
    { id: "ru.interesneye", en: "интереснее", fr: "plus intéressant", exemple: { en: "Книга интереснее, чем фильм.", fr: "Le livre est plus intéressant que le film." } },
    { id: "ru.samyy", en: "самый", fr: "le plus", exemple: { en: "Это самый красивый город.", fr: "C'est la plus belle ville." } },
    { id: "ru.takoy-zhe", en: "такой же", fr: "aussi / le même", exemple: { en: "У меня такой же телефон.", fr: "J'ai le même téléphone." } },
  ],
  grammaire: `## Le comparatif : -ее
*интересн**ый** → интересн**ее***, *красив**ый** → красив**ее***, *быстр**ый** → быстр**ее***. La forme ne change jamais.

## Les irréguliers à savoir
| Adjectif | Comparatif |
|---|---|
| *большой* | *больше* |
| *маленький* | *меньше* |
| *хороший* | *лучше* |
| *плохой* | *хуже* |
| *дорогой* | *дороже* |
| *дешёвый* | *дешевле* |

## « Que » : deux façons
- *чем* + nominatif : *Он старше, **чем** я.*
- génitif seul : *Он старше **меня**.*

## Le plus : самый
Il s'accorde comme l'adjectif : *сам**ый** большой дом, сам**ая** большая страна, сам**ое** большое озеро*.

## Beaucoup plus
***гораздо** лучше* — bien mieux ; *всё лучше **и** лучше* — de mieux en mieux`,
  exercices: [
    { type: "trous", question: "Книга интереснее, ___ фильм.", indice: "que", reponses: ["чем"] },
    { type: "paires", paires: [["больше", "plus / plus grand"], ["меньше", "moins / plus petit"], ["лучше", "mieux / meilleur"], ["хуже", "pire / plus mal"], ["интереснее", "plus intéressant"]] },
    { type: "trous", question: "Это ___ красивый город.", indice: "la plus", reponses: ["самый"] },
    { type: "ordre", question: "Moscou est plus grande que Kazan.", mots: ["Москва", "больше,", "чем", "Казань."], reponses: ["Москва больше, чем Казань."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "comparatif de « хороший »", options: ["лучше", "хорошее", "больше"], reponse: "лучше" },
    { type: "dictee", audio: "Я ем меньше, чем раньше.", traduction: "Je mange moins qu'avant.", reponses: ["Я ем меньше, чем раньше."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Он старше меня. »", options: ["Il est plus âgé que moi.", "Il est mon frère.", "Il me vieillit."], reponse: "Il est plus âgé que moi." },
    { type: "ecoute", audio: "Сегодня мне лучше.", traduction: "Aujourd'hui, je vais mieux.", options: ["Сегодня мне лучше.", "Погода стала хуже.", "Книга интереснее, чем фильм."], reponse: "Сегодня мне лучше." },
    { type: "traduction", sens: "fr-en", question: "Aujourd'hui, je vais mieux.", reponses: ["Сегодня мне лучше. / Мне сегодня лучше."] },
    { type: "ordre", question: "J'ai le même téléphone.", mots: ["У", "меня", "такой", "же", "телефон."], reponses: ["У меня такой же телефон."] },
    { type: "dictee", audio: "Это самый красивый город.", traduction: "C'est la plus belle ville.", reponses: ["Это самый красивый город."] },
  ],
});

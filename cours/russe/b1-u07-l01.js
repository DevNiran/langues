Cours.lecon("russe", {
  id: "b1-u07-l01",
  titre: "Который : qui, que, dont, où",
  objectifs: ["Former une relative", "Choisir le cas de который", "Employer то, что"],
  vocabulaire: [
    { id: "ru.kotoryy-b1-u07-l01", en: "который", fr: "qui, que, lequel", exemple: { en: "Это человек, который живёт рядом.", fr: "C'est l'homme qui habite à côté." } },
    { id: "ru.s-kotorym", en: "с которым", fr: "avec qui, avec lequel", exemple: { en: "Парень, с которым я работаю, из Киева.", fr: "Le garçon avec qui je travaille vient de Kiev." } },
    { id: "ru.o-kotorom", en: "о котором", fr: "dont (on parle)", exemple: { en: "Вот фильм, о котором я говорил.", fr: "Voici le film dont je parlais." } },
    { id: "ru.v-kotoroy", en: "в которой", fr: "où, dans laquelle", exemple: { en: "Квартира, в которой мы живём, маленькая.", fr: "L'appartement où nous vivons est petit." } },
    { id: "ru.to-chto", en: "то, что", fr: "ce que, ce qui", exemple: { en: "Я сделал то, что ты просил.", fr: "J'ai fait ce que tu demandais." } },
    { id: "ru.tot-kto", en: "тот, кто", fr: "celui qui", exemple: { en: "Тот, кто ищет, всегда найдёт.", fr: "Celui qui cherche trouve toujours." } },
    { id: "ru.vsyo-chto", en: "всё, что", fr: "tout ce que", exemple: { en: "Это всё, что я знаю.", fr: "C'est tout ce que je sais." } },
  ],
  grammaire: `## Deux règles
1. Le **genre et le nombre** viennent du mot remplacé.
2. Le **cas** vient du rôle dans la relative.

| Phrase simple | Relative |
|---|---|
| *Я видел **девушку**.* | *девушка, **которую** я видел* |
| *Я говорил **с девушкой**.* | *девушка, **с которой** я говорил* |
| *Я помог **другу**.* | *друг, **которому** я помог* |

*Который* se décline comme un adjectif, et il y a **toujours une virgule** devant.

## « Dont »
- parler de : *книга, **о которой** все говорят*
- possession : *человек, жена **которого** работает здесь* — l'homme dont la femme travaille ici

## « Où »
*Город, **где** я родился* = *город, **в котором** я родился*.

## Sans nom : то, что
- *Я не понял **того, что** он сказал.* — Je n'ai pas compris ce qu'il a dit. (*то* se décline aussi)
- *Он опоздал, **что** меня удивило.* — Il est arrivé en retard, ce qui m'a étonné.`,
  exercices: [
    { type: "trous", question: "Это книга, ___ я купил вчера.", indice: "que", reponses: ["которую"], explication: "Féminin, complément direct : accusatif." },
    { type: "paires", paires: [["который", "qui, que, lequel"], ["с которым", "avec qui, avec lequel"], ["о котором", "dont (on parle)"], ["в которой", "où, dans laquelle"], ["то, что", "ce que, ce qui"]] },
    { type: "trous", question: "Вот друг, ___ я помог.", indice: "à qui", reponses: ["которому"] },
    { type: "ordre", question: "C'est l'homme qui habite à côté.", mots: ["Это", "человек,", "который", "живёт", "рядом."], reponses: ["Это человек, который живёт рядом."] },
    { type: "trous", question: "Это всё, ___ я знаю.", indice: "que", reponses: ["что"] },
    { type: "dictee", audio: "Парень, с которым я работаю, из Киева.", traduction: "Le garçon avec qui je travaille vient de Kiev.", reponses: ["Парень, с которым я работаю, из Киева."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« la fille avec qui je travaille »", options: ["девушка, с которой я работаю", "девушка, с которым я работаю", "девушка, которая я работаю"], reponse: "девушка, с которой я работаю" },
    { type: "ecoute", audio: "Вот фильм, о котором я говорил.", traduction: "Voici le film dont je parlais.", options: ["Вот фильм, о котором я говорил.", "Квартира, в которой мы живём, маленькая.", "Я сделал то, что ты просил."], reponse: "Вот фильм, о котором я говорил." },
    { type: "traduction", sens: "fr-en", question: "C'est le film dont je parlais.", reponses: ["Это фильм, о котором я говорил. / Это фильм, о котором я говорила."] },
    { type: "ordre", question: "C'est tout ce que je sais.", mots: ["Это", "всё,", "что", "я", "знаю."], reponses: ["Это всё, что я знаю."] },
    { type: "dictee", audio: "Тот, кто ищет, всегда найдёт.", traduction: "Celui qui cherche trouve toujours.", reponses: ["Тот, кто ищет, всегда найдёт."] },
  ],
});

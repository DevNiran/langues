Cours.lecon("russe", {
  id: "a1-u09-l01",
  titre: "Я читаю книгу : l'accusatif",
  objectifs: ["Former l'accusatif", "Distinguer être animé et chose", "Employer les pronoms compléments"],
  vocabulaire: [
    { id: "ru.knigu", en: "книгу", fr: "livre (accusatif)", exemple: { en: "Я читаю книгу.", fr: "Je lis un livre." } },
    { id: "ru.kupit", en: "купить", fr: "acheter", exemple: { en: "Я хочу купить билет.", fr: "Je veux acheter un billet." } },
    { id: "ru.menya", en: "меня", fr: "me / moi", exemple: { en: "Ты меня слышишь?", fr: "Tu m'entends ?" } },
    { id: "ru.yego-a1-u09-l01", en: "его", fr: "le (pronom)", exemple: { en: "Я его не знаю.", fr: "Je ne le connais pas." } },
    { id: "ru.khleb", en: "хлеб", fr: "pain", exemple: { en: "Мы покупаем хлеб и сыр.", fr: "Nous achetons du pain et du fromage." } },
    { id: "ru.myaso", en: "мясо", fr: "viande", exemple: { en: "Я не ем мясо.", fr: "Je ne mange pas de viande." } },
  ],
  grammaire: `## Le complément direct
| Genre | Sujet | Complément |
|---|---|---|
| féminin **-а** | *книга* | *книг**у*** |
| féminin **-я** | *неделя* | *недел**ю*** |
| masculin, **chose** | *дом* | *дом* (pareil) |
| masculin, **être vivant** | *брат* | *брат**а*** |
| neutre | *письмо* | *письмо* (pareil) |

*Я вижу **дом**.* mais *Я вижу **брата**.*

## L'adjectif féminin
*нов**ую** книгу*

## Les pronoms
| | | | |
|---|---|---|---|
| *меня* me | *тебя* te | *его* le | *её* la |
| *нас* nous | *вас* vous | *их* les | |

## L'ordre devient libre
*Маму любит сын.* = *Сын любит маму.* C'est la **terminaison** qui dit qui aime qui.`,
  exercices: [
    { type: "trous", question: "Я читаю ___ (книга).", indice: "livre", reponses: ["книгу"] },
    { type: "paires", paires: [["книгу", "livre (accusatif)"], ["купить", "acheter"], ["меня", "me / moi"], ["его", "le (pronom)"], ["хлеб", "pain"]] },
    { type: "trous", question: "Я вижу ___ (брат).", indice: "frère", reponses: ["брата"] },
    { type: "ordre", question: "Je lis un livre.", mots: ["Я", "читаю", "книгу."], reponses: ["Я читаю книгу."] },
    { type: "trous", question: "Я ___ люблю. (toi)", indice: "te", reponses: ["тебя"] },
    { type: "dictee", audio: "Я хочу купить билет.", traduction: "Je veux acheter un billet.", reponses: ["Я хочу купить билет."] },
    { type: "traduction", sens: "fr-en", question: "Je ne la connais pas.", reponses: ["Я её не знаю. / Я не знаю её."] },
    { type: "ecoute", audio: "Ты меня слышишь?", traduction: "Tu m'entends ?", options: ["Ты меня слышишь?", "Я его не знаю.", "Мы покупаем хлеб и сыр."], reponse: "Ты меня слышишь?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je vois la maison. »", options: ["Я вижу дом.", "Я вижу дома.", "Я вижу доме."], reponse: "Я вижу дом." },
    { type: "ordre", question: "Je ne mange pas de viande.", mots: ["Я", "не", "ем", "мясо."], reponses: ["Я не ем мясо."] },
    { type: "dictee", audio: "Мы покупаем хлеб и сыр.", traduction: "Nous achetons du pain et du fromage.", reponses: ["Мы покупаем хлеб и сыр."] },
  ],
});

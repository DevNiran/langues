Cours.lecon("russe", {
  id: "a2-u07-l06",
  titre: "Потому что, поэтому, но, а",
  objectifs: ["Donner une raison", "Donner une conséquence", "Choisir entre но et а"],
  vocabulaire: [
    { id: "ru.potomu-chto", en: "потому что", fr: "parce que", exemple: { en: "Я дома, потому что я болен.", fr: "Je suis à la maison parce que je suis malade." } },
    { id: "ru.poetomu-a2-u07-l06", en: "поэтому", fr: "c'est pourquoi / donc", exemple: { en: "Я болен, поэтому я дома.", fr: "Je suis malade, donc je suis à la maison." } },
    { id: "ru.no", en: "но", fr: "mais", exemple: { en: "Он богатый, но несчастный.", fr: "Il est riche, mais malheureux." } },
    { id: "ru.a", en: "а", fr: "et / mais (contraste)", exemple: { en: "Я пью чай, а он пьёт кофе.", fr: "Je bois du thé, et lui du café." } },
    { id: "ru.yesli", en: "если", fr: "si", exemple: { en: "Если будет дождь, я останусь дома.", fr: "S'il pleut, je resterai à la maison." } },
    { id: "ru.tozhe", en: "тоже", fr: "aussi", exemple: { en: "Я тоже хочу чай.", fr: "Moi aussi, je veux du thé." } },
    { id: "ru.ili", en: "или", fr: "ou", exemple: { en: "Ты хочешь чай или кофе?", fr: "Tu veux du thé ou du café ?" } },
  ],
  grammaire: `## И, а, но
| Mot | Idée | Exemple |
|---|---|---|
| *и* | addition | *Я пью чай **и** ем торт.* |
| *а* | contraste neutre | *Я русский, **а** она француженка.* |
| *но* | opposition | *Дорого, **но** вкусно.* |

*не…, **а**…* : non pas… mais : *Это не чай, **а** кофе.*

## Une virgule avant
En russe, la virgule est **obligatoire** avant *а, но, потому что, что, если*.

## Si + futur
*Если **будет** дождь…* — le français dit « s'il **pleut** », le russe met le **futur**.

## Тоже ou также ?
- *Я **тоже** хочу.* — moi aussi
- *Он **также** говорит по-немецки.* — il parle aussi (en plus) allemand`,
  exercices: [
    { type: "trous", question: "Я пью чай, ___ он пьёт кофе.", indice: "contraste", reponses: ["а"] },
    { type: "paires", paires: [["потому что", "parce que"], ["поэтому", "c'est pourquoi / donc"], ["но", "mais"], ["а", "et / mais (contraste)"], ["если", "si"]] },
    { type: "trous", question: "Дорого, ___ вкусно.", indice: "mais", reponses: ["но"] },
    { type: "ordre", question: "Je suis à la maison parce que je suis malade.", mots: ["Я", "дома,", "потому", "что", "я", "болен."], reponses: ["Я дома, потому что я болен."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ce n'est pas du thé, mais du café. »", options: ["Это не чай, а кофе.", "Это не чай, но кофе.", "Это нет чай и кофе."], reponse: "Это не чай, а кофе." },
    { type: "dictee", audio: "Я болен, поэтому я дома.", traduction: "Je suis malade, donc je suis à la maison.", reponses: ["Я болен, поэтому я дома."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« S'il pleut demain… »", options: ["Если завтра будет дождь…", "Если завтра идти дождь…", "Когда завтра был дождь…"], reponse: "Если завтра будет дождь…" },
    { type: "ecoute", audio: "Он богатый, но несчастный.", traduction: "Il est riche, mais malheureux.", options: ["Он богатый, но несчастный.", "Я пью чай, а он пьёт кофе.", "Если будет дождь, я останусь дома."], reponse: "Он богатый, но несчастный." },
    { type: "traduction", sens: "fr-en", question: "Moi aussi, je veux du thé.", reponses: ["Я тоже хочу чай. / Я тоже хочу чаю."] },
    { type: "ordre", question: "Tu veux du thé ou du café ?", mots: ["Ты", "хочешь", "чай", "или", "кофе?"], reponses: ["Ты хочешь чай или кофе?"] },
    { type: "dictee", audio: "Я тоже хочу чай.", traduction: "Moi aussi, je veux du thé.", reponses: ["Я тоже хочу чай."] },
  ],
});

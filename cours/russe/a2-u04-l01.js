Cours.lecon("russe", {
  id: "a2-u04-l01",
  titre: "Буду, сделаю : les deux futurs",
  objectifs: ["Former le futur composé", "Former le futur simple", "Choisir entre les deux"],
  vocabulaire: [
    { id: "ru.ya-budu", en: "я буду", fr: "je serai / je vais (+ verbe)", exemple: { en: "Завтра я буду дома.", fr: "Demain, je serai à la maison." } },
    { id: "ru.budu-chitat", en: "буду читать", fr: "je vais lire", exemple: { en: "Вечером я буду читать.", fr: "Ce soir, je vais lire." } },
    { id: "ru.ya-sdelayu", en: "я сделаю", fr: "je ferai (résultat)", exemple: { en: "Я сделаю это завтра.", fr: "Je le ferai demain." } },
    { id: "ru.pozvonyu", en: "позвоню", fr: "j'appellerai", exemple: { en: "Я позвоню тебе вечером.", fr: "Je t'appellerai ce soir." } },
    { id: "ru.skoro", en: "скоро", fr: "bientôt", exemple: { en: "Скоро будет весна.", fr: "Ce sera bientôt le printemps." } },
    { id: "ru.yesli", en: "если", fr: "si", exemple: { en: "Если будет дождь, мы останемся дома.", fr: "S'il pleut, nous resterons à la maison." } },
  ],
  grammaire: `## Deux aspects, deux futurs
| Imperfectif | Perfectif |
|---|---|
| ***буду*** + infinitif | verbe conjugué **comme au présent** |
| *Я **буду читать**.* | *Я **прочитаю**.* |
| je lirai (activité) | je lirai jusqu'au bout |

## Быть au futur
*буду, будешь, будет, будем, будете, будут*

## Le perfectif n'a pas de présent
*сделаю* ressemble à un présent, mais c'est un **futur** : *я сделаю* = je ferai.

## Après если et когда : le futur !
*Если **будет** время, я приду.* Le français dit « si j'**ai** le temps » ; le russe met les deux verbes au futur.

## Proposer
*Давай **пойдём** в кино!* — Allons au cinéma ! *Давайте **будем** на «ты».* — Tutoyons-nous.`,
  exercices: [
    { type: "trous", question: "Завтра я ___ дома.", indice: "serai", reponses: ["буду"] },
    { type: "paires", paires: [["я буду", "je serai / je vais (+ verbe)"], ["буду читать", "je vais lire"], ["я сделаю", "je ferai (résultat)"], ["позвоню", "j'appellerai"], ["скоро", "bientôt"]] },
    { type: "trous", question: "Вечером мы ___ смотреть фильм.", indice: "allons", reponses: ["будем"] },
    { type: "ordre", question: "Demain, je serai à la maison.", mots: ["Завтра", "я", "буду", "дома."], reponses: ["Завтра я буду дома."] },
    { type: "trous", question: "Я ___ (сделать) это завтра.", indice: "ferai", reponses: ["сделаю"] },
    { type: "dictee", audio: "Вечером я буду читать.", traduction: "Ce soir, je vais lire.", reponses: ["Вечером я буду читать."] },
    { type: "traduction", sens: "fr-en", question: "Je t'appellerai demain.", reponses: ["Я позвоню тебе завтра. / Я тебе позвоню завтра. / Завтра я тебе позвоню. / Завтра я позвоню тебе."] },
    { type: "ecoute", audio: "Я сделаю это завтра.", traduction: "Je le ferai demain.", options: ["Я сделаю это завтра.", "Я позвоню тебе вечером.", "Скоро будет весна."], reponse: "Я сделаю это завтра." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Я буду сделать » est", options: ["faux", "correct", "au passé"], reponse: "faux" },
    { type: "ordre", question: "S'il pleut, nous resterons à la maison.", mots: ["Если", "будет", "дождь,", "мы", "останемся", "дома."], reponses: ["Если будет дождь, мы останемся дома."] },
    { type: "dictee", audio: "Скоро будет весна.", traduction: "Ce sera bientôt le printemps.", reponses: ["Скоро будет весна."] },
  ],
});

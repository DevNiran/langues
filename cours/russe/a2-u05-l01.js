Cours.lecon("russe", {
  id: "a2-u05-l01",
  titre: "Идти ou ходить ?",
  objectifs: ["Distinguer un trajet et une habitude", "Conjuguer ходить et ездить", "Raconter un aller-retour"],
  vocabulaire: [
    { id: "ru.khodit", en: "ходить", fr: "aller (à pied, habitude)", exemple: { en: "Дети ходят в школу.", fr: "Les enfants vont à l'école." } },
    { id: "ru.yezdit", en: "ездить", fr: "aller (en véhicule, habitude)", exemple: { en: "Я езжу на работу на метро.", fr: "Je vais au travail en métro." } },
    { id: "ru.poyti", en: "пойти", fr: "partir / y aller", exemple: { en: "Пойдём в кино сегодня!", fr: "Allons au cinéma aujourd'hui !" } },
    { id: "ru.poyekhat", en: "поехать", fr: "partir (en véhicule)", exemple: { en: "Летом мы поедем в Крым.", fr: "En été, nous irons en Crimée." } },
    { id: "ru.letat", en: "летать", fr: "voler / prendre l'avion", exemple: { en: "Он часто летает в Париж.", fr: "Il va souvent à Paris en avion." } },
    { id: "ru.peshkom", en: "пешком", fr: "à pied", exemple: { en: "Я люблю ходить пешком.", fr: "J'aime marcher." } },
  ],
  grammaire: `## Une direction, ou plusieurs ?
| | Un trajet, maintenant | Habitude, aller-retour |
|---|---|---|
| à pied | ***идти*** : *Я **иду** в школу.* | ***ходить*** : *Я **хожу** в школу.* |
| en véhicule | ***ехать*** : *Я **еду** в офис.* | ***ездить*** : *Я **езжу** в офис.* |
| en avion | ***лететь*** | ***летать*** |

## Conjuguer
- *ходить : хожу, ходишь, ходит, ходим, ходите, ходят*
- *ездить : езжу, ездишь, ездит, ездим, ездите, ездят*

## Au passé
- *Вчера я **ходил** в театр.* — J'y suis allé (et revenu).
- *Когда я **шёл** в театр…* — Pendant que j'y allais…
- *Он **пошёл** в театр.* — Il est parti au théâtre (il y est encore).

## Astuce
*Être allé quelque part* = *быть* : *Я **был** в театре.*`,
  exercices: [
    { type: "trous", question: "Каждый день я ___ в школу. (à pied)", indice: "vais", reponses: ["хожу"] },
    { type: "paires", paires: [["ходить", "aller (à pied, habitude)"], ["ездить", "aller (en véhicule, habitude)"], ["пойти", "partir / y aller"], ["поехать", "partir (en véhicule)"], ["летать", "voler / prendre l'avion"]] },
    { type: "trous", question: "Сейчас я ___ в школу. (à pied)", indice: "vais", reponses: ["иду"] },
    { type: "ordre", question: "Les enfants vont à l'école.", mots: ["Дети", "ходят", "в", "школу."], reponses: ["Дети ходят в школу."] },
    { type: "trous", question: "Мы часто ___ в Москву. (ездить)", indice: "allons", reponses: ["ездим"] },
    { type: "dictee", audio: "Я езжу на работу на метро.", traduction: "Je vais au travail en métro.", reponses: ["Я езжу на работу на метро."] },
    { type: "traduction", sens: "fr-en", question: "Allons au cinéma !", reponses: ["Пойдём в кино! / Давай пойдём в кино!"] },
    { type: "ecoute", audio: "Пойдём в кино сегодня!", traduction: "Allons au cinéma aujourd'hui !", options: ["Пойдём в кино сегодня!", "Летом мы поедем в Крым.", "Он часто летает в Париж."], reponse: "Пойдём в кино сегодня!" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il est parti (il n'est plus là). »", options: ["Он пошёл.", "Он ходил.", "Он ходит."], reponse: "Он пошёл." },
    { type: "ordre", question: "J'aime marcher.", mots: ["Я", "люблю", "ходить", "пешком."], reponses: ["Я люблю ходить пешком."] },
    { type: "dictee", audio: "Он часто летает в Париж.", traduction: "Il va souvent à Paris en avion.", reponses: ["Он часто летает в Париж."] },
  ],
});

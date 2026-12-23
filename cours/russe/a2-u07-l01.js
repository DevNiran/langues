Cours.lecon("russe", {
  id: "a2-u07-l01",
  titre: "Можно, нужно, нельзя",
  objectifs: ["Demander la permission", "Dire qu'il faut", "Interdire"],
  vocabulaire: [
    { id: "ru.mozhno-a2-u07-l01", en: "можно", fr: "on peut / il est permis", exemple: { en: "Можно войти?", fr: "On peut entrer ?" } },
    { id: "ru.nelzya", en: "нельзя", fr: "on ne peut pas / interdit", exemple: { en: "Здесь нельзя курить.", fr: "Il est interdit de fumer ici." } },
    { id: "ru.nado", en: "надо", fr: "il faut", exemple: { en: "Мне надо работать.", fr: "Il faut que je travaille." } },
    { id: "ru.ne-nuzhno", en: "не нужно", fr: "ce n'est pas la peine", exemple: { en: "Не нужно меня ждать.", fr: "Ce n'est pas la peine de m'attendre." } },
    { id: "ru.dolzhen-a2-u07-l01", en: "должен", fr: "devoir (être obligé)", note: "f. должна, pl. должны", exemple: { en: "Он должен быть дома.", fr: "Il doit être à la maison." } },
    { id: "ru.moch", en: "мочь", fr: "pouvoir", exemple: { en: "Я не могу прийти завтра.", fr: "Je ne peux pas venir demain." } },
  ],
  grammaire: `## Quatre petits mots + infinitif
| Mot | Sens |
|---|---|
| *можно* | on peut, c'est permis |
| *нельзя* | c'est interdit |
| *нужно / надо* | il faut |
| *не нужно* | pas besoin |

La personne se met au **datif** : ***Мне** надо идти. **Вам** нельзя курить.*

## Au passé et au futur
*надо **было*** — il fallait ; *надо **будет*** — il faudra

## Должен s'accorde
| | |
|---|---|
| il | *он долж**ен*** |
| elle | *она долж**на*** |
| pluriel | *они долж**ны*** |

Ici la personne reste au nominatif : ***Она** должна работать.*

## Мочь : je peux
*я могу, ты можешь, он может, мы можем, вы можете, они могут*

## Можно… : le mot magique
*Можно?* (je peux ?), *Можно счёт?* (l'addition ?), *Можно вопрос?* (une question ?)`,
  exercices: [
    { type: "trous", question: "Здесь ___ курить.", indice: "il est interdit", reponses: ["нельзя"] },
    { type: "paires", paires: [["можно", "on peut / il est permis"], ["нельзя", "on ne peut pas / interdit"], ["надо", "il faut"], ["не нужно", "ce n'est pas la peine"], ["должен", "devoir (être obligé)"]] },
    { type: "trous", question: "___ войти?", indice: "on peut", reponses: ["Можно"] },
    { type: "ordre", question: "Il est interdit de fumer ici.", mots: ["Здесь", "нельзя", "курить."], reponses: ["Здесь нельзя курить."] },
    { type: "trous", question: "Она ___ работать.", indice: "doit", reponses: ["должна"] },
    { type: "dictee", audio: "Мне надо работать.", traduction: "Il faut que je travaille.", reponses: ["Мне надо работать."] },
    { type: "traduction", sens: "fr-en", question: "Il faut que je travaille.", reponses: ["Мне надо работать. / Мне нужно работать."] },
    { type: "ecoute", audio: "Не нужно меня ждать.", traduction: "Ce n'est pas la peine de m'attendre.", options: ["Не нужно меня ждать.", "Он должен быть дома.", "Я не могу прийти завтра."], reponse: "Не нужно меня ждать." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je ne peux pas. »", options: ["Я не могу.", "Я не можно.", "Мне не могу."], reponse: "Я не могу." },
    { type: "ordre", question: "Je ne peux pas venir demain.", mots: ["Я", "не", "могу", "прийти", "завтра."], reponses: ["Я не могу прийти завтра."] },
    { type: "dictee", audio: "Он должен быть дома.", traduction: "Il doit être à la maison.", reponses: ["Он должен быть дома."] },
  ],
});

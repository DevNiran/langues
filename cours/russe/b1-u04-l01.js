Cours.lecon("russe", {
  id: "b1-u04-l01",
  titre: "Participes et gérondifs",
  objectifs: ["Reconnaître les participes", "Reconnaître les gérondifs", "Les remplacer par une phrase simple"],
  vocabulaire: [
    { id: "ru.kotoryy", en: "который", fr: "qui / que", exemple: { en: "Это человек, который всё знает.", fr: "C'est l'homme qui sait tout." } },
    { id: "ru.chitayushchiy", en: "читающий", fr: "lisant / qui lit", exemple: { en: "Студент, читающий книгу, — мой брат.", fr: "L'étudiant qui lit un livre est mon frère." } },
    { id: "ru.napisannyy", en: "написанный", fr: "écrit", exemple: { en: "Это письмо, написанное вчера.", fr: "C'est une lettre écrite hier." } },
    { id: "ru.zakryt", en: "закрыт", fr: "fermé", exemple: { en: "Магазин сегодня закрыт.", fr: "Le magasin est fermé aujourd'hui." } },
    { id: "ru.chitaya", en: "читая", fr: "en lisant", exemple: { en: "Читая, он пьёт чай.", fr: "En lisant, il boit du thé." } },
    { id: "ru.prochitav", en: "прочитав", fr: "ayant lu", exemple: { en: "Прочитав письмо, она ушла.", fr: "Ayant lu la lettre, elle partit." } },
  ],
  grammaire: `## La relative de tous les jours : который
Il prend le **genre** du nom et le **cas** de son rôle :
- *человек, **который** живёт здесь*
- *человек, **которого** я знаю*
- *женщина, **с которой** я говорю*

## À l'écrit : les participes
| Type | Forme | Équivaut à |
|---|---|---|
| actif présent | *чита**ющий*** | *который читает* |
| actif passé | *чита**вший*** | *который читал* |
| passif passé | *прочита**нный*** | *который прочитали* |

Ils s'accordent comme des adjectifs.

## Forme courte : l'état
*Дверь **открыта**. Письмо **написано**. Всё **готово**.*

## Les gérondifs : invariables
| Aspect | Forme | Sens |
|---|---|---|
| imperfectif | *чита**я*** | en lisant |
| perfectif | *прочита**в*** | ayant lu |

Même sujet dans les deux parties, comme en français.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« читающий » =", options: ["который читает", "который читал", "который прочитали"], reponse: "который читает" },
    { type: "paires", paires: [["который", "qui / que"], ["читающий", "lisant / qui lit"], ["написанный", "écrit"], ["закрыт", "fermé"], ["читая", "en lisant"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« прочитав »", options: ["ayant lu", "en lisant", "lu"], reponse: "ayant lu" },
    { type: "ordre", question: "C'est l'homme qui sait tout.", mots: ["Это", "человек,", "который", "всё", "знает."], reponses: ["Это человек, который всё знает."] },
    { type: "trous", question: "Человек, ___ живёт здесь", indice: "qui", reponses: ["который"] },
    { type: "dictee", audio: "Студент, читающий книгу, — мой брат.", traduction: "L'étudiant qui lit un livre est mon frère.", reponses: ["Студент, читающий книгу, — мой брат."] },
    { type: "trous", question: "Магазин ___. (forme courte)", indice: "fermé", reponses: ["закрыт"] },
    { type: "ecoute", audio: "Это письмо, написанное вчера.", traduction: "C'est une lettre écrite hier.", options: ["Это письмо, написанное вчера.", "Магазин сегодня закрыт.", "Читая, он пьёт чай."], reponse: "Это письмо, написанное вчера." },
    { type: "traduction", sens: "fr-en", question: "C'est une femme qui sait tout.", reponses: ["Это женщина, которая всё знает."] },
    { type: "ordre", question: "Ayant lu la lettre, elle partit.", mots: ["Прочитав", "письмо,", "она", "ушла."], reponses: ["Прочитав письмо, она ушла."] },
    { type: "dictee", audio: "Читая, он пьёт чай.", traduction: "En lisant, il boit du thé.", reponses: ["Читая, он пьёт чай."] },
  ],
});

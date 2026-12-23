Cours.lecon("russe", {
  id: "c2-u01-l01",
  titre: "L'argot courant",
  objectifs: ["Comprendre l'argot courant", "Savoir où il choque", "Réagir naturellement"],
  vocabulaire: [
    { id: "ru.tusovka", en: "тусовка", fr: "soirée entre amis / clique", exemple: { en: "Вчера была классная тусовка.", fr: "Hier, il y avait une super soirée." } },
    { id: "ru.babki", en: "бабки", fr: "le fric", note: "Littéralement « mémés ».", exemple: { en: "У меня нет бабок.", fr: "Je n'ai pas de fric." } },
    { id: "ru.blin", en: "блин", fr: "mince / zut", note: "Littéralement « crêpe ».", exemple: { en: "Блин, я опять опоздал!", fr: "Zut, je suis encore en retard !" } },
    { id: "ru.zabey", en: "забей", fr: "laisse tomber", exemple: { en: "Забей, это не важно.", fr: "Laisse tomber, ce n'est pas important." } },
    { id: "ru.tachka", en: "тачка", fr: "bagnole", exemple: { en: "Он купил новую тачку.", fr: "Il s'est acheté une nouvelle bagnole." } },
    { id: "ru.zhest", en: "жесть", fr: "c'est rude ! / l'horreur", note: "Littéralement « fer-blanc ».", exemple: { en: "Экзамен был просто жесть.", fr: "L'examen, c'était l'horreur." } },
    { id: "ru.skuchat", en: "скучать", fr: "s'ennuyer / manquer (à qqn)", note: "Ce verbe-ci est neutre : on peut l'employer partout.", exemple: { en: "Я по тебе скучаю.", fr: "Tu me manques." } },
  ],
  grammaire: `## Les mots à reconnaître
| Mot | Sens |
|---|---|
| *чувак* | mec |
| *тачка* | bagnole |
| *забей* | laisse tomber |
| *жесть* | c'est rude ! |
| *кайф* | le pied, le plaisir |
| *париться* | se prendre la tête |
| *прикольный* | marrant, sympa |

## Avec qui ?
Entre amis du même âge, oui. Au travail, avec un aîné ou un inconnu, non : dites *деньги* et pas *бабки*, *машина* et pas *тачка*.

## Блин
Sert à éviter un gros mot, comme « mince » en français. Il reste familier, mais ne choque pas.

## Tu me manques
*скучать **по*** + datif : *Я скучаю **по дому**.* — La maison me manque. C'est celui qui ressent qui est le sujet, à l'inverse du français.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Забей! »", options: ["Laisse tomber !", "Frappe !", "N'oublie pas !"], reponse: "Laisse tomber !" },
    { type: "paires", paires: [["тусовка", "soirée entre amis / clique"], ["бабки", "le fric"], ["блин", "mince / zut"], ["забей", "laisse tomber"], ["тачка", "bagnole"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« бабки » en langue neutre", options: ["деньги", "бабушки", "машины"], reponse: "деньги" },
    { type: "ordre", question: "Hier, il y avait une super soirée.", mots: ["Вчера", "была", "классная", "тусовка."], reponses: ["Вчера была классная тусовка."] },
    { type: "trous", question: "Я скучаю ___ тебе.", indice: "(préposition)", reponses: ["по"] },
    { type: "dictee", audio: "У меня нет бабок.", traduction: "Je n'ai pas de fric.", reponses: ["У меня нет бабок."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Не парься! »", options: ["Ne te prends pas la tête !", "Ne pars pas !", "Ne prends pas de bain !"], reponse: "Ne te prends pas la tête !" },
    { type: "ecoute", audio: "Блин, я опять опоздал!", traduction: "Zut, je suis encore en retard !", options: ["Блин, я опять опоздал!", "Забей, это не важно.", "Он купил новую тачку."], reponse: "Блин, я опять опоздал!" },
    { type: "traduction", sens: "fr-en", question: "Tu me manques.", reponses: ["Я по тебе скучаю. / Я скучаю по тебе."] },
    { type: "ordre", question: "Tu me manques.", mots: ["Я", "по", "тебе", "скучаю."], reponses: ["Я по тебе скучаю."] },
    { type: "dictee", audio: "Экзамен был просто жесть.", traduction: "L'examen, c'était l'horreur.", reponses: ["Экзамен был просто жесть."] },
  ],
});

Cours.lecon("russe", {
  id: "c2-u01-l01",
  titre: "Argot, proverbes, prononciation",
  objectifs: ["Comprendre l'argot courant", "Retenir des proverbes", "Affiner sa prononciation"],
  vocabulaire: [
    { id: "ru.tusovka", en: "тусовка", fr: "soirée entre amis / clique", exemple: { en: "Вчера была классная тусовка.", fr: "Hier, il y avait une super soirée." } },
    { id: "ru.babki", en: "бабки", fr: "le fric", note: "Littéralement « mémés ».", exemple: { en: "У меня нет бабок.", fr: "Je n'ai pas de fric." } },
    { id: "ru.blin", en: "блин", fr: "mince / zut", note: "Littéralement « crêpe ».", exemple: { en: "Блин, я опять опоздал!", fr: "Zut, je suis encore en retard !" } },
    { id: "ru.tishe-yedesh-dalshe-budesh", en: "тише едешь, дальше будешь", fr: "qui va lentement va sûrement", exemple: { en: "Тише едешь, дальше будешь.", fr: "Qui va lentement va sûrement." } },
    { id: "ru.poslovitsa", en: "пословица", fr: "proverbe", exemple: { en: "Это старая русская пословица.", fr: "C'est un vieux proverbe russe." } },
    { id: "ru.skuchat", en: "скучать", fr: "s'ennuyer / manquer (à qqn)", exemple: { en: "Я по тебе скучаю.", fr: "Tu me manques." } },
  ],
  grammaire: `## Argot
| Mot | Sens |
|---|---|
| *чувак* | mec |
| *тачка* | bagnole |
| *забей* | laisse tomber |
| *жесть* | c'est rude ! |
| *кайф* | le pied, le plaisir |

## Proverbes
- *Доверяй, но проверяй.* — Fais confiance, mais vérifie.
- *Повторение — мать учения.* — La répétition est la mère de l'apprentissage.
- *В гостях хорошо, а дома лучше.* — On est bien ailleurs, mais mieux chez soi.
- *Первый блин комом.* — La première crêpe est toujours ratée.

## Prononciation fine
| Écrit | Se dit |
|---|---|
| *здравствуйте* | « ZDRAST-vouy-tié », vite : « zdrasté » |
| *сейчас* | « chtchas » (familier) |
| *что, конечно* | « chto », « ka-NIECH-na » |
| *его, сегодня* | г → « v » |
| *-ться, -тся* | « tsa » |
| *солнце, сердце* | le л, le д ne se disent pas |

## L'intonation
La question oui/non monte **d'un coup** sur le mot clé puis retombe : *Ты **РАБОТАЕШЬ**?*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Забей! »", options: ["Laisse tomber !", "Frappe !", "N'oublie pas !"], reponse: "Laisse tomber !" },
    { type: "paires", paires: [["тусовка", "soirée entre amis / clique"], ["бабки", "le fric"], ["блин", "mince / zut"], ["тише едешь, дальше будешь", "qui va lentement va sûrement"], ["пословица", "proverbe"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« конечно » se dit", options: ["ka-NIECH-na", "ko-NIET-chno", "ka-NIEK-na"], reponse: "ka-NIECH-na" },
    { type: "ordre", question: "Hier, il y avait une super soirée.", mots: ["Вчера", "была", "классная", "тусовка."], reponses: ["Вчера была классная тусовка."] },
    { type: "trous", question: "Доверяй, но ___.", indice: "vérifie", reponses: ["проверяй"] },
    { type: "dictee", audio: "У меня нет бабок.", traduction: "Je n'ai pas de fric.", reponses: ["У меня нет бабок."] },
    { type: "trous", question: "В гостях хорошо, а дома ___.", indice: "mieux", reponses: ["лучше"] },
    { type: "ecoute", audio: "Блин, я опять опоздал!", traduction: "Zut, je suis encore en retard !", options: ["Блин, я опять опоздал!", "Тише едешь, дальше будешь.", "Это старая русская пословица."], reponse: "Блин, я опять опоздал!" },
    { type: "traduction", sens: "fr-en", question: "Tu me manques.", reponses: ["Я по тебе скучаю. / Я скучаю по тебе.."] },
    { type: "ordre", question: "Tu me manques.", mots: ["Я", "по", "тебе", "скучаю."], reponses: ["Я по тебе скучаю."] },
    { type: "dictee", audio: "Это старая русская пословица.", traduction: "C'est un vieux proverbe russe.", reponses: ["Это старая русская пословица."] },
  ],
});

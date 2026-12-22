Cours.lecon("russe", {
  id: "a1-u07-l01",
  titre: "Читать : la 1re conjugaison",
  objectifs: ["Conjuguer la 1re conjugaison", "Parler de ses activités", "Dire aussi « je suis en train de »"],
  vocabulaire: [
    { id: "ru.chitat", en: "читать", fr: "lire", exemple: { en: "Я читаю газету.", fr: "Je lis le journal." } },
    { id: "ru.rabotat", en: "работать", fr: "travailler", exemple: { en: "Она работает в банке.", fr: "Elle travaille dans une banque." } },
    { id: "ru.znat", en: "знать", fr: "savoir / connaître", exemple: { en: "Я не знаю этого человека.", fr: "Je ne connais pas cette personne." } },
    { id: "ru.ponimat", en: "понимать", fr: "comprendre", exemple: { en: "Вы понимаете по-русски?", fr: "Comprenez-vous le russe ?" } },
    { id: "ru.slushat", en: "слушать", fr: "écouter", exemple: { en: "Мы слушаем музыку.", fr: "Nous écoutons de la musique." } },
    { id: "ru.dumat", en: "думать", fr: "penser", exemple: { en: "Что ты думаешь?", fr: "Qu'en penses-tu ?" } },
  ],
  grammaire: `## Читать
| | |
|---|---|
| я | *чита**ю*** |
| ты | *чита**ешь*** |
| он, она | *чита**ет*** |
| мы | *чита**ем*** |
| вы | *чита**ете*** |
| они | *чита**ют*** |

On retire *-ть* et on ajoute les terminaisons.

## Un seul présent
*Я читаю* = je lis **et** je suis en train de lire.

## Жить (vivre) et писать (écrire)
Même famille, radical modifié, **-у / -ут** après une consonne :
- *я живу, ты живёшь, они живут*
- *я пишу, ты пишешь, они пишут*

## Le pronom reste
Au présent, on garde en général le pronom : ***Я** читаю.*`,
  exercices: [
    { type: "trous", question: "Я ___ (читать) книгу.", indice: "lis", reponses: ["читаю"] },
    { type: "paires", paires: [["читать", "lire"], ["работать", "travailler"], ["знать", "savoir / connaître"], ["понимать", "comprendre"], ["слушать", "écouter"]] },
    { type: "trous", question: "Он ___ (работать) здесь.", indice: "travaille", reponses: ["работает"] },
    { type: "ordre", question: "Je lis le journal.", mots: ["Я", "читаю", "газету."], reponses: ["Я читаю газету."] },
    { type: "trous", question: "Они ___ (знать).", indice: "savent", reponses: ["знают"] },
    { type: "dictee", audio: "Она работает в банке.", traduction: "Elle travaille dans une banque.", reponses: ["Она работает в банке."] },
    { type: "traduction", sens: "fr-en", question: "Je ne sais pas.", reponses: ["Я не знаю. / Не знаю."] },
    { type: "ecoute", audio: "Я не знаю этого человека.", traduction: "Je ne connais pas cette personne.", options: ["Я не знаю этого человека.", "Вы понимаете по-русски?", "Мы слушаем музыку."], reponse: "Я не знаю этого человека." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« nous comprenons »", options: ["мы понимаем", "мы понимаете", "мы понимают"], reponse: "мы понимаем" },
    { type: "ordre", question: "Qu'en penses-tu ?", mots: ["Что", "ты", "думаешь?"], reponses: ["Что ты думаешь?"] },
    { type: "dictee", audio: "Мы слушаем музыку.", traduction: "Nous écoutons de la musique.", reponses: ["Мы слушаем музыку."] },
  ],
});

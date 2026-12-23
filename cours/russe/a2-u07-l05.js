Cours.lecon("russe", {
  id: "a2-u07-l05",
  titre: "Когда, до, после : situer dans le temps",
  objectifs: ["Dire quand", "Dire avant et après", "Raconter dans l'ordre"],
  vocabulaire: [
    { id: "ru.kogda", en: "когда", fr: "quand", exemple: { en: "Когда я пришёл, она спала.", fr: "Quand je suis arrivé, elle dormait." } },
    { id: "ru.do", en: "до", fr: "avant / jusqu'à (+ génitif)", exemple: { en: "Позвони мне до обеда.", fr: "Appelle-moi avant le déjeuner." } },
    { id: "ru.posle-a2-u07-l05", en: "после", fr: "après (+ génitif)", exemple: { en: "После работы я иду домой.", fr: "Après le travail, je rentre à la maison." } },
    { id: "ru.pered", en: "перед", fr: "juste avant (+ instrumental)", exemple: { en: "Мой руки перед едой.", fr: "Lave-toi les mains avant de manger." } },
    { id: "ru.snachala", en: "сначала", fr: "d'abord", exemple: { en: "Сначала мы поедим.", fr: "D'abord, on mange." } },
    { id: "ru.potom", en: "потом", fr: "ensuite", exemple: { en: "Потом мы пойдём в кино.", fr: "Ensuite, nous irons au cinéma." } },
    { id: "ru.poka-a2-u07-l05", en: "пока", fr: "pendant que / tant que", exemple: { en: "Пока я готовлю, накрой на стол.", fr: "Pendant que je cuisine, mets la table." } },
  ],
  grammaire: `## Avant et après un nom
| Mot | Cas | Exemple |
|---|---|---|
| *до* | génitif | *до обеда* |
| *после* | génitif | *после урока* |
| *перед* | instrumental | *перед уроком* |
| *во время* | génitif | *во время урока* (pendant) |

## Avant et après une phrase
| Français | Russe |
|---|---|
| après que | ***после того как** он ушёл* |
| avant de | ***перед тем как** уйти* |
| avant que | ***до того как** он пришёл* |

## Quand + futur : comme en français
*Когда я **приду**, я тебе позвоню.* — Quand j'arriverai, je t'appellerai.

## Dans l'ordre
*сначала* (d'abord), *потом* (ensuite), *наконец* (enfin)`,
  exercices: [
    { type: "trous", question: "___ работы я иду домой.", indice: "après", reponses: ["После"] },
    { type: "paires", paires: [["когда", "quand"], ["до", "avant / jusqu'à (+ génitif)"], ["после", "après (+ génitif)"], ["перед", "juste avant (+ instrumental)"], ["сначала", "d'abord"]] },
    { type: "trous", question: "___ я пришёл, она спала.", indice: "quand", reponses: ["Когда"] },
    { type: "ordre", question: "Quand je suis arrivé, elle dormait.", mots: ["Когда", "я", "пришёл,", "она", "спала."], reponses: ["Когда я пришёл, она спала."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« avant le déjeuner »", options: ["до обеда", "до обед", "после обеда"], reponse: "до обеда" },
    { type: "dictee", audio: "Позвони мне до обеда.", traduction: "Appelle-moi avant le déjeuner.", reponses: ["Позвони мне до обеда."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Quand j'arriverai, je t'appellerai. »", options: ["Когда я приду, я тебе позвоню.", "Когда я пришёл, я тебе позвонил.", "Если я приходил, я звоню."], reponse: "Когда я приду, я тебе позвоню." },
    { type: "ecoute", audio: "После работы я иду домой.", traduction: "Après le travail, je rentre à la maison.", options: ["После работы я иду домой.", "Мой руки перед едой.", "Сначала мы поедим."], reponse: "После работы я иду домой." },
    { type: "traduction", sens: "fr-en", question: "D'abord, on mange.", reponses: ["Сначала мы поедим. / Сначала поедим."] },
    { type: "ordre", question: "Pendant que je cuisine, mets la table.", mots: ["Пока", "я", "готовлю,", "накрой", "на", "стол."], reponses: ["Пока я готовлю, накрой на стол."] },
    { type: "dictee", audio: "Потом мы пойдём в кино.", traduction: "Ensuite, nous irons au cinéma.", reponses: ["Потом мы пойдём в кино."] },
  ],
});

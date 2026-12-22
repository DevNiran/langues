Cours.lecon("russe", {
  id: "a1-u03-l03",
  titre: "Pays, langues, nationalités",
  objectifs: ["Dire son pays", "Dire sa nationalité", "Dire quelle langue on parle"],
  vocabulaire: [
    { id: "ru.rossiya", en: "Россия", fr: "la Russie", exemple: { en: "Россия очень большая страна.", fr: "La Russie est un très grand pays." } },
    { id: "ru.frantsiya", en: "Франция", fr: "la France", exemple: { en: "Я из Франции.", fr: "Je viens de France." } },
    { id: "ru.russkiy", en: "русский", fr: "russe", exemple: { en: "Русский язык очень красивый.", fr: "La langue russe est très belle." } },
    { id: "ru.frantsuz", en: "француз", fr: "Français (homme)", note: "Une Française : француженка.", exemple: { en: "Мой друг француз.", fr: "Mon ami est français." } },
    { id: "ru.po-russki", en: "по-русски", fr: "en russe", exemple: { en: "Я немного говорю по-русски.", fr: "Je parle un peu russe." } },
    { id: "ru.otkuda", en: "откуда", fr: "d'où", exemple: { en: "Откуда вы?", fr: "D'où venez-vous ?" } },
  ],
  grammaire: `## Lui, elle, la langue
| Pays | Homme | Femme | « en… » |
|---|---|---|---|
| *Россия* | *русский* | *русская* | *по-русски* |
| *Франция* | *француз* | *француженка* | *по-французски* |
| *Германия* | *немец* | *немка* | *по-немецки* |
| *Англия* | *англичанин* | *англичанка* | *по-английски* |

Nationalités et langues : **sans majuscule**.

## Je viens de…
*Я **из** Франции, **из** Бельгии, **из** Канады.* La fin du nom change : c'est le génitif, vu plus tard.

## Parler une langue
- *Я говорю **по-русски**.* — Je parle russe.
- *Я изучаю **русский язык**.* — J'étudie le russe.`,
  exercices: [
    { type: "trous", question: "Я из ___. (Франция)", indice: "France", reponses: ["Франции"] },
    { type: "paires", paires: [["Россия", "la Russie"], ["Франция", "la France"], ["русский", "russe"], ["француз", "Français (homme)"], ["по-русски", "en russe"]] },
    { type: "trous", question: "Я говорю ___.", indice: "en russe", reponses: ["по-русски"] },
    { type: "ordre", question: "La Russie est un très grand pays.", mots: ["Россия", "очень", "большая", "страна."], reponses: ["Россия очень большая страна."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« une Française »", options: ["француженка", "французка", "франция"], reponse: "француженка" },
    { type: "dictee", audio: "Я из Франции.", traduction: "Je viens de France.", reponses: ["Я из Франции."] },
    { type: "traduction", sens: "fr-en", question: "D'où venez-vous ?", reponses: ["Откуда вы?"] },
    { type: "ecoute", audio: "Русский язык очень красивый.", traduction: "La langue russe est très belle.", options: ["Русский язык очень красивый.", "Мой друг француз.", "Я немного говорю по-русски."], reponse: "Русский язык очень красивый." },
    { type: "traduction", sens: "fr-en", question: "Mon ami est russe.", reponses: ["Мой друг русский."] },
    { type: "ordre", question: "Je parle un peu russe.", mots: ["Я", "немного", "говорю", "по-русски."], reponses: ["Я немного говорю по-русски."] },
    { type: "dictee", audio: "Мой друг француз.", traduction: "Mon ami est français.", reponses: ["Мой друг француз."] },
  ],
});

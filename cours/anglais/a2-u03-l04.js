Cours.lecon("anglais", {
  id: "a2-u03-l04",
  titre: "Slowly, well, hard : les adverbes",
  objectifs: ["Former un adverbe en -ly", "Retenir well, hard et fast", "Bien le placer"],
  vocabulaire: [
    { id: "en.slowly", en: "slowly", fr: "lentement", exemple: { en: "Could you speak more slowly, please?", fr: "Pourriez-vous parler plus lentement, s'il vous plaît ?" } },
    { id: "en.quickly", en: "quickly", fr: "rapidement", exemple: { en: "She quickly closed the door.", fr: "Elle a rapidement fermé la porte." } },
    { id: "en.carefully", en: "carefully", fr: "prudemment / avec soin", exemple: { en: "Drive carefully, it's raining.", fr: "Conduis prudemment, il pleut." } },
    { id: "en.well", en: "well", fr: "bien", exemple: { en: "He speaks English very well.", fr: "Il parle très bien anglais." } },
    { id: "en.hard", en: "hard", fr: "dur / beaucoup", note: "Attention : hardly = à peine !", exemple: { en: "They work hard every day.", fr: "Ils travaillent dur tous les jours." } },
    { id: "en.fast", en: "fast", fr: "vite", exemple: { en: "You drive too fast!", fr: "Tu conduis trop vite !" } },
    { id: "en.badly", en: "badly", fr: "mal", exemple: { en: "I slept badly last night.", fr: "J'ai mal dormi cette nuit." } },
  ],
  grammaire: `## Adjectif + -ly
| Adjectif | Adverbe |
|---|---|
| *slow* | *slow**ly*** |
| *careful* | *careful**ly*** |
| *easy* | *eas**ily*** (y → i) |
| *terrible* | *terrib**ly*** (le -e tombe) |

## Les irréguliers
| Adjectif | Adverbe |
|---|---|
| *good* | ***well*** |
| *hard* | ***hard*** |
| *fast* | ***fast*** |
| *late* | ***late*** |

Pièges : *hardly* = à peine ; *lately* = ces derniers temps.

## Adjectif ou adverbe ?
- décrire une **personne**, une chose : *She's a **careful** driver.*
- décrire une **action** : *She drives **carefully**.*
- après *be, look, feel, sound* : l'adjectif — *You look **tired**.*

## La place
Après le complément, jamais entre le verbe et lui : *He speaks English **well*** (pas « speaks well English »).

## Comparer
*more slowly*, mais *faster, harder* ; *well → **better***, *badly → **worse***`,
  exercices: [
    { type: "trous", question: "Drive ___, it's raining! (careful)", indice: "prudemment", reponses: ["carefully"] },
    { type: "paires", paires: [["slowly", "lentement"], ["quickly", "rapidement"], ["carefully", "prudemment / avec soin"], ["well", "bien"], ["hard", "dur / beaucoup"]] },
    { type: "traduction", sens: "fr-en", question: "Il parle très bien anglais.", reponses: ["He speaks English very well. / He speaks very good English."] },
    { type: "ordre", question: "Pourriez-vous parler plus lentement, s'il vous plaît ?", mots: ["Could", "you", "speak", "more", "slowly,", "please?"], reponses: ["Could you speak more slowly, please?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ils travaillent dur. »", options: ["They work hard.", "They work hardly.", "They hard work."], reponse: "They work hard." },
    { type: "dictee", audio: "She quickly closed the door.", traduction: "Elle a rapidement fermé la porte.", reponses: ["She quickly closed the door."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Elle chante bien. »", options: ["She sings well.", "She sings good.", "She sings goodly."], reponse: "She sings well." },
    { type: "ecoute", audio: "Drive carefully, it's raining.", traduction: "Conduis prudemment, il pleut.", options: ["Drive carefully, it's raining.", "He speaks English very well.", "They work hard every day."], reponse: "Drive carefully, it's raining." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I can hardly hear you. »", options: ["Je t'entends à peine.", "Je t'entends fort.", "J'entends durement."], reponse: "Je t'entends à peine." },
    { type: "ordre", question: "J'ai mal dormi cette nuit.", mots: ["I", "slept", "badly", "last", "night."], reponses: ["I slept badly last night."] },
    { type: "trous", question: "You look ___. (tired / tiredly)", indice: "fatigué", reponses: ["tired"] },
    { type: "dictee", audio: "You drive too fast!", traduction: "Tu conduis trop vite !", reponses: ["You drive too fast!"] },
  ],
});

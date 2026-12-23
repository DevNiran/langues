Cours.lecon("coreen", {
  id: "c2-u04-l01",
  titre: "ㅋㅋㅋ et compagnie",
  objectifs: ["Lire les messages abrégés", "Saisir l'ironie coréenne", "Savoir quand s'en abstenir"],
  vocabulaire: [
    { id: "ko.daebak-c2-u04-l01", en: "대박", rom: "daebak", fr: "génial, incroyable", exemple: { en: "대박! 진짜 합격했어?", rom: "daebak! jinjja hapgyeokaesseo?", fr: "Incroyable ! Tu as vraiment réussi ?" } },
    { id: "ko.kkultip", en: "꿀팁", rom: "kkultip", fr: "super astuce", exemple: { en: "여행 꿀팁 좀 알려 줘.", rom: "yeohaeng kkultip jom allyeo jwo.", fr: "Donne-moi tes bons plans de voyage." } },
    { id: "ko.dapjeongneo", en: "답정너", rom: "dapjeongneo", fr: "question dont on connaît la réponse attendue", note: "De 답은 정해져 있고 너는 대답만 하면 돼.", exemple: { en: "너 완전 답정너야.", rom: "neo wanjeon dapjeongneoya.", fr: "Tu poses la question, mais tu veux ta réponse." } },
    { id: "ko.nunchi-eopda", en: "눈치 없다", rom: "nunchi eopda", fr: "manquer de tact", exemple: { en: "그 사람은 정말 눈치가 없어.", rom: "geu sarameun jeongmal nunchiga eopseo.", fr: "Il ne sent vraiment pas les situations." } },
    { id: "ko.jallasseo-jeongmal", en: "잘났어 정말", rom: "jallasseo jeongmal", fr: "ah, bravo le malin (ironique)", exemple: { en: "그래, 너 잘났어 정말.", rom: "geurae, neo jallasseo jeongmal.", fr: "C'est ça, tu es vraiment le meilleur." } },
    { id: "ko.ajae-gaegeu-c2-u04-l01", en: "아재 개그", rom: "ajae gaegeu", fr: "blague de tonton", exemple: { en: "또 아재 개그 하지 마.", rom: "tto ajae gaegeu haji ma.", fr: "Arrête avec tes blagues de tonton." } },
  ],
  grammaire: `## Les consonnes seules
| Écrit | Vient de | Sens |
|---|---|---|
| *ㅋㅋㅋ* | 크크크 | rire |
| *ㅎㅎ* | 하하 / 흐흐 | sourire |
| *ㅠㅠ* | des yeux en larmes | tristesse |
| *ㅇㅇ* | 응응 | oui |
| *ㄴㄴ* | 노노 | non |
| *ㄱㅅ* | 감사 | merci |
| *ㅈㅅ* | 죄송 | pardon |
| *ㄱㄱ* | 고고 | on y va |

Une seule *ㅋ* paraît froide, trois ou plus sont chaleureuses.

## L'ironie
- *참 잘했다.* (cham jalhaetda) dit lentement — ah, bravo !
- *어련하시겠어요.* (eoryeonhasigesseoyo) — mais bien sûr, comment en douter
- *빨리도 온다.* (ppallido onda) — tu en as mis, du temps (littéralement « tu viens vite »)
- *퍽이나!* (peogina) — tu parles !

## Les blagues de sons (아재 개그)
*세상에서 가장 뜨거운 과일은? — 천도복숭아!* (cheondoboksunga) — Le fruit le plus chaud du monde ? La nectarine : *천도* veut dire aussi « mille degrés ».

## Prudence
Ces mots vieillissent vite. Au travail, aucun ; avec un aîné, attendez qu'il commence.`,
  romanisation: {"눈치":"nunchi","대박! 진짜 합격했어?":"daebak! jinjja hapgyeokaesseo?","대박! 정말 합격했어?":"daebak! jeongmal hapgyeokaesseo?"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ㅠㅠ » exprime", options: ["la tristesse", "le rire", "l'accord"], reponse: "la tristesse" },
    { type: "paires", paires: [["대박", "génial, incroyable"], ["꿀팁", "super astuce"], ["답정너", "question dont on connaît la réponse attendue"], ["눈치 없다", "manquer de tact"], ["잘났어 정말", "ah, bravo le malin (ironique)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ㄱㅅ »", options: ["merci", "pardon", "on y va"], reponse: "merci" },
    { type: "ordre", question: "Incroyable ! Tu as vraiment réussi ?", mots: ["대박!", "진짜", "합격했어?"], reponses: ["대박! 진짜 합격했어?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 빨리도 온다. » veut dire", options: ["Tu en as mis, du temps !", "Tu arrives très vite, merci.", "Viens vite !"], reponse: "Tu en as mis, du temps !" },
    { type: "dictee", audio: "여행 꿀팁 좀 알려 줘.", traduction: "Donne-moi tes bons plans de voyage.", reponses: ["여행 꿀팁 좀 알려 줘."] },
    { type: "trous", question: "그 사람은 ___가 없어.", indice: "tact", reponses: ["눈치"] },
    { type: "ecoute", audio: "너 완전 답정너야.", traduction: "Tu poses la question, mais tu veux ta réponse.", options: ["너 완전 답정너야.", "그 사람은 정말 눈치가 없어.", "그래, 너 잘났어 정말."], reponse: "너 완전 답정너야." },
    { type: "traduction", sens: "fr-en", question: "Incroyable ! Tu as vraiment réussi ?", reponses: ["대박! 진짜 합격했어? / 대박! 정말 합격했어?"] },
    { type: "ordre", question: "Arrête avec tes blagues de tonton.", mots: ["또", "아재", "개그", "하지", "마."], reponses: ["또 아재 개그 하지 마."] },
    { type: "dictee", audio: "그래, 너 잘났어 정말.", traduction: "C'est ça, tu es vraiment le meilleur.", reponses: ["그래, 너 잘났어 정말."] },
  ],
});

Cours.lecon("russe", {
  id: "a2-u03-l02",
  titre: "Choisir le bon aspect",
  objectifs: ["Choisir l'aspect à l'infinitif", "Choisir l'aspect à l'impératif", "Apprendre les paires fréquentes"],
  vocabulaire: [
    { id: "ru.skazat", en: "сказать", fr: "dire (une fois)", note: "Imperfectif : говорить.", exemple: { en: "Он сказал правду.", fr: "Il a dit la vérité." } },
    { id: "ru.vzyat", en: "взять", fr: "prendre (une fois)", note: "Imperfectif : брать.", exemple: { en: "Можно взять эту газету?", fr: "Puis-je prendre ce journal ?" } },
    { id: "ru.nachat", en: "начать", fr: "commencer", note: "Imperfectif : начинать.", exemple: { en: "Мы начали новый урок.", fr: "Nous avons commencé une nouvelle leçon." } },
    { id: "ru.zabyt", en: "забыть", fr: "oublier", note: "Imperfectif : забывать.", exemple: { en: "Я забыл ваше имя.", fr: "J'ai oublié votre nom." } },
    { id: "ru.dat", en: "дать", fr: "donner", note: "Imperfectif : давать.", exemple: { en: "Дайте, пожалуйста, меню.", fr: "Donnez-moi le menu, s'il vous plaît." } },
    { id: "ru.otkryt", en: "открыть", fr: "ouvrir", note: "Imperfectif : открывать.", exemple: { en: "Откройте окно, пожалуйста.", fr: "Ouvrez la fenêtre, s'il vous plaît." } },
  ],
  grammaire: `## À l'infinitif
| Après | Aspect |
|---|---|
| *начать, кончить* (finir), *любить, уметь* (savoir faire) | **imperfectif** : *начал **читать*** |
| *забыть, успеть* (avoir le temps de) | **perfectif** : *забыл **купить*** |
| *хочу, могу, надо* | selon le sens |

## À l'impératif
- une demande précise : **perfectif** — *Скажите! Дайте! Откройте!*
- une interdiction : **imperfectif** — *Не говорите! Не открывайте!*
- une invitation : **imperfectif** — *Садитесь! Входите!*

## Paires à connaître
| | |
|---|---|
| *брать / взять* | prendre |
| *давать / дать* | donner |
| *покупать / купить* | acheter |
| *отвечать / ответить* | répondre |
| *приходить / прийти* | arriver |
| *понимать / понять* | comprendre |`,
  exercices: [
    { type: "trous", question: "Я начал ___ (читать / прочитать).", indice: "lire", reponses: ["читать"] },
    { type: "paires", paires: [["сказать", "dire (une fois)"], ["взять", "prendre (une fois)"], ["начать", "commencer"], ["забыть", "oublier"], ["дать", "donner"]] },
    { type: "trous", question: "Я забыл ___ (покупать / купить) хлеб.", indice: "acheter", reponses: ["купить"] },
    { type: "ordre", question: "Il a dit la vérité.", mots: ["Он", "сказал", "правду."], reponses: ["Он сказал правду."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« N'ouvrez pas ! »", options: ["Не открывайте!", "Не откройте!", "Нет открыть!"], reponse: "Не открывайте!" },
    { type: "dictee", audio: "Можно взять эту газету?", traduction: "Puis-je prendre ce journal ?", reponses: ["Можно взять эту газету?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "perfectif de « говорить »", options: ["сказать", "поговаривать", "говорил"], reponse: "сказать" },
    { type: "ecoute", audio: "Мы начали новый урок.", traduction: "Nous avons commencé une nouvelle leçon.", options: ["Мы начали новый урок.", "Я забыл ваше имя.", "Дайте, пожалуйста, меню."], reponse: "Мы начали новый урок." },
    { type: "traduction", sens: "fr-en", question: "Donnez-moi le menu, s'il vous plaît.", reponses: ["Дайте, пожалуйста, меню. / Дайте меню, пожалуйста. / Дайте мне меню, пожалуйста."] },
    { type: "ordre", question: "Ouvrez la fenêtre, s'il vous plaît.", mots: ["Откройте", "окно,", "пожалуйста."], reponses: ["Откройте окно, пожалуйста."] },
    { type: "dictee", audio: "Дайте, пожалуйста, меню.", traduction: "Donnez-moi le menu, s'il vous plaît.", reponses: ["Дайте, пожалуйста, меню."] },
  ],
});

Cours.lecon("russe", {
  id: "a1-u07-l02",
  titre: "Говорить : la 2e conjugaison",
  objectifs: ["Conjuguer la 2e conjugaison", "Repérer les changements avec я", "Dire ce qu'on aime"],
  vocabulaire: [
    { id: "ru.govorit", en: "говорить", fr: "parler / dire", exemple: { en: "Ты хорошо говоришь по-русски.", fr: "Tu parles bien russe." } },
    { id: "ru.smotret", en: "смотреть", fr: "regarder", exemple: { en: "Мы смотрим фильм.", fr: "Nous regardons un film." } },
    { id: "ru.lyubit", en: "любить", fr: "aimer", exemple: { en: "Я люблю музыку.", fr: "J'aime la musique." } },
    { id: "ru.uchit", en: "учить", fr: "apprendre / étudier", exemple: { en: "Они учат русский язык.", fr: "Ils apprennent le russe." } },
    { id: "ru.stoit", en: "стоить", fr: "coûter", exemple: { en: "Сколько стоят эти яблоки?", fr: "Combien coûtent ces pommes ?" } },
    { id: "ru.videt", en: "видеть", fr: "voir", exemple: { en: "Я вижу большой дом.", fr: "Je vois une grande maison." } },
  ],
  grammaire: `## Говорить
| | |
|---|---|
| я | *говор**ю*** |
| ты | *говор**ишь*** |
| он, она | *говор**ит*** |
| мы | *говор**им*** |
| вы | *говор**ите*** |
| они | *говор**ят*** |

## 1re ou 2e ?
| | 1re | 2e |
|---|---|---|
| ты | -**е**шь | -**и**шь |
| они | -**ют / ут** | -**ят / ат** |

## Avec я, la consonne bouge
| Verbe | я | ты |
|---|---|---|
| *любить* | *люб**л**ю* | *любишь* |
| *видеть* | *ви**ж**у* | *видишь* |
| *готовить* | *готов**л**ю* | *готовишь* |

## J'aime
*Я люблю **тебя**.* — Je t'aime. *Я люблю **читать**.* — J'aime lire.`,
  exercices: [
    { type: "trous", question: "Я ___ (говорить) по-русски.", indice: "parle", reponses: ["говорю"] },
    { type: "paires", paires: [["говорить", "parler / dire"], ["смотреть", "regarder"], ["любить", "aimer"], ["учить", "apprendre / étudier"], ["стоить", "coûter"]] },
    { type: "trous", question: "Они ___ (говорить) по-французски.", indice: "parlent", reponses: ["говорят"] },
    { type: "ordre", question: "Tu parles bien russe.", mots: ["Ты", "хорошо", "говоришь", "по-русски."], reponses: ["Ты хорошо говоришь по-русски."] },
    { type: "trous", question: "Я ___ (любить) музыку.", indice: "aime", reponses: ["люблю"] },
    { type: "dictee", audio: "Мы смотрим фильм.", traduction: "Nous regardons un film.", reponses: ["Мы смотрим фильм."] },
    { type: "traduction", sens: "fr-en", question: "Nous regardons un film.", reponses: ["Мы смотрим фильм."] },
    { type: "ecoute", audio: "Я люблю музыку.", traduction: "J'aime la musique.", options: ["Я люблю музыку.", "Они учат русский язык.", "Сколько стоят эти яблоки?"], reponse: "Я люблю музыку." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« je vois »", options: ["я вижу", "я видю", "я видишь"], reponse: "я вижу" },
    { type: "ordre", question: "Je vois une grande maison.", mots: ["Я", "вижу", "большой", "дом."], reponses: ["Я вижу большой дом."] },
    { type: "dictee", audio: "Сколько стоят эти яблоки?", traduction: "Combien coûtent ces pommes ?", reponses: ["Сколько стоят эти яблоки?"] },
  ],
});

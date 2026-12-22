Cours.lecon("russe", {
  id: "a1-u07-l03",
  titre: "Les 30 verbes les plus fréquents",
  objectifs: ["Apprendre les verbes essentiels", "Conjuguer vouloir et pouvoir", "Parler de sa journée"],
  vocabulaire: [
    { id: "ru.khotet", en: "хотеть", fr: "vouloir", note: "Mot à mot : je veux manger.", exemple: { en: "Я хочу есть.", fr: "J'ai faim." } },
    { id: "ru.moch", en: "мочь", fr: "pouvoir", exemple: { en: "Я не могу спать.", fr: "Je ne peux pas dormir." } },
    { id: "ru.yest", en: "есть", fr: "manger", exemple: { en: "Утром я ем кашу.", fr: "Le matin, je mange de la bouillie." } },
    { id: "ru.pit", en: "пить", fr: "boire", exemple: { en: "Они пьют чай.", fr: "Ils boivent du thé." } },
    { id: "ru.spat", en: "спать", fr: "dormir", exemple: { en: "Ребёнок спит.", fr: "L'enfant dort." } },
    { id: "ru.delat", en: "делать", fr: "faire", exemple: { en: "Что ты делаешь сегодня?", fr: "Que fais-tu aujourd'hui ?" } },
  ],
  grammaire: `## Quatre irréguliers
| | хотеть | мочь | есть | пить |
|---|---|---|---|---|
| я | *хочу* | *могу* | *ем* | *пью* |
| ты | *хочешь* | *можешь* | *ешь* | *пьёшь* |
| он | *хочет* | *может* | *ест* | *пьёт* |
| мы | *хотим* | *можем* | *едим* | *пьём* |
| вы | *хотите* | *можете* | *едите* | *пьёте* |
| они | *хотят* | *могут* | *едят* | *пьют* |

## Les 30 plus utiles
| | |
|---|---|
| parler, dire | *говорить, спрашивать, отвечать* |
| penser | *думать, знать, понимать, помнить, забывать* |
| faire | *делать, работать, готовить, покупать, играть* |
| corps | *есть, пить, спать, сидеть, стоять* |
| sens | *видеть, смотреть, слушать, слышать* |
| école | *читать, писать, учить* |
| volonté | *хотеть, мочь, любить* |
| vie | *жить, ждать, отдыхать, давать* |

## Mots de fréquence
*всегда* (toujours), *часто* (souvent), *иногда* (parfois), *никогда **не*** (jamais)`,
  exercices: [
    { type: "trous", question: "Я ___ (хотеть) чай.", indice: "veux", reponses: ["хочу"] },
    { type: "paires", paires: [["хотеть", "vouloir"], ["мочь", "pouvoir"], ["есть", "manger"], ["пить", "boire"], ["спать", "dormir"]] },
    { type: "trous", question: "Мы ___ (мочь) помочь.", indice: "pouvons", reponses: ["можем"] },
    { type: "ordre", question: "J'ai faim.", mots: ["Я", "хочу", "есть."], reponses: ["Я хочу есть."] },
    { type: "trous", question: "Он ___ (пить) воду.", indice: "boit", reponses: ["пьёт"] },
    { type: "dictee", audio: "Я не могу спать.", traduction: "Je ne peux pas dormir.", reponses: ["Я не могу спать."] },
    { type: "traduction", sens: "fr-en", question: "Que fais-tu ?", reponses: ["Что ты делаешь?"] },
    { type: "ecoute", audio: "Утром я ем кашу.", traduction: "Le matin, je mange de la bouillie.", options: ["Утром я ем кашу.", "Они пьют чай.", "Что ты делаешь сегодня?"], reponse: "Утром я ем кашу." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je ne bois jamais de café. »", options: ["Я никогда не пью кофе.", "Я никогда пью кофе.", "Я не иногда пью кофе."], reponse: "Я никогда не пью кофе." },
    { type: "ordre", question: "Que fais-tu aujourd'hui ?", mots: ["Что", "ты", "делаешь", "сегодня?"], reponses: ["Что ты делаешь сегодня?"] },
    { type: "dictee", audio: "Они пьют чай.", traduction: "Ils boivent du thé.", reponses: ["Они пьют чай."] },
  ],
});

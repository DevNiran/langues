Cours.lecon("mandarin", {
  id: "a1-u06-l03",
  titre: "Les jours et les dates",
  objectifs: ["Dire le jour", "Dire la date", "Parler de hier et de demain"],
  vocabulaire: [
    { id: "zh.jintian", en: "今天", rom: "jīntiān", fr: "aujourd'hui", exemple: { en: "今天星期几？", rom: "jīntiān xīngqī jǐ?", fr: "Quel jour sommes-nous ?" } },
    { id: "zh.mingtian", en: "明天", rom: "míngtiān", fr: "demain", exemple: { en: "明天我不上班。", rom: "míngtiān wǒ bú shàngbān.", fr: "Demain, je ne travaille pas." } },
    { id: "zh.zuotian", en: "昨天", rom: "zuótiān", fr: "hier", exemple: { en: "昨天是星期天。", rom: "zuótiān shì xīngqītiān.", fr: "Hier, c'était dimanche." } },
    { id: "zh.xingqi", en: "星期", rom: "xīngqī", fr: "semaine", exemple: { en: "一个星期有七天。", rom: "yí ge xīngqī yǒu qī tiān.", fr: "Une semaine a sept jours." } },
    { id: "zh.shengri", en: "生日", rom: "shēngrì", fr: "anniversaire", exemple: { en: "你的生日是几月几号？", rom: "nǐ de shēngrì shì jǐ yuè jǐ hào?", fr: "Quelle est la date de ton anniversaire ?" } },
    { id: "zh.nian", en: "年", rom: "nián", fr: "année", exemple: { en: "我明年去中国。", rom: "wǒ míngnián qù Zhōngguó.", fr: "Je vais en Chine l'année prochaine." } },
  ],
  grammaire: `## Les jours sont numérotés
| | | |
|---|---|---|
| lundi *星期**一*** | mardi *星期**二*** | mercredi *星期**三*** |
| jeudi *星期**四*** | vendredi *星期**五*** | samedi *星期**六*** |
| dimanche *星期**天*** ou *星期**日*** | | |

À l'oral : *周一* (zhōuyī), ou *礼拜一* (lǐbàiyī).

## Les mois aussi !
*一月* janvier, *二月* février… *十二月* décembre

## La date : du grand au petit
*二〇二七年 三月 八号* (… sān yuè bā hào). À l'écrit : *日* (rì) au lieu de *号*.

## Avant et après
| | passé | présent | futur |
|---|---|---|---|
| jour | *昨天* | *今天* | *明天* |
| semaine | *上个星期* | *这个星期* | *下个星期* |
| mois | *上个月* | *这个月* | *下个月* |
| année | *去年* qùnián | *今年* jīnnián | *明年* |

*上* (dessus) = précédent, *下* (dessous) = suivant.`,
  romanisation: {"星期四":"xīngqīsì","星期五":"xīngqīwǔ","四月":"sì yuè","下个月":"xià ge yuè","上个月":"shàng ge yuè","明月":"míng yuè","几":"jǐ","明天是星期一。":"míngtiān shì xīngqīyī","明天星期一。":"míngtiān xīngqīyī","明天是周一。":"míngtiān shì zhōuyī"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« jeudi »", options: ["星期四", "星期五", "四月"], reponse: "星期四" },
    { type: "paires", paires: [["今天", "aujourd'hui"], ["明天", "demain"], ["昨天", "hier"], ["星期", "semaine"], ["生日", "anniversaire"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« le mois prochain »", options: ["下个月", "上个月", "明月"], reponse: "下个月" },
    { type: "ordre", question: "Demain, je ne travaille pas.", mots: ["明天", "我", "不", "上班。"], reponses: ["明天 我 不 上班。"] },
    { type: "trous", question: "今天星期___？", indice: "quel (jour)", reponses: ["几"] },
    { type: "dictee", audio: "昨天是星期天。", traduction: "Hier, c'était dimanche.", reponses: ["昨天是星期天。"] },
    { type: "traduction", sens: "fr-en", question: "Demain, c'est lundi.", reponses: ["明天是星期一。 / 明天星期一。 / 明天是周一。"] },
    { type: "ecoute", audio: "一个星期有七天。", traduction: "Une semaine a sept jours.", options: ["一个星期有七天。", "你的生日是几月几号？", "我明年去中国。"], reponse: "一个星期有七天。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 去年 »", options: ["l'année dernière", "l'année prochaine", "cette année"], reponse: "l'année dernière" },
    { type: "ordre", question: "Je vais en Chine l'année prochaine.", mots: ["我", "明年", "去", "中国。"], reponses: ["我 明年 去 中国。"] },
    { type: "dictee", audio: "你的生日是几月几号？", traduction: "Quelle est la date de ton anniversaire ?", reponses: ["你的生日是几月几号？"] },
  ],
});

Cours.lecon("mandarin", {
  id: "a2-u08-l02",
  titre: "以前, 以后, 的时候 : situer dans le temps",
  objectifs: ["Dire avant, après, quand", "Dire de… à", "Dire pendant combien de temps"],
  vocabulaire: [
    { id: "zh.yiqian-a2-u08-l02", en: "以前", rom: "yǐqián", fr: "avant", exemple: { en: "睡觉以前别喝咖啡。", rom: "shuìjiào yǐqián bié hē kāfēi.", fr: "Ne bois pas de café avant de dormir." } },
    { id: "zh.yihou", en: "以后", rom: "yǐhòu", fr: "après", exemple: { en: "下班以后我们去吃饭。", rom: "xiàbān yǐhòu wǒmen qù chīfàn.", fr: "Après le travail, on va manger." } },
    { id: "zh.de-shihou-a2-u08-l02", en: "的时候", rom: "de shíhou", fr: "quand", exemple: { en: "我小的时候住在农村。", rom: "wǒ xiǎo de shíhou zhù zài nóngcūn.", fr: "Quand j'étais petit, j'habitais à la campagne." } },
    { id: "zh.cong-dao", en: "从…到…", rom: "cóng… dào…", fr: "de… à…", exemple: { en: "我从九点到五点上班。", rom: "wǒ cóng jiǔ diǎn dào wǔ diǎn shàngbān.", fr: "Je travaille de neuf à cinq." } },
    { id: "zh.duo-chang-shijian", en: "多长时间", rom: "duō cháng shíjiān", fr: "combien de temps", exemple: { en: "你要去多长时间？", rom: "nǐ yào qù duō cháng shíjiān?", fr: "Tu pars combien de temps ?" } },
    { id: "zh.xiaoshi", en: "小时", rom: "xiǎoshí", fr: "heure (durée)", exemple: { en: "我等了两个小时。", rom: "wǒ děng le liǎng ge xiǎoshí.", fr: "J'ai attendu deux heures." } },
    { id: "zh.gangcai-a2-u08-l02", en: "刚才", rom: "gāngcái", fr: "à l'instant / tout à l'heure", exemple: { en: "他刚才还在这儿。", rom: "tā gāngcái hái zài zhèr.", fr: "Il était encore là à l'instant." } },
  ],
  grammaire: `## Placé après, à l'inverse du français
| Français | Chinois |
|---|---|
| **avant** de manger | *吃饭**以前*** |
| **après** le travail | *下班**以后*** |
| **quand** je mange | *吃饭**的时候*** |

## Un moment ou une durée ?
| | Place | Exemple |
|---|---|---|
| moment | **avant** le verbe | *我**三点**来。* (wǒ sān diǎn lái) |
| durée | **après** le verbe | *我等了**三个小时**。* (wǒ děng le sān ge xiǎoshí) |

*点* = l'heure de l'horloge ; *小时* = une heure de durée.

## Depuis : 了 deux fois
*我学中文学**了**两年**了**。* (wǒ xué Zhōngwén xué le liǎng nián le) — J'apprends le chinois **depuis** deux ans (et je continue).

## Il y a, dans
- *两年**前*** (liǎng nián qián) — il y a deux ans
- *两年**后*** (liǎng nián hòu) — dans deux ans, deux ans après`,
  romanisation: {"以前":"yǐqián","前":"qián","之前":"zhīqián","从":"cóng","我等了两个小时。":"wǒ děng le liǎng ge xiǎoshí.","我两个小时等了。":"wǒ liǎng ge xiǎoshí děng le.","我等了两点。":"wǒ děng le liǎng diǎn.","下班以后我们去吃饭。":"xiàbān yǐhòu wǒmen qù chīfàn.","下班后我们去吃饭。":"xiàbān hòu wǒmen qù chīfàn.","我们下班以后去吃饭。":"wǒmen xiàbān yǐhòu qù chīfàn."},
  exercices: [
    { type: "trous", question: "睡觉___别喝咖啡。", indice: "avant", reponses: ["以前 / 前 / 之前"] },
    { type: "paires", paires: [["以前", "avant"], ["以后", "après"], ["的时候", "quand"], ["从…到…", "de… à…"], ["多长时间", "combien de temps"]] },
    { type: "trous", question: "我___九点到五点上班。", indice: "de", reponses: ["从"] },
    { type: "ordre", question: "Ne bois pas de café avant de dormir.", mots: ["睡觉", "以前", "别", "喝", "咖啡。"], reponses: ["睡觉 以前 别 喝 咖啡。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai attendu deux heures. »", options: ["我等了两个小时。", "我两个小时等了。", "我等了两点。"], reponse: "我等了两个小时。" },
    { type: "dictee", audio: "下班以后我们去吃饭。", traduction: "Après le travail, on va manger.", reponses: ["下班以后我们去吃饭。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 两年前 »", options: ["il y a deux ans", "dans deux ans", "pendant deux ans"], reponse: "il y a deux ans" },
    { type: "ecoute", audio: "我小的时候住在农村。", traduction: "Quand j'étais petit, j'habitais à la campagne.", options: ["我小的时候住在农村。", "我从九点到五点上班。", "你要去多长时间？"], reponse: "我小的时候住在农村。" },
    { type: "traduction", sens: "fr-en", question: "Après le travail, on va manger.", reponses: ["下班以后我们去吃饭。 / 下班后我们去吃饭。 / 我们下班以后去吃饭。"] },
    { type: "ordre", question: "Il était encore là à l'instant.", mots: ["他", "刚才", "还", "在", "这儿。"], reponses: ["他 刚才 还 在 这儿。"] },
    { type: "dictee", audio: "我等了两个小时。", traduction: "J'ai attendu deux heures.", reponses: ["我等了两个小时。"] },
  ],
});

Cours.lecon("mandarin", {
  id: "a2-u09-l01",
  titre: "下雨了 : la météo",
  objectifs: ["Parler du temps", "Nommer les saisons", "Dire que le temps change"],
  vocabulaire: [
    { id: "zh.tianqi", en: "天气", rom: "tiānqì", fr: "temps (météo)", exemple: { en: "今天天气怎么样？", rom: "jīntiān tiānqì zěnmeyàng?", fr: "Quel temps fait-il aujourd'hui ?" } },
    { id: "zh.xiayu", en: "下雨", rom: "xiàyǔ", fr: "pleuvoir", exemple: { en: "外面下雨了。", rom: "wàimiàn xiàyǔ le.", fr: "Il pleut dehors." } },
    { id: "zh.xiaxue", en: "下雪", rom: "xiàxuě", fr: "neiger", exemple: { en: "北京冬天常常下雪吗？", rom: "Běijīng dōngtiān chángcháng xiàxuě ma?", fr: "Neige-t-il souvent à Pékin en hiver ?" } },
    { id: "zh.guafeng", en: "刮风", rom: "guāfēng", fr: "y avoir du vent", exemple: { en: "春天常常刮风。", rom: "chūntiān chángcháng guāfēng.", fr: "Au printemps, il y a souvent du vent." } },
    { id: "zh.qingtian", en: "晴天", rom: "qíngtiān", fr: "temps ensoleillé", exemple: { en: "明天是晴天。", rom: "míngtiān shì qíngtiān.", fr: "Demain, il fera beau." } },
    { id: "zh.leng", en: "冷", rom: "lěng", fr: "froid", exemple: { en: "我很冷，关上窗户吧。", rom: "wǒ hěn lěng, guān shàng chuānghu ba.", fr: "J'ai froid, ferme la fenêtre." } },
    { id: "zh.du", en: "度", rom: "dù", fr: "degré", exemple: { en: "今天三十度，很热。", rom: "jīntiān sānshí dù, hěn rè.", fr: "Il fait trente degrés aujourd'hui, il fait chaud." } },
  ],
  grammaire: `## La pluie « descend »
| Chinois | Français |
|---|---|
| ***下**雨* | il pleut |
| ***下**雪* | il neige |
| ***刮**风* | il y a du vent |
| *阴天* yīntiān | temps gris |
| *晴天* | temps ensoleillé |

## Pas de « il fait », ni « j'ai »
*今天很**热**。* (jīntiān hěn rè) — Il fait chaud. *我很**热**。* (wǒ hěn rè) — J'ai chaud.

## 了 : ça change
- *下雨**了**。* — Il se met à pleuvoir.
- *天冷**了**。* (tiān lěng le) — Le temps s'est refroidi.
- *不下雨**了**。* (bú xiàyǔ le) — Il ne pleut plus.

## Les saisons
*春天* (chūntiān) printemps, *夏天* (xiàtiān) été, *秋天* (qiūtiān) automne, *冬天* (dōngtiān) hiver

## Sous zéro
*零下五度* (língxià wǔ dù) — moins cinq`,
  romanisation: {"下":"xià","刮":"guā","我很冷。":"wǒ hěn lěng.","我有冷。":"wǒ yǒu lěng.","我是冷。":"wǒ shì lěng.","今天天气怎么样？":"jīntiān tiānqì zěnmeyàng?","今天的天气怎么样？":"jīntiān de tiānqì zěnmeyàng?"},
  exercices: [
    { type: "trous", question: "外面___雨了。", indice: "tombe", reponses: ["下"] },
    { type: "paires", paires: [["天气", "temps (météo)"], ["下雨", "pleuvoir"], ["下雪", "neiger"], ["刮风", "y avoir du vent"], ["晴天", "temps ensoleillé"]] },
    { type: "trous", question: "春天常常___风。", indice: "souffle", reponses: ["刮"] },
    { type: "ordre", question: "Quel temps fait-il aujourd'hui ?", mots: ["今天", "天气", "怎么样？"], reponses: ["今天 天气 怎么样？"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 不下雨了 »", options: ["Il ne pleut plus.", "Il ne pleut jamais.", "Il va pleuvoir."], reponse: "Il ne pleut plus." },
    { type: "dictee", audio: "外面下雨了。", traduction: "Il pleut dehors.", reponses: ["外面下雨了。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai froid. »", options: ["我很冷。", "我有冷。", "我是冷。"], reponse: "我很冷。" },
    { type: "ecoute", audio: "北京冬天常常下雪吗？", traduction: "Neige-t-il souvent à Pékin en hiver ?", options: ["北京冬天常常下雪吗？", "春天常常刮风。", "明天是晴天。"], reponse: "北京冬天常常下雪吗？" },
    { type: "traduction", sens: "fr-en", question: "Quel temps fait-il aujourd'hui ?", reponses: ["今天天气怎么样？ / 今天的天气怎么样？"] },
    { type: "ordre", question: "Il fait trente degrés aujourd'hui, il fait chaud.", mots: ["今天", "三十", "度，", "很", "热。"], reponses: ["今天 三十 度， 很 热。"] },
    { type: "dictee", audio: "我很冷，关上窗户吧。", traduction: "J'ai froid, ferme la fenêtre.", reponses: ["我很冷，关上窗户吧。"] },
  ],
});

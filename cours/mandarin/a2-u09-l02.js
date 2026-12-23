Cours.lecon("mandarin", {
  id: "a2-u09-l02",
  titre: "起床, 洗澡 : ma journée",
  objectifs: ["Raconter sa journée", "Placer l'heure", "Enchaîner d'abord, puis, enfin"],
  vocabulaire: [
    { id: "zh.qichuang", en: "起床", rom: "qǐchuáng", fr: "se lever", exemple: { en: "我每天六点起床。", rom: "wǒ měi tiān liù diǎn qǐchuáng.", fr: "Je me lève à six heures tous les jours." } },
    { id: "zh.shuaya", en: "刷牙", rom: "shuāyá", fr: "se brosser les dents", exemple: { en: "睡觉以前要刷牙。", rom: "shuìjiào yǐqián yào shuāyá.", fr: "Il faut se brosser les dents avant de dormir." } },
    { id: "zh.xizao", en: "洗澡", rom: "xǐzǎo", fr: "se laver / se doucher", exemple: { en: "他正在洗澡。", rom: "tā zhèngzài xǐzǎo.", fr: "Il est en train de se doucher." } },
    { id: "zh.shangban", en: "上班", rom: "shàngbān", fr: "aller au travail", exemple: { en: "我坐地铁上班。", rom: "wǒ zuò dìtiě shàngbān.", fr: "Je vais au travail en métro." } },
    { id: "zh.xiaban", en: "下班", rom: "xiàbān", fr: "finir le travail", exemple: { en: "你几点下班？", rom: "nǐ jǐ diǎn xiàbān?", fr: "À quelle heure finis-tu le travail ?" } },
    { id: "zh.shuijiao-a2-u09-l02", en: "睡觉", rom: "shuìjiào", fr: "dormir / se coucher", exemple: { en: "我十一点睡觉。", rom: "wǒ shíyī diǎn shuìjiào.", fr: "Je me couche à onze heures." } },
  ],
  grammaire: `## L'heure avant le verbe
| Qui | Quand | Verbe |
|---|---|---|
| *我* | *六点* | *起床* |

Du plus grand au plus petit : *明天 早上 八点* (míngtiān zǎoshang bā diǎn).

## D'abord, puis, enfin
***先**刷牙，**然后**洗澡，**最后**吃早饭。* (xiān shuāyá, ránhòu xǐzǎo, zuìhòu chī zǎofàn)

## Des verbes en deux morceaux
*洗澡, 睡觉, 起床* = verbe + objet. La durée se glisse **au milieu** :
- *洗**了一个**澡* (xǐ le yí ge zǎo) — prendre une douche
- *睡**了八个小时**觉* (shuì le bā ge xiǎoshí jiào) — dormir huit heures

## À quelle fréquence ?
| Mot | Sens |
|---|---|
| *总是* zǒngshì | toujours |
| *常常* chángcháng | souvent |
| *有时候* yǒu shíhou | parfois |
| *很少* hěn shǎo | rarement |
| *从来不* cónglái bù | jamais |

## Par jour, par semaine
*一天**两次*** (yì tiān liǎng cì), *一个星期**三次*** (yí ge xīngqī sān cì)`,
  romanisation: {"起床":"qǐchuáng","我六点起床。":"wǒ liù diǎn qǐchuáng.","我起床六点。":"wǒ qǐchuáng liù diǎn.","六点起床我。":"liù diǎn qǐchuáng wǒ.","然后":"ránhòu","再":"zài","一天两次":"yì tiān liǎng cì","两天一次":"liǎng tiān yí cì","两次天":"liǎng cì tiān","你几点下班？":"nǐ jǐ diǎn xiàbān?","你什么时候下班？":"nǐ shénme shíhou xiàbān?"},
  exercices: [
    { type: "trous", question: "我每天六点___。", indice: "me lève", reponses: ["起床"] },
    { type: "paires", paires: [["起床", "se lever"], ["刷牙", "se brosser les dents"], ["洗澡", "se laver / se doucher"], ["上班", "aller au travail"], ["下班", "finir le travail"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le bon ordre :", options: ["我六点起床。", "我起床六点。", "六点起床我。"], reponse: "我六点起床。" },
    { type: "ordre", question: "Je me lève à six heures tous les jours.", mots: ["我", "每", "天", "六", "点", "起床。"], reponses: ["我 每 天 六 点 起床。"] },
    { type: "trous", question: "先刷牙，___洗澡。", indice: "ensuite", reponses: ["然后 / 再"] },
    { type: "dictee", audio: "睡觉以前要刷牙。", traduction: "Il faut se brosser les dents avant de dormir.", reponses: ["睡觉以前要刷牙。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« deux fois par jour »", options: ["一天两次", "两天一次", "两次天"], reponse: "一天两次" },
    { type: "ecoute", audio: "他正在洗澡。", traduction: "Il est en train de se doucher.", options: ["他正在洗澡。", "我坐地铁上班。", "你几点下班？"], reponse: "他正在洗澡。" },
    { type: "traduction", sens: "fr-en", question: "À quelle heure finis-tu le travail ?", reponses: ["你几点下班？ / 你什么时候下班？"] },
    { type: "ordre", question: "Je me couche à onze heures.", mots: ["我", "十一", "点", "睡觉。"], reponses: ["我 十一 点 睡觉。"] },
    { type: "dictee", audio: "你几点下班？", traduction: "À quelle heure finis-tu le travail ?", reponses: ["你几点下班？"] },
  ],
});

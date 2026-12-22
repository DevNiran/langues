Cours.lecon("mandarin", {
  id: "a1-u08-l01",
  titre: "想 et 要",
  objectifs: ["Exprimer une envie", "Exprimer une volonté", "Refuser"],
  vocabulaire: [
    { id: "zh.xiang", en: "想", rom: "xiǎng", fr: "avoir envie de / penser", exemple: { en: "我想学做饭。", rom: "wǒ xiǎng xué zuò fàn.", fr: "J'aimerais apprendre à cuisiner." } },
    { id: "zh.yao", en: "要", rom: "yào", fr: "vouloir / devoir", exemple: { en: "我要一杯咖啡。", rom: "wǒ yào yì bēi kāfēi.", fr: "Je veux un café." } },
    { id: "zh.bu-xiang", en: "不想", rom: "bù xiǎng", fr: "ne pas avoir envie", exemple: { en: "我今天不想出去。", rom: "wǒ jīntiān bù xiǎng chūqù.", fr: "Je n'ai pas envie de sortir aujourd'hui." } },
    { id: "zh.bu-yao", en: "不要", rom: "bú yào", fr: "ne pas vouloir / ne… pas !", exemple: { en: "谢谢，我不要。", rom: "xièxie, wǒ bú yào.", fr: "Merci, je n'en veux pas." } },
    { id: "zh.yinggai", en: "应该", rom: "yīnggāi", fr: "devoir (il faudrait)", exemple: { en: "你应该多休息。", rom: "nǐ yīnggāi duō xiūxi.", fr: "Tu devrais te reposer davantage." } },
    { id: "zh.xiuxi", en: "休息", rom: "xiūxi", fr: "se reposer", exemple: { en: "我想休息一下。", rom: "wǒ xiǎng xiūxi yíxià.", fr: "J'aimerais me reposer un peu." } },
  ],
  grammaire: `## 想 ou 要 ?
| | Force | Exemple |
|---|---|---|
| *想* + verbe | souhait, doux | *我**想**去* j'aimerais y aller |
| *要* + verbe | décision, ferme | *我**要**去* j'y vais, je veux y aller |
| *要* + **nom** | commande | *我**要**这个* je veux ceci |
| *想* + **personne** | manquer | *我**想**你* tu me manques |

## Négation
- pas envie : ***不想*** *去*
- interdiction : ***不要*** *去！* — N'y va pas ! (ou *别* bié : *别去！*)

## Proposer
| | |
|---|---|
| *你想喝什么？* | Que veux-tu boire ? |
| *你要不要喝茶？* (nǐ yào bu yào hē chá) | Tu veux du thé ? |

## Adoucir : 一下
verbe + *一下* (yíxià) : « un petit coup ». *等**一下**。* (děng yíxià) — Attends un instant.`,
  romanisation: {"想":"xiǎng","我想你。":"wǒ xiǎng nǐ","我要你。":"wǒ yào nǐ","你想我。":"nǐ xiǎng wǒ","我要一杯咖啡。":"wǒ yào yì bēi kāfēi","我想要一杯咖啡。":"wǒ xiǎng yào yì bēi kāfēi","我要咖啡。":"wǒ yào kāfēi","我不想出去。":"wǒ bù xiǎng chūqù","我不想出门。":"wǒ bù xiǎng chūmén"},
  exercices: [
    { type: "trous", question: "我___去中国。(souhait)", indice: "j'aimerais", reponses: ["想"] },
    { type: "paires", paires: [["想", "avoir envie de / penser"], ["要", "vouloir / devoir"], ["不想", "ne pas avoir envie"], ["不要", "ne pas vouloir / ne… pas !"], ["应该", "devoir (il faudrait)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Tu me manques. »", options: ["我想你。", "我要你。", "你想我。"], reponse: "我想你。" },
    { type: "ordre", question: "J'aimerais apprendre à cuisiner.", mots: ["我", "想", "学", "做饭。"], reponses: ["我 想 学 做饭。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 别去！ »", options: ["N'y va pas !", "Vas-y !", "Tu y es allé ?"], reponse: "N'y va pas !" },
    { type: "dictee", audio: "我要一杯咖啡。", traduction: "Je veux un café.", reponses: ["我要一杯咖啡。"] },
    { type: "traduction", sens: "fr-en", question: "Je veux un café.", reponses: ["我要一杯咖啡。 / 我想要一杯咖啡。 / 我要咖啡。"] },
    { type: "ecoute", audio: "我今天不想出去。", traduction: "Je n'ai pas envie de sortir aujourd'hui.", options: ["我今天不想出去。", "谢谢，我不要。", "你应该多休息。"], reponse: "我今天不想出去。" },
    { type: "traduction", sens: "fr-en", question: "Je n'ai pas envie de sortir.", reponses: ["我不想出去。 / 我不想出门。"] },
    { type: "ordre", question: "J'aimerais me reposer un peu.", mots: ["我", "想", "休息", "一下。"], reponses: ["我 想 休息 一下。"] },
    { type: "dictee", audio: "你应该多休息。", traduction: "Tu devrais te reposer davantage.", reponses: ["你应该多休息。"] },
  ],
});

Cours.lecon("mandarin", {
  id: "b2-u06-l01",
  titre: "Thème d'abord : 这本书我看过",
  objectifs: ["Mettre un thème en tête", "Décrire un lieu", "Empiler les compléments avant 的"],
  vocabulaire: [
    { id: "zh.zhe-ben-shu", en: "这本书", rom: "zhè běn shū", fr: "ce livre", exemple: { en: "这本书我看过两遍。", rom: "zhè běn shū wǒ kànguo liǎng biàn.", fr: "Ce livre, je l'ai lu deux fois." } },
    { id: "zh.guanyu", en: "关于", rom: "guānyú", fr: "au sujet de", exemple: { en: "关于这件事，我不清楚。", rom: "guānyú zhè jiàn shì, wǒ bù qīngchu.", fr: "À ce sujet, je ne sais pas trop." } },
    { id: "zh.dui-laishuo", en: "对…来说", rom: "duì láishuō", fr: "pour (quelqu'un)", exemple: { en: "对我来说，家人最重要。", rom: "duì wǒ láishuō, jiārén zuì zhòngyào.", fr: "Pour moi, la famille est le plus important." } },
    { id: "zh.zhiyu", en: "至于", rom: "zhìyú", fr: "quant à", exemple: { en: "至于价格，我们可以再谈。", rom: "zhìyú jiàgé, wǒmen kěyǐ zài tán.", fr: "Quant au prix, nous pouvons en rediscuter." } },
    { id: "zh.zuotian-mai-de", en: "昨天买的", rom: "zuótiān mǎi de", fr: "acheté hier", exemple: { en: "这是我昨天买的鞋。", rom: "zhè shì wǒ zuótiān mǎi de xié.", fr: "Ce sont les chaussures que j'ai achetées hier." } },
    { id: "zh.qianmian-lai-le", en: "前面来了", rom: "qiánmiàn lái le", fr: "(voilà qu')arrive devant", exemple: { en: "前面来了一辆车。", rom: "qiánmiàn lái le yí liàng chē.", fr: "Voilà une voiture qui arrive." } },
  ],
  grammaire: `## Le thème d'abord
Ce dont on parle passe en tête, puis on dit quelque chose dessus :
- ***中国菜**我最喜欢川菜。* (zhōngguó cài wǒ zuì xǐhuan chuāncài) — En cuisine chinoise, je préfère celle du Sichuan.
- ***他**头疼。* (tā tóuténg) — Lui, il a mal à la tête.

## Les phrases d'existence
**Lieu + verbe + 着 / 了 + chose nouvelle** : *桌子上放**着**一封信。* (zhuōzi shang fàngzhe yì fēng xìn) — Une lettre est posée sur la table. L'inconnu vient à la fin, le connu au début :
| Phrase | Sens |
|---|---|
| ***客人**来了。* | **Les** invités sont arrivés. |
| *来**客人**了。* | **Des** invités arrivent ! |

## Tout avant le nom
Le chinois met tous les compléments **avant** 的 :
*[我去年在上海认识**的**] 朋友* (wǒ qùnián zài shànghǎi rènshi de péngyou) — l'ami que j'ai connu à Shanghai l'an dernier

## L'ordre de base
**sujet + temps + lieu + manière + verbe + durée**
*我 昨天 在家 跟朋友 看了 两个小时 电视。* (wǒ zuótiān zài jiā gēn péngyou kàn le liǎng ge xiǎoshí diànshì)`,
  romanisation: {"来客人了！":"lái kèrén le!","客人来了！":"kèrén lái le!","客人去了！":"kèrén qù le!","说":"shuō","我在上海认识的朋友":"wǒ zài shànghǎi rènshi de péngyou","朋友我在上海认识的":"péngyou wǒ zài shànghǎi rènshi de","我朋友在上海的认识":"wǒ péngyou zài shànghǎi de rènshi","这本书我看过两遍。":"zhè běn shū wǒ kànguo liǎng biàn.","这本书我看了两遍。":"zhè běn shū wǒ kàn le liǎng biàn.","至于":"zhìyú","关于":"guānyú"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Des invités arrivent ! » (on ne les attendait pas)", options: ["来客人了！", "客人来了！", "客人去了！"], reponse: "来客人了！" },
    { type: "paires", paires: [["这本书", "ce livre"], ["关于", "au sujet de"], ["对…来说", "pour (quelqu'un)"], ["至于", "quant à"], ["昨天买的", "acheté hier"]] },
    { type: "trous", question: "对我来___，家人最重要。", indice: "pour moi", reponses: ["说"] },
    { type: "ordre", question: "Ce livre, je l'ai lu deux fois.", mots: ["这", "本", "书", "我", "看过", "两", "遍。"], reponses: ["这 本 书 我 看过 两 遍。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« l'ami que j'ai connu à Shanghai »", options: ["我在上海认识的朋友", "朋友我在上海认识的", "我朋友在上海的认识"], reponse: "我在上海认识的朋友" },
    { type: "dictee", audio: "关于这件事，我不清楚。", traduction: "À ce sujet, je ne sais pas trop.", reponses: ["关于这件事，我不清楚。"] },
    { type: "traduction", sens: "fr-en", question: "Ce livre, je l'ai lu deux fois.", reponses: ["这本书我看过两遍。 / 这本书我看了两遍。"] },
    { type: "ecoute", audio: "对我来说，家人最重要。", traduction: "Pour moi, la famille est le plus important.", options: ["对我来说，家人最重要。", "至于价格，我们可以再谈。", "这是我昨天买的鞋。"], reponse: "对我来说，家人最重要。" },
    { type: "trous", question: "___价格，我们可以再谈。", indice: "quant à", reponses: ["至于 / 关于"] },
    { type: "ordre", question: "Voilà une voiture qui arrive.", mots: ["前面", "来", "了", "一", "辆", "车。"], reponses: ["前面 来 了 一 辆 车。"] },
    { type: "dictee", audio: "这是我昨天买的鞋。", traduction: "Ce sont les chaussures que j'ai achetées hier.", reponses: ["这是我昨天买的鞋。"] },
  ],
});

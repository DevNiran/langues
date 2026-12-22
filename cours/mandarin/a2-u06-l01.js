Cours.lecon("mandarin", {
  id: "a2-u06-l01",
  titre: "Parler de l'avenir",
  objectifs: ["Annoncer un projet", "Dire que c'est imminent", "Exprimer une probabilité"],
  vocabulaire: [
    { id: "zh.dasuan", en: "打算", rom: "dǎsuàn", fr: "avoir l'intention de / projet", exemple: { en: "你周末打算做什么？", rom: "nǐ zhōumò dǎsuàn zuò shénme?", fr: "Que comptes-tu faire ce week-end ?" } },
    { id: "zh.yao-le", en: "要…了", rom: "yào le", fr: "être sur le point de", exemple: { en: "我们要出发了。", rom: "wǒmen yào chūfā le.", fr: "Nous allons partir." } },
    { id: "zh.jianglai", en: "将来", rom: "jiānglái", fr: "à l'avenir", exemple: { en: "将来我想当翻译。", rom: "jiānglái wǒ xiǎng dāng fānyì.", fr: "À l'avenir, je voudrais être traducteur." } },
    { id: "zh.keneng", en: "可能", rom: "kěnéng", fr: "peut-être", exemple: { en: "他可能不来了。", rom: "tā kěnéng bù lái le.", fr: "Il ne viendra peut-être pas." } },
    { id: "zh.zhunbei", en: "准备", rom: "zhǔnbèi", fr: "se préparer à / préparer", exemple: { en: "我准备明年结婚。", rom: "wǒ zhǔnbèi míngnián jiéhūn.", fr: "Je pense me marier l'an prochain." } },
    { id: "zh.xiwang", en: "希望", rom: "xīwàng", fr: "espérer", exemple: { en: "希望你喜欢。", rom: "xīwàng nǐ xǐhuan.", fr: "J'espère que ça te plaît." } },
  ],
  grammaire: `## Pas de futur, mais des mots
| Mot | Nuance |
|---|---|
| *明天, 明年* | le moment suffit : *我明天去。* |
| *要* | décidé, prévu |
| *会* | probable : *会下雨* |
| *打算, 准备* | intention |
| *想* | envie |
| *快要…了, 就要…了* | imminent |

## Imminent
*电影**就要**开始**了**。* (diànyǐng jiù yào kāishǐ le) — Le film va commencer.
Avec une heure précise, seulement *就要* : *八点**就要**开始了*.

## Peut-être, sûrement
| | |
|---|---|
| *可能* kěnéng | peut-être |
| *也许* yěxǔ | il se peut |
| *应该* yīnggāi | normalement |
| *一定* yídìng | sûrement |

*他**一定会**来。* (tā yídìng huì lái) — Il viendra, c'est sûr.

## Plus tard
*以后* (yǐhòu) après, *后来* (hòulái) par la suite — **seulement** au passé`,
  romanisation: {"打算":"dǎsuàn","准备":"zhǔnbèi","了":"le","希望你喜欢。":"xīwàng nǐ xǐhuan","我希望你喜欢。":"wǒ xīwàng nǐ xǐhuan","可能会下雨。":"kěnéng huì xiàyǔ","可能要下雨。":"kěnéng yào xiàyǔ","可能要下雨了。":"kěnéng yào xiàyǔ le"},
  exercices: [
    { type: "trous", question: "你周末___做什么？", indice: "comptes", reponses: ["打算 / 准备"] },
    { type: "paires", paires: [["打算", "avoir l'intention de / projet"], ["要…了", "être sur le point de"], ["将来", "à l'avenir"], ["可能", "peut-être"], ["准备", "se préparer à / préparer"]] },
    { type: "trous", question: "我们要出发___。", indice: "(imminent)", reponses: ["了"] },
    { type: "ordre", question: "Que comptes-tu faire ce week-end ?", mots: ["你", "周末", "打算", "做什么？"], reponses: ["你 周末 打算 做什么？"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 他一定会来 »", options: ["Il viendra, c'est sûr.", "Il viendra peut-être.", "Il est venu."], reponse: "Il viendra, c'est sûr." },
    { type: "dictee", audio: "我们要出发了。", traduction: "Nous allons partir.", reponses: ["我们要出发了。"] },
    { type: "traduction", sens: "fr-en", question: "J'espère que ça te plaît.", reponses: ["希望你喜欢。 / 我希望你喜欢。"] },
    { type: "ecoute", audio: "将来我想当翻译。", traduction: "À l'avenir, je voudrais être traducteur.", options: ["将来我想当翻译。", "他可能不来了。", "我准备明年结婚。"], reponse: "将来我想当翻译。" },
    { type: "traduction", sens: "fr-en", question: "Il va peut-être pleuvoir.", reponses: ["可能会下雨。 / 可能要下雨。 / 可能要下雨了。"] },
    { type: "ordre", question: "J'espère que ça te plaît.", mots: ["希望", "你", "喜欢。"], reponses: ["希望 你 喜欢。"] },
    { type: "dictee", audio: "我准备明年结婚。", traduction: "Je pense me marier l'an prochain.", reponses: ["我准备明年结婚。"] },
  ],
});

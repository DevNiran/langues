Cours.lecon("mandarin", {
  id: "b1-u09-l01",
  titre: "Texte : perdu à Chengdu",
  objectifs: ["Suivre un récit complet", "Repérer les marques d'aspect", "Raconter à son tour"],
  vocabulaire: [
    { id: "zh.milu", en: "迷路", rom: "mílù", fr: "se perdre", exemple: { en: "第一天我就迷路了。", rom: "dì-yī tiān wǒ jiù mílù le.", fr: "Dès le premier jour, je me suis perdu." } },
    { id: "zh.mei-dian", en: "没电", rom: "méi diàn", fr: "plus de batterie", exemple: { en: "我的手机没电了。", rom: "wǒ de shǒujī méi diàn le.", fr: "Mon téléphone n'a plus de batterie." } },
    { id: "zh.lao-nainai", en: "老奶奶", rom: "lǎo nǎinai", fr: "vieille dame", exemple: { en: "路边坐着一位老奶奶。", rom: "lùbiān zuòzhe yí wèi lǎo nǎinai.", fr: "Une vieille dame était assise au bord de la route." } },
    { id: "zh.xiaozhe-shuo", en: "笑着说", rom: "xiàozhe shuō", fr: "dire en souriant", exemple: { en: "她笑着说：别着急。", rom: "tā xiàozhe shuō: bié zháojí.", fr: "Elle a dit en souriant : ne t'inquiète pas." } },
    { id: "zh.pei", en: "陪", rom: "péi", fr: "accompagner", exemple: { en: "她陪我走到车站。", rom: "tā péi wǒ zǒu dào chēzhàn.", fr: "Elle m'a accompagné jusqu'à la station." } },
    { id: "zh.wang-bu-liao", en: "忘不了", rom: "wàng bu liǎo", fr: "ne pas pouvoir oublier", exemple: { en: "我忘不了那一天。", rom: "wǒ wàng bu liǎo nà yì tiān.", fr: "Je ne peux pas oublier ce jour-là." } },
  ],
  grammaire: `## Le texte
Touchez chaque phrase pour l'écouter. Essayez de comprendre avant de lire la traduction.

*刚到成都的第一天，我就迷路了。* *那天特别热，手机也没电了。*

*我走来走去，走了快两个小时，还是找不到酒店。* *我累得走不动了。*

*这时候，我看见路边坐着一位老奶奶。* *我用不太流利的中文问她地铁站在哪儿。*

*她笑着说：“别着急，先坐一会儿吧。”* *她给我倒了一杯茶，还送给我两个橘子。*

*后来，她陪我一直走到地铁站。* *我想给她钱，她怎么也不要。*

*虽然过了很多年，我还是忘不了那一天。*

## La traduction
Le jour même de mon arrivée à Chengdu, je me suis perdu. Il faisait particulièrement chaud et mon téléphone n'avait plus de batterie. J'ai tourné près de deux heures sans trouver l'hôtel. J'étais si fatigué que je ne pouvais plus avancer. À ce moment-là, j'ai vu une vieille dame assise au bord de la route. Dans un chinois hésitant, je lui ai demandé où était la station de métro. Elle m'a dit en souriant : « Ne t'inquiète pas, assieds-toi d'abord un moment. » Elle m'a servi une tasse de thé et m'a même donné deux mandarines. Ensuite, elle m'a accompagné jusqu'à la station. J'ai voulu lui donner de l'argent, mais elle a refusé absolument. Bien des années ont passé, et je ne peux toujours pas oublier ce jour-là.

## À remarquer
- *走**来**走**去*** (zǒu lái zǒu qù) — aller et venir
- *累**得**走不动* (lèi de zǒu bu dòng) — fatigué au point de ne plus pouvoir marcher
- *路边坐**着**一位…* — il y a, assise au bord de la route, une…
- *怎么**也**不* (zěnme yě bù) — absolument pas, quoi qu'on fasse`,
  romanisation: {"太累了":"tài lèi le","下雨了":"xiàyǔ le","生病了":"shēngbìng le","两个橘子":"liǎng ge júzi","一张地图":"yì zhāng dìtú","一瓶水":"yì píng shuǐ","着":"zhe","我迷路了。":"wǒ mílù le."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "他为什么走不动了？", options: ["太累了", "下雨了", "生病了"], reponse: "太累了" },
    { type: "paires", paires: [["迷路", "se perdre"], ["没电", "plus de batterie"], ["老奶奶", "vieille dame"], ["笑着说", "dire en souriant"], ["陪", "accompagner"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "老奶奶送给他什么？", options: ["两个橘子", "一张地图", "一瓶水"], reponse: "两个橘子" },
    { type: "ordre", question: "Dès le premier jour, je me suis perdu.", mots: ["第一", "天", "我", "就", "迷路", "了。"], reponses: ["第一 天 我 就 迷路 了。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "A-t-elle accepté l'argent ?", options: ["Non, absolument pas.", "Oui, un peu.", "Il ne lui en a pas proposé."], reponse: "Non, absolument pas." },
    { type: "dictee", audio: "我的手机没电了。", traduction: "Mon téléphone n'a plus de batterie.", reponses: ["我的手机没电了。"] },
    { type: "trous", question: "她笑___说：别着急。", indice: "en (souriant)", reponses: ["着"] },
    { type: "ecoute", audio: "路边坐着一位老奶奶。", traduction: "Une vieille dame était assise au bord de la route.", options: ["路边坐着一位老奶奶。", "她笑着说：别着急。", "她陪我走到车站。"], reponse: "路边坐着一位老奶奶。" },
    { type: "traduction", sens: "fr-en", question: "Je me suis perdu.", reponses: ["我迷路了。"] },
    { type: "ordre", question: "Je ne peux pas oublier ce jour-là.", mots: ["我", "忘不了", "那", "一", "天。"], reponses: ["我 忘不了 那 一 天。"] },
    { type: "dictee", audio: "她陪我走到车站。", traduction: "Elle m'a accompagné jusqu'à la station.", reponses: ["她陪我走到车站。"] },
  ],
});

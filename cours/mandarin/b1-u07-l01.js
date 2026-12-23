Cours.lecon("mandarin", {
  id: "b1-u07-l01",
  titre: "越来越, 不如, 比较",
  objectifs: ["Décrire une évolution", "Comparer finement", "Dire « moins bien que »"],
  vocabulaire: [
    { id: "zh.yuelaiyue", en: "越来越", rom: "yuèláiyuè", fr: "de plus en plus", exemple: { en: "天气越来越冷了。", rom: "tiānqì yuèláiyuè lěng le.", fr: "Il fait de plus en plus froid." } },
    { id: "zh.yue-yue", en: "越…越…", rom: "yuè yuè", fr: "plus… plus…", exemple: { en: "中文越学越有意思。", rom: "zhōngwén yuè xué yuè yǒu yìsi.", fr: "Plus on apprend le chinois, plus c'est intéressant." } },
    { id: "zh.yiyang", en: "一样", rom: "yíyàng", fr: "pareil", exemple: { en: "我的手机跟你的一样。", rom: "wǒ de shǒujī gēn nǐ de yíyàng.", fr: "Mon téléphone est le même que le tien." } },
    { id: "zh.buru", en: "不如", rom: "bùrú", fr: "être moins bien que", exemple: { en: "坐车不如走路快。", rom: "zuò chē bùrú zǒulù kuài.", fr: "En voiture, on va moins vite qu'à pied." } },
    { id: "zh.bi-wo-da", en: "比我大", rom: "bǐ wǒ dà", fr: "plus âgé que moi", exemple: { en: "我哥哥比我大三岁。", rom: "wǒ gēge bǐ wǒ dà sān suì.", fr: "Mon grand frère a trois ans de plus que moi." } },
    { id: "zh.chabuduo", en: "差不多", rom: "chàbuduō", fr: "à peu près pareil", exemple: { en: "这两个价格差不多。", rom: "zhè liǎng ge jiàgé chàbuduō.", fr: "Ces deux prix sont à peu près les mêmes." } },
  ],
  grammaire: `## Comparer avec 比
**A 比 B + adjectif + différence**
- *他比我高**一点儿**。* (tā bǐ wǒ gāo yìdiǎnr) — un peu plus grand
- *他比我高**多了**。* (duō le) — bien plus grand
- *他比我高**五厘米**。* (wǔ límǐ) — de cinq centimètres

Jamais *很* dans une phrase avec 比. Pour renforcer : *比我**还**高, 比我**更**高*.

## Moins que
*我**没有**他高。* (wǒ méiyǒu tā gāo) — Je suis moins grand que lui. *A **不如** B* — A ne vaut pas B.

## Pareil
*A **跟** B **一样** (+ adjectif)* : *我跟他一样高。* Différent : *跟…**不**一样*.

## De plus en plus
- *越来越 + adjectif + **了*** : on constate le changement
- *越 A 越 B* : *越快越好* (yuè kuài yuè hǎo) — le plus vite sera le mieux

## Comparer une action
On garde 得 : *他说**得**比我好。* (tā shuō de bǐ wǒ hǎo) — Il parle mieux que moi.`,
  romanisation: {"越来越":"yuèláiyuè","他比我高一点儿。":"tā bǐ wǒ gāo yìdiǎnr.","他比我很高。":"tā bǐ wǒ hěn gāo.","他一点儿比我高。":"tā yìdiǎnr bǐ wǒ gāo.","样":"yàng","我哥哥比我大三岁。":"wǒ gēge bǐ wǒ dà sān suì.","哥哥比我大三岁。":"gēge bǐ wǒ dà sān suì."},
  exercices: [
    { type: "trous", question: "天气___冷了。", indice: "de plus en plus", reponses: ["越来越"] },
    { type: "paires", paires: [["越来越", "de plus en plus"], ["越…越…", "plus… plus…"], ["一样", "pareil"], ["不如", "être moins bien que"], ["比我大", "plus âgé que moi"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il est un peu plus grand que moi. »", options: ["他比我高一点儿。", "他比我很高。", "他一点儿比我高。"], reponse: "他比我高一点儿。" },
    { type: "ordre", question: "Il fait de plus en plus froid.", mots: ["天气", "越来越", "冷", "了。"], reponses: ["天气 越来越 冷 了。"] },
    { type: "trous", question: "我跟他一___高。", indice: "pareil", reponses: ["样"] },
    { type: "dictee", audio: "中文越学越有意思。", traduction: "Plus on apprend le chinois, plus c'est intéressant.", reponses: ["中文越学越有意思。"] },
    { type: "traduction", sens: "fr-en", question: "Mon grand frère a trois ans de plus que moi.", reponses: ["我哥哥比我大三岁。 / 哥哥比我大三岁。"] },
    { type: "ecoute", audio: "我的手机跟你的一样。", traduction: "Mon téléphone est le même que le tien.", options: ["我的手机跟你的一样。", "坐车不如走路快。", "我哥哥比我大三岁。"], reponse: "我的手机跟你的一样。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 越快越好 »", options: ["Le plus vite sera le mieux.", "C'est de plus en plus rapide.", "C'est rapide et bon."], reponse: "Le plus vite sera le mieux." },
    { type: "ordre", question: "Ces deux prix sont à peu près les mêmes.", mots: ["这", "两", "个", "价格", "差不多。"], reponses: ["这 两 个 价格 差不多。"] },
    { type: "dictee", audio: "我哥哥比我大三岁。", traduction: "Mon grand frère a trois ans de plus que moi.", reponses: ["我哥哥比我大三岁。"] },
  ],
});

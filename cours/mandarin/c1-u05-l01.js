Cours.lecon("mandarin", {
  id: "c1-u05-l01",
  titre: "Rédiger un essai",
  objectifs: ["Structurer une argumentation", "Nuancer une thèse", "Choisir le mot écrit"],
  vocabulaire: [
    { id: "zh.zhong-suo-zhou-zhi", en: "众所周知", rom: "zhòng suǒ zhōu zhī", fr: "comme chacun sait", exemple: { en: "众所周知，吸烟有害健康。", rom: "zhòng suǒ zhōu zhī, xīyān yǒuhài jiànkāng.", fr: "Comme chacun sait, fumer nuit à la santé." } },
    { id: "zh.shouxian", en: "首先", rom: "shǒuxiān", fr: "tout d'abord", exemple: { en: "首先，我们来看原因。", rom: "shǒuxiān, wǒmen lái kàn yuányīn.", fr: "Voyons tout d'abord les causes." } },
    { id: "zh.zai-yiding-chengdu-shang", en: "在一定程度上", rom: "zài yídìng chéngdù shang", fr: "dans une certaine mesure", exemple: { en: "这在一定程度上是对的。", rom: "zhè zài yídìng chéngdù shang shì duì de.", fr: "C'est juste dans une certaine mesure." } },
    { id: "zh.zong-er-yan-zhi", en: "总而言之", rom: "zǒng ér yán zhī", fr: "en résumé", exemple: { en: "总而言之，教育是关键。", rom: "zǒng ér yán zhī, jiàoyù shì guānjiàn.", fr: "En résumé, l'éducation est la clé." } },
    { id: "zh.qujue-yu", en: "取决于", rom: "qǔjué yú", fr: "dépendre de", exemple: { en: "结果取决于我们的选择。", rom: "jiéguǒ qǔjué yú wǒmen de xuǎnzé.", fr: "Le résultat dépend de nos choix." } },
    { id: "zh.yingxiang", en: "影响", rom: "yǐngxiǎng", fr: "influence, influencer", exemple: { en: "环境对孩子的影响很大。", rom: "huánjìng duì háizi de yǐngxiǎng hěn dà.", fr: "L'environnement a une grande influence sur les enfants." } },
  ],
  grammaire: `## Le plan
1. **Ouvrir** : *随着…的发展* (suízhe … de fāzhǎn) avec le développement de… ; *近年来* (jìnnián lái) ces dernières années
2. **Développer** : *首先…其次…最后…* (shǒuxiān, qícì, zuìhòu)
3. **Illustrer** : *以…为例* (yǐ … wéi lì) prenons l'exemple de
4. **Concéder** : *诚然…然而…* (chéngrán … rán'ér) certes…, cependant
5. **Conclure** : *综上所述* (zōng shàng suǒ shù) au vu de ce qui précède

## Nuancer
- *未必* (wèibì) — pas forcément : *贵的**未必**好* (guì de wèibì hǎo)
- *难免* (nánmiǎn) — il est difficile d'éviter
- *与其说 A，不如说 B* (yǔqí shuō … bùrú shuō) — c'est moins A que B
- *并非* (bìngfēi) — n'est nullement

## Un mot de deux syllabes à l'écrit
| Oral | Écrit |
|---|---|
| *买* | *购买* (gòumǎi) |
| *帮* | *协助* (xiézhù) |
| *用* | *使用* (shǐyòng) |
| *好处* | *益处* (yìchù) |
| *大家觉得* | *人们普遍认为* (rénmen pǔbiàn rènwéi) |

## Citer
*据统计* (jù tǒngjì) selon les statistiques ; *研究表明* (yánjiū biǎomíng) les études montrent que`,
  romanisation: {"综上所述":"zōng shàng suǒ shù","近年来":"jìnnián lái","首先":"shǒuxiān","于":"yú","购买":"gòumǎi","协助":"xiézhù","益处":"yìchù","总而言之，教育是关键。":"zǒng ér yán zhī, jiàoyù shì guānjiàn.","总之，教育是关键。":"zǒngzhī, jiàoyù shì guānjiàn."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour conclure un essai :", options: ["综上所述", "近年来", "首先"], reponse: "综上所述" },
    { type: "paires", paires: [["众所周知", "comme chacun sait"], ["首先", "tout d'abord"], ["在一定程度上", "dans une certaine mesure"], ["总而言之", "en résumé"], ["取决于", "dépendre de"]] },
    { type: "trous", question: "结果取决___我们的选择。", indice: "de", reponses: ["于"] },
    { type: "ordre", question: "Comme chacun sait, fumer nuit à la santé.", mots: ["众所周知，", "吸烟", "有害", "健康。"], reponses: ["众所周知， 吸烟 有害 健康。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 贵的未必好。 »", options: ["Cher ne veut pas forcément dire bon.", "Le cher est toujours bon.", "Ce n'est ni cher ni bon."], reponse: "Cher ne veut pas forcément dire bon." },
    { type: "dictee", audio: "首先，我们来看原因。", traduction: "Voyons tout d'abord les causes.", reponses: ["首先，我们来看原因。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Version écrite de 买 :", options: ["购买", "协助", "益处"], reponse: "购买" },
    { type: "ecoute", audio: "这在一定程度上是对的。", traduction: "C'est juste dans une certaine mesure.", options: ["这在一定程度上是对的。", "总而言之，教育是关键。", "结果取决于我们的选择。"], reponse: "这在一定程度上是对的。" },
    { type: "traduction", sens: "fr-en", question: "En résumé, l'éducation est la clé.", reponses: ["总而言之，教育是关键。 / 总之，教育是关键。"] },
    { type: "ordre", question: "L'environnement a une grande influence sur les enfants.", mots: ["环境", "对", "孩子", "的", "影响", "很", "大。"], reponses: ["环境 对 孩子 的 影响 很 大。"] },
    { type: "dictee", audio: "结果取决于我们的选择。", traduction: "Le résultat dépend de nos choix.", reponses: ["结果取决于我们的选择。"] },
  ],
});

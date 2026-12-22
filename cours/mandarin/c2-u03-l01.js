Cours.lecon("mandarin", {
  id: "c2-u03-l01",
  titre: "Accents régionaux et notions de cantonais",
  objectifs: ["Situer les langues de Chine", "Reconnaître les accents", "Dire trois mots de cantonais"],
  vocabulaire: [
    { id: "zh.putonghua", en: "普通话", rom: "pǔtōnghuà", fr: "mandarin standard", exemple: { en: "你会说普通话吗？", rom: "nǐ huì shuō pǔtōnghuà ma?", fr: "Parlez-vous mandarin ?" } },
    { id: "zh.fangyan", en: "方言", rom: "fāngyán", fr: "dialecte / parler régional", exemple: { en: "中国的方言非常多。", rom: "Zhōngguó de fāngyán fēicháng duō.", fr: "Les parlers régionaux de Chine sont très nombreux." } },
    { id: "zh.yueyu", en: "粤语", rom: "Yuèyǔ", fr: "cantonais", exemple: { en: "香港人说粤语。", rom: "Xiānggǎng rén shuō Yuèyǔ.", fr: "Les Hongkongais parlent cantonais." } },
    { id: "zh.kouyin", en: "口音", rom: "kǒuyīn", fr: "accent", exemple: { en: "他有四川口音。", rom: "tā yǒu Sìchuān kǒuyīn.", fr: "Il a l'accent du Sichuan." } },
    { id: "zh.shengdiao", en: "声调", rom: "shēngdiào", fr: "ton", exemple: { en: "粤语的声调更多。", rom: "Yuèyǔ de shēngdiào gèng duō.", fr: "Le cantonais a davantage de tons." } },
    { id: "zh.goutong", en: "沟通", rom: "gōutōng", fr: "communiquer", exemple: { en: "我们用普通话沟通。", rom: "wǒmen yòng pǔtōnghuà gōutōng.", fr: "Nous communiquons en mandarin." } },
  ],
  grammaire: `## Des langues plus que des dialectes
| Groupe | Où |
|---|---|
| *官话* mandarin | Nord, Sud-Ouest : environ 70 % de la population |
| *吴语* wu | Shanghai, Suzhou |
| *粤语* cantonais | Canton, Hong Kong |
| *闽语* min | Fujian, Taïwan |
| *客家话* hakka | Sud, dispersé |

Un Pékinois ne comprend **pas** le cantonais parlé. L'écriture les relie.

## Trois accents en mandarin
| Pékin | Sichuan | Sud |
|---|---|---|
| beaucoup de *儿* | tons différents, l / n confondus | zh → z, sh → s |

## Cantonais : premiers pas
| Écrit | Jyutping | Sens |
|---|---|---|
| *你好* | nei5 hou2 | bonjour |
| *唔該* | m4 goi1 | merci (service), s'il vous plaît |
| *多謝* | do1 ze6 | merci (cadeau) |
| *我係…* | ngo5 hai6 | je suis |
| *幾多錢？* | gei2 do1 cin2 | combien ? |

**Six** tons (neuf si l'on compte les syllabes en -p, -t, -k). *唔* = *不*, *係* = *是*, *佢* = *他*.

## Les emprunts passés par le cantonais
*dim sum* (*點心*), *typhon*, *kumquat* (*金橘*)`,
  romanisation: {"是":"shì","不":"bù","他":"tā","口音":"kǒuyīn","你会说普通话吗？":"nǐ huì shuō pǔtōnghuà ma","您会说普通话吗？":"nín huì shuō pǔtōnghuà ma"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« merci » pour un service, en cantonais", options: ["唔該", "再见", "对不起"], reponse: "唔該" },
    { type: "paires", paires: [["普通话", "mandarin standard"], ["方言", "dialecte / parler régional"], ["粤语", "cantonais"], ["口音", "accent"], ["声调", "ton"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Langue de Hong Kong", options: ["le cantonais", "le hakka", "le wu"], reponse: "le cantonais" },
    { type: "ordre", question: "Parlez-vous mandarin ?", mots: ["你", "会说", "普通话吗？"], reponses: ["你 会说 普通话吗？"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "係 en cantonais =", options: ["是", "不", "他"], reponse: "是" },
    { type: "dictee", audio: "中国的方言非常多。", traduction: "Les parlers régionaux de Chine sont très nombreux.", reponses: ["中国的方言非常多。"] },
    { type: "trous", question: "他有四川___。", indice: "accent", reponses: ["口音"] },
    { type: "ecoute", audio: "香港人说粤语。", traduction: "Les Hongkongais parlent cantonais.", options: ["香港人说粤语。", "他有四川口音。", "粤语的声调更多。"], reponse: "香港人说粤语。" },
    { type: "traduction", sens: "fr-en", question: "Parlez-vous mandarin ?", reponses: ["你会说普通话吗？ / 您会说普通话吗？"] },
    { type: "ordre", question: "Nous communiquons en mandarin.", mots: ["我们", "用", "普通话", "沟通。"], reponses: ["我们 用 普通话 沟通。"] },
    { type: "dictee", audio: "粤语的声调更多。", traduction: "Le cantonais a davantage de tons.", reponses: ["粤语的声调更多。"] },
  ],
});

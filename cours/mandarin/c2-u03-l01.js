Cours.lecon("mandarin", {
  id: "c2-u03-l01",
  titre: "Langues et accents de Chine",
  objectifs: ["Situer les langues de Chine", "Reconnaître les accents en mandarin", "Parler de son accent"],
  vocabulaire: [
    { id: "zh.putonghua", en: "普通话", rom: "pǔtōnghuà", fr: "mandarin standard", exemple: { en: "你会说普通话吗？", rom: "nǐ huì shuō pǔtōnghuà ma?", fr: "Parlez-vous mandarin ?" } },
    { id: "zh.fangyan", en: "方言", rom: "fāngyán", fr: "dialecte / parler régional", exemple: { en: "中国的方言非常多。", rom: "Zhōngguó de fāngyán fēicháng duō.", fr: "Les parlers régionaux de Chine sont très nombreux." } },
    { id: "zh.kouyin", en: "口音", rom: "kǒuyīn", fr: "accent", exemple: { en: "他有四川口音。", rom: "tā yǒu Sìchuān kǒuyīn.", fr: "Il a l'accent du Sichuan." } },
    { id: "zh.goutong", en: "沟通", rom: "gōutōng", fr: "communiquer", exemple: { en: "我们用普通话沟通。", rom: "wǒmen yòng pǔtōnghuà gōutōng.", fr: "Nous communiquons en mandarin." } },
    { id: "zh.biaozhun", en: "标准", rom: "biāozhǔn", fr: "standard / correct", exemple: { en: "她的发音很标准。", rom: "tā de fāyīn hěn biāozhǔn.", fr: "Sa prononciation est très correcte." } },
    { id: "zh.nanfang", en: "南方", rom: "nánfāng", fr: "le Sud", exemple: { en: "南方的方言更难懂。", rom: "nánfāng de fāngyán gèng nán dǒng.", fr: "Les parlers du Sud sont plus difficiles à comprendre." } },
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

## Deviner d'où l'on vient
- *您是哪里人？* (nín shì nǎlǐ rén) — D'où êtes-vous ?
- *听你的口音，像是南方人。* (tīng nǐ de kǒuyīn, xiàng shì nánfāng rén) — À votre accent, on dirait que vous êtes du Sud.

## Et le vôtre ?
Un léger accent ne gêne personne. Ce qui brouille le sens, ce sont surtout les **tons** et la confusion entre consonnes **avec** et **sans** souffle.`,
  romanisation: {"吴语":"Wúyǔ","粤语":"Yuèyǔ","客家话":"Kèjiāhuà","口音":"kǒuyīn","你会说普通话吗？":"nǐ huì shuō pǔtōnghuà ma?","您会说普通话吗？":"nín huì shuō pǔtōnghuà ma?"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Langue parlée à Shanghai", options: ["吴语", "粤语", "客家话"], reponse: "吴语" },
    { type: "paires", paires: [["普通话", "mandarin standard"], ["方言", "dialecte / parler régional"], ["口音", "accent"], ["沟通", "communiquer"], ["标准", "standard / correct"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Beaucoup de « 儿 » : l'accent de", options: ["Pékin", "Canton", "Chengdu"], reponse: "Pékin" },
    { type: "ordre", question: "Parlez-vous mandarin ?", mots: ["你", "会", "说", "普通话", "吗？"], reponses: ["你 会 说 普通话 吗？"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Au Sud, « sh » devient souvent", options: ["s", "r", "x"], reponse: "s" },
    { type: "dictee", audio: "中国的方言非常多。", traduction: "Les parlers régionaux de Chine sont très nombreux.", reponses: ["中国的方言非常多。"] },
    { type: "trous", question: "他有四川___。", indice: "accent", reponses: ["口音"] },
    { type: "ecoute", audio: "他有四川口音。", traduction: "Il a l'accent du Sichuan.", options: ["他有四川口音。", "我们用普通话沟通。", "她的发音很标准。"], reponse: "他有四川口音。" },
    { type: "traduction", sens: "fr-en", question: "Parlez-vous mandarin ?", reponses: ["你会说普通话吗？ / 您会说普通话吗？"] },
    { type: "ordre", question: "Les parlers du Sud sont plus difficiles à comprendre.", mots: ["南方", "的", "方言", "更", "难", "懂。"], reponses: ["南方 的 方言 更 难 懂。"] },
    { type: "dictee", audio: "她的发音很标准。", traduction: "Sa prononciation est très correcte.", reponses: ["她的发音很标准。"] },
  ],
});

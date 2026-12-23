Cours.lecon("mandarin", {
  id: "a2-u08-l01",
  titre: "的 : à qui, lequel",
  objectifs: ["Dire à qui est un objet", "Dire « le mien, le rouge »", "Savoir quand 的 disparaît"],
  vocabulaire: [
    { id: "zh.de-a2-u08-l01", en: "的", rom: "de", fr: "(possession, description)", exemple: { en: "这是我的手机。", rom: "zhè shì wǒ de shǒujī.", fr: "C'est mon téléphone." } },
    { id: "zh.wo-de", en: "我的", rom: "wǒ de", fr: "le mien / à moi", exemple: { en: "红色的包是我的。", rom: "hóngsè de bāo shì wǒ de.", fr: "Le sac rouge est à moi." } },
    { id: "zh.shei-de", en: "谁的", rom: "shéi de", fr: "à qui", exemple: { en: "这把伞是谁的？", rom: "zhè bǎ sǎn shì shéi de?", fr: "À qui est ce parapluie ?" } },
    { id: "zh.ziji-de", en: "自己的", rom: "zìjǐ de", fr: "à soi / son propre", exemple: { en: "他有自己的公司。", rom: "tā yǒu zìjǐ de gōngsī.", fr: "Il a sa propre entreprise." } },
    { id: "zh.xin-de", en: "新的", rom: "xīn de", fr: "le neuf / un neuf", exemple: { en: "我想买一个新的。", rom: "wǒ xiǎng mǎi yí ge xīn de.", fr: "Je voudrais en acheter un neuf." } },
    { id: "zh.bieren-de", en: "别人的", rom: "biérén de", fr: "à quelqu'un d'autre", exemple: { en: "这是别人的东西。", rom: "zhè shì biérén de dōngxi.", fr: "Ce sont les affaires de quelqu'un d'autre." } },
  ],
  grammaire: `## Ce qui précise vient avant
L'ordre est l'inverse du français : *老师**的**书* (lǎoshī de shū) — le livre **du** professeur.
| Précision | 的 | Nom |
|---|---|---|
| *我* | *的* | *书* |
| *很贵* | *的* | *车* |

## Mon, ton, son
| Français | Chinois |
|---|---|
| mon / le mien | *我的* |
| ton / le tien | *你的* |
| son / le sien | *他的 / 她的* |
| notre / le nôtre | *我们的* |

## Le nom peut tomber
*这是**我的**。* (zhè shì wǒ de) — C'est le mien. *我要**红的**。* (wǒ yào hóng de) — Je veux le rouge.

## Sans 的
- famille et proches : *我妈妈* (wǒ māma), *我朋友* (wǒ péngyou)
- pays et langue : *中国人* (Zhōngguó rén), *法国菜* (Fǎguó cài)
- adjectif d'une syllabe, courant : *好朋友* (hǎo péngyou), *新车* (xīn chē)`,
  romanisation: {"的":"de","谁的":"shéi de","我妈妈":"wǒ māma","妈妈我":"māma wǒ","妈妈的我":"māma de wǒ","老师的书":"lǎoshī de shū","书的老师":"shū de lǎoshī","书老师":"shū lǎoshī","红色的包是我的。":"hóngsè de bāo shì wǒ de.","红的包是我的。":"hóng de bāo shì wǒ de."},
  exercices: [
    { type: "trous", question: "这是我___手机。", indice: "(possession)", reponses: ["的"] },
    { type: "paires", paires: [["的", "(possession, description)"], ["我的", "le mien / à moi"], ["谁的", "à qui"], ["自己的", "à soi / son propre"], ["新的", "le neuf / un neuf"]] },
    { type: "trous", question: "这把伞是___？", indice: "à qui", reponses: ["谁的"] },
    { type: "ordre", question: "C'est mon téléphone.", mots: ["这", "是", "我", "的", "手机。"], reponses: ["这 是 我 的 手机。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ma mère », au plus naturel", options: ["我妈妈", "妈妈我", "妈妈的我"], reponse: "我妈妈" },
    { type: "dictee", audio: "红色的包是我的。", traduction: "Le sac rouge est à moi.", reponses: ["红色的包是我的。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« le livre du professeur »", options: ["老师的书", "书的老师", "书老师"], reponse: "老师的书" },
    { type: "ecoute", audio: "这把伞是谁的？", traduction: "À qui est ce parapluie ?", options: ["这把伞是谁的？", "他有自己的公司。", "我想买一个新的。"], reponse: "这把伞是谁的？" },
    { type: "traduction", sens: "fr-en", question: "Le sac rouge est à moi.", reponses: ["红色的包是我的。 / 红的包是我的。"] },
    { type: "ordre", question: "Ce sont les affaires de quelqu'un d'autre.", mots: ["这", "是", "别人", "的", "东西。"], reponses: ["这 是 别人 的 东西。"] },
    { type: "dictee", audio: "我想买一个新的。", traduction: "Je voudrais en acheter un neuf.", reponses: ["我想买一个新的。"] },
  ],
});

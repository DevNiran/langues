Cours.lecon("mandarin", {
  id: "a1-u06-l01",
  titre: "在 : se trouver",
  objectifs: ["Dire où se trouve quelqu'un", "Dire où l'on fait quelque chose", "Situer un objet"],
  vocabulaire: [
    { id: "zh.zai", en: "在", rom: "zài", fr: "se trouver / à", exemple: { en: "我在家。", rom: "wǒ zài jiā.", fr: "Je suis à la maison." } },
    { id: "zh.nar", en: "哪儿", rom: "nǎr", fr: "où", note: "Au Sud : 哪里 (nǎlǐ).", exemple: { en: "洗手间在哪儿？", rom: "xǐshǒujiān zài nǎr?", fr: "Où sont les toilettes ?" } },
    { id: "zh.shangmian", en: "上面", rom: "shàngmiàn", fr: "dessus", exemple: { en: "书在桌子上面。", rom: "shū zài zhuōzi shàngmiàn.", fr: "Le livre est sur la table." } },
    { id: "zh.limian", en: "里面", rom: "lǐmiàn", fr: "dedans", exemple: { en: "手机在包里面。", rom: "shǒujī zài bāo lǐmiàn.", fr: "Le téléphone est dans le sac." } },
    { id: "zh.pangbian", en: "旁边", rom: "pángbiān", fr: "à côté", exemple: { en: "银行在饭店旁边。", rom: "yínháng zài fàndiàn pángbiān.", fr: "La banque est à côté du restaurant." } },
    { id: "zh.gongzuo", en: "工作", rom: "gōngzuò", fr: "travailler / travail", exemple: { en: "他在北京工作。", rom: "tā zài Běijīng gōngzuò.", fr: "Il travaille à Pékin." } },
  ],
  grammaire: `## 在 = se trouver
**qui + 在 + lieu** : *他**在**学校。* (tā zài xuéxiào). Pas de *是* !

Négatif : *他**不在**。* — Il n'est pas là.

## Faire quelque chose quelque part
**qui + 在 lieu + verbe** : le lieu vient **avant** l'action.
| Chinois | Français |
|---|---|
| *我**在家**吃饭* | je mange **à la maison** |

## Situer
objet + 在 + repère + **position**
| | |
|---|---|
| *上(面)* shàng | dessus |
| *下(面)* xià | dessous |
| *里(面)* lǐ | dedans |
| *外(面)* wài | dehors |
| *前(面)* qián | devant |
| *后(面)* hòu | derrière |
| *旁边* | à côté |

## 在 ou 有 ?
- *书**在**桌子上。* — **Le** livre est sur la table.
- *桌子上**有**一本书。* — Il y a **un** livre sur la table.`,
  romanisation: {"在":"zài","我在家吃饭。":"wǒ zài jiā chī fàn","我吃饭在家。":"wǒ chī fàn zài jiā","在家我饭吃。":"zài jiā wǒ fàn chī","上面":"shàngmiàn","上":"shàng","上边":"shàngbian","洗手间在哪儿？":"xǐshǒujiān zài nǎr","洗手间在哪里？":"xǐshǒujiān zài nǎlǐ","厕所在哪儿？":"cèsuǒ zài nǎr","卫生间在哪儿？":"wèishēngjiān zài nǎr","他不在。":"tā bú zài","他没是。":"tā méi shì","他不有。":"tā bù yǒu"},
  exercices: [
    { type: "trous", question: "我___家。", indice: "suis (lieu)", reponses: ["在"] },
    { type: "paires", paires: [["在", "se trouver / à"], ["哪儿", "où"], ["上面", "dessus"], ["里面", "dedans"], ["旁边", "à côté"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je mange à la maison. »", options: ["我在家吃饭。", "我吃饭在家。", "在家我饭吃。"], reponse: "我在家吃饭。" },
    { type: "ordre", question: "Où sont les toilettes ?", mots: ["洗手间", "在", "哪儿？"], reponses: ["洗手间 在 哪儿？"] },
    { type: "trous", question: "书在桌子___。", indice: "dessus", reponses: ["上面 / 上 / 上边"] },
    { type: "dictee", audio: "书在桌子上面。", traduction: "Le livre est sur la table.", reponses: ["书在桌子上面。"] },
    { type: "traduction", sens: "fr-en", question: "Où sont les toilettes ?", reponses: ["洗手间在哪儿？ / 洗手间在哪里？ / 厕所在哪儿？ / 卫生间在哪儿？"] },
    { type: "ecoute", audio: "手机在包里面。", traduction: "Le téléphone est dans le sac.", options: ["手机在包里面。", "银行在饭店旁边。", "他在北京工作。"], reponse: "手机在包里面。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il n'est pas là. »", options: ["他不在。", "他没是。", "他不有。"], reponse: "他不在。" },
    { type: "ordre", question: "Il travaille à Pékin.", mots: ["他", "在", "北京", "工作。"], reponses: ["他 在 北京 工作。"] },
    { type: "dictee", audio: "银行在饭店旁边。", traduction: "La banque est à côté du restaurant.", reponses: ["银行在饭店旁边。"] },
  ],
});

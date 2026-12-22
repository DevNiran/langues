Cours.lecon("mandarin", {
  id: "a1-u04-l01",
  titre: "De 1 à 100",
  objectifs: ["Compter jusqu'à 10", "Compter jusqu'à 100", "Donner un numéro"],
  vocabulaire: [
    { id: "zh.yi", en: "一", rom: "yī", fr: "un", exemple: { en: "一、二、三，开始！", rom: "yī, èr, sān, kāishǐ!", fr: "Un, deux, trois, partez !" } },
    { id: "zh.si", en: "四", rom: "sì", fr: "quatre", exemple: { en: "四个人在等你。", rom: "sì ge rén zài děng nǐ.", fr: "Quatre personnes t'attendent." } },
    { id: "zh.qi", en: "七", rom: "qī", fr: "sept", exemple: { en: "我七点起床。", rom: "wǒ qī diǎn qǐchuáng.", fr: "Je me lève à sept heures." } },
    { id: "zh.shi-a1-u04-l01", en: "十", rom: "shí", fr: "dix", exemple: { en: "我有十本书。", rom: "wǒ yǒu shí běn shū.", fr: "J'ai dix livres." } },
    { id: "zh.bai", en: "百", rom: "bǎi", fr: "cent", exemple: { en: "一百块太贵了。", rom: "yì bǎi kuài tài guì le.", fr: "Cent yuans, c'est trop cher." } },
    { id: "zh.haoma", en: "号码", rom: "hàomǎ", fr: "numéro", exemple: { en: "你的电话号码是多少？", rom: "nǐ de diànhuà hàomǎ shì duōshao?", fr: "Quel est ton numéro de téléphone ?" } },
  ],
  grammaire: `## De 0 à 10
| | | |
|---|---|---|
| 0 *零* líng | 1 *一* yī | 2 *二* èr |
| 3 *三* sān | 4 *四* sì | 5 *五* wǔ |
| 6 *六* liù | 7 *七* qī | 8 *八* bā |
| 9 *九* jiǔ | 10 *十* shí | |

## Après 10 : du pur calcul
| | |
|---|---|
| 11 | *十一* (dix-un) |
| 20 | *二十* (deux-dix) |
| 35 | *三十五* |
| 99 | *九十九* |
| 100 | *一百* |

## Attention à l'oreille
*四* **sì** (4) et *十* **shí** (10) : l'un siffle, l'autre chuinte.

## Porte-bonheur, porte-malheur
*八* (8) évoque la fortune (*发* fā). *四* (4) sonne comme *死* (sǐ, mourir) : certains immeubles n'ont pas de 4e étage.

Au téléphone, 1 se dit souvent **yāo**.`,
  romanisation: {"二十":"èrshí","十二":"shí'èr","二百":"èrbǎi","十四":"shísì","四十":"sìshí","十十":"shíshí","三十五":"sānshíwǔ","九十九":"jiǔshíjiǔ","八":"bā","四":"sì","三":"sān"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "20", options: ["二十", "十二", "二百"], reponse: "二十" },
    { type: "paires", paires: [["一", "un"], ["四", "quatre"], ["七", "sept"], ["十", "dix"], ["百", "cent"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "14", options: ["十四", "四十", "十十"], reponse: "十四" },
    { type: "ordre", question: "Un, deux, trois, partez !", mots: ["一、", "二、", "三，", "开始！"], reponses: ["一、 二、 三， 开始！"] },
    { type: "traduction", sens: "fr-en", question: "35", reponses: ["三十五"] },
    { type: "dictee", audio: "四个人在等你。", traduction: "Quatre personnes t'attendent.", reponses: ["四个人在等你。"] },
    { type: "traduction", sens: "fr-en", question: "99", reponses: ["九十九"] },
    { type: "ecoute", audio: "我七点起床。", traduction: "Je me lève à sept heures.", options: ["我七点起床。", "一百块太贵了。", "你的电话号码是多少？"], reponse: "我七点起床。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le chiffre porte-bonheur", options: ["八", "四", "三"], reponse: "八" },
    { type: "ordre", question: "Quel est ton numéro de téléphone ?", mots: ["你的", "电话", "号码", "是多少？"], reponses: ["你的 电话 号码 是多少？"] },
    { type: "dictee", audio: "一百块太贵了。", traduction: "Cent yuans, c'est trop cher.", reponses: ["一百块太贵了。"] },
  ],
});

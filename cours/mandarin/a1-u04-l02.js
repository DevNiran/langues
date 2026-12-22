Cours.lecon("mandarin", {
  id: "a1-u04-l02",
  titre: "L'âge et l'argent",
  objectifs: ["Demander et dire l'âge", "Demander un prix", "Lire un prix"],
  vocabulaire: [
    { id: "zh.sui", en: "岁", rom: "suì", fr: "an(s) (âge)", note: "Sans 是 !", exemple: { en: "我二十五岁。", rom: "wǒ èrshíwǔ suì.", fr: "J'ai vingt-cinq ans." } },
    { id: "zh.duo-da", en: "多大", rom: "duō dà", fr: "quel âge", exemple: { en: "你今年多大？", rom: "nǐ jīnnián duō dà?", fr: "Quel âge as-tu ?" } },
    { id: "zh.duoshao-qian", en: "多少钱", rom: "duōshao qián", fr: "combien (prix)", exemple: { en: "这个多少钱？", rom: "zhège duōshao qián?", fr: "Combien coûte ceci ?" } },
    { id: "zh.kuai", en: "块", rom: "kuài", fr: "yuan (oral)", note: "À l'écrit : 元 (yuán).", exemple: { en: "一共三十块。", rom: "yígòng sānshí kuài.", fr: "Ça fait trente yuans en tout." } },
    { id: "zh.qian", en: "钱", rom: "qián", fr: "argent", exemple: { en: "我没有钱。", rom: "wǒ méiyǒu qián.", fr: "Je n'ai pas d'argent." } },
    { id: "zh.qian-a1-u04-l02", en: "千", rom: "qiān", fr: "mille", exemple: { en: "这个手机两千块。", rom: "zhège shǒujī liǎng qiān kuài.", fr: "Ce téléphone coûte deux mille yuans." } },
  ],
  grammaire: `## Trois façons de demander l'âge
| À qui | Question |
|---|---|
| un enfant | *你几岁？* (nǐ jǐ suì) |
| un adulte | *你多大？* (nǐ duō dà) |
| une personne âgée | *您多大年纪？* (nín duō dà niánjì) |

## L'argent
| Oral | Écrit | Valeur |
|---|---|---|
| *块* kuài | *元* yuán | 1 yuan |
| *毛* máo | *角* jiǎo | 0,1 yuan |

*五块五* (wǔ kuài wǔ) = 5,50 yuans

## 二 ou 两 ?
Devant un classificateur ou un nom : ***两** (liǎng)* : *两块, 两个人*. Pour compter et dans les dizaines : ***二*** : *二十, 十二*.

## Dix mille : 万
10 000 = *一万* (yí wàn), 100 000 = *十万*.`,
  romanisation: {"大":"dà","两个人":"liǎng ge rén","二个人":"èr ge rén","两人个":"liǎng rén ge","你几岁？":"nǐ jǐ suì","您多大年纪？":"nín duō dà niánjì","多少钱？":"duōshao qián","这个多少钱？":"zhège duōshao qián","这多少钱？":"zhè duōshao qián","我二十岁。":"wǒ èrshí suì","我今年二十岁。":"wǒ jīnnián èrshí suì"},
  exercices: [
    { type: "trous", question: "我二十岁。你多___？", indice: "(quel âge)", reponses: ["大"] },
    { type: "paires", paires: [["岁", "an(s) (âge)"], ["多大", "quel âge"], ["多少钱", "combien (prix)"], ["块", "yuan (oral)"], ["钱", "argent"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« deux personnes »", options: ["两个人", "二个人", "两人个"], reponse: "两个人" },
    { type: "ordre", question: "J'ai vingt-cinq ans.", mots: ["我", "二十五", "岁。"], reponses: ["我 二十五 岁。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À un petit enfant :", options: ["你几岁？", "您多大年纪？", "多少钱？"], reponse: "你几岁？" },
    { type: "dictee", audio: "你今年多大？", traduction: "Quel âge as-tu ?", reponses: ["你今年多大？"] },
    { type: "traduction", sens: "fr-en", question: "Combien coûte ceci ?", reponses: ["这个多少钱？ / 多少钱？ / 这多少钱？"] },
    { type: "ecoute", audio: "一共三十块。", traduction: "Ça fait trente yuans en tout.", options: ["一共三十块。", "我没有钱。", "这个手机两千块。"], reponse: "一共三十块。" },
    { type: "traduction", sens: "fr-en", question: "J'ai vingt ans.", reponses: ["我二十岁。 / 我20岁 / 我今年二十岁。"] },
    { type: "ordre", question: "Ce téléphone coûte deux mille yuans.", mots: ["这个", "手机", "两千", "块。"], reponses: ["这个 手机 两千 块。"] },
    { type: "dictee", audio: "我没有钱。", traduction: "Je n'ai pas d'argent.", reponses: ["我没有钱。"] },
  ],
});

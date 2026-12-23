Cours.lecon("mandarin", {
  id: "a1-u04-l04",
  titre: "L'argent et les prix",
  objectifs: ["Demander un prix", "Lire un prix", "Choisir 二 ou 两"],
  vocabulaire: [
    { id: "zh.duoshao-qian", en: "多少钱", rom: "duōshao qián", fr: "combien (prix)", exemple: { en: "这个多少钱？", rom: "zhège duōshao qián?", fr: "Combien coûte ceci ?" } },
    { id: "zh.kuai", en: "块", rom: "kuài", fr: "yuan (oral)", note: "À l'écrit : 元 (yuán).", exemple: { en: "一共三十块。", rom: "yígòng sānshí kuài.", fr: "Ça fait trente yuans en tout." } },
    { id: "zh.qian", en: "钱", rom: "qián", fr: "argent", exemple: { en: "我没有钱。", rom: "wǒ méiyǒu qián.", fr: "Je n'ai pas d'argent." } },
    { id: "zh.qian-a1-u04-l02", en: "千", rom: "qiān", fr: "mille", exemple: { en: "这个手机两千块。", rom: "zhège shǒujī liǎng qiān kuài.", fr: "Ce téléphone coûte deux mille yuans." } },
    { id: "zh.wan", en: "万", rom: "wàn", fr: "dix mille", exemple: { en: "这辆车十万块。", rom: "zhè liàng chē shí wàn kuài.", fr: "Cette voiture coûte cent mille yuans." } },
    { id: "zh.liang", en: "两", rom: "liǎng", fr: "deux (devant un classificateur)", exemple: { en: "我要两个。", rom: "wǒ yào liǎng ge.", fr: "J'en voudrais deux." } },
  ],
  grammaire: `## L'argent
| Oral | Écrit | Valeur |
|---|---|---|
| *块* kuài | *元* yuán | 1 yuan |
| *毛* máo | *角* jiǎo | 0,1 yuan |

*五块五* (wǔ kuài wǔ) = 5,50 yuans

## 二 ou 两 ?
| Mot | Emploi | Exemple |
|---|---|---|
| ***两** liǎng* | devant un classificateur, *千*, *万* | *两块, 两个人, 两千* |
| ***二** èr* | compter, dizaines, numéros | *二十, 十二, 二号* |

## Le chinois compte par dix mille
| | |
|---|---|
| 1 000 | *一千* (yì qiān) |
| 10 000 | *一万* (yí wàn) |
| 100 000 | *十万* (shí wàn) = 10 × 10 000 |
| 1 000 000 | *一百万* (yì bǎi wàn) |

## Le zéro au milieu se dit
105 = *一百**零**五* (yì bǎi líng wǔ) ; 150 = *一百五(十)*.`,
  romanisation: {"两个人":"liǎng ge rén","二个人":"èr ge rén","两人个":"liǎng rén ge","十万":"shí wàn","一百千":"yì bǎi qiān","一万":"yí wàn","一百零五":"yì bǎi líng wǔ","一百五":"yì bǎi wǔ","一五":"yī wǔ","块":"kuài","元":"yuán","这个多少钱？":"zhège duōshao qián?","多少钱？":"duōshao qián?","这多少钱？":"zhè duōshao qián?"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« deux personnes »", options: ["两个人", "二个人", "两人个"], reponse: "两个人" },
    { type: "paires", paires: [["多少钱", "combien (prix)"], ["块", "yuan (oral)"], ["钱", "argent"], ["千", "mille"], ["万", "dix mille"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "100 000", options: ["十万", "一百千", "一万"], reponse: "十万" },
    { type: "ordre", question: "Combien coûte ceci ?", mots: ["这个", "多少", "钱？"], reponses: ["这个 多少 钱？"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "105", options: ["一百零五", "一百五", "一五"], reponse: "一百零五" },
    { type: "dictee", audio: "一共三十块。", traduction: "Ça fait trente yuans en tout.", reponses: ["一共三十块。"] },
    { type: "trous", question: "一共三十___。", indice: "yuans (oral)", reponses: ["块 / 元"] },
    { type: "ecoute", audio: "我没有钱。", traduction: "Je n'ai pas d'argent.", options: ["我没有钱。", "这个手机两千块。", "这辆车十万块。"], reponse: "我没有钱。" },
    { type: "traduction", sens: "fr-en", question: "Combien coûte ceci ?", reponses: ["这个多少钱？ / 多少钱？ / 这多少钱？"] },
    { type: "ordre", question: "J'en voudrais deux.", mots: ["我", "要", "两", "个。"], reponses: ["我 要 两 个。"] },
    { type: "dictee", audio: "这辆车十万块。", traduction: "Cette voiture coûte cent mille yuans.", reponses: ["这辆车十万块。"] },
  ],
});

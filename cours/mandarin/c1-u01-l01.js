Cours.lecon("mandarin", {
  id: "c1-u01-l01",
  titre: "Vers 3 500 caractères",
  objectifs: ["Lire vite sans tout connaître", "Reconnaître les caractères à plusieurs lectures", "Travailler par familles"],
  vocabulaire: [
    { id: "zh.yuedu", en: "阅读", rom: "yuèdú", fr: "lecture / lire", exemple: { en: "每天阅读半个小时。", rom: "měi tiān yuèdú bàn ge xiǎoshí.", fr: "Lis une demi-heure par jour." } },
    { id: "zh.baozhi", en: "报纸", rom: "bàozhǐ", fr: "journal", exemple: { en: "我能看懂报纸了。", rom: "wǒ néng kàn dǒng bàozhǐ le.", fr: "J'arrive maintenant à lire le journal." } },
    { id: "zh.shengci", en: "生词", rom: "shēngcí", fr: "mot nouveau", exemple: { en: "先猜一猜生词的意思。", rom: "xiān cāi yi cāi shēngcí de yìsi.", fr: "Devine d'abord le sens des mots nouveaux." } },
    { id: "zh.duoyinzi", en: "多音字", rom: "duōyīnzì", fr: "caractère à plusieurs lectures", exemple: { en: "「行」是一个多音字。", rom: "\"xíng\" shì yí ge duōyīnzì.", fr: "行 est un caractère à plusieurs lectures." } },
    { id: "zh.yinhang", en: "银行", rom: "yínháng", fr: "banque", exemple: { en: "我在银行排队。", rom: "wǒ zài yínháng páiduì.", fr: "Je fais la queue à la banque." } },
    { id: "zh.chang", en: "长", rom: "cháng / zhǎng", fr: "long (cháng) / grandir, chef (zhǎng)", exemple: { en: "校长的头发很长。", rom: "xiàozhǎng de tóufa hěn cháng.", fr: "Le directeur de l'école a les cheveux longs." } },
  ],
  grammaire: `## Combien en faut-il ?
| Caractères | On reconnaît environ |
|---|---|
| 1 000 | 90 % d'un texte courant |
| 2 500 | 98 % |
| 3 500 | plus de 99 % |

Mais 90 % des **caractères** ne font pas 90 % du **sens** : ce sont les **mots** qu'il faut apprendre.

## Une famille à la fois : 青 qīng
*清* clair (eau), *情* sentiment (cœur), *请* inviter (parole), *晴* dégagé (soleil), *睛* prunelle (œil)

## Les caractères à deux lectures
| | Lecture 1 | Lecture 2 |
|---|---|---|
| *行* | xíng : aller, *行！* | háng : *银行* |
| *长* | cháng : long | zhǎng : *校长* |
| *乐* | lè : *快乐* | yuè : *音乐* musique |
| *重* | zhòng : lourd | chóng : *重新* à nouveau |
| *觉* | jué : *觉得* | jiào : *睡觉* |

## Lire vite
1. repérer *的, 了, 在, 是* : ils découpent la phrase
2. trouver le **verbe principal**
3. noms propres : souvent des caractères au sens incohérent`,
  romanisation: {"生词":"shēngcí","我能看懂报纸。":"wǒ néng kàn dǒng bàozhǐ","我能看懂报纸了。":"wǒ néng kàn dǒng bàozhǐ le","我看得懂报纸。":"wǒ kàn de dǒng bàozhǐ"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 银行 » se lit", options: ["yínháng", "yínxíng", "yínhàng"], reponse: "yínháng" },
    { type: "paires", paires: [["阅读", "lecture / lire"], ["报纸", "journal"], ["生词", "mot nouveau"], ["多音字", "caractère à plusieurs lectures"], ["银行", "banque"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 音乐 » se lit", options: ["yīnyuè", "yīnlè", "yīnyào"], reponse: "yīnyuè" },
    { type: "ordre", question: "Lis une demi-heure par jour.", mots: ["每天", "阅读", "半个", "小时。"], reponses: ["每天 阅读 半个 小时。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 校长 » se lit", options: ["xiàozhǎng", "xiàocháng", "xuézhǎng"], reponse: "xiàozhǎng" },
    { type: "dictee", audio: "我能看懂报纸了。", traduction: "J'arrive maintenant à lire le journal.", reponses: ["我能看懂报纸了。"] },
    { type: "trous", question: "先猜一猜___的意思。", indice: "mots nouveaux", reponses: ["生词"] },
    { type: "ecoute", audio: "先猜一猜生词的意思。", traduction: "Devine d'abord le sens des mots nouveaux.", options: ["先猜一猜生词的意思。", "「行」是一个多音字。", "我在银行排队。"], reponse: "先猜一猜生词的意思。" },
    { type: "traduction", sens: "fr-en", question: "J'arrive à lire le journal.", reponses: ["我能看懂报纸。 / 我能看懂报纸了。 / 我看得懂报纸。"] },
    { type: "ordre", question: "Le directeur de l'école a les cheveux longs.", mots: ["校长的", "头发", "很长。"], reponses: ["校长的 头发 很长。"] },
    { type: "dictee", audio: "我在银行排队。", traduction: "Je fais la queue à la banque.", reponses: ["我在银行排队。"] },
  ],
});

Cours.lecon("mandarin", {
  id: "a1-u12-l02",
  titre: "Demander son chemin",
  objectifs: ["Demander son chemin", "Comprendre les directions", "Remercier et vérifier"],
  vocabulaire: [
    { id: "zh.zenme-zou", en: "怎么走", rom: "zěnme zǒu", fr: "comment y aller", exemple: { en: "请问，去地铁站怎么走？", rom: "qǐngwèn, qù dìtiězhàn zěnme zǒu?", fr: "Excusez-moi, comment aller à la station de métro ?" } },
    { id: "zh.yizhi", en: "一直", rom: "yìzhí", fr: "tout droit", exemple: { en: "一直往前走。", rom: "yìzhí wǎng qián zǒu.", fr: "Allez tout droit." } },
    { id: "zh.zuo-a1-u12-l02", en: "左", rom: "zuǒ", fr: "gauche", exemple: { en: "在路口往左拐。", rom: "zài lùkǒu wǎng zuǒ guǎi.", fr: "Tournez à gauche au carrefour." } },
    { id: "zh.you-a1-u12-l02", en: "右", rom: "yòu", fr: "droite", exemple: { en: "银行在右边。", rom: "yínháng zài yòubian.", fr: "La banque est à droite." } },
    { id: "zh.yuan", en: "远", rom: "yuǎn", fr: "loin", exemple: { en: "不远，走路五分钟。", rom: "bù yuǎn, zǒulù wǔ fēnzhōng.", fr: "Ce n'est pas loin, cinq minutes à pied." } },
    { id: "zh.milu", en: "迷路", rom: "mílù", fr: "se perdre", exemple: { en: "对不起，我迷路了。", rom: "duìbuqǐ, wǒ mílù le.", fr: "Excusez-moi, je me suis perdu." } },
  ],
  grammaire: `## La question
*请问，去 + lieu + **怎么走**？* ou *lieu + **在哪儿**？*

## Les réponses
| Chinois | Français |
|---|---|
| *一直走* (yìzhí zǒu) | tout droit |
| *往左拐* (wǎng zuǒ guǎi) | tournez à gauche |
| *往右拐* (wǎng yòu guǎi) | tournez à droite |
| *过马路* (guò mǎlù) | traversez la rue |
| *在对面* (zài duìmiàn) | en face |
| *红绿灯* (hónglǜdēng) | feu tricolore |

## Vers : 往
***往** + direction + verbe* : *往前走* (vers l'avant)

## Les points cardinaux, très employés à Pékin
*东* dōng est, *南* nán sud, *西* xī ouest, *北* běi nord — *北京* : capitale du **Nord**, *南京* : du **Sud**

## Vérifier
- *是这儿吗？* (shì zhèr ma) — C'est ici ?
- *请再说一遍。* (qǐng zài shuō yí biàn) — Répétez, s'il vous plaît.
- *慢一点儿。* (màn yìdiǎnr) — Plus lentement.`,
  romanisation: {"左":"zuǒ","请问，银行在哪儿？":"qǐngwèn, yínháng zài nǎr","请问，银行在哪里？":"qǐngwèn, yínháng zài nǎlǐ","请问银行怎么走？":"qǐngwèn yínháng zěnme zǒu","请问，去银行怎么走？":"qǐngwèn, qù yínháng zěnme zǒu","我迷路了。":"wǒ mílù le"},
  exercices: [
    { type: "trous", question: "往___拐", indice: "gauche", reponses: ["左"] },
    { type: "paires", paires: [["怎么走", "comment y aller"], ["一直", "tout droit"], ["左", "gauche"], ["右", "droite"], ["远", "loin"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 一直往前走 »", options: ["allez tout droit", "tournez à droite", "revenez"], reponse: "allez tout droit" },
    { type: "ordre", question: "Excusez-moi, comment aller à la station de métro ?", mots: ["请问，", "去", "地铁站", "怎么走？"], reponses: ["请问， 去 地铁站 怎么走？"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 北 »", options: ["nord", "sud", "est"], reponse: "nord" },
    { type: "dictee", audio: "一直往前走。", traduction: "Allez tout droit.", reponses: ["一直往前走。"] },
    { type: "traduction", sens: "fr-en", question: "Excusez-moi, où est la banque ?", reponses: ["请问，银行在哪儿？ / 请问，银行在哪里？ / 请问银行怎么走？ / 请问，去银行怎么走？"] },
    { type: "ecoute", audio: "在路口往左拐。", traduction: "Tournez à gauche au carrefour.", options: ["在路口往左拐。", "银行在右边。", "不远，走路五分钟。"], reponse: "在路口往左拐。" },
    { type: "traduction", sens: "fr-en", question: "Je me suis perdu.", reponses: ["我迷路了。"] },
    { type: "ordre", question: "Excusez-moi, je me suis perdu.", mots: ["对不起，", "我", "迷路了。"], reponses: ["对不起， 我 迷路了。"] },
    { type: "dictee", audio: "不远，走路五分钟。", traduction: "Ce n'est pas loin, cinq minutes à pied.", reponses: ["不远，走路五分钟。"] },
  ],
});

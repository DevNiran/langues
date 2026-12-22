Cours.lecon("mandarin", {
  id: "a2-u07-l01",
  titre: "En voyage",
  objectifs: ["Réserver et arriver à l'hôtel", "Acheter un billet de train", "Régler un petit problème"],
  vocabulaire: [
    { id: "zh.yuding", en: "预订", rom: "yùdìng", fr: "réserver", exemple: { en: "我预订了一个房间。", rom: "wǒ yùdìng le yí ge fángjiān.", fr: "J'ai réservé une chambre." } },
    { id: "zh.huzhao", en: "护照", rom: "hùzhào", fr: "passeport", exemple: { en: "请给我您的护照。", rom: "qǐng gěi wǒ nín de hùzhào.", fr: "Votre passeport, s'il vous plaît." } },
    { id: "zh.tui-fang", en: "退房", rom: "tuì fáng", fr: "libérer la chambre", exemple: { en: "几点退房？", rom: "jǐ diǎn tuì fáng?", fr: "À quelle heure faut-il libérer la chambre ?" } },
    { id: "zh.xingli", en: "行李", rom: "xíngli", fr: "bagages", exemple: { en: "我可以寄存行李吗？", rom: "wǒ kěyǐ jìcún xíngli ma?", fr: "Puis-je laisser mes bagages en consigne ?" } },
    { id: "zh.huan-qian", en: "换钱", rom: "huàn qián", fr: "changer de l'argent", exemple: { en: "哪儿可以换钱？", rom: "nǎr kěyǐ huàn qián?", fr: "Où peut-on changer de l'argent ?" } },
    { id: "zh.huai-le", en: "坏了", rom: "huài le", fr: "en panne", exemple: { en: "房间的空调坏了。", rom: "fángjiān de kōngtiáo huài le.", fr: "La climatisation de la chambre est en panne." } },
  ],
  grammaire: `## À l'hôtel
| Chinois | Français |
|---|---|
| *我有预订。* (wǒ yǒu yùdìng) | J'ai une réservation. |
| *双人间 / 单人间* (shuāngrénjiān / dānrénjiān) | chambre double / simple |
| *包括早餐吗？* (bāokuò zǎocān ma) | Le petit-déjeuner est compris ? |
| *Wi-Fi密码是多少？* (mìmǎ shì duōshao) | Le mot de passe du wifi ? |

## À la gare
- *一张去西安的高铁票。* (yì zhāng qù Xī'ān de gāotiě piào) — Un billet de TGV pour Xi'an.
- *单程 / 往返* (dānchéng / wǎngfǎn) — aller simple / aller-retour
- *二等座* (èr děng zuò) — seconde classe
- *在哪个站台？* (zài nǎge zhàntái) — Quel quai ?

Le **passeport** sert de billet : gardez-le sur vous.

## Problèmes
*…坏了* en panne, *…丢了* (diū le) perdu : *我的钱包丢了。* (wǒ de qiánbāo diū le) — J'ai perdu mon portefeuille.

Police : **110**.`,
  romanisation: {"预订":"yùdìng","订":"dìng","坏":"huài","我的钱包丢了。":"wǒ de qiánbāo diū le","我丢了钱包。":"wǒ diū le qiánbāo","哪儿可以换钱？":"nǎr kěyǐ huàn qián","哪里可以换钱？":"nǎlǐ kěyǐ huàn qián","在哪儿可以换钱？":"zài nǎr kěyǐ huàn qián"},
  exercices: [
    { type: "trous", question: "我___了一个房间。", indice: "ai réservé", reponses: ["预订 / 订"] },
    { type: "paires", paires: [["预订", "réserver"], ["护照", "passeport"], ["退房", "libérer la chambre"], ["行李", "bagages"], ["换钱", "changer de l'argent"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 往返 »", options: ["aller-retour", "aller simple", "en retard"], reponse: "aller-retour" },
    { type: "ordre", question: "J'ai réservé une chambre.", mots: ["我", "预订了", "一个", "房间。"], reponses: ["我 预订了 一个 房间。"] },
    { type: "trous", question: "空调___了。", indice: "en panne", reponses: ["坏"] },
    { type: "dictee", audio: "请给我您的护照。", traduction: "Votre passeport, s'il vous plaît.", reponses: ["请给我您的护照。"] },
    { type: "traduction", sens: "fr-en", question: "J'ai perdu mon portefeuille.", reponses: ["我的钱包丢了。 / 我丢了钱包。"] },
    { type: "ecoute", audio: "我可以寄存行李吗？", traduction: "Puis-je laisser mes bagages en consigne ?", options: ["我可以寄存行李吗？", "哪儿可以换钱？", "房间的空调坏了。"], reponse: "我可以寄存行李吗？" },
    { type: "traduction", sens: "fr-en", question: "Où peut-on changer de l'argent ?", reponses: ["哪儿可以换钱？ / 哪里可以换钱？ / 在哪儿可以换钱？"] },
    { type: "ordre", question: "La climatisation de la chambre est en panne.", mots: ["房间的", "空调", "坏了。"], reponses: ["房间的 空调 坏了。"] },
    { type: "dictee", audio: "哪儿可以换钱？", traduction: "Où peut-on changer de l'argent ?", reponses: ["哪儿可以换钱？"] },
  ],
});

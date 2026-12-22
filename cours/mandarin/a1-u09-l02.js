Cours.lecon("mandarin", {
  id: "a1-u09-l02",
  titre: "Au marché",
  objectifs: ["Demander un prix", "Négocier", "Choisir et payer"],
  vocabulaire: [
    { id: "zh.tai-gui-le", en: "太贵了", rom: "tài guì le", fr: "c'est trop cher", exemple: { en: "太贵了，便宜一点儿吧。", rom: "tài guì le, piányi yìdiǎnr ba.", fr: "C'est trop cher, baissez un peu." } },
    { id: "zh.pianyi", en: "便宜", rom: "piányi", fr: "bon marché", exemple: { en: "这里的水果很便宜。", rom: "zhèlǐ de shuǐguǒ hěn piányi.", fr: "Les fruits d'ici sont bon marché." } },
    { id: "zh.jin", en: "斤", rom: "jīn", fr: "livre (500 g)", exemple: { en: "苹果多少钱一斤？", rom: "píngguǒ duōshao qián yì jīn?", fr: "C'est combien la livre de pommes ?" } },
    { id: "zh.mai", en: "买", rom: "mǎi", fr: "acheter", note: "Vendre : 卖 (mài), seul le ton change !", exemple: { en: "我想买一件衣服。", rom: "wǒ xiǎng mǎi yí jiàn yīfu.", fr: "Je voudrais acheter un vêtement." } },
    { id: "zh.shi-a1-u09-l02", en: "试", rom: "shì", fr: "essayer", exemple: { en: "我可以试一下吗？", rom: "wǒ kěyǐ shì yíxià ma?", fr: "Puis-je essayer ?" } },
    { id: "zh.weixin", en: "微信", rom: "Wēixìn", fr: "WeChat", exemple: { en: "可以用微信支付吗？", rom: "kěyǐ yòng Wēixìn zhīfù ma?", fr: "Puis-je payer avec WeChat ?" } },
  ],
  grammaire: `## Négocier en quatre temps
1. *多少钱？* (duōshao qián) — Combien ?
2. *太贵了！* (tài guì le) — Trop cher !
3. *便宜一点儿吧。* (piányi yìdiǎnr ba) — Un petit effort.
4. *五十块，行吗？* (wǔshí kuài, xíng ma) — Cinquante, ça va ?

Au marché seulement, pas en magasin.

## Trop… : 太…了
*太大**了*** trop grand, *太好**了*** super !

## Prix par unité
**prix + unité** : *三块钱一斤* (sān kuài qián yì jīn) — 3 yuans la livre. Un *斤* = **500 g**, un *公斤* (gōngjīn) = 1 kg.

## Tailles et couleurs
*大号* dàhào grand, *中号* zhōnghào moyen, *小号* xiǎohào petit ; *红* hóng rouge, *黑* hēi noir, *白* bái blanc, *蓝* lán bleu + *色* (sè)

## Payer
Presque tout se règle avec *微信* ou *支付宝* (Zhīfùbǎo, Alipay) : *扫码* (sǎo mǎ), scanner un code.`,
  romanisation: {"太":"tài","买":"mǎi","卖":"mài","妹":"mèi","太贵了。":"tài guì le","我可以试一下吗？":"wǒ kěyǐ shì yíxià ma","可以试一下吗？":"kěyǐ shì yíxià ma","我可以试试吗？":"wǒ kěyǐ shìshi ma","可以试试吗？":"kěyǐ shìshi ma"},
  exercices: [
    { type: "trous", question: "___贵了！", indice: "trop", reponses: ["太"] },
    { type: "paires", paires: [["太贵了", "c'est trop cher"], ["便宜", "bon marché"], ["斤", "livre (500 g)"], ["买", "acheter"], ["试", "essayer"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« acheter »", options: ["买", "卖", "妹"], reponse: "买" },
    { type: "ordre", question: "C'est trop cher, baissez un peu.", mots: ["太贵了，", "便宜", "一点儿吧。"], reponses: ["太贵了， 便宜 一点儿吧。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "un « 斤 »", options: ["500 grammes", "1 kilo", "100 grammes"], reponse: "500 grammes" },
    { type: "dictee", audio: "这里的水果很便宜。", traduction: "Les fruits d'ici sont bon marché.", reponses: ["这里的水果很便宜。"] },
    { type: "traduction", sens: "fr-en", question: "C'est trop cher.", reponses: ["太贵了。"] },
    { type: "ecoute", audio: "苹果多少钱一斤？", traduction: "C'est combien la livre de pommes ?", options: ["苹果多少钱一斤？", "我想买一件衣服。", "我可以试一下吗？"], reponse: "苹果多少钱一斤？" },
    { type: "traduction", sens: "fr-en", question: "Puis-je essayer ?", reponses: ["我可以试一下吗？ / 可以试一下吗？ / 我可以试试吗？ / 可以试试吗？"] },
    { type: "ordre", question: "Puis-je payer avec WeChat ?", mots: ["可以用", "微信", "支付吗？"], reponses: ["可以用 微信 支付吗？"] },
    { type: "dictee", audio: "我可以试一下吗？", traduction: "Puis-je essayer ?", reponses: ["我可以试一下吗？"] },
  ],
});

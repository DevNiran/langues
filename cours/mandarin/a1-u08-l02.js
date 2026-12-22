Cours.lecon("mandarin", {
  id: "a1-u08-l02",
  titre: "会, 能, 可以",
  objectifs: ["Dire ce qu'on sait faire", "Dire ce qu'on peut faire", "Demander la permission"],
  vocabulaire: [
    { id: "zh.hui", en: "会", rom: "huì", fr: "savoir faire (appris)", exemple: { en: "你会游泳吗？", rom: "nǐ huì yóuyǒng ma?", fr: "Sais-tu nager ?" } },
    { id: "zh.neng", en: "能", rom: "néng", fr: "pouvoir (être en mesure)", exemple: { en: "你能帮我吗？", rom: "nǐ néng bāng wǒ ma?", fr: "Peux-tu m'aider ?" } },
    { id: "zh.keyi", en: "可以", rom: "kěyǐ", fr: "pouvoir (permission)", exemple: { en: "我可以进来吗？", rom: "wǒ kěyǐ jìnlái ma?", fr: "Puis-je entrer ?" } },
    { id: "zh.kaiche", en: "开车", rom: "kāichē", fr: "conduire", exemple: { en: "他不会开车。", rom: "tā bú huì kāichē.", fr: "Il ne sait pas conduire." } },
    { id: "zh.bangmang", en: "帮忙", rom: "bāngmáng", fr: "donner un coup de main", exemple: { en: "谢谢你的帮忙。", rom: "xièxie nǐ de bāngmáng.", fr: "Merci de ton aide." } },
    { id: "zh.paizhao", en: "拍照", rom: "pāizhào", fr: "prendre une photo", exemple: { en: "这里可以拍照吗？", rom: "zhèlǐ kěyǐ pāizhào ma?", fr: "Peut-on prendre des photos ici ?" } },
  ],
  grammaire: `## Trois « pouvoir »
| Mot | Idée | Exemple |
|---|---|---|
| *会* | je l'ai **appris** | *我**会**说中文* |
| *能* | j'en suis **capable** là, maintenant | *我今天不**能**来* |
| *可以* | j'ai la **permission** | *这儿**可以**抽烟吗？* |

*能* et *可以* se remplacent souvent.

## La différence en une phrase
*我**会**开车，但是今天喝酒了，不**能**开。* (wǒ huì kāichē, dànshì jīntiān hē jiǔ le, bù néng kāi) — Je **sais** conduire, mais j'ai bu : je ne **peux** pas.

## 会 : aussi le futur probable
*明天**会**下雨。* (míngtiān huì xiàyǔ) — Il va pleuvoir demain.

## Répondre
*会 / 不会 ; 能 / 不能 ; 可以 / 不可以*. « C'est interdit » : *不行* (bù xíng).`,
  romanisation: {"会":"huì","可以":"kěyǐ","能":"néng","不能开车":"bù néng kāichē","不会开车":"bú huì kāichē","不想开车":"bù xiǎng kāichē","你能帮我吗？":"nǐ néng bāng wǒ ma","你可以帮我吗？":"nǐ kěyǐ bāng wǒ ma","你能不能帮我？":"nǐ néng bu néng bāng wǒ"},
  exercices: [
    { type: "trous", question: "你___游泳吗？(appris)", indice: "sais", reponses: ["会"] },
    { type: "paires", paires: [["会", "savoir faire (appris)"], ["能", "pouvoir (être en mesure)"], ["可以", "pouvoir (permission)"], ["开车", "conduire"], ["帮忙", "donner un coup de main"]] },
    { type: "trous", question: "我___进来吗？(permission)", indice: "puis", reponses: ["可以 / 能"] },
    { type: "ordre", question: "Sais-tu nager ?", mots: ["你", "会", "游泳吗？"], reponses: ["你 会 游泳吗？"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "J'ai bu, je ne peux pas conduire :", options: ["不能开车", "不会开车", "不想开车"], reponse: "不能开车" },
    { type: "dictee", audio: "你能帮我吗？", traduction: "Peux-tu m'aider ?", reponses: ["你能帮我吗？"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 明天会下雨 »", options: ["Il va pleuvoir demain.", "Il a plu hier.", "Il sait pleuvoir."], reponse: "Il va pleuvoir demain." },
    { type: "ecoute", audio: "我可以进来吗？", traduction: "Puis-je entrer ?", options: ["我可以进来吗？", "他不会开车。", "谢谢你的帮忙。"], reponse: "我可以进来吗？" },
    { type: "traduction", sens: "fr-en", question: "Peux-tu m'aider ?", reponses: ["你能帮我吗？ / 你可以帮我吗？ / 你能不能帮我？"] },
    { type: "ordre", question: "Peut-on prendre des photos ici ?", mots: ["这里", "可以", "拍照吗？"], reponses: ["这里 可以 拍照吗？"] },
    { type: "dictee", audio: "谢谢你的帮忙。", traduction: "Merci de ton aide.", reponses: ["谢谢你的帮忙。"] },
  ],
});

Cours.lecon("mandarin", {
  id: "a2-u09-l05",
  titre: "喂 : au téléphone et par message",
  objectifs: ["Commencer un appel", "Demander quelqu'un", "Laisser un message"],
  vocabulaire: [
    { id: "zh.wei-a2-u09-l05", en: "喂", rom: "wéi", fr: "allô", exemple: { en: "喂，请问王先生在吗？", rom: "wéi, qǐngwèn Wáng xiānsheng zài ma?", fr: "Allô, monsieur Wang est-il là ?" } },
    { id: "zh.da-dianhua", en: "打电话", rom: "dǎ diànhuà", fr: "téléphoner", exemple: { en: "我晚上给你打电话。", rom: "wǒ wǎnshang gěi nǐ dǎ diànhuà.", fr: "Je te téléphonerai ce soir." } },
    { id: "zh.jie-dianhua", en: "接电话", rom: "jiē diànhuà", fr: "décrocher", exemple: { en: "他怎么不接电话？", rom: "tā zěnme bù jiē diànhuà?", fr: "Pourquoi ne décroche-t-il pas ?" } },
    { id: "zh.haoma", en: "号码", rom: "hàomǎ", fr: "numéro", exemple: { en: "你的电话号码是多少？", rom: "nǐ de diànhuà hàomǎ shì duōshao?", fr: "Quel est ton numéro de téléphone ?" } },
    { id: "zh.fa-weixin", en: "发微信", rom: "fā wēixìn", fr: "envoyer un message WeChat", exemple: { en: "到了给我发微信。", rom: "dào le gěi wǒ fā wēixìn.", fr: "Envoie-moi un WeChat quand tu arrives." } },
    { id: "zh.ting-bu-qingchu", en: "听不清楚", rom: "tīng bu qīngchu", fr: "entendre mal", exemple: { en: "对不起，我听不清楚。", rom: "duìbuqǐ, wǒ tīng bu qīngchu.", fr: "Pardon, je n'entends pas bien." } },
  ],
  grammaire: `## 喂 : le ton change
Au téléphone, on dit **wéi** (2e ton), comme une question. *喂* (wèi) sert à interpeller, c'est brusque.

## Un appel, étape par étape
| Étape | Phrase |
|---|---|
| répondre | *喂，你好。* |
| demander quelqu'un | *请问，…在吗？* |
| qui appelle ? | *您是哪位？* nín shì nǎ wèi |
| faire patienter | *请稍等。* qǐng shāo děng |
| finir | *那先这样，拜拜。* nà xiān zhèyàng, báibái |

## Le numéro
Chiffre par chiffre. **1** se dit ***yāo***, pas *yī* : 110 = *yāo yāo líng*.

## Problèmes
- *占线* (zhànxiàn) — c'est occupé
- *打错了* (dǎ cuò le) — faux numéro
- *没电了* (méi diàn le) — plus de batterie

## WeChat pour tout
*加个微信吧。* (jiā ge wēixìn ba) — On s'ajoute sur WeChat ? C'est l'échange de numéro d'aujourd'hui.`,
  romanisation: {"接":"jiē","你的电话号码是多少？":"nǐ de diànhuà hàomǎ shì duōshao?","你的手机号码是多少？":"nǐ de shǒujī hàomǎ shì duōshao?","你的电话是多少？":"nǐ de diànhuà shì duōshao?"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Au téléphone, 喂 se lit", options: ["wéi", "wèi", "wěi"], reponse: "wéi" },
    { type: "paires", paires: [["喂", "allô"], ["打电话", "téléphoner"], ["接电话", "décrocher"], ["号码", "numéro"], ["发微信", "envoyer un message WeChat"]] },
    { type: "trous", question: "他怎么不___电话？", indice: "décroche", reponses: ["接"] },
    { type: "ordre", question: "Allô, monsieur Wang est-il là ?", mots: ["喂，", "请问", "王", "先生", "在", "吗？"], reponses: ["喂， 请问 王 先生 在 吗？"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Dans un numéro, 1 se dit", options: ["yāo", "yī", "yí"], reponse: "yāo" },
    { type: "dictee", audio: "我晚上给你打电话。", traduction: "Je te téléphonerai ce soir.", reponses: ["我晚上给你打电话。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 打错了 »", options: ["faux numéro", "c'est occupé", "plus de batterie"], reponse: "faux numéro" },
    { type: "ecoute", audio: "他怎么不接电话？", traduction: "Pourquoi ne décroche-t-il pas ?", options: ["他怎么不接电话？", "你的电话号码是多少？", "到了给我发微信。"], reponse: "他怎么不接电话？" },
    { type: "traduction", sens: "fr-en", question: "Quel est ton numéro de téléphone ?", reponses: ["你的电话号码是多少？ / 你的手机号码是多少？ / 你的电话是多少？"] },
    { type: "ordre", question: "Pardon, je n'entends pas bien.", mots: ["对不起，", "我", "听", "不", "清楚。"], reponses: ["对不起， 我 听 不 清楚。"] },
    { type: "dictee", audio: "到了给我发微信。", traduction: "Envoie-moi un WeChat quand tu arrives.", reponses: ["到了给我发微信。"] },
  ],
});

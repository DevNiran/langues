Cours.lecon("mandarin", {
  id: "b1-u04-l01",
  titre: "啊, 吧, 嘛 : les particules de ton",
  objectifs: ["Adoucir une phrase", "Exprimer une supposition", "Souligner une évidence"],
  vocabulaire: [
    { id: "zh.ba-b1-u04-l01", en: "吧", rom: "ba", fr: "(suggestion, supposition)", exemple: { en: "你是法国人吧？", rom: "nǐ shì Fǎguórén ba?", fr: "Tu es français, je suppose ?" } },
    { id: "zh.a", en: "啊", rom: "a", fr: "(exclamation, chaleur)", exemple: { en: "好啊，一起去！", rom: "hǎo a, yìqǐ qù!", fr: "D'accord, allons-y ensemble !" } },
    { id: "zh.ma-b1-u04-l01", en: "嘛", rom: "ma", fr: "(c'est évident)", exemple: { en: "别急嘛，慢慢来。", rom: "bié jí ma, mànmàn lái.", fr: "Allons, ne t'énerve pas, prends ton temps." } },
    { id: "zh.ya", en: "呀", rom: "ya", fr: "(exclamation après voyelle)", exemple: { en: "你怎么不说呀？", rom: "nǐ zěnme bù shuō ya?", fr: "Mais pourquoi tu ne le dis pas ?" } },
    { id: "zh.la-b1-u04-l01", en: "啦", rom: "la", fr: "(了 + 啊)", exemple: { en: "我回来啦！", rom: "wǒ huílái la!", fr: "Je suis rentré !" } },
    { id: "zh.eryi", en: "而已", rom: "éryǐ", fr: "rien de plus / c'est tout", exemple: { en: "我只是开玩笑而已。", rom: "wǒ zhǐshì kāi wánxiào éryǐ.", fr: "Je plaisantais, c'est tout." } },
  ],
  grammaire: `## Un son final, une attitude
| | Attitude | Exemple |
|---|---|---|
| *吧* | et si… ; je suppose | *走**吧**。 / 你累了**吧**？* |
| *啊* | chaleur, surprise | *真漂亮**啊**！* |
| *嘛* | voyons, c'est évident | *他是孩子**嘛**。* |
| *呢* | et… ? ; en cours ; curiosité | *你在做什么**呢**？* |
| *啦* | annonce joyeuse | *下班**啦**！* |

## Une phrase, quatre tons
- *好。* — Bien. (sec)
- *好**吧**。* — Bon, d'accord… (résigné)
- *好**啊**！* — Avec plaisir !
- *好**嘛**！* — Allez, dis oui !

## 吗 ou 吧 ?
*你是学生**吗**？* : je ne sais pas. *你是学生**吧**？* : je le devine.

## 啊 change de son
Après a, e, i, o, ü : *呀* (ya) ; après n : *哪* (na) ; après u, ao : *哇* (wa).`,
  romanisation: {"吧":"ba","你累了吧？":"nǐ lèi le ba","你累了吗？":"nǐ lèi le ma","你累嘛。":"nǐ lèi ma","我回来啦！":"wǒ huílái la","我回来了！":"wǒ huílái le"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 好吧。 »", options: ["Bon, d'accord…", "Avec grand plaisir !", "C'est bien ?"], reponse: "Bon, d'accord…" },
    { type: "paires", paires: [["吧", "(suggestion, supposition)"], ["啊", "(exclamation, chaleur)"], ["嘛", "(c'est évident)"], ["呀", "(exclamation après voyelle)"], ["啦", "(了 + 啊)"]] },
    { type: "trous", question: "走___！", indice: "allons (y)", reponses: ["吧"] },
    { type: "ordre", question: "D'accord, allons-y ensemble !", mots: ["好啊，", "一起", "去！"], reponses: ["好啊， 一起 去！"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous devinez que quelqu'un est fatigué :", options: ["你累了吧？", "你累了吗？", "你累嘛。"], reponse: "你累了吧？" },
    { type: "dictee", audio: "你怎么不说呀？", traduction: "Mais pourquoi tu ne le dis pas ?", reponses: ["你怎么不说呀？"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 他是孩子嘛 »", options: ["c'est un enfant, voyons", "est-ce un enfant ?", "ce n'est pas un enfant"], reponse: "c'est un enfant, voyons" },
    { type: "ecoute", audio: "我只是开玩笑而已。", traduction: "Je plaisantais, c'est tout.", options: ["我只是开玩笑而已。", "你是法国人吧？", "别急嘛，慢慢来。"], reponse: "我只是开玩笑而已。" },
    { type: "traduction", sens: "fr-en", question: "Je suis rentré !", reponses: ["我回来啦！ / 我回来了！"] },
    { type: "ordre", question: "Allons, ne t'énerve pas, prends ton temps.", mots: ["别急嘛，", "慢慢来。"], reponses: ["别急嘛， 慢慢来。"] },
    { type: "dictee", audio: "你是法国人吧？", traduction: "Tu es français, je suppose ?", reponses: ["你是法国人吧？"] },
  ],
});

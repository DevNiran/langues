Cours.lecon("mandarin", {
  id: "c2-u04-l01",
  titre: "666, 哈哈, 呵呵",
  objectifs: ["Lire les messages et commentaires", "Saisir les jeux d'homophones", "Sentir l'ironie"],
  vocabulaire: [
    { id: "zh.haha", en: "哈哈", rom: "hāhā", fr: "ha ha", exemple: { en: "哈哈，太好笑了！", rom: "hāhā, tài hǎoxiào le!", fr: "Ha ha, trop drôle !" } },
    { id: "zh.hehe", en: "呵呵", rom: "hēhē", fr: "hé hé (froid, ironique)", exemple: { en: "他只回了一句呵呵。", rom: "tā zhǐ huí le yí jù hēhē.", fr: "Il n'a répondu qu'un « hé hé » glacial." } },
    { id: "zh.lihai", en: "厉害", rom: "lìhai", fr: "trop fort", exemple: { en: "你真厉害！", rom: "nǐ zhēn lìhai!", fr: "Tu es vraiment trop fort !" } },
    { id: "zh.dianzan-c2-u04-l01", en: "点赞", rom: "diǎnzàn", fr: "mettre un j'aime", exemple: { en: "给你的照片点赞。", rom: "gěi nǐ de zhàopiàn diǎnzàn.", fr: "Je mets un j'aime à ta photo." } },
    { id: "zh.chi-gua", en: "吃瓜", rom: "chī guā", fr: "regarder le spectacle (manger de la pastèque)", exemple: { en: "我只是来吃瓜的。", rom: "wǒ zhǐshì lái chī guā de.", fr: "Moi, je suis juste là pour regarder." } },
    { id: "zh.tangping", en: "躺平", rom: "tǎngpíng", fr: "baisser les bras, refuser la course", exemple: { en: "很多年轻人想躺平。", rom: "hěn duō niánqīngrén xiǎng tǎngpíng.", fr: "Beaucoup de jeunes veulent lever le pied." } },
  ],
  grammaire: `## Les chiffres parlent
| Écrit | On entend | Sens |
|---|---|---|
| *666* | liù liù liù (溜) | trop fort |
| *88* | bā bā (拜拜) | bye bye |
| *520* | wǔ èr líng (我爱你) | je t'aime |
| *995* | jiǔ jiǔ wǔ (救救我) | au secours |

## Les homophones
- *杯具* (bēijù, vaisselle) pour *悲剧* tragédie
- *神马* (shénmǎ, cheval divin) pour *什么* quoi
- *酱紫* (jiàngzǐ) pour *这样子* comme ça

Le Nouvel An en est plein : on accroche *福* (fú) à l'envers, car *倒* (dào, renversé) sonne comme *到* arrivé ; on mange du poisson, car *鱼* sonne comme *余* surplus.

## L'ironie
- *呵呵* : entre jeunes, froid ou méprisant ; préférez *哈哈*.
- *你可真行啊！* (nǐ kě zhēn xíng a) — bravo, vraiment… (reproche)
- *您哪位？* (nín nǎ wèi) à un ami — tu es qui, toi, déjà ?
- *想得美！* (xiǎng de měi) — tu peux toujours rêver !

## Prudence
Le sourire simple 🙂 passe souvent pour ironique chez les jeunes. Et au travail, on écrit *收到* (shōudào), « bien reçu », pas *OK*.`,
  romanisation: {"呵呵":"hēhē","哈哈":"hāhā","嘻嘻":"xīxī","瓜":"guā","你真厉害！":"nǐ zhēn lìhai!","你太厉害了！":"nǐ tài lìhai le!"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 88 » à la fin d'une conversation :", options: ["au revoir", "deux fois huit", "bonne chance"], reponse: "au revoir" },
    { type: "paires", paires: [["哈哈", "ha ha"], ["呵呵", "hé hé (froid, ironique)"], ["厉害", "trop fort"], ["点赞", "mettre un j'aime"], ["吃瓜", "regarder le spectacle (manger de la pastèque)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 想得美！ »", options: ["Tu peux toujours rêver !", "Quelle belle idée !", "Tu es beau !"], reponse: "Tu peux toujours rêver !" },
    { type: "ordre", question: "Ha ha, trop drôle !", mots: ["哈哈，", "太", "好笑", "了！"], reponses: ["哈哈， 太 好笑 了！"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le plus froid :", options: ["呵呵", "哈哈", "嘻嘻"], reponse: "呵呵" },
    { type: "dictee", audio: "他只回了一句呵呵。", traduction: "Il n'a répondu qu'un « hé hé » glacial.", reponses: ["他只回了一句呵呵。"] },
    { type: "trous", question: "我只是来吃___的。", indice: "pastèque", reponses: ["瓜"] },
    { type: "ecoute", audio: "你真厉害！", traduction: "Tu es vraiment trop fort !", options: ["你真厉害！", "给你的照片点赞。", "我只是来吃瓜的。"], reponse: "你真厉害！" },
    { type: "traduction", sens: "fr-en", question: "Tu es vraiment trop fort !", reponses: ["你真厉害！ / 你太厉害了！"] },
    { type: "ordre", question: "Beaucoup de jeunes veulent lever le pied.", mots: ["很多", "年轻人", "想", "躺平。"], reponses: ["很多 年轻人 想 躺平。"] },
    { type: "dictee", audio: "我只是来吃瓜的。", traduction: "Moi, je suis juste là pour regarder.", reponses: ["我只是来吃瓜的。"] },
  ],
});

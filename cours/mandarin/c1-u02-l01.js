Cours.lecon("mandarin", {
  id: "c1-u02-l01",
  titre: "Les registres",
  objectifs: ["Passer du familier au soutenu", "Comprendre l'argot d'internet", "Choisir un mot selon la situation"],
  vocabulaire: [
    { id: "zh.niu", en: "牛", rom: "niú", fr: "trop fort (familier)", note: "Littéralement « bœuf ».", exemple: { en: "你太牛了！", rom: "nǐ tài niú le!", fr: "Tu es trop fort !" } },
    { id: "zh.kaopu", en: "靠谱", rom: "kàopǔ", fr: "fiable (familier)", exemple: { en: "这个人很靠谱。", rom: "zhège rén hěn kàopǔ.", fr: "On peut compter sur cette personne." } },
    { id: "zh.gui-gongsi", en: "贵公司", rom: "guì gōngsī", fr: "votre société (respectueux)", exemple: { en: "感谢贵公司的支持。", rom: "gǎnxiè guì gōngsī de zhīchí.", fr: "Nous remercions votre société de son soutien." } },
    { id: "zh.dianzan", en: "点赞", rom: "diǎnzàn", fr: "liker", exemple: { en: "请给我点赞！", rom: "qǐng gěi wǒ diǎnzàn!", fr: "Mettez-moi un like !" } },
    { id: "zh.tucao", en: "吐槽", rom: "tǔcáo", fr: "râler avec humour", exemple: { en: "大家都在吐槽这部电影。", rom: "dàjiā dōu zài tǔcáo zhè bù diànyǐng.", fr: "Tout le monde se moque de ce film." } },
    { id: "zh.qushi", en: "去世", rom: "qùshì", fr: "décéder", exemple: { en: "他的祖父去年去世了。", rom: "tā de zǔfù qùnián qùshì le.", fr: "Son grand-père est décédé l'an dernier." } },
  ],
  grammaire: `## Trois niveaux
| Familier | Neutre | Soutenu |
|---|---|---|
| *老爸* | *爸爸* | *父亲* fùqīn ; le vôtre : *令尊* lìngzūn |
| *死了* | *去世* | *逝世* shìshì |
| *吃饭* | *吃饭* | *用餐* yòngcān |
| *老婆* | *妻子* | *夫人* fūrén (d'un autre) |
| *啥* shá | *什么* | *何* hé |

Dire *死了* d'un proche est **brutal**.

## Internet : des chiffres et des lettres
| | Se lit | Sens |
|---|---|---|
| *666* | liù liù liù | trop fort |
| *520* | wǔ èr líng ≈ *我爱你* | je t'aime |
| *88* | bābā ≈ bye bye | salut |
| *233* | | mdr |
| *yyds* | *永远的神* yǒngyuǎn de shén | légende |

## Attention à 呵呵
*哈哈* (hāhā) rit franchement ; *呵呵* (hēhē) est souvent **ironique**, froid.

## En affaires
*您好, 贵公司, 请多多关照* (qǐng duōduō guānzhào), *此致敬礼* (cǐzhì jìnglǐ) en fin de lettre`,
  romanisation: {"去世":"qùshì","死了":"sǐ le","走路":"zǒulù","靠谱":"kàopǔ","可靠":"kěkào","你太牛了！":"nǐ tài niú le","你真牛！":"nǐ zhēn niú","你太厉害了！":"nǐ tài lìhai le"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 520 »", options: ["je t'aime", "au revoir", "bravo"], reponse: "je t'aime" },
    { type: "paires", paires: [["牛", "trop fort (familier)"], ["靠谱", "fiable (familier)"], ["贵公司", "votre société (respectueux)"], ["点赞", "liker"], ["吐槽", "râler avec humour"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 呵呵 » dans un message est souvent", options: ["ironique", "très joyeux", "triste"], reponse: "ironique" },
    { type: "ordre", question: "On peut compter sur cette personne.", mots: ["这个人", "很", "靠谱。"], reponses: ["这个人 很 靠谱。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour annoncer un décès avec tact :", options: ["去世", "死了", "走路"], reponse: "去世" },
    { type: "dictee", audio: "感谢贵公司的支持。", traduction: "Nous remercions votre société de son soutien.", reponses: ["感谢贵公司的支持。"] },
    { type: "trous", question: "这个人很___。", indice: "fiable", reponses: ["靠谱 / 可靠"] },
    { type: "ecoute", audio: "请给我点赞！", traduction: "Mettez-moi un like !", options: ["请给我点赞！", "大家都在吐槽这部电影。", "他的祖父去年去世了。"], reponse: "请给我点赞！" },
    { type: "traduction", sens: "fr-en", question: "Tu es trop fort !", reponses: ["你太牛了！ / 你真牛！ / 你太厉害了！"] },
    { type: "ordre", question: "Son grand-père est décédé l'an dernier.", mots: ["他的", "祖父", "去年", "去世了。"], reponses: ["他的 祖父 去年 去世了。"] },
    { type: "dictee", audio: "大家都在吐槽这部电影。", traduction: "Tout le monde se moque de ce film.", reponses: ["大家都在吐槽这部电影。"] },
  ],
});

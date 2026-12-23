Cours.lecon("mandarin", {
  id: "c1-u02-l02",
  titre: "La langue familière",
  objectifs: ["Comprendre l'argot courant", "Réagir entre amis", "Savoir avec qui l'employer"],
  vocabulaire: [
    { id: "zh.niu", en: "牛", rom: "niú", fr: "trop fort (familier)", note: "Littéralement « bœuf ».", exemple: { en: "你太牛了！", rom: "nǐ tài niú le!", fr: "Tu es trop fort !" } },
    { id: "zh.kaopu", en: "靠谱", rom: "kàopǔ", fr: "fiable (familier)", exemple: { en: "这个人很靠谱。", rom: "zhège rén hěn kàopǔ.", fr: "On peut compter sur cette personne." } },
    { id: "zh.dianzan", en: "点赞", rom: "diǎnzàn", fr: "liker", exemple: { en: "请给我点赞！", rom: "qǐng gěi wǒ diǎnzàn!", fr: "Mettez-moi un like !" } },
    { id: "zh.tucao", en: "吐槽", rom: "tǔcáo", fr: "râler avec humour", exemple: { en: "大家都在吐槽这部电影。", rom: "dàjiā dōu zài tǔcáo zhè bù diànyǐng.", fr: "Tout le monde se moque de ce film." } },
    { id: "zh.ganga", en: "尴尬", rom: "gāngà", fr: "gênant / gêné", exemple: { en: "刚才真的太尴尬了。", rom: "gāngcái zhēn de tài gāngà le.", fr: "C'était vraiment trop gênant à l'instant." } },
    { id: "zh.zhai", en: "宅", rom: "zhái", fr: "casanier", exemple: { en: "他周末喜欢宅在家里。", rom: "tā zhōumò xǐhuan zhái zài jiālǐ.", fr: "Le week-end, il aime rester enfermé chez lui." } },
  ],
  grammaire: `## Du neutre au familier
| Neutre | Entre amis |
|---|---|
| *很好* | *棒* bàng, *牛* |
| *可靠* | *靠谱* |
| *不可靠* | *不靠谱* |
| *很有意思* | *好玩儿* hǎowánr, *搞笑* gǎoxiào |
| *朋友* | *哥们儿* gēmenr, *闺蜜* guīmì (meilleure amie) |

## Réagir
| | |
|---|---|
| *真的假的？* (zhēn de jiǎ de) | Sérieux ? |
| *不会吧！* (bú huì ba) | C'est pas vrai ! |
| *算了。* (suàn le) | Laisse tomber. |
| *无语。* (wúyǔ) | Je suis sans voix. |

## Renforcer
*超* (chāo) super, *特* (tè) hyper, *巨* (jù) énormément, *…死了* à mourir : *累**死了*** (lèi sǐ le)

## Avec qui ?
Entre amis, entre collègues proches. Jamais dans un courriel professionnel. Les chiffres et sigles d'Internet ont leur propre leçon, plus loin.`,
  romanisation: {"不靠谱":"bú kàopǔ","尴尬":"gāngà","宅":"zhái","靠谱":"kàopǔ","可靠":"kěkào","你太牛了！":"nǐ tài niú le!","你真牛！":"nǐ zhēn niú!","你太厉害了！":"nǐ tài lìhai le!"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 真的假的？ »", options: ["Sérieux ?", "C'est à qui ?", "C'est combien ?"], reponse: "Sérieux ?" },
    { type: "paires", paires: [["牛", "trop fort (familier)"], ["靠谱", "fiable (familier)"], ["点赞", "liker"], ["吐槽", "râler avec humour"], ["尴尬", "gênant / gêné"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 累死了 »", options: ["être crevé", "mourir", "s'ennuyer"], reponse: "être crevé" },
    { type: "ordre", question: "Tu es trop fort !", mots: ["你", "太", "牛", "了！"], reponses: ["你 太 牛 了！"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "contraire de « 靠谱 »", options: ["不靠谱", "尴尬", "宅"], reponse: "不靠谱" },
    { type: "dictee", audio: "这个人很靠谱。", traduction: "On peut compter sur cette personne.", reponses: ["这个人很靠谱。"] },
    { type: "trous", question: "这个人很___。", indice: "fiable", reponses: ["靠谱 / 可靠"] },
    { type: "ecoute", audio: "请给我点赞！", traduction: "Mettez-moi un like !", options: ["请给我点赞！", "大家都在吐槽这部电影。", "刚才真的太尴尬了。"], reponse: "请给我点赞！" },
    { type: "traduction", sens: "fr-en", question: "Tu es trop fort !", reponses: ["你太牛了！ / 你真牛！ / 你太厉害了！"] },
    { type: "ordre", question: "Le week-end, il aime rester enfermé chez lui.", mots: ["他", "周末", "喜欢", "宅", "在", "家里。"], reponses: ["他 周末 喜欢 宅 在 家里。"] },
    { type: "dictee", audio: "刚才真的太尴尬了。", traduction: "C'était vraiment trop gênant à l'instant.", reponses: ["刚才真的太尴尬了。"] },
  ],
});

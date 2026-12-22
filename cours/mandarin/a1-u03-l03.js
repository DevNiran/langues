Cours.lecon("mandarin", {
  id: "a1-u03-l03",
  titre: "Pays, langues, nationalités",
  objectifs: ["Dire son pays", "Dire sa nationalité", "Dire quelles langues on parle"],
  vocabulaire: [
    { id: "zh.zhongguo", en: "中国", rom: "Zhōngguó", fr: "la Chine", exemple: { en: "他住在中国。", rom: "tā zhù zài Zhōngguó.", fr: "Il vit en Chine." } },
    { id: "zh.faguo", en: "法国", rom: "Fǎguó", fr: "la France", exemple: { en: "法国很漂亮。", rom: "Fǎguó hěn piàoliang.", fr: "La France est belle." } },
    { id: "zh.na-guo-ren", en: "哪国人", rom: "nǎ guó rén", fr: "de quelle nationalité", exemple: { en: "你是哪国人？", rom: "nǐ shì nǎ guó rén?", fr: "De quel pays es-tu ?" } },
    { id: "zh.zhongwen", en: "中文", rom: "Zhōngwén", fr: "le chinois (langue)", note: "Aussi : 汉语 (Hànyǔ).", exemple: { en: "我在学中文。", rom: "wǒ zài xué Zhōngwén.", fr: "J'apprends le chinois." } },
    { id: "zh.yidianr", en: "一点儿", rom: "yìdiǎnr", fr: "un peu", exemple: { en: "我会说一点儿中文。", rom: "wǒ huì shuō yìdiǎnr Zhōngwén.", fr: "Je parle un peu chinois." } },
    { id: "zh.laizi", en: "来自", rom: "láizì", fr: "venir de", exemple: { en: "我来自比利时。", rom: "wǒ láizì Bǐlìshí.", fr: "Je viens de Belgique." } },
  ],
  grammaire: `## Pays + 人, pays + 语 / 文
| Pays | Habitant | Langue |
|---|---|---|
| *中国* | *中国**人*** | *汉**语** / 中**文*** |
| *法国* | *法国**人*** | *法**语*** (Fǎyǔ) |
| *英国* Yīngguó | *英国**人*** | *英**语*** (Yīngyǔ) |
| *美国* Měiguó États-Unis | *美国**人*** | *英语* |
| *日本* Rìběn | *日本**人*** | *日**语*** (Rìyǔ) |

## Des noms de pays flatteurs
*法国* : pays de la **loi** ; *美国* : beau pays ; *英国* : pays héroïque ; *德国* (Déguó, Allemagne) : pays de la vertu. En réalité, choisis pour leur **son**.

## Parler une langue : 会说
*你**会说**英语吗？* (nǐ huì shuō Yīngyǔ ma) — Parlez-vous anglais ?`,
  romanisation: {"哪":"nǎ","人":"rén","法语":"Fǎyǔ","法人":"Fǎ rén","法国":"Fǎguó","我是法国人。":"wǒ shì Fǎguórén","我在学中文。":"wǒ zài xué Zhōngwén","我学中文。":"wǒ xué Zhōngwén","我学习中文。":"wǒ xuéxí Zhōngwén","我在学汉语。":"wǒ zài xué Hànyǔ","我学汉语。":"wǒ xué Hànyǔ"},
  exercices: [
    { type: "trous", question: "你是___国人？", indice: "quel", reponses: ["哪"] },
    { type: "paires", paires: [["中国", "la Chine"], ["法国", "la France"], ["哪国人", "de quelle nationalité"], ["中文", "le chinois (langue)"], ["一点儿", "un peu"]] },
    { type: "trous", question: "我是法国___。", indice: "habitant", reponses: ["人"] },
    { type: "ordre", question: "Il vit en Chine.", mots: ["他", "住在", "中国。"], reponses: ["他 住在 中国。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« la langue française »", options: ["法语", "法人", "法国"], reponse: "法语" },
    { type: "dictee", audio: "法国很漂亮。", traduction: "La France est belle.", reponses: ["法国很漂亮。"] },
    { type: "traduction", sens: "fr-en", question: "Je suis français.", reponses: ["我是法国人。"] },
    { type: "ecoute", audio: "我在学中文。", traduction: "J'apprends le chinois.", options: ["我在学中文。", "我会说一点儿中文。", "我来自比利时。"], reponse: "我在学中文。" },
    { type: "traduction", sens: "fr-en", question: "J'apprends le chinois.", reponses: ["我在学中文。 / 我学中文。 / 我学习中文。 / 我在学汉语。 / 我学汉语。"] },
    { type: "ordre", question: "Je viens de Belgique.", mots: ["我", "来自", "比利时。"], reponses: ["我 来自 比利时。"] },
    { type: "dictee", audio: "我会说一点儿中文。", traduction: "Je parle un peu chinois.", reponses: ["我会说一点儿中文。"] },
  ],
});

Cours.lecon("mandarin", {
  id: "b2-u04-l01",
  titre: "Actualité et travail",
  objectifs: ["Comprendre les grands titres", "Parler de son travail", "Employer les verbes des médias"],
  vocabulaire: [
    { id: "zh.jingji", en: "经济", rom: "jīngjì", fr: "économie", exemple: { en: "中国经济发展很快。", rom: "Zhōngguó jīngjì fāzhǎn hěn kuài.", fr: "L'économie chinoise se développe vite." } },
    { id: "zh.zhengfu", en: "政府", rom: "zhèngfǔ", fr: "gouvernement", exemple: { en: "政府宣布了新政策。", rom: "zhèngfǔ xuānbù le xīn zhèngcè.", fr: "Le gouvernement a annoncé une nouvelle politique." } },
    { id: "zh.jiaban", en: "加班", rom: "jiābān", fr: "faire des heures supplémentaires", exemple: { en: "我今晚又得加班。", rom: "wǒ jīnwǎn yòu děi jiābān.", fr: "Ce soir, je dois encore faire des heures sup." } },
    { id: "zh.cizhi", en: "辞职", rom: "cízhí", fr: "démissionner", exemple: { en: "听说他已经辞职了。", rom: "tīngshuō tā yǐjīng cízhí le.", fr: "Il paraît qu'il a déjà démissionné." } },
    { id: "zh.mianshi", en: "面试", rom: "miànshì", fr: "entretien d'embauche", exemple: { en: "明天我有个面试。", rom: "míngtiān wǒ yǒu ge miànshì.", fr: "Demain, j'ai un entretien d'embauche." } },
    { id: "zh.ju-baodao", en: "据报道", rom: "jù bàodào", fr: "selon les médias", exemple: { en: "据报道，油价又涨了。", rom: "jù bàodào, yóujià yòu zhǎng le.", fr: "Selon les médias, le prix de l'essence a encore augmenté." } },
  ],
  grammaire: `## Le style des informations
| Formule | Sens |
|---|---|
| *据报道* | selon la presse |
| *据统计* jù tǒngjì | selon les statistiques |
| *有关部门* yǒuguān bùmén | les services concernés |
| *表示* biǎoshì | déclarer |
| *指出* zhǐchū | souligner |

## Des abréviations partout
| Complet | Court |
|---|---|
| *中国和法国* | *中法* |
| *环境保护* | *环保* huánbǎo écologie |
| *人工智能* | *AI, 智能* |
| *北京大学* | *北大* |

## Le monde du travail
*公司* entreprise, *老板* patron, *同事* tóngshì collègue, *工资* gōngzī salaire, *开会* kāi huì être en réunion, *出差* chūchāi être en mission

## 996
*九九六* : travailler de 9 h à 21 h, 6 jours sur 7. Face à cela, les jeunes parlent de *躺平* (tǎng píng) : « rester allongé », refuser la course.`,
  romanisation: {"加班":"jiābān","据":"jù","明天我有个面试。":"míngtiān wǒ yǒu ge miànshì","明天我有面试。":"míngtiān wǒ yǒu miànshì","我明天有个面试。":"wǒ míngtiān yǒu ge miànshì","我明天有面试。":"wǒ míngtiān yǒu miànshì"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 躺平 »", options: ["refuser la course au travail", "dormir tôt", "tomber malade"], reponse: "refuser la course au travail" },
    { type: "paires", paires: [["经济", "économie"], ["政府", "gouvernement"], ["加班", "faire des heures supplémentaires"], ["辞职", "démissionner"], ["面试", "entretien d'embauche"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 环保 »", options: ["écologie", "assurance", "circulation"], reponse: "écologie" },
    { type: "ordre", question: "L'économie chinoise se développe vite.", mots: ["中国", "经济", "发展", "很快。"], reponses: ["中国 经济 发展 很快。"] },
    { type: "trous", question: "我今晚又得___。", indice: "faire des heures sup", reponses: ["加班"] },
    { type: "dictee", audio: "政府宣布了新政策。", traduction: "Le gouvernement a annoncé une nouvelle politique.", reponses: ["政府宣布了新政策。"] },
    { type: "trous", question: "___报道，油价又涨了。", indice: "selon", reponses: ["据"] },
    { type: "ecoute", audio: "我今晚又得加班。", traduction: "Ce soir, je dois encore faire des heures sup.", options: ["我今晚又得加班。", "听说他已经辞职了。", "明天我有个面试。"], reponse: "我今晚又得加班。" },
    { type: "traduction", sens: "fr-en", question: "Demain, j'ai un entretien d'embauche.", reponses: ["明天我有个面试。 / 明天我有面试。 / 我明天有个面试。 / 我明天有面试。"] },
    { type: "ordre", question: "Selon les médias, le prix de l'essence a encore augmenté.", mots: ["据报道，", "油价", "又涨了。"], reponses: ["据报道， 油价 又涨了。"] },
    { type: "dictee", audio: "明天我有个面试。", traduction: "Demain, j'ai un entretien d'embauche.", reponses: ["明天我有个面试。"] },
  ],
});

Cours.lecon("mandarin", {
  id: "b2-u04-l01",
  titre: "L'actualité",
  objectifs: ["Comprendre les grands titres", "Employer les verbes des médias", "Décoder les abréviations"],
  vocabulaire: [
    { id: "zh.jingji", en: "经济", rom: "jīngjì", fr: "économie", exemple: { en: "中国经济发展很快。", rom: "Zhōngguó jīngjì fāzhǎn hěn kuài.", fr: "L'économie chinoise se développe vite." } },
    { id: "zh.zhengfu", en: "政府", rom: "zhèngfǔ", fr: "gouvernement", exemple: { en: "政府宣布了新政策。", rom: "zhèngfǔ xuānbù le xīn zhèngcè.", fr: "Le gouvernement a annoncé une nouvelle politique." } },
    { id: "zh.ju-baodao", en: "据报道", rom: "jù bàodào", fr: "selon les médias", exemple: { en: "据报道，油价又涨了。", rom: "jù bàodào, yóujià yòu zhǎng le.", fr: "Selon les médias, le prix de l'essence a encore augmenté." } },
    { id: "zh.jizhe", en: "记者", rom: "jìzhě", fr: "journaliste", exemple: { en: "记者采访了当地居民。", rom: "jìzhě cǎifǎng le dāngdì jūmín.", fr: "Le journaliste a interviewé les habitants." } },
    { id: "zh.huanbao", en: "环保", rom: "huánbǎo", fr: "écologie / écologique", exemple: { en: "越来越多的人关心环保。", rom: "yuèláiyuè duō de rén guānxīn huánbǎo.", fr: "De plus en plus de gens se soucient d'écologie." } },
    { id: "zh.xinwen", en: "新闻", rom: "xīnwén", fr: "nouvelles / informations", exemple: { en: "我每天晚上看新闻。", rom: "wǒ měitiān wǎnshang kàn xīnwén.", fr: "Je regarde les informations tous les soirs." } },
  ],
  grammaire: `## Le style des informations
| Formule | Sens |
|---|---|
| *据报道* | selon la presse |
| *据统计* jù tǒngjì | selon les statistiques |
| *有关部门* yǒuguān bùmén | les services concernés |
| *表示* biǎoshì | déclarer |
| *指出* zhǐchū | souligner |
| *宣布* xuānbù | annoncer |

## Des abréviations partout
| Complet | Court |
|---|---|
| *中国和法国* | *中法* |
| *环境保护* | *环保* |
| *人工智能* | *AI, 智能* |
| *北京大学* | *北大* |
| *世界杯足球赛* | *世界杯* |

## Lire un titre
Les petits mots tombent : *油价再次上涨* (yóujià zàicì shàngzhǎng) = *油价又涨了*. Repérez **qui**, puis le **verbe**.

## Les rubriques
*国际* (guójì) international, *国内* (guónèi) national, *社会* (shèhuì) société, *体育* (tǐyù) sport, *娱乐* (yúlè) divertissement`,
  romanisation: {"据":"jù","政府宣布了新政策。":"zhèngfǔ xuānbù le xīn zhèngcè.","政府宣布了新的政策。":"zhèngfǔ xuānbù le xīn de zhèngcè."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 环保 »", options: ["écologie", "assurance", "circulation"], reponse: "écologie" },
    { type: "paires", paires: [["经济", "économie"], ["政府", "gouvernement"], ["据报道", "selon les médias"], ["记者", "journaliste"], ["环保", "écologie / écologique"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 中法关系 »", options: ["les relations franco-chinoises", "la loi chinoise", "la langue française en Chine"], reponse: "les relations franco-chinoises" },
    { type: "ordre", question: "L'économie chinoise se développe vite.", mots: ["中国", "经济", "发展", "很", "快。"], reponses: ["中国 经济 发展 很 快。"] },
    { type: "trous", question: "___报道，油价又涨了。", indice: "selon", reponses: ["据"] },
    { type: "dictee", audio: "政府宣布了新政策。", traduction: "Le gouvernement a annoncé une nouvelle politique.", reponses: ["政府宣布了新政策。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 据统计 »", options: ["selon les statistiques", "selon la météo", "sans preuve"], reponse: "selon les statistiques" },
    { type: "ecoute", audio: "据报道，油价又涨了。", traduction: "Selon les médias, le prix de l'essence a encore augmenté.", options: ["据报道，油价又涨了。", "记者采访了当地居民。", "越来越多的人关心环保。"], reponse: "据报道，油价又涨了。" },
    { type: "traduction", sens: "fr-en", question: "Le gouvernement a annoncé une nouvelle politique.", reponses: ["政府宣布了新政策。 / 政府宣布了新的政策。"] },
    { type: "ordre", question: "Je regarde les informations tous les soirs.", mots: ["我", "每天", "晚上", "看", "新闻。"], reponses: ["我 每天 晚上 看 新闻。"] },
    { type: "dictee", audio: "越来越多的人关心环保。", traduction: "De plus en plus de gens se soucient d'écologie.", reponses: ["越来越多的人关心环保。"] },
  ],
});

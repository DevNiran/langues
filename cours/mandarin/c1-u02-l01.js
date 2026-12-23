Cours.lecon("mandarin", {
  id: "c1-u02-l01",
  titre: "Les registres : familier, neutre, soutenu",
  objectifs: ["Passer du familier au soutenu", "Choisir un mot selon la situation", "Écrire une lettre d'affaires"],
  vocabulaire: [
    { id: "zh.gui-gongsi", en: "贵公司", rom: "guì gōngsī", fr: "votre société (respectueux)", exemple: { en: "感谢贵公司的支持。", rom: "gǎnxiè guì gōngsī de zhīchí.", fr: "Nous remercions votre société de son soutien." } },
    { id: "zh.qushi", en: "去世", rom: "qùshì", fr: "décéder", exemple: { en: "他的祖父去年去世了。", rom: "tā de zǔfù qùnián qùshì le.", fr: "Son grand-père est décédé l'an dernier." } },
    { id: "zh.yongcan", en: "用餐", rom: "yòngcān", fr: "prendre son repas (soutenu)", exemple: { en: "请各位贵宾用餐。", rom: "qǐng gèwèi guìbīn yòngcān.", fr: "Nous invitons nos hôtes à passer à table." } },
    { id: "zh.fuqin", en: "父亲", rom: "fùqin", fr: "père (soutenu)", exemple: { en: "我的父亲是一名医生。", rom: "wǒ de fùqin shì yì míng yīshēng.", fr: "Mon père est médecin." } },
    { id: "zh.furen", en: "夫人", rom: "fūrén", fr: "épouse (d'un autre, respectueux)", exemple: { en: "您夫人最近好吗？", rom: "nín fūrén zuìjìn hǎo ma?", fr: "Comment va votre épouse ?" } },
    { id: "zh.guanglin", en: "光临", rom: "guānglín", fr: "venue (d'un hôte, respectueux)", exemple: { en: "欢迎您的光临！", rom: "huānyíng nín de guānglín!", fr: "Soyez le bienvenu !" } },
  ],
  grammaire: `## Trois niveaux
| Familier | Neutre | Soutenu |
|---|---|---|
| *老爸* | *爸爸* | *父亲* ; le vôtre : *令尊* lìngzūn |
| *死了* | *去世* | *逝世* shìshì |
| *吃饭* | *吃饭* | *用餐* |
| *老婆* | *妻子* | *夫人* (d'un autre) |
| *啥* shá | *什么* | *何* hé |

Dire *死了* d'un proche est **brutal**.

## Élever l'autre, s'abaisser
| Pour l'autre | Pour soi |
|---|---|
| *贵姓* votre nom | *免贵姓…* (miǎn guì xìng) |
| *贵公司* | *我司, 敝公司* bì gōngsī |
| *高见* gāojiàn votre avis éclairé | *拙见* zhuōjiàn mon humble avis |

## En affaires
- ouvrir : *尊敬的王先生：* (zūnjìng de) — Cher Monsieur Wang,
- demander : *请多多关照* (qǐng duōduō guānzhào) — je compte sur votre bienveillance
- finir une lettre : *此致敬礼* (cǐzhì jìnglǐ)`,
  romanisation: {"去世":"qùshì","死了":"sǐ le","走路":"zǒulù","用餐":"yòngcān","点菜":"diǎn cài","做饭":"zuòfàn","妻子":"qīzi","夫人":"fūrén","贵妻":"guì qī","贵":"guì","他的祖父去年去世了。":"tā de zǔfù qùnián qùshì le.","他爷爷去年去世了。":"tā yéye qùnián qùshì le.","他的爷爷去年去世了。":"tā de yéye qùnián qùshì le."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour annoncer un décès avec tact :", options: ["去世", "死了", "走路"], reponse: "去世" },
    { type: "paires", paires: [["贵公司", "votre société (respectueux)"], ["去世", "décéder"], ["用餐", "prendre son repas (soutenu)"], ["父亲", "père (soutenu)"], ["夫人", "épouse (d'un autre, respectueux)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "soutenu de « 吃饭 »", options: ["用餐", "点菜", "做饭"], reponse: "用餐" },
    { type: "ordre", question: "Nous remercions votre société de son soutien.", mots: ["感谢", "贵", "公司", "的", "支持。"], reponses: ["感谢 贵 公司 的 支持。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Votre propre épouse, vous l'appelez plutôt", options: ["妻子", "夫人", "贵妻"], reponse: "妻子" },
    { type: "dictee", audio: "他的祖父去年去世了。", traduction: "Son grand-père est décédé l'an dernier.", reponses: ["他的祖父去年去世了。"] },
    { type: "trous", question: "感谢___公司的支持。", indice: "votre (respect)", reponses: ["贵"] },
    { type: "ecoute", audio: "请各位贵宾用餐。", traduction: "Nous invitons nos hôtes à passer à table.", options: ["请各位贵宾用餐。", "我的父亲是一名医生。", "您夫人最近好吗？"], reponse: "请各位贵宾用餐。" },
    { type: "traduction", sens: "fr-en", question: "Son grand-père est décédé l'an dernier.", reponses: ["他的祖父去年去世了。 / 他爷爷去年去世了。 / 他的爷爷去年去世了。"] },
    { type: "ordre", question: "Soyez le bienvenu !", mots: ["欢迎", "您", "的", "光临！"], reponses: ["欢迎 您 的 光临！"] },
    { type: "dictee", audio: "您夫人最近好吗？", traduction: "Comment va votre épouse ?", reponses: ["您夫人最近好吗？"] },
  ],
});

Cours.lecon("mandarin", {
  id: "b2-u04-l02",
  titre: "Le travail",
  objectifs: ["Parler de son travail", "Passer un entretien", "Comprendre le débat sur les horaires"],
  vocabulaire: [
    { id: "zh.jiaban", en: "加班", rom: "jiābān", fr: "faire des heures supplémentaires", exemple: { en: "我今晚又得加班。", rom: "wǒ jīnwǎn yòu děi jiābān.", fr: "Ce soir, je dois encore faire des heures sup." } },
    { id: "zh.cizhi", en: "辞职", rom: "cízhí", fr: "démissionner", exemple: { en: "听说他已经辞职了。", rom: "tīngshuō tā yǐjīng cízhí le.", fr: "Il paraît qu'il a déjà démissionné." } },
    { id: "zh.mianshi", en: "面试", rom: "miànshì", fr: "entretien d'embauche", exemple: { en: "明天我有个面试。", rom: "míngtiān wǒ yǒu ge miànshì.", fr: "Demain, j'ai un entretien d'embauche." } },
    { id: "zh.jingyan", en: "经验", rom: "jīngyàn", fr: "expérience (acquise)", exemple: { en: "她有五年的工作经验。", rom: "tā yǒu wǔ nián de gōngzuò jīngyàn.", fr: "Elle a cinq ans d'expérience professionnelle." } },
    { id: "zh.gongzi", en: "工资", rom: "gōngzī", fr: "salaire", exemple: { en: "这份工作工资不高。", rom: "zhè fèn gōngzuò gōngzī bù gāo.", fr: "Ce travail n'est pas bien payé." } },
    { id: "zh.fuze", en: "负责", rom: "fùzé", fr: "être responsable de", exemple: { en: "我负责这个项目。", rom: "wǒ fùzé zhège xiàngmù.", fr: "Je suis responsable de ce projet." } },
  ],
  grammaire: `## Au bureau
| | |
|---|---|
| *公司* gōngsī | entreprise |
| *老板* lǎobǎn | patron |
| *同事* tóngshì | collègue |
| *开会* kāi huì | être en réunion |
| *出差* chūchāi | être en mission |
| *请假* qǐngjià | demander un congé |

## À l'entretien
- *请介绍一下你自己。* (qǐng jièshào yíxià nǐ zìjǐ) — Présentez-vous.
- *我毕业于…大学。* (wǒ bìyè yú … dàxué) — Je suis diplômé de l'université de…
- *我对这份工作很感兴趣。* (wǒ duì zhè fèn gōngzuò hěn gǎn xìngqù) — Ce poste m'intéresse beaucoup.

## 经验 ou 经历 ?
*经验* : le savoir-faire acquis. *经历* (jīnglì) : ce qu'on a vécu.

## 996
*九九六* : travailler de 9 h à 21 h, 6 jours sur 7. Face à cela, les jeunes parlent de *躺平* (tǎng píng) : « rester allongé », refuser la course.`,
  romanisation: {"加班":"jiābān","负责":"fùzé","明天我有个面试。":"míngtiān wǒ yǒu ge miànshì.","明天我有面试。":"míngtiān wǒ yǒu miànshì.","我明天有个面试。":"wǒ míngtiān yǒu ge miànshì.","我明天有面试。":"wǒ míngtiān yǒu miànshì."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 躺平 »", options: ["refuser la course au travail", "dormir tôt", "tomber malade"], reponse: "refuser la course au travail" },
    { type: "paires", paires: [["加班", "faire des heures supplémentaires"], ["辞职", "démissionner"], ["面试", "entretien d'embauche"], ["经验", "expérience (acquise)"], ["工资", "salaire"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 出差 »", options: ["être en mission", "être en retard", "être en vacances"], reponse: "être en mission" },
    { type: "ordre", question: "Ce soir, je dois encore faire des heures sup.", mots: ["我", "今晚", "又", "得", "加班。"], reponses: ["我 今晚 又 得 加班。"] },
    { type: "trous", question: "我今晚又得___。", indice: "faire des heures sup", reponses: ["加班"] },
    { type: "dictee", audio: "听说他已经辞职了。", traduction: "Il paraît qu'il a déjà démissionné.", reponses: ["听说他已经辞职了。"] },
    { type: "trous", question: "我___这个项目。", indice: "suis responsable de", reponses: ["负责"] },
    { type: "ecoute", audio: "明天我有个面试。", traduction: "Demain, j'ai un entretien d'embauche.", options: ["明天我有个面试。", "她有五年的工作经验。", "这份工作工资不高。"], reponse: "明天我有个面试。" },
    { type: "traduction", sens: "fr-en", question: "Demain, j'ai un entretien d'embauche.", reponses: ["明天我有个面试。 / 明天我有面试。 / 我明天有个面试。 / 我明天有面试。"] },
    { type: "ordre", question: "Je suis responsable de ce projet.", mots: ["我", "负责", "这", "个", "项目。"], reponses: ["我 负责 这 个 项目。"] },
    { type: "dictee", audio: "这份工作工资不高。", traduction: "Ce travail n'est pas bien payé.", reponses: ["这份工作工资不高。"] },
  ],
});

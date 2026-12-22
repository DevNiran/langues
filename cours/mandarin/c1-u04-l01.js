Cours.lecon("mandarin", {
  id: "c1-u04-l01",
  titre: "Chengyu et xiehouyu",
  objectifs: ["Comprendre les xiehouyu", "Expliquer un proverbe", "Employer une expression imagée"],
  vocabulaire: [
    { id: "zh.xiehouyu", en: "歇后语", rom: "xiēhòuyǔ", fr: "devinette en deux temps", exemple: { en: "歇后语非常有趣。", rom: "xiēhòuyǔ fēicháng yǒuqù.", fr: "Les xiehouyu sont très amusants." } },
    { id: "zh.chi-cu", en: "吃醋", rom: "chī cù", fr: "être jaloux (en amour)", note: "« manger du vinaigre ».", exemple: { en: "她有点儿吃醋了。", rom: "tā yǒudiǎnr chī cù le.", fr: "Elle est un peu jalouse." } },
    { id: "zh.pai-mapi", en: "拍马屁", rom: "pāi mǎpì", fr: "flatter / cirer les pompes", note: "« tapoter la croupe du cheval ».", exemple: { en: "他最会拍老板的马屁。", rom: "tā zuì huì pāi lǎobǎn de mǎpì.", fr: "Il est champion pour flatter le patron." } },
    { id: "zh.zou-houmen", en: "走后门", rom: "zǒu hòumén", fr: "se faire pistonner", note: "« passer par la porte de derrière ».", exemple: { en: "他是走后门进来的。", rom: "tā shì zǒu hòumén jìnlái de.", fr: "Il est entré par piston." } },
    { id: "zh.chao-youyu", en: "炒鱿鱼", rom: "chǎo yóuyú", fr: "être viré", note: "« faire sauter le calmar » : il s'enroule comme un baluchon.", exemple: { en: "他被炒鱿鱼了。", rom: "tā bèi chǎo yóuyú le.", fr: "Il s'est fait virer." } },
    { id: "zh.san-si-er-hou-xing", en: "三思而后行", rom: "sān sī ér hòu xíng", fr: "réfléchir à deux fois avant d'agir", exemple: { en: "这件事要三思而后行。", rom: "zhè jiàn shì yào sān sī ér hòu xíng.", fr: "Pour cette affaire, il faut y réfléchir à deux fois." } },
  ],
  grammaire: `## Le xiehouyu : on dit le début, l'autre devine la fin
| Première partie | Seconde partie | Sens |
|---|---|---|
| *外甥打灯笼* un neveu porte une lanterne | *照舅（旧）* il éclaire son oncle | comme avant (jeu sur jiù) |
| *泥菩萨过江* un bouddha d'argile traverse le fleuve | *自身难保* il se sauve à peine lui-même | je ne peux pas t'aider |
| *十五个吊桶打水* quinze seaux au puits | *七上八下* sept montent, huit descendent | être très inquiet |

## Expressions du quotidien
*吃醋, 拍马屁, 走后门, 炒鱿鱼, 开夜车* (kāi yèchē : passer la nuit à travailler, « conduire de nuit »)

## Proverbes
- *千里之行，始于足下。* (qiān lǐ zhī xíng, shǐ yú zú xià) — Un voyage de mille lieues commence par un pas. (Laozi)
- *活到老，学到老。* (huó dào lǎo, xué dào lǎo) — On apprend à tout âge.
- *失败是成功之母。* (shībài shì chénggōng zhī mǔ) — L'échec est la mère du succès.`,
  romanisation: {"学":"xué","她有点儿吃醋了。":"tā yǒudiǎnr chī cù le","她有点儿吃醋。":"tā yǒudiǎnr chī cù","她有点吃醋。":"tā yǒudiǎn chī cù"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 吃醋 »", options: ["être jaloux", "mal digérer", "cuisiner"], reponse: "être jaloux" },
    { type: "paires", paires: [["歇后语", "devinette en deux temps"], ["吃醋", "être jaloux (en amour)"], ["拍马屁", "flatter / cirer les pompes"], ["走后门", "se faire pistonner"], ["炒鱿鱼", "être viré"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 被炒鱿鱼 »", options: ["se faire virer", "manger du calmar", "être promu"], reponse: "se faire virer" },
    { type: "ordre", question: "Les xiehouyu sont très amusants.", mots: ["歇后语", "非常", "有趣。"], reponses: ["歇后语 非常 有趣。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 开夜车 »", options: ["travailler toute la nuit", "conduire vite", "rentrer tard"], reponse: "travailler toute la nuit" },
    { type: "dictee", audio: "她有点儿吃醋了。", traduction: "Elle est un peu jalouse.", reponses: ["她有点儿吃醋了。"] },
    { type: "trous", question: "活到老，___到老。", indice: "apprendre", reponses: ["学"] },
    { type: "ecoute", audio: "他最会拍老板的马屁。", traduction: "Il est champion pour flatter le patron.", options: ["他最会拍老板的马屁。", "他是走后门进来的。", "他被炒鱿鱼了。"], reponse: "他最会拍老板的马屁。" },
    { type: "traduction", sens: "fr-en", question: "Elle est un peu jalouse.", reponses: ["她有点儿吃醋了。 / 她有点儿吃醋。 / 她有点吃醋。"] },
    { type: "ordre", question: "Pour cette affaire, il faut y réfléchir à deux fois.", mots: ["这件事", "要", "三思而后行。"], reponses: ["这件事 要 三思而后行。"] },
    { type: "dictee", audio: "他被炒鱿鱼了。", traduction: "Il s'est fait virer.", reponses: ["他被炒鱿鱼了。"] },
  ],
});

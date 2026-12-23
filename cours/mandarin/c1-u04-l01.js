Cours.lecon("mandarin", {
  id: "c1-u04-l01",
  titre: "Les expressions imagées",
  objectifs: ["Comprendre les expressions du quotidien", "Les employer au bon moment", "Voir l'image derrière"],
  vocabulaire: [
    { id: "zh.chi-cu", en: "吃醋", rom: "chī cù", fr: "être jaloux (en amour)", note: "« manger du vinaigre ».", exemple: { en: "她有点儿吃醋了。", rom: "tā yǒudiǎnr chī cù le.", fr: "Elle est un peu jalouse." } },
    { id: "zh.pai-mapi", en: "拍马屁", rom: "pāi mǎpì", fr: "flatter / cirer les pompes", note: "« tapoter la croupe du cheval ».", exemple: { en: "他最会拍老板的马屁。", rom: "tā zuì huì pāi lǎobǎn de mǎpì.", fr: "Il est champion pour flatter le patron." } },
    { id: "zh.zou-houmen", en: "走后门", rom: "zǒu hòumén", fr: "se faire pistonner", note: "« passer par la porte de derrière ».", exemple: { en: "他是走后门进来的。", rom: "tā shì zǒu hòumén jìnlái de.", fr: "Il est entré par piston." } },
    { id: "zh.chao-youyu", en: "炒鱿鱼", rom: "chǎo yóuyú", fr: "être viré", note: "« faire sauter le calmar » : il s'enroule comme un baluchon.", exemple: { en: "他被炒鱿鱼了。", rom: "tā bèi chǎo yóuyú le.", fr: "Il s'est fait virer." } },
    { id: "zh.kai-yeche", en: "开夜车", rom: "kāi yèchē", fr: "travailler toute la nuit", note: "« conduire de nuit ».", exemple: { en: "考试前他常常开夜车。", rom: "kǎoshì qián tā chángcháng kāi yèchē.", fr: "Avant les examens, il travaille souvent toute la nuit." } },
    { id: "zh.po-lengshui", en: "泼冷水", rom: "pō lěngshuǐ", fr: "refroidir l'enthousiasme", note: "« jeter de l'eau froide ».", exemple: { en: "别给我泼冷水。", rom: "bié gěi wǒ pō lěngshuǐ.", fr: "Ne me coupe pas mon élan." } },
  ],
  grammaire: `## Verbe + image
| Expression | Mot à mot | Sens |
|---|---|---|
| *吃醋* | manger du vinaigre | être jaloux |
| *开夜车* | conduire de nuit | travailler la nuit |
| *泼冷水* | jeter de l'eau froide | décourager |
| *吹牛* chuīniú | souffler le bœuf | se vanter |
| *放鸽子* fàng gēzi | lâcher un pigeon | poser un lapin |
| *碰钉子* pèng dīngzi | heurter un clou | essuyer un refus |

## On peut ouvrir l'expression
Le verbe et l'image se séparent : *吃**他的**醋* (chī tā de cù) être jaloux de lui, *拍**老板的**马屁*, *开**了两天**夜车*.

## Attention au ton
Ces expressions sont **familières**. *拍马屁* et *走后门* sont des critiques : pas devant l'intéressé !`,
  romanisation: {"夜车":"yèchē","她有点儿吃醋了。":"tā yǒudiǎnr chī cù le.","她有点儿吃醋。":"tā yǒudiǎnr chī cù.","她有点吃醋。":"tā yǒudiǎn chī cù."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 吃醋 »", options: ["être jaloux", "mal digérer", "cuisiner"], reponse: "être jaloux" },
    { type: "paires", paires: [["吃醋", "être jaloux (en amour)"], ["拍马屁", "flatter / cirer les pompes"], ["走后门", "se faire pistonner"], ["炒鱿鱼", "être viré"], ["开夜车", "travailler toute la nuit"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 被炒鱿鱼 »", options: ["se faire virer", "manger du calmar", "être promu"], reponse: "se faire virer" },
    { type: "ordre", question: "Elle est un peu jalouse.", mots: ["她", "有点儿", "吃醋", "了。"], reponses: ["她 有点儿 吃醋 了。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 放鸽子 »", options: ["poser un lapin", "libérer un animal", "envoyer une lettre"], reponse: "poser un lapin" },
    { type: "dictee", audio: "他最会拍老板的马屁。", traduction: "Il est champion pour flatter le patron.", reponses: ["他最会拍老板的马屁。"] },
    { type: "trous", question: "考试前他常常开___。", indice: "(travailler la nuit)", reponses: ["夜车"] },
    { type: "ecoute", audio: "他是走后门进来的。", traduction: "Il est entré par piston.", options: ["他是走后门进来的。", "他被炒鱿鱼了。", "考试前他常常开夜车。"], reponse: "他是走后门进来的。" },
    { type: "traduction", sens: "fr-en", question: "Elle est un peu jalouse.", reponses: ["她有点儿吃醋了。 / 她有点儿吃醋。 / 她有点吃醋。"] },
    { type: "ordre", question: "Ne me coupe pas mon élan.", mots: ["别", "给", "我", "泼", "冷水。"], reponses: ["别 给 我 泼 冷水。"] },
    { type: "dictee", audio: "考试前他常常开夜车。", traduction: "Avant les examens, il travaille souvent toute la nuit.", reponses: ["考试前他常常开夜车。"] },
  ],
});

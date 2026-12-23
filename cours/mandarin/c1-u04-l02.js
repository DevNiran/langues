Cours.lecon("mandarin", {
  id: "c1-u04-l02",
  titre: "Proverbes et xiehouyu",
  objectifs: ["Citer un proverbe", "Comprendre un xiehouyu", "Saisir le jeu de mots"],
  vocabulaire: [
    { id: "zh.xiehouyu", en: "歇后语", rom: "xiēhòuyǔ", fr: "devinette en deux temps", exemple: { en: "歇后语非常有趣。", rom: "xiēhòuyǔ fēicháng yǒuqù.", fr: "Les xiehouyu sont très amusants." } },
    { id: "zh.san-si-er-hou-xing", en: "三思而后行", rom: "sān sī ér hòu xíng", fr: "réfléchir à deux fois avant d'agir", exemple: { en: "这件事要三思而后行。", rom: "zhè jiàn shì yào sān sī ér hòu xíng.", fr: "Pour cette affaire, il faut y réfléchir à deux fois." } },
    { id: "zh.huo-dao-lao-xue-dao-lao", en: "活到老，学到老", rom: "huó dào lǎo, xué dào lǎo", fr: "on apprend à tout âge", exemple: { en: "俗话说：活到老，学到老。", rom: "súhuà shuō: huó dào lǎo, xué dào lǎo.", fr: "Comme dit le proverbe, on apprend à tout âge." } },
    { id: "zh.suhua", en: "俗话", rom: "súhuà", fr: "dicton", exemple: { en: "这句俗话是什么意思？", rom: "zhè jù súhuà shì shénme yìsi?", fr: "Que veut dire ce dicton ?" } },
    { id: "zh.qi-shang-ba-xia", en: "七上八下", rom: "qī shàng bā xià", fr: "être très inquiet", note: "« sept montent, huit descendent ».", exemple: { en: "我心里七上八下的。", rom: "wǒ xīnlǐ qī shàng bā xià de.", fr: "Je suis dans tous mes états." } },
    { id: "zh.zishen-nan-bao", en: "自身难保", rom: "zìshēn nán bǎo", fr: "ne pas pouvoir se sauver soi-même", exemple: { en: "他现在自身难保。", rom: "tā xiànzài zìshēn nán bǎo.", fr: "En ce moment, il a déjà du mal à s'en sortir lui-même." } },
  ],
  grammaire: `## Proverbes
- *千里之行，始于足下。* (qiān lǐ zhī xíng, shǐ yú zú xià) — Un voyage de mille lieues commence par un pas. (Laozi)
- *活到老，学到老。* — On apprend à tout âge.
- *失败是成功之母。* (shībài shì chénggōng zhī mǔ) — L'échec est la mère du succès.
- *入门靠师傅，修行在个人。* (rùmén kào shīfu, xiūxíng zài gèrén) — Le maître ouvre la porte, à chacun d'avancer.

## Le xiehouyu : on dit le début, l'autre devine la fin
| Première partie | Seconde partie | Sens |
|---|---|---|
| *外甥打灯笼* un neveu porte une lanterne | *照舅（旧）* il éclaire son oncle | comme avant (jeu sur jiù) |
| *泥菩萨过江* un bouddha d'argile traverse le fleuve | *自身难保* il se sauve à peine lui-même | je ne peux pas t'aider |
| *十五个吊桶打水* quinze seaux au puits | *七上八下* sept montent, huit descendent | être très inquiet |

## Le citer
*俗话说…* (súhuà shuō) comme dit le proverbe ; *常言道…* (chángyán dào) on dit souvent que.`,
  romanisation: {"自身难保":"zìshēn nán bǎo","七上八下":"qī shàng bā xià","照旧":"zhào jiù","学":"xué","这句俗话是什么意思？":"zhè jù súhuà shì shénme yìsi?","这句俗话什么意思？":"zhè jù súhuà shénme yìsi?"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 泥菩萨过江 » annonce", options: ["自身难保", "七上八下", "照旧"], reponse: "自身难保" },
    { type: "paires", paires: [["歇后语", "devinette en deux temps"], ["三思而后行", "réfléchir à deux fois avant d'agir"], ["活到老，学到老", "on apprend à tout âge"], ["俗话", "dicton"], ["七上八下", "être très inquiet"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 心里七上八下 »", options: ["être très inquiet", "être très content", "compter mal"], reponse: "être très inquiet" },
    { type: "ordre", question: "Les xiehouyu sont très amusants.", mots: ["歇后语", "非常", "有趣。"], reponses: ["歇后语 非常 有趣。"] },
    { type: "trous", question: "活到老，___到老。", indice: "apprendre", reponses: ["学"] },
    { type: "dictee", audio: "这件事要三思而后行。", traduction: "Pour cette affaire, il faut y réfléchir à deux fois.", reponses: ["这件事要三思而后行。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 失败是成功之母 »", options: ["L'échec est la mère du succès.", "Le succès fait oublier l'échec.", "Il faut écouter sa mère."], reponse: "L'échec est la mère du succès." },
    { type: "ecoute", audio: "俗话说：活到老，学到老。", traduction: "Comme dit le proverbe, on apprend à tout âge.", options: ["俗话说：活到老，学到老。", "这句俗话是什么意思？", "我心里七上八下的。"], reponse: "俗话说：活到老，学到老。" },
    { type: "traduction", sens: "fr-en", question: "Que veut dire ce dicton ?", reponses: ["这句俗话是什么意思？ / 这句俗话什么意思？"] },
    { type: "ordre", question: "En ce moment, il a déjà du mal à s'en sortir lui-même.", mots: ["他", "现在", "自身", "难保。"], reponses: ["他 现在 自身 难保。"] },
    { type: "dictee", audio: "我心里七上八下的。", traduction: "Je suis dans tous mes états.", reponses: ["我心里七上八下的。"] },
  ],
});

Cours.lecon("mandarin", {
  id: "c2-u01-l01",
  titre: "L'implicite",
  objectifs: ["Comprendre un refus voilé", "Saisir les allusions culturelles", "Goûter les jeux de mots"],
  vocabulaire: [
    { id: "zh.mianzi", en: "面子", rom: "miànzi", fr: "la face", exemple: { en: "你要给他留面子。", rom: "nǐ yào gěi tā liú miànzi.", fr: "Il faut lui laisser sauver la face." } },
    { id: "zh.bu-tai-fangbian", en: "不太方便", rom: "bú tài fāngbiàn", fr: "ce n'est pas très commode (= non)", exemple: { en: "今天恐怕不太方便。", rom: "jīntiān kǒngpà bú tài fāngbiàn.", fr: "Aujourd'hui, je crains que ce ne soit pas commode." } },
    { id: "zh.zaishuo-ba", en: "再说吧", rom: "zàishuō ba", fr: "on verra (= sans doute non)", exemple: { en: "这件事以后再说吧。", rom: "zhè jiàn shì yǐhòu zàishuō ba.", fr: "On reparlera de ça plus tard." } },
    { id: "zh.keqi", en: "客气", rom: "kèqi", fr: "poli / faire des manières", exemple: { en: "别客气，多吃一点儿。", rom: "bié kèqi, duō chī yìdiǎnr.", fr: "Ne fais pas de manières, mange encore." } },
    { id: "zh.guanxi", en: "关系", rom: "guānxi", fr: "relations / réseau", exemple: { en: "在中国，关系很重要。", rom: "zài Zhōngguó, guānxi hěn zhòngyào.", fr: "En Chine, les relations sont très importantes." } },
    { id: "zh.xieyin", en: "谐音", rom: "xiéyīn", fr: "homophonie / jeu de sons", exemple: { en: "「鱼」和「余」是谐音。", rom: "\"yú\" hé \"yú\" shì xiéyīn.", fr: "« Poisson » et « surplus » ont le même son." } },
  ],
  grammaire: `## Entre les lignes
| On dit | On veut dire |
|---|---|
| *我考虑考虑。* (wǒ kǎolǜ kǎolǜ) | non, sans doute |
| *以后再说吧。* | non |
| *有点儿困难。* | non |
| *改天请你吃饭。* | au revoir, à l'occasion |
| *你汉语说得真好！* | encouragement |

## 面子
*给面子* honorer, *丢面子* (diū) perdre la face, *留面子* ménager. Ne corrigez pas quelqu'un **en public**.

## Refuser trois fois
Cadeau, repas, addition : on refuse d'abord. Insister fait partie du jeu.

## Les sons porte-bonheur et porte-malheur
| Mot | Sonne comme | Usage |
|---|---|---|
| *鱼* poisson | *余* surplus | au Nouvel An : *年年有余* |
| *福* à l'envers (*倒* dào) | *到* arrive | « le bonheur arrive » |
| *钟* horloge | *终* fin | **ne jamais** offrir une horloge (*送钟 / 送终*) |
| *梨* poire | *离* séparation | ne pas partager une poire |

## L'humour : le xiangsheng (*相声*)
Dialogue comique à deux : *逗哏* (celui qui fait rire) et *捧哏* (celui qui relance).`,
  romanisation: {"面子":"miànzi","别客气。":"bié kèqi","不要客气。":"bú yào kèqi","不客气。":"bú kèqi"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 我考虑考虑 » d'un client", options: ["sans doute non", "oui, tout de suite", "je suis en colère"], reponse: "sans doute non" },
    { type: "paires", paires: [["面子", "la face"], ["不太方便", "ce n'est pas très commode (= non)"], ["再说吧", "on verra (= sans doute non)"], ["客气", "poli / faire des manières"], ["关系", "relations / réseau"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pourquoi ne pas offrir une horloge ?", options: ["elle évoque la mort", "elle porte bonheur", "elle coûte trop cher"], reponse: "elle évoque la mort" },
    { type: "ordre", question: "Il faut lui laisser sauver la face.", mots: ["你", "要", "给他", "留面子。"], reponses: ["你 要 给他 留面子。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le poisson du Nouvel An évoque", options: ["l'abondance", "la mer", "la patience"], reponse: "l'abondance" },
    { type: "dictee", audio: "今天恐怕不太方便。", traduction: "Aujourd'hui, je crains que ce ne soit pas commode.", reponses: ["今天恐怕不太方便。"] },
    { type: "trous", question: "你要给他留___。", indice: "la face", reponses: ["面子"] },
    { type: "ecoute", audio: "这件事以后再说吧。", traduction: "On reparlera de ça plus tard.", options: ["这件事以后再说吧。", "别客气，多吃一点儿。", "在中国，关系很重要。"], reponse: "这件事以后再说吧。" },
    { type: "traduction", sens: "fr-en", question: "Ne fais pas de manières.", reponses: ["别客气。 / 不要客气。 / 不客气。"] },
    { type: "ordre", question: "« Poisson » et « surplus » ont le même son.", mots: ["「鱼」和", "「余」", "是", "谐音。"], reponses: ["「鱼」和 「余」 是 谐音。"] },
    { type: "dictee", audio: "在中国，关系很重要。", traduction: "En Chine, les relations sont très importantes.", reponses: ["在中国，关系很重要。"] },
  ],
});

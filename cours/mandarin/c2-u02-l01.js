Cours.lecon("mandarin", {
  id: "c2-u02-l01",
  titre: "La littérature",
  objectifs: ["Lire un poème Tang", "Situer les grands auteurs", "Parler d'une œuvre"],
  vocabulaire: [
    { id: "zh.shi-c2-u02-l01", en: "诗", rom: "shī", fr: "poème / poésie", exemple: { en: "李白写了很多诗。", rom: "Lǐ Bái xiě le hěn duō shī.", fr: "Li Bai a écrit beaucoup de poèmes." } },
    { id: "zh.chuang-qian-ming-yue-guang", en: "床前明月光", rom: "chuáng qián míng yuè guāng", fr: "devant mon lit, le clair de lune", note: "Li Bai.", exemple: { en: "床前明月光，疑是地上霜。", rom: "chuáng qián míng yuè guāng, yí shì dì shàng shuāng.", fr: "Devant mon lit, le clair de lune ; on dirait du givre au sol." } },
    { id: "zh.guxiang", en: "故乡", rom: "gùxiāng", fr: "pays natal", exemple: { en: "低头思故乡。", rom: "dī tóu sī gùxiāng.", fr: "Je baisse la tête et songe au pays natal." } },
    { id: "zh.zuojia", en: "作家", rom: "zuòjiā", fr: "écrivain", exemple: { en: "鲁迅是伟大的作家。", rom: "Lǔ Xùn shì wěidà de zuòjiā.", fr: "Lu Xun est un grand écrivain." } },
    { id: "zh.xiaoshuo", en: "小说", rom: "xiǎoshuō", fr: "roman", exemple: { en: "这部小说很感人。", rom: "zhè bù xiǎoshuō hěn gǎnrén.", fr: "Ce roman est très émouvant." } },
    { id: "zh.zhurengong", en: "主人公", rom: "zhǔréngōng", fr: "personnage principal", exemple: { en: "主人公是一个农民。", rom: "zhǔréngōng shì yí ge nóngmín.", fr: "Le personnage principal est un paysan." } },
  ],
  grammaire: `## Pensée d'une nuit calme (*静夜思*), Li Bai
| Vers | Traduction |
|---|---|
| *床前明月光* | Devant mon lit, le clair de lune |
| *疑是地上霜* | on dirait du givre sur le sol. |
| *举头望明月* (jǔ tóu wàng míng yuè) | Je lève la tête, je regarde la lune ; |
| *低头思故乡* | je baisse la tête, je songe au pays natal. |

Quatre vers de **cinq** syllabes, rime en **-ang**. Tous les écoliers le savent par cœur.

## Repères
| | |
|---|---|
| *李白, 杜甫* | poètes Tang, VIIIᵉ siècle |
| *曹雪芹* Cao Xueqin | *红楼梦* (Le Rêve dans le pavillon rouge) |
| *鲁迅* | *狂人日记* (Le Journal d'un fou), 1918 |
| *老舍* Lao She | *骆驼祥子* (Le Pousse-pousse) |
| *莫言* Mo Yan | prix Nobel 2012 |

## Parler d'un livre
*这部小说讲的是…* (zhè bù xiǎoshuō jiǎng de shì) — Ce roman raconte… ; *我最喜欢的人物是…* (rénwù) — Mon personnage préféré est…`,
  romanisation: {"李白":"Lǐ Bái","鲁迅":"Lǔ Xùn","莫言":"Mò Yán","老舍":"Lǎo Shě","杜甫":"Dù Fǔ","故乡":"gùxiāng","李白写了很多诗。":"Lǐ Bái xiě le hěn duō shī.","李白写了许多诗。":"Lǐ Bái xiě le xǔduō shī."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Auteur de « 静夜思 »", options: ["李白", "鲁迅", "莫言"], reponse: "李白" },
    { type: "paires", paires: [["诗", "poème / poésie"], ["床前明月光", "devant mon lit, le clair de lune"], ["故乡", "pays natal"], ["作家", "écrivain"], ["小说", "roman"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Prix Nobel de littérature 2012", options: ["莫言", "老舍", "杜甫"], reponse: "莫言" },
    { type: "ordre", question: "Li Bai a écrit beaucoup de poèmes.", mots: ["李白", "写了", "很", "多", "诗。"], reponses: ["李白 写了 很 多 诗。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Dans « 静夜思 », la lune rappelle", options: ["le pays natal", "un amour perdu", "la guerre"], reponse: "le pays natal" },
    { type: "dictee", audio: "床前明月光，疑是地上霜。", traduction: "Devant mon lit, le clair de lune ; on dirait du givre au sol.", reponses: ["床前明月光，疑是地上霜。"] },
    { type: "trous", question: "低头思___", indice: "pays natal", reponses: ["故乡"] },
    { type: "ecoute", audio: "低头思故乡。", traduction: "Je baisse la tête et songe au pays natal.", options: ["低头思故乡。", "鲁迅是伟大的作家。", "这部小说很感人。"], reponse: "低头思故乡。" },
    { type: "traduction", sens: "fr-en", question: "Li Bai a écrit beaucoup de poèmes.", reponses: ["李白写了很多诗。 / 李白写了许多诗。"] },
    { type: "ordre", question: "Le personnage principal est un paysan.", mots: ["主人公", "是", "一", "个", "农民。"], reponses: ["主人公 是 一 个 农民。"] },
    { type: "dictee", audio: "这部小说很感人。", traduction: "Ce roman est très émouvant.", reponses: ["这部小说很感人。"] },
  ],
});

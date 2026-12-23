Cours.lecon("mandarin", {
  id: "a2-u08-l04",
  titre: "有点儿, 一点儿, 太 : le degré",
  objectifs: ["Dire un peu", "Dire trop et assez", "Distinguer 有点儿 et 一点儿"],
  vocabulaire: [
    { id: "zh.youdianr", en: "有点儿", rom: "yǒudiǎnr", fr: "un peu (trop)", exemple: { en: "今天有点儿冷。", rom: "jīntiān yǒudiǎnr lěng.", fr: "Il fait un peu froid aujourd'hui." } },
    { id: "zh.yidianr-a2-u08-l04", en: "一点儿", rom: "yìdiǎnr", fr: "un peu de / un peu plus", exemple: { en: "我会说一点儿中文。", rom: "wǒ huì shuō yìdiǎnr Zhōngwén.", fr: "Je parle un peu chinois." } },
    { id: "zh.tai-le", en: "太…了", rom: "tài… le", fr: "trop / tellement", exemple: { en: "这件衣服太贵了。", rom: "zhè jiàn yīfu tài guì le.", fr: "Ce vêtement est trop cher." } },
    { id: "zh.gou-a2-u08-l04", en: "够", rom: "gòu", fr: "suffire / assez", exemple: { en: "钱不够，怎么办？", rom: "qián bú gòu, zěnme bàn?", fr: "On n'a pas assez d'argent, que faire ?" } },
    { id: "zh.feichang", en: "非常", rom: "fēicháng", fr: "extrêmement", exemple: { en: "他非常喜欢音乐。", rom: "tā fēicháng xǐhuan yīnyuè.", fr: "Il aime énormément la musique." } },
    { id: "zh.chabuduo-a2-u08-l04", en: "差不多", rom: "chàbuduō", fr: "presque / à peu près", exemple: { en: "我们差不多大。", rom: "wǒmen chàbuduō dà.", fr: "Nous avons à peu près le même âge." } },
  ],
  grammaire: `## Deux « un peu »
| | Place | Sens |
|---|---|---|
| *有点儿* | **avant** l'adjectif | un peu trop, ça me gêne |
| *一点儿* | **après** l'adjectif | un peu plus |
| *一点儿* | **avant** un nom | un peu de |

- *这个**有点儿**贵。* (zhège yǒudiǎnr guì) — C'est un peu cher.
- *便宜**一点儿**，好吗？* (piányi yìdiǎnr, hǎo ma) — Un peu moins cher, d'accord ?
- *喝**一点儿**水。* (hē yìdiǎnr shuǐ) — Bois un peu d'eau.

## Du moins au plus
*不太* (bú tài) pas très → *比较* (bǐjiào) assez → *很* (hěn) → *非常* (fēicháng) → *太…了* (tài… le)

## 太…了 : trop, ou tellement !
*太贵**了**！* trop cher ; *太好**了**！* (tài hǎo le) génial !

## Pas du tout
*一点儿**也不**累* (yìdiǎnr yě bú lèi) — pas du tout fatigué`,
  romanisation: {"有点儿":"yǒudiǎnr","有点":"yǒudiǎn","一点儿":"yìdiǎnr","一点":"yìdiǎn","便宜一点儿，好吗？":"piányi yìdiǎnr, hǎo ma?","有点儿便宜，好吗？":"yǒudiǎnr piányi, hǎo ma?","一点儿便宜，好吗？":"yìdiǎnr piányi, hǎo ma?","这件衣服太贵了。":"zhè jiàn yīfu tài guì le."},
  exercices: [
    { type: "trous", question: "今天___冷。", indice: "un peu (trop)", reponses: ["有点儿 / 有点"] },
    { type: "paires", paires: [["有点儿", "un peu (trop)"], ["一点儿", "un peu de / un peu plus"], ["太…了", "trop / tellement"], ["够", "suffire / assez"], ["非常", "extrêmement"]] },
    { type: "trous", question: "我会说___中文。", indice: "un peu de", reponses: ["一点儿 / 一点"] },
    { type: "ordre", question: "Il fait un peu froid aujourd'hui.", mots: ["今天", "有点儿", "冷。"], reponses: ["今天 有点儿 冷。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Un peu moins cher ? »", options: ["便宜一点儿，好吗？", "有点儿便宜，好吗？", "一点儿便宜，好吗？"], reponse: "便宜一点儿，好吗？" },
    { type: "dictee", audio: "我会说一点儿中文。", traduction: "Je parle un peu chinois.", reponses: ["我会说一点儿中文。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 一点儿也不累 »", options: ["pas du tout fatigué", "un peu fatigué", "trop fatigué"], reponse: "pas du tout fatigué" },
    { type: "ecoute", audio: "这件衣服太贵了。", traduction: "Ce vêtement est trop cher.", options: ["这件衣服太贵了。", "钱不够，怎么办？", "他非常喜欢音乐。"], reponse: "这件衣服太贵了。" },
    { type: "traduction", sens: "fr-en", question: "Ce vêtement est trop cher.", reponses: ["这件衣服太贵了。"] },
    { type: "ordre", question: "Nous avons à peu près le même âge.", mots: ["我们", "差不多", "大。"], reponses: ["我们 差不多 大。"] },
    { type: "dictee", audio: "他非常喜欢音乐。", traduction: "Il aime énormément la musique.", reponses: ["他非常喜欢音乐。"] },
  ],
});

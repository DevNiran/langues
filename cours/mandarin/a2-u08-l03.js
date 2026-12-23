Cours.lecon("mandarin", {
  id: "a2-u08-l03",
  titre: "给, 跟, 对, 离 : les prépositions",
  objectifs: ["Dire à qui, avec qui", "Dire la distance", "Placer la préposition avant le verbe"],
  vocabulaire: [
    { id: "zh.gei", en: "给", rom: "gěi", fr: "à / pour (quelqu'un)", exemple: { en: "我给妈妈打电话。", rom: "wǒ gěi māma dǎ diànhuà.", fr: "Je téléphone à ma mère." } },
    { id: "zh.gen", en: "跟", rom: "gēn", fr: "avec", exemple: { en: "你跟谁一起去？", rom: "nǐ gēn shéi yìqǐ qù?", fr: "Tu y vas avec qui ?" } },
    { id: "zh.dui-a2-u08-l03", en: "对", rom: "duì", fr: "envers / à", exemple: { en: "他对我很好。", rom: "tā duì wǒ hěn hǎo.", fr: "Il est très gentil avec moi." } },
    { id: "zh.li", en: "离", rom: "lí", fr: "(distance) de", exemple: { en: "我家离公司很远。", rom: "wǒ jiā lí gōngsī hěn yuǎn.", fr: "Ma maison est loin du bureau." } },
    { id: "zh.wang-a2-u08-l03", en: "往", rom: "wǎng", fr: "vers", exemple: { en: "往前走五分钟。", rom: "wǎng qián zǒu wǔ fēnzhōng.", fr: "Marchez cinq minutes tout droit." } },
    { id: "zh.wei", en: "为", rom: "wèi", fr: "pour / en faveur de", exemple: { en: "我真为你高兴。", rom: "wǒ zhēn wèi nǐ gāoxìng.", fr: "Je suis vraiment content pour toi." } },
    { id: "zh.yong", en: "用", rom: "yòng", fr: "avec (un outil) / utiliser", exemple: { en: "请用中文说。", rom: "qǐng yòng Zhōngwén shuō.", fr: "Dites-le en chinois." } },
  ],
  grammaire: `## Toujours avant le verbe
| Qui | Préposition + nom | Verbe |
|---|---|---|
| *我* | *给妈妈* | *打电话* |
| *他* | *跟朋友* | *吃饭* |
| *我* | *用筷子* | *吃饭* |

Jamais *我打电话给妈妈* en exercice : possible dans le sud, mais l'ordre standard est *给* d'abord.

## La négation avant la préposition
*我**不**跟他去。* (wǒ bù gēn tā qù) — Je n'y vais pas avec lui.

## Avec : trois mots
| Français | Chinois |
|---|---|
| avec un ami | ***跟 / 和**朋友* |
| avec des baguettes | ***用**筷子* (yòng kuàizi) |
| gentil avec moi | ***对**我好* |

## 离 : A 离 B + distance
*学校**离**地铁站五百米。* (xuéxiào lí dìtiě zhàn wǔ bǎi mǐ) — L'école est à cinq cents mètres du métro.`,
  romanisation: {"给":"gěi","离":"lí","用筷子吃饭":"yòng kuàizi chīfàn","跟筷子吃饭":"gēn kuàizi chīfàn","吃饭用筷子跟":"chīfàn yòng kuàizi gēn","我不跟他去。":"wǒ bù gēn tā qù.","我跟不他去。":"wǒ gēn bù tā qù.","我去不跟他。":"wǒ qù bù gēn tā.","他对我很好。":"tā duì wǒ hěn hǎo."},
  exercices: [
    { type: "trous", question: "我___妈妈打电话。", indice: "à", reponses: ["给"] },
    { type: "paires", paires: [["给", "à / pour (quelqu'un)"], ["跟", "avec"], ["对", "envers / à"], ["离", "(distance) de"], ["往", "vers"]] },
    { type: "trous", question: "我家___公司很远。", indice: "(distance) de", reponses: ["离"] },
    { type: "ordre", question: "Je téléphone à ma mère.", mots: ["我", "给", "妈妈", "打", "电话。"], reponses: ["我 给 妈妈 打 电话。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« manger avec des baguettes »", options: ["用筷子吃饭", "跟筷子吃饭", "吃饭用筷子跟"], reponse: "用筷子吃饭" },
    { type: "dictee", audio: "你跟谁一起去？", traduction: "Tu y vas avec qui ?", reponses: ["你跟谁一起去？"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je n'y vais pas avec lui. »", options: ["我不跟他去。", "我跟不他去。", "我去不跟他。"], reponse: "我不跟他去。" },
    { type: "ecoute", audio: "他对我很好。", traduction: "Il est très gentil avec moi.", options: ["他对我很好。", "我家离公司很远。", "往前走五分钟。"], reponse: "他对我很好。" },
    { type: "traduction", sens: "fr-en", question: "Il est très gentil avec moi.", reponses: ["他对我很好。"] },
    { type: "ordre", question: "Dites-le en chinois.", mots: ["请", "用", "中文", "说。"], reponses: ["请 用 中文 说。"] },
    { type: "dictee", audio: "我真为你高兴。", traduction: "Je suis vraiment content pour toi.", reponses: ["我真为你高兴。"] },
  ],
});

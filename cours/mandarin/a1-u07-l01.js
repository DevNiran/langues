Cours.lecon("mandarin", {
  id: "a1-u07-l01",
  titre: "Les mots interrogatifs",
  objectifs: ["Connaître les mots interrogatifs", "Les laisser à leur place", "Demander pourquoi et comment"],
  vocabulaire: [
    { id: "zh.shenme", en: "什么", rom: "shénme", fr: "quoi / quel", exemple: { en: "你想吃什么？", rom: "nǐ xiǎng chī shénme?", fr: "Que veux-tu manger ?" } },
    { id: "zh.shei", en: "谁", rom: "shéi", fr: "qui", note: "Aussi prononcé shuí.", exemple: { en: "他是谁？", rom: "tā shì shéi?", fr: "Qui est-ce ?" } },
    { id: "zh.zenme", en: "怎么", rom: "zěnme", fr: "comment", exemple: { en: "这个字怎么读？", rom: "zhège zì zěnme dú?", fr: "Comment se lit ce caractère ?" } },
    { id: "zh.weishenme", en: "为什么", rom: "wèishénme", fr: "pourquoi", exemple: { en: "你为什么学中文？", rom: "nǐ wèishénme xué Zhōngwén?", fr: "Pourquoi apprends-tu le chinois ?" } },
    { id: "zh.shenme-shihou", en: "什么时候", rom: "shénme shíhou", fr: "quand", exemple: { en: "你什么时候来？", rom: "nǐ shénme shíhou lái?", fr: "Quand viens-tu ?" } },
    { id: "zh.zenmeyang", en: "怎么样", rom: "zěnmeyàng", fr: "comment est / ça va ?", exemple: { en: "这家饭馆怎么样？", rom: "zhè jiā fànguǎn zěnmeyàng?", fr: "Il est comment, ce restaurant ?" } },
  ],
  grammaire: `## La question garde l'ordre de la réponse
| Question | Réponse |
|---|---|
| *你吃**什么**？* | *我吃**米饭**。* |
| *他是**谁**？* | *他是**我哥哥**。* |
| *你去**哪儿**？* | *我去**北京**。* |

On remplace simplement l'inconnue. Et **pas de 吗** !

## Tous les mots
| | |
|---|---|
| *什么* | quoi |
| *谁* | qui |
| *哪儿 / 哪里* | où |
| *哪* + classificateur | lequel |
| *什么时候* | quand |
| *为什么* | pourquoi |
| *怎么* + verbe | comment (faire) |
| *几 / 多少* | combien |

## Répondre à pourquoi
*因为…* (yīnwèi) — parce que…

## Les phrases qui sauvent
- *这个用中文**怎么说**？* (zhège yòng Zhōngwén zěnme shuō) — Comment dit-on ça en chinois ?
- *这是**什么意思**？* (zhè shì shénme yìsi) — Qu'est-ce que ça veut dire ?`,
  romanisation: {"谁":"shéi","什么":"shénme","你去哪儿？":"nǐ qù nǎr","哪儿你去？":"nǎr nǐ qù","你去哪儿吗？":"nǐ qù nǎr ma","为什么？":"wèishénme","你什么时候来？":"nǐ shénme shíhou lái"},
  exercices: [
    { type: "trous", question: "他是___？", indice: "qui", reponses: ["谁"] },
    { type: "paires", paires: [["什么", "quoi / quel"], ["谁", "qui"], ["怎么", "comment"], ["为什么", "pourquoi"], ["什么时候", "quand"]] },
    { type: "trous", question: "你想吃___？", indice: "quoi", reponses: ["什么"] },
    { type: "ordre", question: "Que veux-tu manger ?", mots: ["你", "想", "吃", "什么？"], reponses: ["你 想 吃 什么？"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Où vas-tu ? »", options: ["你去哪儿？", "哪儿你去？", "你去哪儿吗？"], reponse: "你去哪儿？" },
    { type: "dictee", audio: "你为什么学中文？", traduction: "Pourquoi apprends-tu le chinois ?", reponses: ["你为什么学中文？"] },
    { type: "traduction", sens: "fr-en", question: "Pourquoi ?", reponses: ["为什么？"] },
    { type: "ecoute", audio: "你什么时候来？", traduction: "Quand viens-tu ?", options: ["你什么时候来？", "这家饭馆怎么样？", "他是谁？"], reponse: "你什么时候来？" },
    { type: "traduction", sens: "fr-en", question: "Quand viens-tu ?", reponses: ["你什么时候来？"] },
    { type: "ordre", question: "Qui est-ce ?", mots: ["他", "是谁？"], reponses: ["他 是谁？"] },
    { type: "dictee", audio: "这家饭馆怎么样？", traduction: "Il est comment, ce restaurant ?", reponses: ["这家饭馆怎么样？"] },
  ],
});

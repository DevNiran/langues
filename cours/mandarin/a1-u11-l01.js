Cours.lecon("mandarin", {
  id: "a1-u11-l01",
  titre: "了 et 过",
  objectifs: ["Dire qu'une action est faite", "Dire qu'on a déjà vécu quelque chose", "Nier au passé"],
  vocabulaire: [
    { id: "zh.le", en: "了", rom: "le", fr: "(action accomplie)", exemple: { en: "我买了一本书。", rom: "wǒ mǎi le yì běn shū.", fr: "J'ai acheté un livre." } },
    { id: "zh.guo", en: "过", rom: "guo", fr: "(expérience)", exemple: { en: "你去过中国吗？", rom: "nǐ qù guo Zhōngguó ma?", fr: "Es-tu déjà allé en Chine ?" } },
    { id: "zh.mei", en: "没", rom: "méi", fr: "(négation du passé)", exemple: { en: "他昨天没来。", rom: "tā zuótiān méi lái.", fr: "Il n'est pas venu hier." } },
    { id: "zh.yijing", en: "已经", rom: "yǐjīng", fr: "déjà", exemple: { en: "他已经走了。", rom: "tā yǐjīng zǒu le.", fr: "Il est déjà parti." } },
    { id: "zh.hai-mei", en: "还没", rom: "hái méi", fr: "pas encore", exemple: { en: "我还没吃饭。", rom: "wǒ hái méi chī fàn.", fr: "Je n'ai pas encore mangé." } },
    { id: "zh.yiqian", en: "以前", rom: "yǐqián", fr: "avant / autrefois", exemple: { en: "我以前住在上海。", rom: "wǒ yǐqián zhù zài Shànghǎi.", fr: "Avant, j'habitais à Shanghai." } },
  ],
  grammaire: `## Pas de passé, mais un « accompli »
| | Idée | Exemple |
|---|---|---|
| verbe + *了* | c'est **fait** | *我吃**了*** j'ai mangé |
| verbe + *过* | je l'ai **déjà vécu** | *我吃**过**北京烤鸭* j'ai déjà mangé du canard laqué |

## Négation : 没, et 了 disparaît
- *我**没**吃。* — Je n'ai pas mangé. (*没吃了* ✘)
- *我**没**吃**过**。* — Je n'en ai jamais mangé. (*过* reste)

## Question
*你吃**了吗**？* ou *你吃**了没有**？*
*你吃了吗？* sert aussi à **saluer**.

## Pas de 了 pour…
- une habitude passée : *我以前**常常**去。* (chángcháng)
- un état : *昨天**很冷**。*
- *是, 喜欢, 想…*

Le moment suffit : *昨天, 去年, 以前*.`,
  romanisation: {"了":"le","过":"guo","没":"méi","没有":"méiyǒu","昨天很冷。":"zuótiān hěn lěng","昨天很冷了。":"zuótiān hěn lěng le","昨天冷过。":"zuótiān lěng guo","我还没吃饭。":"wǒ hái méi chī fàn","我还没吃。":"wǒ hái méi chī","我还没有吃饭。":"wǒ hái méiyǒu chī fàn"},
  exercices: [
    { type: "trous", question: "我买___一本书。", indice: "(accompli)", reponses: ["了"] },
    { type: "paires", paires: [["了", "(action accomplie)"], ["过", "(expérience)"], ["没", "(négation du passé)"], ["已经", "déjà"], ["还没", "pas encore"]] },
    { type: "trous", question: "你去___中国吗？", indice: "déjà (expérience)", reponses: ["过"] },
    { type: "ordre", question: "J'ai acheté un livre.", mots: ["我", "买了", "一本书。"], reponses: ["我 买了 一本书。"] },
    { type: "trous", question: "他昨天___来。", indice: "n'est pas", reponses: ["没 / 没有"] },
    { type: "dictee", audio: "你去过中国吗？", traduction: "Es-tu déjà allé en Chine ?", reponses: ["你去过中国吗？"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Hier, il faisait froid. »", options: ["昨天很冷。", "昨天很冷了。", "昨天冷过。"], reponse: "昨天很冷。" },
    { type: "ecoute", audio: "他昨天没来。", traduction: "Il n'est pas venu hier.", options: ["他昨天没来。", "他已经走了。", "我还没吃饭。"], reponse: "他昨天没来。" },
    { type: "traduction", sens: "fr-en", question: "Je n'ai pas encore mangé.", reponses: ["我还没吃饭。 / 我还没吃。 / 我还没有吃饭。"] },
    { type: "ordre", question: "Avant, j'habitais à Shanghai.", mots: ["我", "以前", "住在", "上海。"], reponses: ["我 以前 住在 上海。"] },
    { type: "dictee", audio: "我还没吃饭。", traduction: "Je n'ai pas encore mangé.", reponses: ["我还没吃饭。"] },
  ],
});

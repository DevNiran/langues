Cours.lecon("mandarin", {
  id: "a1-u11-l01",
  titre: "了 : c'est fait",
  objectifs: ["Dire qu'une action est faite", "La nier avec 没", "Savoir quand 了 ne se met pas"],
  vocabulaire: [
    { id: "zh.le", en: "了", rom: "le", fr: "(action accomplie)", exemple: { en: "我买了一本书。", rom: "wǒ mǎi le yì běn shū.", fr: "J'ai acheté un livre." } },
    { id: "zh.mei", en: "没", rom: "méi", fr: "(négation du passé)", exemple: { en: "他昨天没来。", rom: "tā zuótiān méi lái.", fr: "Il n'est pas venu hier." } },
    { id: "zh.yijing", en: "已经", rom: "yǐjīng", fr: "déjà", exemple: { en: "他已经走了。", rom: "tā yǐjīng zǒu le.", fr: "Il est déjà parti." } },
    { id: "zh.hai-mei", en: "还没", rom: "hái méi", fr: "pas encore", exemple: { en: "我还没吃饭。", rom: "wǒ hái méi chīfàn.", fr: "Je n'ai pas encore mangé." } },
    { id: "zh.gangcai", en: "刚才", rom: "gāngcái", fr: "tout à l'heure, à l'instant", exemple: { en: "你刚才去哪儿了？", rom: "nǐ gāngcái qù nǎr le?", fr: "Où étais-tu tout à l'heure ?" } },
    { id: "zh.wang", en: "忘", rom: "wàng", fr: "oublier", exemple: { en: "我忘了他的名字。", rom: "wǒ wàng le tā de míngzi.", fr: "J'ai oublié son nom." } },
  ],
  grammaire: `## Pas de passé, mais un « accompli »
verbe + **了** : l'action est **faite**.
| | |
|---|---|
| *我吃。* | je mange |
| *我吃**了**。* | j'ai mangé |
| *我吃**了**两个。* (wǒ chī le liǎng ge) | j'en ai mangé deux |

## Négation : 没, et 了 disparaît
*我**没**吃。* — Je n'ai pas mangé. (*没吃了* ✘)

## Question
*你吃**了吗**？* ou *你吃**了没有**？* — Tu as mangé ?
La première sert aussi à **saluer** : on répond simplement *吃了*.

## Pas de 了 pour…
| | |
|---|---|
| une habitude passée | *我以前**常常**去。* (chángcháng) |
| un état | *昨天**很冷**。* |
| *是, 喜欢, 想…* | *我小时候**喜欢**狗。* |

Le moment suffit : *昨天, 去年, 以前* (yǐqián, avant).`,
  romanisation: {"了":"le","没":"méi","没有":"méiyǒu","昨天很冷。":"zuótiān hěn lěng.","昨天很冷了。":"zuótiān hěn lěng le.","昨天冷了很。":"zuótiān lěng le hěn.","我没吃。":"wǒ méi chī.","我没吃了。":"wǒ méi chī le.","我不吃了吗。":"wǒ bù chī le ma.","我还没吃饭。":"wǒ hái méi chīfàn.","我还没吃。":"wǒ hái méi chī.","我还没有吃饭。":"wǒ hái méiyǒu chīfàn."},
  exercices: [
    { type: "trous", question: "我买___一本书。", indice: "(accompli)", reponses: ["了"] },
    { type: "paires", paires: [["了", "(action accomplie)"], ["没", "(négation du passé)"], ["已经", "déjà"], ["还没", "pas encore"], ["刚才", "tout à l'heure, à l'instant"]] },
    { type: "trous", question: "他昨天___来。", indice: "n'est pas", reponses: ["没 / 没有"] },
    { type: "ordre", question: "J'ai acheté un livre.", mots: ["我", "买了", "一", "本", "书。"], reponses: ["我 买了 一 本 书。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Hier, il faisait froid. »", options: ["昨天很冷。", "昨天很冷了。", "昨天冷了很。"], reponse: "昨天很冷。" },
    { type: "dictee", audio: "他昨天没来。", traduction: "Il n'est pas venu hier.", reponses: ["他昨天没来。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je n'ai pas mangé. »", options: ["我没吃。", "我没吃了。", "我不吃了吗。"], reponse: "我没吃。" },
    { type: "ecoute", audio: "他已经走了。", traduction: "Il est déjà parti.", options: ["他已经走了。", "我还没吃饭。", "你刚才去哪儿了？"], reponse: "他已经走了。" },
    { type: "traduction", sens: "fr-en", question: "Je n'ai pas encore mangé.", reponses: ["我还没吃饭。 / 我还没吃。 / 我还没有吃饭。"] },
    { type: "ordre", question: "J'ai oublié son nom.", mots: ["我", "忘了", "他的", "名字。"], reponses: ["我 忘了 他的 名字。"] },
    { type: "dictee", audio: "你刚才去哪儿了？", traduction: "Où étais-tu tout à l'heure ?", reponses: ["你刚才去哪儿了？"] },
  ],
});

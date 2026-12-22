Cours.lecon("mandarin", {
  id: "a1-u10-l02",
  titre: "Comparer avec 比",
  objectifs: ["Comparer avec 比", "Dire pas aussi… que", "Dire le plus"],
  vocabulaire: [
    { id: "zh.bi", en: "比", rom: "bǐ", fr: "que (comparaison)", exemple: { en: "今天比昨天冷。", rom: "jīntiān bǐ zuótiān lěng.", fr: "Il fait plus froid qu'hier." } },
    { id: "zh.geng", en: "更", rom: "gèng", fr: "encore plus", exemple: { en: "这个更便宜。", rom: "zhège gèng piányi.", fr: "Celui-ci est encore moins cher." } },
    { id: "zh.zui", en: "最", rom: "zuì", fr: "le plus", exemple: { en: "我最喜欢夏天。", rom: "wǒ zuì xǐhuan xiàtiān.", fr: "Je préfère l'été à tout." } },
    { id: "zh.yiyang", en: "一样", rom: "yíyàng", fr: "pareil", exemple: { en: "我们一样高。", rom: "wǒmen yíyàng gāo.", fr: "Nous sommes de la même taille." } },
    { id: "zh.gao", en: "高", rom: "gāo", fr: "grand (taille) / haut", exemple: { en: "他比我高一点儿。", rom: "tā bǐ wǒ gāo yìdiǎnr.", fr: "Il est un peu plus grand que moi." } },
    { id: "zh.kuai-a1-u10-l02", en: "快", rom: "kuài", fr: "rapide", exemple: { en: "高铁比汽车快。", rom: "gāotiě bǐ qìchē kuài.", fr: "Le TGV est plus rapide que la voiture." } },
  ],
  grammaire: `## A 比 B + adjectif
*他**比**我高。* (tā bǐ wǒ gāo) — Il est plus grand que moi.

**Pas de 很** ici ! *他比我很高* ✘

## De combien ? après l'adjectif
| | |
|---|---|
| *高**一点儿*** | un peu plus grand |
| *高**多了*** (duō le) | beaucoup plus grand |
| *大**三岁*** | trois ans de plus |

## Moins que : 没有
*我**没有**他高。* (wǒ méiyǒu tā gāo) — Je ne suis **pas aussi** grand **que** lui.

## Pareil
*A **跟** B **一样** + adjectif* : *我**跟**你**一样**大。* (wǒ gēn nǐ yíyàng dà) — J'ai le même âge que toi.

## Le plus : 最
*世界上**最**高的山* (shìjiè shàng zuì gāo de shān) — la plus haute montagne du monde`,
  romanisation: {"比":"bǐ","最":"zuì","他比我高。":"tā bǐ wǒ gāo","他比我很高。":"tā bǐ wǒ hěn gāo","他高比我。":"tā gāo bǐ wǒ","我们一样高。":"wǒmen yíyàng gāo"},
  exercices: [
    { type: "trous", question: "今天___昨天冷。", indice: "que", reponses: ["比"] },
    { type: "paires", paires: [["比", "que (comparaison)"], ["更", "encore plus"], ["最", "le plus"], ["一样", "pareil"], ["高", "grand (taille) / haut"]] },
    { type: "trous", question: "我___喜欢夏天。", indice: "le plus", reponses: ["最"] },
    { type: "ordre", question: "Il fait plus froid qu'hier.", mots: ["今天", "比", "昨天", "冷。"], reponses: ["今天 比 昨天 冷。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il est plus grand que moi. »", options: ["他比我高。", "他比我很高。", "他高比我。"], reponse: "他比我高。" },
    { type: "dictee", audio: "这个更便宜。", traduction: "Celui-ci est encore moins cher.", reponses: ["这个更便宜。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 我没有他高 »", options: ["Je suis moins grand que lui.", "Je suis plus grand que lui.", "Nous sommes de la même taille."], reponse: "Je suis moins grand que lui." },
    { type: "ecoute", audio: "我最喜欢夏天。", traduction: "Je préfère l'été à tout.", options: ["我最喜欢夏天。", "我们一样高。", "他比我高一点儿。"], reponse: "我最喜欢夏天。" },
    { type: "traduction", sens: "fr-en", question: "Nous sommes de la même taille.", reponses: ["我们一样高。"] },
    { type: "ordre", question: "Le TGV est plus rapide que la voiture.", mots: ["高铁", "比", "汽车", "快。"], reponses: ["高铁 比 汽车 快。"] },
    { type: "dictee", audio: "他比我高一点儿。", traduction: "Il est un peu plus grand que moi.", reponses: ["他比我高一点儿。"] },
  ],
});

Cours.lecon("mandarin", {
  id: "a2-u08-l05",
  titre: "又, 再, 还 : encore",
  objectifs: ["Dire encore au passé", "Dire encore au futur", "Dire toujours, en plus"],
  vocabulaire: [
    { id: "zh.zai-a2-u08-l05", en: "再", rom: "zài", fr: "encore (à venir)", exemple: { en: "请再说一遍。", rom: "qǐng zài shuō yí biàn.", fr: "Répétez, s'il vous plaît." } },
    { id: "zh.you-a2-u08-l05", en: "又", rom: "yòu", fr: "encore (déjà arrivé)", exemple: { en: "他今天又迟到了。", rom: "tā jīntiān yòu chídào le.", fr: "Il est encore arrivé en retard aujourd'hui." } },
    { id: "zh.hai", en: "还", rom: "hái", fr: "encore, toujours / en plus", exemple: { en: "你还想吃什么？", rom: "nǐ hái xiǎng chī shénme?", fr: "Que veux-tu manger d'autre ?" } },
    { id: "zh.hai-mei", en: "还没", rom: "hái méi", fr: "pas encore", exemple: { en: "我还没吃饭。", rom: "wǒ hái méi chīfàn.", fr: "Je n'ai pas encore mangé." } },
    { id: "zh.bu-zai", en: "不再", rom: "bú zài", fr: "ne… plus", exemple: { en: "我不再抽烟了。", rom: "wǒ bú zài chōuyān le.", fr: "Je ne fume plus." } },
    { id: "zh.yi-bian", en: "一遍", rom: "yí biàn", fr: "une fois (du début à la fin)", exemple: { en: "这本书我看了两遍。", rom: "zhè běn shū wǒ kàn le liǎng biàn.", fr: "J'ai lu ce livre deux fois." } },
  ],
  grammaire: `## Trois « encore »
| Mot | Quand ? | Exemple |
|---|---|---|
| *又* | c'est **arrivé** | *他**又**来了。* (tā yòu lái le) |
| *再* | ce n'est **pas encore** arrivé | *明天**再**来。* (míngtiān zài lái) |
| *还* | ça **continue**, ou en plus | *他**还**在睡觉。* (tā hái zài shuìjiào) |

## 再, c'est aussi « d'abord… ensuite »
*先吃饭，**再**看电影。* (xiān chīfàn, zài kàn diànyǐng) — D'abord on mange, ensuite on regarde un film.

## Une fois : trois compteurs
| Mot | Pour |
|---|---|
| *次* cì | le nombre de fois |
| *遍* biàn | du début à la fin (livre, phrase) |
| *一下* yíxià | un petit coup, un instant |

*等**一下**。* (děng yíxià) — Attends un instant.

## 又…又… : à la fois
*这家饭馆**又**便宜**又**好吃。* (zhè jiā fànguǎn yòu piányi yòu hǎochī) — Ce restaurant est à la fois bon marché et bon.`,
  romanisation: {"再":"zài","又":"yòu","还":"hái","你还想吃什么？":"nǐ hái xiǎng chī shénme?","你还要吃什么？":"nǐ hái yào chī shénme?"},
  exercices: [
    { type: "trous", question: "请___说一遍。", indice: "encore (à venir)", reponses: ["再"] },
    { type: "paires", paires: [["再", "encore (à venir)"], ["又", "encore (déjà arrivé)"], ["还", "encore, toujours / en plus"], ["还没", "pas encore"], ["不再", "ne… plus"]] },
    { type: "trous", question: "他今天___迟到了。", indice: "encore (arrivé)", reponses: ["又"] },
    { type: "ordre", question: "Répétez, s'il vous plaît.", mots: ["请", "再", "说", "一", "遍。"], reponses: ["请 再 说 一 遍。"] },
    { type: "trous", question: "我___没吃饭。", indice: "pas encore", reponses: ["还"] },
    { type: "dictee", audio: "他今天又迟到了。", traduction: "Il est encore arrivé en retard aujourd'hui.", reponses: ["他今天又迟到了。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 又便宜又好吃 »", options: ["à la fois bon marché et bon", "encore moins cher", "plus cher mais bon"], reponse: "à la fois bon marché et bon" },
    { type: "ecoute", audio: "你还想吃什么？", traduction: "Que veux-tu manger d'autre ?", options: ["你还想吃什么？", "我还没吃饭。", "我不再抽烟了。"], reponse: "你还想吃什么？" },
    { type: "traduction", sens: "fr-en", question: "Que veux-tu manger d'autre ?", reponses: ["你还想吃什么？ / 你还要吃什么？"] },
    { type: "ordre", question: "J'ai lu ce livre deux fois.", mots: ["这", "本", "书", "我", "看", "了", "两", "遍。"], reponses: ["这 本 书 我 看 了 两 遍。"] },
    { type: "dictee", audio: "我不再抽烟了。", traduction: "Je ne fume plus.", reponses: ["我不再抽烟了。"] },
  ],
});

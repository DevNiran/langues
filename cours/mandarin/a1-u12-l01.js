Cours.lecon("mandarin", {
  id: "a1-u12-l01",
  titre: "Les transports",
  objectifs: ["Dire où l'on va et comment", "Acheter un billet", "Prendre un taxi"],
  vocabulaire: [
    { id: "zh.qu", en: "去", rom: "qù", fr: "aller", exemple: { en: "你怎么去机场？", rom: "nǐ zěnme qù jīchǎng?", fr: "Comment vas-tu à l'aéroport ?" } },
    { id: "zh.zuo", en: "坐", rom: "zuò", fr: "prendre (un transport) / s'asseoir", exemple: { en: "我坐地铁上班。", rom: "wǒ zuò dìtiě shàngbān.", fr: "Je vais au travail en métro." } },
    { id: "zh.huochezhan", en: "火车站", rom: "huǒchēzhàn", fr: "gare", exemple: { en: "火车站离这儿远吗？", rom: "huǒchēzhàn lí zhèr yuǎn ma?", fr: "La gare est-elle loin d'ici ?" } },
    { id: "zh.piao", en: "票", rom: "piào", fr: "billet", exemple: { en: "我要一张去上海的票。", rom: "wǒ yào yì zhāng qù Shànghǎi de piào.", fr: "Je voudrais un billet pour Shanghai." } },
    { id: "zh.chuzuche", en: "出租车", rom: "chūzūchē", fr: "taxi", exemple: { en: "我们坐出租车吧。", rom: "wǒmen zuò chūzūchē ba.", fr: "Prenons un taxi." } },
    { id: "zh.cong-dao", en: "从…到…", rom: "cóng dào", fr: "de… à…", exemple: { en: "从北京到上海要多久？", rom: "cóng Běijīng dào Shànghǎi yào duō jiǔ?", fr: "Combien de temps faut-il de Pékin à Shanghai ?" } },
  ],
  grammaire: `## L'ordre : moyen, puis destination
**qui + 坐 + transport + 去 + lieu** :
*我**坐飞机**去中国。* (wǒ zuò fēijī qù Zhōngguó) — Je vais en Chine en avion.

## Quel verbe ?
| | |
|---|---|
| *坐* zuò | être passager : train, bus, avion |
| *开* kāi | conduire |
| *骑* qí | à califourchon : vélo, cheval |
| *走路* zǒulù | à pied |

## Transports
*飞机* fēijī avion, *火车* huǒchē train, *高铁* gāotiě TGV, *公共汽车* gōnggòng qìchē bus, *地铁* dìtiě métro, *自行车* zìxíngchē vélo

## Aller et venir
*去* s'éloigne de moi, *来* (lái) vient vers moi. *你来不来？* — Tu viens ?

## Loin de : 离
A **离** B **远 / 近** (yuǎn / jìn) : *我家**离**学校很**近**。* — Ma maison est près de l'école.

## 吧 : proposer
*走**吧**！* (zǒu ba) — Allons-y !`,
  romanisation: {"坐":"zuò","骑":"qí","开":"kāi","我坐飞机去中国。":"wǒ zuò fēijī qù Zhōngguó","我去中国坐飞机吗。":"wǒ qù Zhōngguó zuò fēijī ma","飞机去我中国。":"fēijī qù wǒ Zhōngguó","走吧！":"zǒu ba","我们走吧！":"wǒmen zǒu ba","离":"lí"},
  exercices: [
    { type: "trous", question: "我___地铁上班。", indice: "prends", reponses: ["坐"] },
    { type: "paires", paires: [["去", "aller"], ["坐", "prendre (un transport) / s'asseoir"], ["火车站", "gare"], ["票", "billet"], ["出租车", "taxi"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour le vélo, on emploie", options: ["骑", "坐", "开"], reponse: "骑" },
    { type: "ordre", question: "Comment vas-tu à l'aéroport ?", mots: ["你", "怎么去", "机场？"], reponses: ["你 怎么去 机场？"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je vais en Chine en avion. »", options: ["我坐飞机去中国。", "我去中国坐飞机吗。", "飞机去我中国。"], reponse: "我坐飞机去中国。" },
    { type: "dictee", audio: "我坐地铁上班。", traduction: "Je vais au travail en métro.", reponses: ["我坐地铁上班。"] },
    { type: "traduction", sens: "fr-en", question: "Allons-y !", reponses: ["走吧！ / 我们走吧！"] },
    { type: "ecoute", audio: "火车站离这儿远吗？", traduction: "La gare est-elle loin d'ici ?", options: ["火车站离这儿远吗？", "我要一张去上海的票。", "我们坐出租车吧。"], reponse: "火车站离这儿远吗？" },
    { type: "trous", question: "我家___学校很近。", indice: "(à distance) de", reponses: ["离"] },
    { type: "ordre", question: "Combien de temps faut-il de Pékin à Shanghai ?", mots: ["从", "北京", "到", "上海", "要", "多久？"], reponses: ["从 北京 到 上海 要 多久？"] },
    { type: "dictee", audio: "我们坐出租车吧。", traduction: "Prenons un taxi.", reponses: ["我们坐出租车吧。"] },
  ],
});

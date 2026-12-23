Cours.lecon("mandarin", {
  id: "b1-u08-l01",
  titre: "着, 过, 起来, 下去",
  objectifs: ["Décrire un état qui dure", "Parler d'une expérience", "Dire « se mettre à » et « continuer »"],
  vocabulaire: [
    { id: "zh.zuozhe", en: "坐着", rom: "zuòzhe", fr: "être assis", exemple: { en: "他坐着看书。", rom: "tā zuòzhe kàn shū.", fr: "Il lit assis." } },
    { id: "zh.kaizhe", en: "开着", rom: "kāizhe", fr: "être ouvert, allumé", exemple: { en: "门开着，请进。", rom: "mén kāizhe, qǐng jìn.", fr: "La porte est ouverte, entrez." } },
    { id: "zh.quguo", en: "去过", rom: "qùguo", fr: "être déjà allé", exemple: { en: "你去过西安吗？", rom: "nǐ qùguo xī'ān ma?", fr: "Es-tu déjà allé à Xi'an ?" } },
    { id: "zh.xiao-qilai", en: "笑起来", rom: "xiào qǐlái", fr: "se mettre à rire", exemple: { en: "大家都笑起来了。", rom: "dàjiā dōu xiào qǐlái le.", fr: "Tout le monde s'est mis à rire." } },
    { id: "zh.shuo-xiaqu", en: "说下去", rom: "shuō xiàqù", fr: "continuer à parler", exemple: { en: "请你说下去。", rom: "qǐng nǐ shuō xiàqù.", fr: "Continuez, je vous en prie." } },
    { id: "zh.kan-qilai", en: "看起来", rom: "kàn qǐlái", fr: "avoir l'air", exemple: { en: "你看起来很累。", rom: "nǐ kàn qǐlái hěn lèi.", fr: "Tu as l'air fatigué." } },
  ],
  grammaire: `## Cinq façons de voir l'action
| Marque | Sens | Exemple |
|---|---|---|
| *(正)在 + verbe* | en train de | *他**在**穿衣服* (tā zài chuān yīfu) il s'habille |
| *verbe + 着* | état qui dure | *他穿**着**红衣服* (chuānzhe) il porte du rouge |
| *verbe + 了* | fait accompli | *他穿**了**大衣* |
| *verbe + 过* | déjà vécu | *他去**过**中国* |
| *verbe + 起来* | se mettre à | *下**起**雨**来**了* (xià qǐ yǔ lái le) il s'est mis à pleuvoir |

## 着 : deux emplois
- l'état : *墙上挂**着**一张画。* (qiángshang guàzhe yì zhāng huà) — Un tableau est accroché au mur.
- la manière : *站**着**吃* (zhànzhe chī) — manger debout

## 过 et 了
*我去**过**北京。* — J'y suis déjà allé (et j'en suis revenu). *他去北京**了**。* — Il est parti à Pékin (il y est). Négation : *没去**过*** — jamais allé.

## 起来 et 下去
- *起来* : commencer et continuer ; ou « à le voir » : *听**起来**不错* (tīng qǐlái búcuò) — ça a l'air bien (à entendre)
- *下去* : continuer ce qui est commencé : *坚持**下去*** (jiānchí xiàqù) — tenir bon`,
  romanisation: {"着":"zhe","过":"guo","她穿着红裙子。":"tā chuānzhe hóng qúnzi.","她在穿红裙子。":"tā zài chuān hóng qúnzi.","她穿过红裙子。":"tā chuānguo hóng qúnzi.","你看起来很累。":"nǐ kàn qǐlái hěn lèi.","你看上去很累。":"nǐ kàn shàngqù hěn lèi.","坚持下去！":"jiānchí xiàqù!","坚持起来！":"jiānchí qǐlái!","坚持过来！":"jiānchí guòlái!"},
  exercices: [
    { type: "trous", question: "门开___，请进。", indice: "état", reponses: ["着"] },
    { type: "paires", paires: [["坐着", "être assis"], ["开着", "être ouvert, allumé"], ["去过", "être déjà allé"], ["笑起来", "se mettre à rire"], ["说下去", "continuer à parler"]] },
    { type: "trous", question: "你去___西安吗？", indice: "déjà", reponses: ["过"] },
    { type: "ordre", question: "Il lit assis.", mots: ["他", "坐着", "看", "书。"], reponses: ["他 坐着 看 书。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il porte une robe rouge. » (état)", options: ["她穿着红裙子。", "她在穿红裙子。", "她穿过红裙子。"], reponse: "她穿着红裙子。" },
    { type: "dictee", audio: "门开着，请进。", traduction: "La porte est ouverte, entrez.", reponses: ["门开着，请进。"] },
    { type: "traduction", sens: "fr-en", question: "Tu as l'air fatigué.", reponses: ["你看起来很累。 / 你看上去很累。"] },
    { type: "ecoute", audio: "你去过西安吗？", traduction: "Es-tu déjà allé à Xi'an ?", options: ["你去过西安吗？", "大家都笑起来了。", "请你说下去。"], reponse: "你去过西安吗？" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Encourager quelqu'un à ne pas abandonner :", options: ["坚持下去！", "坚持起来！", "坚持过来！"], reponse: "坚持下去！" },
    { type: "ordre", question: "Tu as l'air fatigué.", mots: ["你", "看起来", "很", "累。"], reponses: ["你 看起来 很 累。"] },
    { type: "dictee", audio: "请你说下去。", traduction: "Continuez, je vous en prie.", reponses: ["请你说下去。"] },
  ],
});

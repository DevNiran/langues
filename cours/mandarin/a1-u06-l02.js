Cours.lecon("mandarin", {
  id: "a1-u06-l02",
  titre: "L'heure",
  objectifs: ["Demander l'heure", "Dire l'heure", "Placer le moment dans la phrase"],
  vocabulaire: [
    { id: "zh.ji-dian", en: "几点", rom: "jǐ diǎn", fr: "quelle heure", exemple: { en: "现在几点？", rom: "xiànzài jǐ diǎn?", fr: "Quelle heure est-il ?" } },
    { id: "zh.xianzai", en: "现在", rom: "xiànzài", fr: "maintenant", exemple: { en: "现在三点。", rom: "xiànzài sān diǎn.", fr: "Il est trois heures." } },
    { id: "zh.ban", en: "半", rom: "bàn", fr: "demi", exemple: { en: "我们七点半见。", rom: "wǒmen qī diǎn bàn jiàn.", fr: "On se voit à sept heures et demie." } },
    { id: "zh.zaoshang", en: "早上", rom: "zǎoshang", fr: "matin", exemple: { en: "我早上六点起床。", rom: "wǒ zǎoshang liù diǎn qǐchuáng.", fr: "Je me lève à six heures du matin." } },
    { id: "zh.wanshang", en: "晚上", rom: "wǎnshang", fr: "soir", exemple: { en: "晚上你做什么？", rom: "wǎnshang nǐ zuò shénme?", fr: "Que fais-tu le soir ?" } },
    { id: "zh.fenzhong", en: "分钟", rom: "fēnzhōng", fr: "minute (durée)", exemple: { en: "请等五分钟。", rom: "qǐng děng wǔ fēnzhōng.", fr: "Attendez cinq minutes, s'il vous plaît." } },
  ],
  grammaire: `## L'heure : nombre + 点
| | |
|---|---|
| 3 h | *三点* sān diǎn |
| 2 h | ***两**点* liǎng diǎn |
| 3 h 10 | *三点十分* sān diǎn shí fēn |
| 3 h 15 | *三点一刻* yí kè |
| 3 h 30 | *三点半* |
| 3 h 05 | *三点**零**五分* líng wǔ |

## Du plus grand au plus petit
*明天 → 早上 → 八点* : demain, matin, huit heures.

## La place du temps
**avant** le verbe, juste avant ou après le sujet :
- *我**八点**上班。* (wǒ bā diǎn shàngbān)
- ***八点**我上班。*

**Jamais** à la fin comme en français : *我上班八点* ✘

## Heure ou durée ?
| Moment | Durée |
|---|---|
| *三点* à 3 h | *三个小时* (sān ge xiǎoshí) 3 heures |
| | *三分钟* 3 minutes |

La durée, elle, vient **après** le verbe.`,
  romanisation: {"点":"diǎn","两点":"liǎng diǎn","二点":"èr diǎn","两小时":"liǎng xiǎoshí","我八点上班。":"wǒ bā diǎn shàngbān","我上班八点。":"wǒ shàngbān bā diǎn","点八我上班。":"diǎn bā wǒ shàngbān","现在三点。":"xiànzài sān diǎn","三点。":"sān diǎn","三点了。":"sān diǎn le","现在三点了。":"xiànzài sān diǎn le","半":"bàn"},
  exercices: [
    { type: "trous", question: "现在几___？", indice: "heure", reponses: ["点"] },
    { type: "paires", paires: [["几点", "quelle heure"], ["现在", "maintenant"], ["半", "demi"], ["早上", "matin"], ["晚上", "soir"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "2 heures", options: ["两点", "二点", "两小时"], reponse: "两点" },
    { type: "ordre", question: "On se voit à sept heures et demie.", mots: ["我们", "七点半", "见。"], reponses: ["我们 七点半 见。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je commence à huit heures. »", options: ["我八点上班。", "我上班八点。", "点八我上班。"], reponse: "我八点上班。" },
    { type: "dictee", audio: "我早上六点起床。", traduction: "Je me lève à six heures du matin.", reponses: ["我早上六点起床。"] },
    { type: "traduction", sens: "fr-en", question: "Il est trois heures.", reponses: ["现在三点。 / 三点。 / 三点了。 / 现在三点了。"] },
    { type: "ecoute", audio: "晚上你做什么？", traduction: "Que fais-tu le soir ?", options: ["晚上你做什么？", "请等五分钟。", "现在几点？"], reponse: "晚上你做什么？" },
    { type: "trous", question: "七点___", indice: "et demie", reponses: ["半"] },
    { type: "ordre", question: "Quelle heure est-il ?", mots: ["现在", "几点？"], reponses: ["现在 几点？"] },
    { type: "dictee", audio: "请等五分钟。", traduction: "Attendez cinq minutes, s'il vous plaît.", reponses: ["请等五分钟。"] },
  ],
});

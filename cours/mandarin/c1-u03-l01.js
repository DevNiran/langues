Cours.lecon("mandarin", {
  id: "c1-u03-l01",
  titre: "Les caractères traditionnels",
  objectifs: ["Reconnaître les caractères traditionnels", "Comprendre les simplifications", "Savoir où ils s'emploient"],
  vocabulaire: [
    { id: "zh.fantizi", en: "繁體字", rom: "fántǐzì", fr: "caractères traditionnels", exemple: { en: "台灣使用繁體字。", rom: "Táiwān shǐyòng fántǐzì.", fr: "Taïwan utilise les caractères traditionnels." } },
    { id: "zh.jiantizi", en: "簡體字", rom: "jiǎntǐzì", fr: "caractères simplifiés", exemple: { en: "我只會寫簡體字。", rom: "wǒ zhǐ huì xiě jiǎntǐzì.", fr: "Je ne sais écrire que les caractères simplifiés." } },
    { id: "zh.ai", en: "愛", rom: "ài", fr: "aimer (traditionnel)", note: "Simplifié : 爱, sans le cœur 心.", exemple: { en: "我愛我的家。", rom: "wǒ ài wǒ de jiā.", fr: "J'aime ma famille." } },
    { id: "zh.xue", en: "學", rom: "xué", fr: "étudier (traditionnel)", note: "Simplifié : 学.", exemple: { en: "他在學中文。", rom: "tā zài xué Zhōngwén.", fr: "Il apprend le chinois." } },
    { id: "zh.long", en: "龍", rom: "lóng", fr: "dragon (traditionnel)", note: "Simplifié : 龙.", exemple: { en: "他屬龍。", rom: "tā shǔ lóng.", fr: "Il est du signe du Dragon." } },
    { id: "zh.xiexie-c1-u03-l01", en: "謝謝", rom: "xièxie", fr: "merci (traditionnel)", note: "Simplifié : 谢谢.", exemple: { en: "謝謝你的幫忙。", rom: "xièxie nǐ de bāngmáng.", fr: "Merci de ton aide." } },
  ],
  grammaire: `## Où les voit-on ?
| Simplifiés | Traditionnels |
|---|---|
| Chine continentale, Singapour, Malaisie | Taïwan, Hong Kong, Macao |
| | calligraphie, temples, vieux livres |

La réforme date surtout de **1956–1964**. Même langue, même prononciation.

## Comment a-t-on simplifié ?
| Procédé | Traditionnel → simplifié |
|---|---|
| clé réduite | *語 → 语, 飯 → 饭, 錢 → 钱* |
| forme cursive | *書 → 书, 東 → 东* |
| une partie seulement | *開 → 开, 飛 → 飞* |
| phonétique changée | *認 → 认, 運 → 运* |
| fusion | *後* (après) et *后* (reine) → *后* |

## La plupart ne changent pas
*人, 大, 山, 水, 我, 你, 好…* sont identiques.

## S'y mettre
Apprenez d'abord les **clés** : *訁→讠, 飠→饣, 金→钅, 糸→纟, 門→门, 車→车*. Elles en ouvrent des centaines.`,
  romanisation: {"我只会写简体字。":"wǒ zhǐ huì xiě jiǎntǐzì"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "語 en simplifié", options: ["语", "话", "说"], reponse: "语" },
    { type: "paires", paires: [["繁體字", "caractères traditionnels"], ["簡體字", "caractères simplifiés"], ["愛", "aimer (traditionnel)"], ["學", "étudier (traditionnel)"], ["龍", "dragon (traditionnel)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "書 en simplifié", options: ["书", "东", "学"], reponse: "书" },
    { type: "ordre", question: "Taïwan utilise les caractères traditionnels.", mots: ["台灣", "使用", "繁體字。"], reponses: ["台灣 使用 繁體字。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Où emploie-t-on les traditionnels ?", options: ["Taïwan", "Pékin", "Singapour"], reponse: "Taïwan" },
    { type: "dictee", audio: "我只會寫簡體字。", traduction: "Je ne sais écrire que les caractères simplifiés.", reponses: ["我只會寫簡體字。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "開 en simplifié", options: ["开", "门", "关"], reponse: "开" },
    { type: "ecoute", audio: "我愛我的家。", traduction: "J'aime ma famille.", options: ["我愛我的家。", "他在學中文。", "他屬龍。"], reponse: "我愛我的家。" },
    { type: "traduction", sens: "fr-en", question: "Je ne sais écrire que les caractères simplifiés.", reponses: ["我只会写简体字。 / 我只會寫簡體字。"] },
    { type: "ordre", question: "Merci de ton aide.", mots: ["謝謝", "你的", "幫忙。"], reponses: ["謝謝 你的 幫忙。"] },
    { type: "dictee", audio: "他屬龍。", traduction: "Il est du signe du Dragon.", reponses: ["他屬龍。"] },
  ],
});

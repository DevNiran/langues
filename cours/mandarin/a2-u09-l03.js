Cours.lecon("mandarin", {
  id: "a2-u09-l03",
  titre: "喜欢, 爱, 觉得 : les goûts",
  objectifs: ["Dire ce qu'on aime", "Dire ce qu'on préfère", "Parler de ses loisirs"],
  vocabulaire: [
    { id: "zh.xihuan-a2-u09-l03", en: "喜欢", rom: "xǐhuan", fr: "aimer (bien)", exemple: { en: "我喜欢听音乐。", rom: "wǒ xǐhuan tīng yīnyuè.", fr: "J'aime écouter de la musique." } },
    { id: "zh.ai-a2-u09-l03", en: "爱", rom: "ài", fr: "aimer (d'amour) / adorer", exemple: { en: "孩子们爱吃糖。", rom: "háizimen ài chī táng.", fr: "Les enfants adorent les bonbons." } },
    { id: "zh.taoyan", en: "讨厌", rom: "tǎoyàn", fr: "détester", exemple: { en: "我讨厌排队。", rom: "wǒ tǎoyàn páiduì.", fr: "Je déteste faire la queue." } },
    { id: "zh.geng-xihuan", en: "更喜欢", rom: "gèng xǐhuan", fr: "préférer", exemple: { en: "我更喜欢喝茶。", rom: "wǒ gèng xǐhuan hē chá.", fr: "Je préfère boire du thé." } },
    { id: "zh.aihao", en: "爱好", rom: "àihào", fr: "loisir / passe-temps", note: "Ici 好 se lit hào.", exemple: { en: "你有什么爱好？", rom: "nǐ yǒu shénme àihào?", fr: "Quels sont tes loisirs ?" } },
    { id: "zh.dui-gan-xingqu", en: "对…感兴趣", rom: "duì… gǎn xìngqù", fr: "s'intéresser à", exemple: { en: "他对历史感兴趣。", rom: "tā duì lìshǐ gǎn xìngqù.", fr: "Il s'intéresse à l'histoire." } },
  ],
  grammaire: `## Verbe + verbe, sans rien entre
*我喜欢**看书**。* (wǒ xǐhuan kàn shū) — J'aime lire.

## Du plus au moins
| Chinois | Français |
|---|---|
| *最喜欢* zuì xǐhuan | aimer le plus |
| *很喜欢* hěn xǐhuan | aimer beaucoup |
| *还可以* hái kěyǐ | ça va, sans plus |
| *不太喜欢* bú tài xǐhuan | ne pas trop aimer |
| *讨厌* | détester |

## Préférer A à B
*比起咖啡，我**更**喜欢茶。* (bǐqǐ kāfēi, wǒ gèng xǐhuan chá) — Je préfère le thé au café.

## Bon à… : 好 + verbe
*好**吃*** (hǎochī) bon (à manger), *好**喝*** (hǎohē) bon (à boire), *好**看*** (hǎokàn) beau, *好**听*** (hǎotīng) agréable à entendre

## 爱好 : le ton change
*好* **hǎo** = bon ; *好* **hào** = aimer faire — *爱**好*** àihào`,
  romanisation: {"更":"gèng","对":"duì","我喜欢听音乐。":"wǒ xǐhuan tīng yīnyuè.","我爱听音乐。":"wǒ ài tīng yīnyuè."},
  exercices: [
    { type: "trous", question: "我___喜欢喝茶。", indice: "(préférer)", reponses: ["更"] },
    { type: "paires", paires: [["喜欢", "aimer (bien)"], ["爱", "aimer (d'amour) / adorer"], ["讨厌", "détester"], ["更喜欢", "préférer"], ["爱好", "loisir / passe-temps"]] },
    { type: "trous", question: "他___历史感兴趣。", indice: "à", reponses: ["对"] },
    { type: "ordre", question: "J'aime écouter de la musique.", mots: ["我", "喜欢", "听", "音乐。"], reponses: ["我 喜欢 听 音乐。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 好听 »", options: ["agréable à entendre", "bon à manger", "facile à dire"], reponse: "agréable à entendre" },
    { type: "dictee", audio: "孩子们爱吃糖。", traduction: "Les enfants adorent les bonbons.", reponses: ["孩子们爱吃糖。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 还可以 »", options: ["ça va, sans plus", "j'adore", "je déteste"], reponse: "ça va, sans plus" },
    { type: "ecoute", audio: "我讨厌排队。", traduction: "Je déteste faire la queue.", options: ["我讨厌排队。", "我更喜欢喝茶。", "你有什么爱好？"], reponse: "我讨厌排队。" },
    { type: "traduction", sens: "fr-en", question: "J'aime écouter de la musique.", reponses: ["我喜欢听音乐。 / 我爱听音乐。"] },
    { type: "ordre", question: "Il s'intéresse à l'histoire.", mots: ["他", "对", "历史", "感", "兴趣。"], reponses: ["他 对 历史 感 兴趣。"] },
    { type: "dictee", audio: "你有什么爱好？", traduction: "Quels sont tes loisirs ?", reponses: ["你有什么爱好？"] },
  ],
});

Cours.lecon("mandarin", {
  id: "a1-u03-l02",
  titre: "Questions en 吗 et 呢",
  objectifs: ["Poser une question avec 吗", "Renvoyer la question avec 呢", "Répondre sans oui ni non"],
  vocabulaire: [
    { id: "zh.ma", en: "吗", rom: "ma", fr: "(question oui / non)", exemple: { en: "你是中国人吗？", rom: "nǐ shì Zhōngguórén ma?", fr: "Es-tu chinois ?" } },
    { id: "zh.ne-a1-u03-l02", en: "呢", rom: "ne", fr: "et… ?", exemple: { en: "我很好，你呢？", rom: "wǒ hěn hǎo, nǐ ne?", fr: "Je vais bien, et toi ?" } },
    { id: "zh.mang", en: "忙", rom: "máng", fr: "occupé", exemple: { en: "你最近忙不忙？", rom: "nǐ zuìjìn máng bu máng?", fr: "Tu es occupé ces temps-ci ?" } },
    { id: "zh.ye", en: "也", rom: "yě", fr: "aussi", exemple: { en: "我也喜欢茶。", rom: "wǒ yě xǐhuan chá.", fr: "Moi aussi, j'aime le thé." } },
    { id: "zh.dui-a1-u03-l02", en: "对", rom: "duì", fr: "juste / c'est ça", exemple: { en: "对，我是学生。", rom: "duì, wǒ shì xuésheng.", fr: "C'est ça, je suis étudiant." } },
    { id: "zh.xihuan", en: "喜欢", rom: "xǐhuan", fr: "aimer", exemple: { en: "你喜欢喝咖啡吗？", rom: "nǐ xǐhuan hē kāfēi ma?", fr: "Aimes-tu le café ?" } },
  ],
  grammaire: `## Phrase + 吗 = question
| | |
|---|---|
| *你是学生。* | Tu es étudiant. |
| *你是学生**吗**？* | Es-tu étudiant ? |

L'ordre ne bouge pas.

## Autre façon : verbe + 不 + verbe
*你**忙不忙**？ 你**是不是**学生？ 你**喜不喜欢**？* — sans *吗* !

## Répondre : on reprend le verbe
Pas de vrai « oui » ni « non » :
| Question | Oui | Non |
|---|---|---|
| *你是学生吗？* | ***是**。* | ***不是**。* |
| *你喜欢吗？* | ***喜欢**。* | ***不喜欢**。* |
| *你忙吗？* | ***很忙**。* | ***不忙**。* |

## 呢 : et toi ?
*我喝茶，你**呢**？* (wǒ hē chá, nǐ ne) — Je prends du thé, et toi ?

## 也 se place avant le verbe
*我**也**是学生。* Jamais en fin de phrase.`,
  romanisation: {"吗":"ma","呢":"ne","也":"yě","不忙":"bù máng","不是":"bú shì","忙不":"máng bù","你是中国人吗？":"nǐ shì Zhōngguórén ma","你是不是中国人？":"nǐ shì bu shì Zhōngguórén"},
  exercices: [
    { type: "trous", question: "你是学生___？", indice: "(question)", reponses: ["吗"] },
    { type: "paires", paires: [["吗", "(question oui / non)"], ["呢", "et… ?"], ["忙", "occupé"], ["也", "aussi"], ["对", "juste / c'est ça"]] },
    { type: "trous", question: "我很好，你___？", indice: "et (toi)", reponses: ["呢"] },
    { type: "ordre", question: "Tu es occupé ces temps-ci ?", mots: ["你", "最近", "忙不忙？"], reponses: ["你 最近 忙不忙？"] },
    { type: "trous", question: "我___喜欢茶。", indice: "aussi", reponses: ["也"] },
    { type: "dictee", audio: "我也喜欢茶。", traduction: "Moi aussi, j'aime le thé.", reponses: ["我也喜欢茶。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 你忙吗？ » Réponse négative :", options: ["不忙", "不是", "忙不"], reponse: "不忙" },
    { type: "ecoute", audio: "对，我是学生。", traduction: "C'est ça, je suis étudiant.", options: ["对，我是学生。", "你喜欢喝咖啡吗？", "你是中国人吗？"], reponse: "对，我是学生。" },
    { type: "traduction", sens: "fr-en", question: "Es-tu chinois ?", reponses: ["你是中国人吗？ / 你是不是中国人？"] },
    { type: "ordre", question: "Es-tu chinois ?", mots: ["你是", "中国人吗？"], reponses: ["你是 中国人吗？"] },
    { type: "dictee", audio: "你喜欢喝咖啡吗？", traduction: "Aimes-tu le café ?", reponses: ["你喜欢喝咖啡吗？"] },
  ],
});

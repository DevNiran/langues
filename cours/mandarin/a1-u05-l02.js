Cours.lecon("mandarin", {
  id: "a1-u05-l02",
  titre: "有 et 没有",
  objectifs: ["Dire avoir et ne pas avoir", "Dire il y a", "Poser la question"],
  vocabulaire: [
    { id: "zh.you", en: "有", rom: "yǒu", fr: "avoir / il y a", exemple: { en: "我有一个姐姐。", rom: "wǒ yǒu yí ge jiějie.", fr: "J'ai une grande sœur." } },
    { id: "zh.meiyou", en: "没有", rom: "méiyǒu", fr: "ne pas avoir / il n'y a pas", exemple: { en: "今天没有课。", rom: "jīntiān méiyǒu kè.", fr: "Il n'y a pas cours aujourd'hui." } },
    { id: "zh.shijian", en: "时间", rom: "shíjiān", fr: "temps", exemple: { en: "你明天有时间吗？", rom: "nǐ míngtiān yǒu shíjiān ma?", fr: "As-tu le temps demain ?" } },
    { id: "zh.gou", en: "狗", rom: "gǒu", fr: "chien", exemple: { en: "他家有一只狗。", rom: "tā jiā yǒu yì zhī gǒu.", fr: "Il a un chien chez lui." } },
    { id: "zh.wenti", en: "问题", rom: "wèntí", fr: "question / problème", note: "没问题 (méi wèntí) : pas de problème.", exemple: { en: "我有一个问题。", rom: "wǒ yǒu yí ge wèntí.", fr: "J'ai une question." } },
    { id: "zh.fujin", en: "附近", rom: "fùjìn", fr: "dans les environs", exemple: { en: "附近有超市吗？", rom: "fùjìn yǒu chāoshì ma?", fr: "Y a-t-il un supermarché dans les environs ?" } },
  ],
  grammaire: `## 有 : avoir **et** il y a
| Phrase | Sens |
|---|---|
| *我**有**车。* (wǒ yǒu chē) | J'**ai** une voiture. |
| *这儿**有**车。* (zhèr yǒu chē) | **Il y a** une voiture ici. |

## La seule négation avec 没
*不* nie tous les verbes, **sauf** *有* : ***没**有*. Jamais *不有*.

Souvent réduit : *我**没**钱。*

## La question
- *你有车**吗**？*
- *你**有没有**车？* (nǐ yǒu méiyǒu chē)

## Combien ?
| Mot | Emploi |
|---|---|
| *几* jǐ + classificateur | petit nombre : *几个孩子？* |
| *多少* duōshao | tout nombre : *多少人？* |

## C'est tout ?
*还有吗？* (hái yǒu ma) — Il y en a encore ? *没有了。* — Non, plus rien.`,
  romanisation: {"没":"méi","有":"yǒu","没有课":"méiyǒu kè","不有课":"bù yǒu kè","不是课":"bú shì kè","我有一个问题。":"wǒ yǒu yí ge wèntí","我有个问题。":"wǒ yǒu ge wèntí","我有问题。":"wǒ yǒu wèntí","你有时间吗？":"nǐ yǒu shíjiān ma","你有没有时间？":"nǐ yǒu méiyǒu shíjiān"},
  exercices: [
    { type: "trous", question: "我___有钱。", indice: "ne… pas", reponses: ["没"] },
    { type: "paires", paires: [["有", "avoir / il y a"], ["没有", "ne pas avoir / il n'y a pas"], ["时间", "temps"], ["狗", "chien"], ["问题", "question / problème"]] },
    { type: "trous", question: "我___一个姐姐。", indice: "ai", reponses: ["有"] },
    { type: "ordre", question: "J'ai une grande sœur.", mots: ["我", "有", "一个", "姐姐。"], reponses: ["我 有 一个 姐姐。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il n'y a pas cours. »", options: ["没有课", "不有课", "不是课"], reponse: "没有课" },
    { type: "dictee", audio: "今天没有课。", traduction: "Il n'y a pas cours aujourd'hui.", reponses: ["今天没有课。"] },
    { type: "traduction", sens: "fr-en", question: "J'ai une question.", reponses: ["我有一个问题。 / 我有个问题。 / 我有问题。"] },
    { type: "ecoute", audio: "你明天有时间吗？", traduction: "As-tu le temps demain ?", options: ["你明天有时间吗？", "他家有一只狗。", "我有一个问题。"], reponse: "你明天有时间吗？" },
    { type: "traduction", sens: "fr-en", question: "As-tu le temps ?", reponses: ["你有时间吗？ / 你有没有时间？"] },
    { type: "ordre", question: "Y a-t-il un supermarché dans les environs ?", mots: ["附近", "有", "超市吗？"], reponses: ["附近 有 超市吗？"] },
    { type: "dictee", audio: "我有一个问题。", traduction: "J'ai une question.", reponses: ["我有一个问题。"] },
  ],
});

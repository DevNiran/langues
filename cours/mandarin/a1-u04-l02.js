Cours.lecon("mandarin", {
  id: "a1-u04-l02",
  titre: "L'âge",
  objectifs: ["Demander l'âge selon la personne", "Dire son âge", "Comparer deux âges"],
  vocabulaire: [
    { id: "zh.sui", en: "岁", rom: "suì", fr: "an(s) (âge)", note: "Sans 是 !", exemple: { en: "我二十五岁。", rom: "wǒ èrshíwǔ suì.", fr: "J'ai vingt-cinq ans." } },
    { id: "zh.duo-da", en: "多大", rom: "duō dà", fr: "quel âge", exemple: { en: "你今年多大？", rom: "nǐ jīnnián duō dà?", fr: "Quel âge as-tu ?" } },
    { id: "zh.jinnian", en: "今年", rom: "jīnnián", fr: "cette année", exemple: { en: "她今年十八岁。", rom: "tā jīnnián shíbā suì.", fr: "Elle a dix-huit ans cette année." } },
    { id: "zh.ji-sui", en: "几岁", rom: "jǐ suì", fr: "quel âge (enfant)", exemple: { en: "你的儿子几岁？", rom: "nǐ de érzi jǐ suì?", fr: "Quel âge a ton fils ?" } },
    { id: "zh.nianqing", en: "年轻", rom: "niánqīng", fr: "jeune", exemple: { en: "他看起来很年轻。", rom: "tā kàn qǐlái hěn niánqīng.", fr: "Il a l'air jeune." } },
    { id: "zh.laoren", en: "老人", rom: "lǎorén", fr: "personne âgée", exemple: { en: "那位老人九十岁。", rom: "nà wèi lǎorén jiǔshí suì.", fr: "Cette personne âgée a quatre-vingt-dix ans." } },
  ],
  grammaire: `## Trois façons de demander l'âge
| À qui | Question |
|---|---|
| un enfant | *你几岁？* (nǐ jǐ suì) |
| un adulte | *你多大？* (nǐ duō dà) |
| une personne âgée | *您多大年纪？* (nín duō dà niánjì) |

## Répondre : nombre + 岁
*我二十五岁。* Ni verbe « avoir », ni *是*. À la forme négative seulement, *不是* revient : *我**不是**二十岁。*

## Plus âgé, plus jeune
- *我比他**大**。* (wǒ bǐ tā dà) — Je suis plus âgé que lui (« plus grand »).
- *我比他**小**。* (wǒ bǐ tā xiǎo) — Je suis plus jeune que lui.

## Le signe de naissance
Pour demander l'âge sans le dire : *你属什么？* (nǐ shǔ shénme) — De quel signe es-tu ? *我属龙。* (wǒ shǔ lóng) — Je suis Dragon.`,
  romanisation: {"大":"dà","你几岁？":"nǐ jǐ suì?","您多大年纪？":"nín duō dà niánjì?","多少钱？":"duōshao qián?","我二十岁。":"wǒ èrshí suì.","我今年二十岁。":"wǒ jīnnián èrshí suì."},
  exercices: [
    { type: "trous", question: "我二十岁。你多___？", indice: "(quel âge)", reponses: ["大"] },
    { type: "paires", paires: [["岁", "an(s) (âge)"], ["多大", "quel âge"], ["今年", "cette année"], ["几岁", "quel âge (enfant)"], ["年轻", "jeune"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À un petit enfant :", options: ["你几岁？", "您多大年纪？", "多少钱？"], reponse: "你几岁？" },
    { type: "ordre", question: "J'ai vingt-cinq ans.", mots: ["我", "二十五", "岁。"], reponses: ["我 二十五 岁。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 我比他小 »", options: ["je suis plus jeune que lui", "je suis plus petit que lui en taille", "il est plus jeune que moi"], reponse: "je suis plus jeune que lui" },
    { type: "dictee", audio: "你今年多大？", traduction: "Quel âge as-tu ?", reponses: ["你今年多大？"] },
    { type: "traduction", sens: "fr-en", question: "J'ai vingt ans.", reponses: ["我二十岁。 / 我20岁 / 我今年二十岁。"] },
    { type: "ecoute", audio: "她今年十八岁。", traduction: "Elle a dix-huit ans cette année.", options: ["她今年十八岁。", "你的儿子几岁？", "他看起来很年轻。"], reponse: "她今年十八岁。" },
    { type: "ordre", question: "Cette personne âgée a quatre-vingt-dix ans.", mots: ["那位", "老人", "九十", "岁。"], reponses: ["那位 老人 九十 岁。"] },
    { type: "dictee", audio: "他看起来很年轻。", traduction: "Il a l'air jeune.", reponses: ["他看起来很年轻。"] },
  ],
});

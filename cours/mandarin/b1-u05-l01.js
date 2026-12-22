Cours.lecon("mandarin", {
  id: "b1-u05-l01",
  titre: "Donner son avis",
  objectifs: ["Dire ce qu'on pense", "Exprimer son point de vue", "Être d'accord ou non"],
  vocabulaire: [
    { id: "zh.juede", en: "觉得", rom: "juéde", fr: "trouver que / avoir l'impression", exemple: { en: "我觉得这个主意不错。", rom: "wǒ juéde zhège zhǔyi búcuò.", fr: "Je trouve que c'est une bonne idée." } },
    { id: "zh.dui-wo-lai-shuo", en: "对我来说", rom: "duì wǒ lái shuō", fr: "pour moi / en ce qui me concerne", exemple: { en: "对我来说，发音最难。", rom: "duì wǒ lái shuō, fāyīn zuì nán.", fr: "Pour moi, la prononciation est le plus difficile." } },
    { id: "zh.tongyi", en: "同意", rom: "tóngyì", fr: "être d'accord", exemple: { en: "我完全同意你的看法。", rom: "wǒ wánquán tóngyì nǐ de kànfǎ.", fr: "Je suis entièrement d'accord avec toi." } },
    { id: "zh.kanfa", en: "看法", rom: "kànfǎ", fr: "point de vue", exemple: { en: "你有什么看法？", rom: "nǐ yǒu shénme kànfǎ?", fr: "Quel est ton avis ?" } },
    { id: "zh.qishi", en: "其实", rom: "qíshí", fr: "en fait", exemple: { en: "其实没有那么难。", rom: "qíshí méiyǒu nàme nán.", fr: "En fait, ce n'est pas si difficile." } },
    { id: "zh.guanyu", en: "关于", rom: "guānyú", fr: "au sujet de", exemple: { en: "关于这个问题，我有话要说。", rom: "guānyú zhège wèntí, wǒ yǒu huà yào shuō.", fr: "À ce sujet, j'ai quelque chose à dire." } },
  ],
  grammaire: `## Penser : quatre verbes
| | Nuance |
|---|---|
| *觉得* | trouver, sentir (courant) |
| *认为* rènwéi | estimer (réfléchi, formel) |
| *想* | se dire que |
| *以为* yǐwéi | croire **à tort** : *我**以为**你是中国人！* |

## On nie le premier verbe
*我**不**觉得贵。* (wǒ bù juéde guì) — Je ne trouve pas ça cher.

## Construire son propos
| | |
|---|---|
| *首先* shǒuxiān | tout d'abord |
| *另外* lìngwài | par ailleurs |
| *比如说* bǐrú shuō | par exemple |
| *不过* búguò | cependant |
| *总之* zǒngzhī | en somme |

## Ne pas être d'accord, en douceur
- *你说得对，不过…* (nǐ shuō de duì, búguò) — Tu as raison, mais…
- *我不这么认为。* (wǒ bú zhème rènwéi) — Je ne le vois pas ainsi.
- *也不一定。* (yě bù yídìng) — Pas forcément.`,
  romanisation: {"说":"shuō","觉得":"juéde","认为":"rènwéi","我同意。":"wǒ tóngyì","同意。":"tóngyì"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 我以为你是中国人 »", options: ["Je te croyais chinois (à tort).", "Je sais que tu es chinois.", "Je veux que tu sois chinois."], reponse: "Je te croyais chinois (à tort)." },
    { type: "paires", paires: [["觉得", "trouver que / avoir l'impression"], ["对我来说", "pour moi / en ce qui me concerne"], ["同意", "être d'accord"], ["看法", "point de vue"], ["其实", "en fait"]] },
    { type: "trous", question: "对我来___，发音最难。", indice: "pour (moi)", reponses: ["说"] },
    { type: "ordre", question: "Je trouve que c'est une bonne idée.", mots: ["我", "觉得", "这个", "主意", "不错。"], reponses: ["我 觉得 这个 主意 不错。"] },
    { type: "trous", question: "我___这个主意不错。", indice: "trouve", reponses: ["觉得 / 认为"] },
    { type: "dictee", audio: "对我来说，发音最难。", traduction: "Pour moi, la prononciation est le plus difficile.", reponses: ["对我来说，发音最难。"] },
    { type: "traduction", sens: "fr-en", question: "Je suis d'accord.", reponses: ["我同意。 / 同意。"] },
    { type: "ecoute", audio: "我完全同意你的看法。", traduction: "Je suis entièrement d'accord avec toi.", options: ["我完全同意你的看法。", "你有什么看法？", "其实没有那么难。"], reponse: "我完全同意你的看法。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 总之 »", options: ["en somme", "par exemple", "tout d'abord"], reponse: "en somme" },
    { type: "ordre", question: "À ce sujet, j'ai quelque chose à dire.", mots: ["关于", "这个", "问题，", "我", "有话", "要说。"], reponses: ["关于 这个 问题， 我 有话 要说。"] },
    { type: "dictee", audio: "其实没有那么难。", traduction: "En fait, ce n'est pas si difficile.", reponses: ["其实没有那么难。"] },
  ],
});

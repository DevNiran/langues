Cours.lecon("mandarin", {
  id: "a2-u08-l06",
  titre: "有人, 谁都, 什么都 : quelqu'un, tous, rien",
  objectifs: ["Dire quelqu'un, personne", "Dire tout et rien", "Dire chaque et n'importe"],
  vocabulaire: [
    { id: "zh.you-ren", en: "有人", rom: "yǒu rén", fr: "quelqu'un", exemple: { en: "有人找你。", rom: "yǒu rén zhǎo nǐ.", fr: "Quelqu'un te cherche." } },
    { id: "zh.meiyou-ren", en: "没有人", rom: "méiyǒu rén", fr: "personne", exemple: { en: "办公室里没有人。", rom: "bàngōngshì lǐ méiyǒu rén.", fr: "Il n'y a personne au bureau." } },
    { id: "zh.shenme-dou", en: "什么都", rom: "shénme dōu", fr: "tout / (+ négation) rien", exemple: { en: "我什么都没买。", rom: "wǒ shénme dōu méi mǎi.", fr: "Je n'ai rien acheté." } },
    { id: "zh.dajia", en: "大家", rom: "dàjiā", fr: "tout le monde", exemple: { en: "大家都知道这件事。", rom: "dàjiā dōu zhīdào zhè jiàn shì.", fr: "Tout le monde est au courant." } },
    { id: "zh.mei-a2-u08-l06", en: "每", rom: "měi", fr: "chaque", exemple: { en: "我每天跑步。", rom: "wǒ měi tiān pǎobù.", fr: "Je cours tous les jours." } },
    { id: "zh.youde", en: "有的", rom: "yǒude", fr: "certains", exemple: { en: "有的人喜欢辣，有的人不喜欢。", rom: "yǒude rén xǐhuan là, yǒude rén bù xǐhuan.", fr: "Certains aiment le piquant, d'autres non." } },
    { id: "zh.suibian-a2-u08-l06", en: "随便", rom: "suíbiàn", fr: "comme on veut", exemple: { en: "吃什么？随便！", rom: "chī shénme? suíbiàn!", fr: "On mange quoi ? Comme tu veux !" } },
  ],
  grammaire: `## Mot de question + 都
| | + affirmation | + négation |
|---|---|---|
| *谁都* shéi dōu | tout le monde | personne |
| *什么都* shénme dōu | tout | rien |
| *哪儿都* nǎr dōu | partout | nulle part |

- *他**什么都**吃。* (tā shénme dōu chī) — Il mange de tout.
- *他**什么都不**吃。* (tā shénme dōu bù chī) — Il ne mange rien.

*也* remplace souvent *都* dans la négation.

## 都 résume ce qui est devant
*我们**都**去。* (wǒmen dōu qù) — Nous y allons **tous**. Jamais *都我们去*.

## Chaque : 每 + classificateur… 都
*每**个**人**都**有手机。* (měi ge rén dōu yǒu shǒujī) — Chacun a un téléphone. Sans classificateur : *每天, 每年*.

## 都不 ou 不都 ?
- *我们**都不**去。* — Aucun de nous n'y va.
- *我们**不都**去。* — Nous n'y allons pas tous.`,
  romanisation: {"有人":"yǒu rén","都":"dōu","也":"yě","我们都不去。":"wǒmen dōu bú qù.","我们不都去。":"wǒmen bù dōu qù.","都我们去。":"dōu wǒmen qù.","我每天跑步。":"wǒ měi tiān pǎobù.","我每天都跑步。":"wǒ měi tiān dōu pǎobù."},
  exercices: [
    { type: "trous", question: "___找你。", indice: "quelqu'un", reponses: ["有人"] },
    { type: "paires", paires: [["有人", "quelqu'un"], ["没有人", "personne"], ["什么都", "tout / (+ négation) rien"], ["大家", "tout le monde"], ["每", "chaque"]] },
    { type: "trous", question: "我什么___没买。", indice: "(rien)", reponses: ["都 / 也"] },
    { type: "ordre", question: "Quelqu'un te cherche.", mots: ["有", "人", "找", "你。"], reponses: ["有 人 找 你。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 他什么都吃 »", options: ["Il mange de tout.", "Il ne mange rien.", "Qu'est-ce qu'il mange ?"], reponse: "Il mange de tout." },
    { type: "dictee", audio: "办公室里没有人。", traduction: "Il n'y a personne au bureau.", reponses: ["办公室里没有人。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Aucun de nous n'y va. »", options: ["我们都不去。", "我们不都去。", "都我们去。"], reponse: "我们都不去。" },
    { type: "ecoute", audio: "我什么都没买。", traduction: "Je n'ai rien acheté.", options: ["我什么都没买。", "大家都知道这件事。", "我每天跑步。"], reponse: "我什么都没买。" },
    { type: "traduction", sens: "fr-en", question: "Je cours tous les jours.", reponses: ["我每天跑步。 / 我每天都跑步。"] },
    { type: "ordre", question: "On mange quoi ? Comme tu veux !", mots: ["吃", "什么？", "随便！"], reponses: ["吃 什么？ 随便！"] },
    { type: "dictee", audio: "有的人喜欢辣，有的人不喜欢。", traduction: "Certains aiment le piquant, d'autres non.", reponses: ["有的人喜欢辣，有的人不喜欢。"] },
  ],
});

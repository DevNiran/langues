Cours.lecon("mandarin", {
  id: "b1-u06-l01",
  titre: "如果, 只要, 只有, 即使",
  objectifs: ["Poser une condition", "Distinguer 只要 et 只有", "Dire « même si »"],
  vocabulaire: [
    { id: "zh.ruguo", en: "如果", rom: "rúguǒ", fr: "si", exemple: { en: "如果下雨，我们就不去。", rom: "rúguǒ xiàyǔ, wǒmen jiù bú qù.", fr: "S'il pleut, nous n'irons pas." } },
    { id: "zh.zhiyao", en: "只要", rom: "zhǐyào", fr: "il suffit que", exemple: { en: "只要努力，就能学会。", rom: "zhǐyào nǔlì, jiù néng xuéhuì.", fr: "Il suffit de faire des efforts pour apprendre." } },
    { id: "zh.zhiyou", en: "只有", rom: "zhǐyǒu", fr: "seulement si", exemple: { en: "只有他才知道密码。", rom: "zhǐyǒu tā cái zhīdào mìmǎ.", fr: "Lui seul connaît le mot de passe." } },
    { id: "zh.jishi", en: "即使", rom: "jíshǐ", fr: "même si", exemple: { en: "即使很贵，我也要买。", rom: "jíshǐ hěn guì, wǒ yě yào mǎi.", fr: "Même si c'est cher, je l'achète." } },
    { id: "zh.chufei", en: "除非", rom: "chúfēi", fr: "à moins que", exemple: { en: "除非你去，我才去。", rom: "chúfēi nǐ qù, wǒ cái qù.", fr: "Je n'irai que si tu y vas." } },
    { id: "zh.buguan", en: "不管", rom: "bùguǎn", fr: "peu importe", exemple: { en: "不管多忙，他都运动。", rom: "bùguǎn duō máng, tā dōu yùndòng.", fr: "Si occupé qu'il soit, il fait du sport." } },
  ],
  grammaire: `## Les paires : le deuxième mot est obligatoire
| Premier | Second | Sens |
|---|---|---|
| *如果 / 要是* | ***就*** | si…, alors |
| *只要* | ***就*** | il suffit que |
| *只有* | ***才*** | seulement si |
| *即使 / 就算* | ***也*** | même si |
| *不管 / 无论* | ***都*** | peu importe |
| *既然* | ***就*** | puisque |

*就* et *才* se placent **après le sujet** : *如果下雨，我**就**不去*, jamais *就我不去*.

## 只要 ou 只有 ?
- *只要吃药**就**会好。* (zhǐyào chī yào jiù huì hǎo) — Il suffit de prendre le médicament.
- *只有吃药**才**会好。* (zhǐyǒu chī yào cái huì hǎo) — Seul le médicament guérira.

## À l'oral
*如果* devient *要是* (yàoshi), et l'on ajoute *的话* (de huà) : *要是你有时间**的话**，一起去吧！* (yàoshi nǐ yǒu shíjiān de huà, yìqǐ qù ba)

## 不管 veut une question
*不管**怎么样*** (bùguǎn zěnmeyàng) quoi qu'il arrive ; *不管你**去不去*** (qù bú qù) que tu y ailles ou non.`,
  romanisation: {"就":"jiù","才":"cái","即使很贵，我也要买。":"jíshǐ hěn guì, wǒ yě yào mǎi.","只要很贵，我就要买。":"zhǐyào hěn guì, wǒ jiù yào mǎi.","因为很贵，我才要买。":"yīnwèi hěn guì, wǒ cái yào mǎi.","如果下雨，我们就不去。":"rúguǒ xiàyǔ, wǒmen jiù bú qù.","要是下雨，我们就不去。":"yàoshi xiàyǔ, wǒmen jiù bú qù.","如果下雨，我们就不去了。":"rúguǒ xiàyǔ, wǒmen jiù bú qù le.","都":"dōu"},
  exercices: [
    { type: "trous", question: "只要努力，___能学会。", indice: "alors", reponses: ["就"] },
    { type: "paires", paires: [["如果", "si"], ["只要", "il suffit que"], ["只有", "seulement si"], ["即使", "même si"], ["除非", "à moins que"]] },
    { type: "trous", question: "只有他___知道。", indice: "seul lui", reponses: ["才"] },
    { type: "ordre", question: "S'il pleut, nous n'irons pas.", mots: ["如果", "下雨，", "我们", "就", "不", "去。"], reponses: ["如果 下雨， 我们 就 不 去。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Même si c'est cher, je l'achète. »", options: ["即使很贵，我也要买。", "只要很贵，我就要买。", "因为很贵，我才要买。"], reponse: "即使很贵，我也要买。" },
    { type: "dictee", audio: "只要努力，就能学会。", traduction: "Il suffit de faire des efforts pour apprendre.", reponses: ["只要努力，就能学会。"] },
    { type: "traduction", sens: "fr-en", question: "S'il pleut, nous n'irons pas.", reponses: ["如果下雨，我们就不去。 / 要是下雨，我们就不去。 / 如果下雨，我们就不去了。"] },
    { type: "ecoute", audio: "只有他才知道密码。", traduction: "Lui seul connaît le mot de passe.", options: ["只有他才知道密码。", "即使很贵，我也要买。", "除非你去，我才去。"], reponse: "只有他才知道密码。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "不管多忙，他___运动。", options: ["都", "就", "才"], reponse: "都" },
    { type: "ordre", question: "Si occupé qu'il soit, il fait du sport.", mots: ["不管", "多", "忙，", "他", "都", "运动。"], reponses: ["不管 多 忙， 他 都 运动。"] },
    { type: "dictee", audio: "除非你去，我才去。", traduction: "Je n'irai que si tu y vas.", reponses: ["除非你去，我才去。"] },
  ],
});

Cours.lecon("mandarin", {
  id: "b1-u02-l01",
  titre: "Pouvoir ou pas : le complément potentiel",
  objectifs: ["Former le complément potentiel", "Exprimer une incapacité", "Retenir les expressions figées"],
  vocabulaire: [
    { id: "zh.ting-bu-dong", en: "听不懂", rom: "tīng bu dǒng", fr: "ne pas comprendre (à l'oreille)", exemple: { en: "他说得太快，我听不懂。", rom: "tā shuō de tài kuài, wǒ tīng bu dǒng.", fr: "Il parle trop vite, je ne comprends pas." } },
    { id: "zh.kan-de-jian", en: "看得见", rom: "kàn de jiàn", fr: "pouvoir voir", exemple: { en: "你看得见那座山吗？", rom: "nǐ kàn de jiàn nà zuò shān ma?", fr: "Vois-tu cette montagne ?" } },
    { id: "zh.lai-bu-ji", en: "来不及", rom: "lái bu jí", fr: "ne plus avoir le temps", exemple: { en: "快走，来不及了！", rom: "kuài zǒu, lái bu jí le!", fr: "Vite, on n'aura pas le temps !" } },
    { id: "zh.chi-bu-liao", en: "吃不了", rom: "chī bu liǎo", fr: "ne pas pouvoir tout manger", exemple: { en: "菜太多，我们吃不了。", rom: "cài tài duō, wǒmen chī bu liǎo.", fr: "Il y a trop de plats, on ne pourra pas finir." } },
    { id: "zh.mai-bu-qi", en: "买不起", rom: "mǎi bu qǐ", fr: "ne pas avoir les moyens d'acheter", exemple: { en: "这么贵的房子，我买不起。", rom: "zhème guì de fángzi, wǒ mǎi bu qǐ.", fr: "Une maison aussi chère, je n'en ai pas les moyens." } },
    { id: "zh.shou-bu-liao", en: "受不了", rom: "shòu bu liǎo", fr: "ne pas supporter", exemple: { en: "我受不了这么热。", rom: "wǒ shòu bu liǎo zhème rè.", fr: "Je ne supporte pas une telle chaleur." } },
  ],
  grammaire: `## On ouvre le verbe et son résultat
| Résultat | Je peux | Je ne peux pas |
|---|---|---|
| *听懂* | *听**得**懂* | *听**不**懂* |
| *看见* | *看**得**见* | *看**不**见* |
| *做完* | *做**得**完* | *做**不**完* |
| *进去* | *进**得**去* | *进**不**去* |

Question : *听**得**懂听**不**懂？* ou *听得懂**吗**？*

## 不能 ou 不 au milieu ?
- *不能进去* — c'est **interdit**
- *进不去* — c'est **impossible** : la porte est bloquée

## Trois compléments spéciaux
| | Sens | Exemple |
|---|---|---|
| *了* liǎo | venir à bout de | *吃不**了**, 去不**了*** |
| *起* qǐ | avoir les moyens | *买不**起*** |
| *动* dòng | avoir la force | *走不**动*** (zǒu bu dòng) |

## Figés
*对**不起*** (duìbuqǐ) — « je ne peux vous faire face » ; *差**不多*** (chàbuduō) — à peu près ; *舍**不得*** (shěbude) — ne pas se résoudre à`,
  romanisation: {"不":"bu","得":"de","我买不起。":"wǒ mǎi bu qǐ","我买不起它。":"wǒ mǎi bu qǐ tā"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 进不去 »", options: ["impossible d'entrer", "interdit d'entrer", "déjà entré"], reponse: "impossible d'entrer" },
    { type: "paires", paires: [["听不懂", "ne pas comprendre (à l'oreille)"], ["看得见", "pouvoir voir"], ["来不及", "ne plus avoir le temps"], ["吃不了", "ne pas pouvoir tout manger"], ["买不起", "ne pas avoir les moyens d'acheter"]] },
    { type: "trous", question: "他说得太快，我听___懂。", indice: "ne pas pouvoir", reponses: ["不"] },
    { type: "ordre", question: "Il parle trop vite, je ne comprends pas.", mots: ["他", "说得", "太快，", "我", "听不懂。"], reponses: ["他 说得 太快， 我 听不懂。"] },
    { type: "trous", question: "你看___见那座山吗？", indice: "pouvoir", reponses: ["得"] },
    { type: "dictee", audio: "你看得见那座山吗？", traduction: "Vois-tu cette montagne ?", reponses: ["你看得见那座山吗？"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 走不动 »", options: ["n'avoir plus la force de marcher", "ne pas vouloir partir", "être en panne"], reponse: "n'avoir plus la force de marcher" },
    { type: "ecoute", audio: "菜太多，我们吃不了。", traduction: "Il y a trop de plats, on ne pourra pas finir.", options: ["菜太多，我们吃不了。", "这么贵的房子，我买不起。", "我受不了这么热。"], reponse: "菜太多，我们吃不了。" },
    { type: "traduction", sens: "fr-en", question: "Je n'ai pas les moyens de l'acheter.", reponses: ["我买不起。 / 我买不起它。"] },
    { type: "ordre", question: "Je ne supporte pas une telle chaleur.", mots: ["我", "受不了", "这么", "热。"], reponses: ["我 受不了 这么 热。"] },
    { type: "dictee", audio: "这么贵的房子，我买不起。", traduction: "Une maison aussi chère, je n'en ai pas les moyens.", reponses: ["这么贵的房子，我买不起。"] },
  ],
});

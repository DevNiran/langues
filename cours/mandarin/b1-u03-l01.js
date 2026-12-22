Cours.lecon("mandarin", {
  id: "b1-u03-l01",
  titre: "Insister : 是…的 et 连…都",
  objectifs: ["Mettre un détail en valeur", "Dire même", "Renforcer une négation"],
  vocabulaire: [
    { id: "zh.shi-de", en: "是…的", rom: "shì de", fr: "c'est… que", exemple: { en: "我是昨天到的。", rom: "wǒ shì zuótiān dào de.", fr: "C'est hier que je suis arrivé." } },
    { id: "zh.lian-dou", en: "连…都", rom: "lián dōu", fr: "même", exemple: { en: "连孩子都知道。", rom: "lián háizi dōu zhīdào.", fr: "Même les enfants le savent." } },
    { id: "zh.yidianr-ye-bu", en: "一点儿也不", rom: "yìdiǎnr yě bù", fr: "pas du tout", exemple: { en: "我一点儿也不累。", rom: "wǒ yìdiǎnr yě bú lèi.", fr: "Je ne suis pas fatigué du tout." } },
    { id: "zh.cai", en: "才", rom: "cái", fr: "seulement (tard) / ne… que", exemple: { en: "他十点才起床。", rom: "tā shí diǎn cái qǐchuáng.", fr: "Il ne s'est levé qu'à dix heures." } },
    { id: "zh.jiu", en: "就", rom: "jiù", fr: "dès / déjà (tôt)", exemple: { en: "她五点就起床了。", rom: "tā wǔ diǎn jiù qǐchuáng le.", fr: "Elle s'est levée dès cinq heures." } },
    { id: "zh.daodi", en: "到底", rom: "dàodǐ", fr: "mais enfin / au juste", exemple: { en: "你到底想说什么？", rom: "nǐ dàodǐ xiǎng shuō shénme?", fr: "Mais enfin, que veux-tu dire ?" } },
  ],
  grammaire: `## 是…的 : l'action est connue, je précise
On sait déjà que je suis venu. **Quand ? Où ? Comment ? Avec qui ?**
| | |
|---|---|
| *你**是**什么时候来**的**？* | Quand es-tu venu ? |
| *我**是**坐飞机来**的**。* | Je suis venu **en avion**. |
| *我们**是**在大学认识**的**。* | C'est **à l'université** qu'on s'est connus. |

Négatif : ***不是**…的*. *是* peut sauter, *的* jamais.

## 连 X 都 / 也
- *他**连**名字**都**不会写。* (tā lián míngzi dōu bú huì xiě) — Il ne sait **même pas** écrire son nom.

## Pas un seul
***一** + classificateur + nom + **也 / 都** + négation* : *我**一**个人**也**不认识。* (wǒ yí ge rén yě bú rènshi) — Je ne connais pas une seule personne.

## 才 et 就 : tard ou tôt ?
| | |
|---|---|
| *才* | c'est tard, c'est long, **sans 了** |
| *就* | c'est tôt, c'est rapide, avec *了* |`,
  romanisation: {"的":"de","连":"lián","他十点才起床":"tā shí diǎn cái qǐchuáng","他十点就起床了":"tā shí diǎn jiù qǐchuáng le","他十点都起床":"tā shí diǎn dōu qǐchuáng","我一点儿也不累。":"wǒ yìdiǎnr yě bú lèi","我一点儿都不累。":"wǒ yìdiǎnr dōu bú lèi","我一点也不累。":"wǒ yìdiǎn yě bú lèi","我是坐飞机来的。":"wǒ shì zuò fēijī lái de","我坐飞机来了。":"wǒ zuò fēijī lái le","我要坐飞机来。":"wǒ yào zuò fēijī lái"},
  exercices: [
    { type: "trous", question: "我是昨天到___。", indice: "(insistance)", reponses: ["的"] },
    { type: "paires", paires: [["是…的", "c'est… que"], ["连…都", "même"], ["一点儿也不", "pas du tout"], ["才", "seulement (tard) / ne… que"], ["就", "dès / déjà (tôt)"]] },
    { type: "trous", question: "___孩子都知道。", indice: "même", reponses: ["连"] },
    { type: "ordre", question: "C'est hier que je suis arrivé.", mots: ["我", "是", "昨天", "到的。"], reponses: ["我 是 昨天 到的。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Il s'est levé tard :", options: ["他十点才起床", "他十点就起床了", "他十点都起床"], reponse: "他十点才起床" },
    { type: "dictee", audio: "连孩子都知道。", traduction: "Même les enfants le savent.", reponses: ["连孩子都知道。"] },
    { type: "traduction", sens: "fr-en", question: "Je ne suis pas fatigué du tout.", reponses: ["我一点儿也不累。 / 我一点儿都不累。 / 我一点也不累。"] },
    { type: "ecoute", audio: "我一点儿也不累。", traduction: "Je ne suis pas fatigué du tout.", options: ["我一点儿也不累。", "他十点才起床。", "她五点就起床了。"], reponse: "我一点儿也不累。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "On sait que vous êtes venu ; vous dites comment :", options: ["我是坐飞机来的。", "我坐飞机来了。", "我要坐飞机来。"], reponse: "我是坐飞机来的。" },
    { type: "ordre", question: "Mais enfin, que veux-tu dire ?", mots: ["你", "到底", "想", "说什么？"], reponses: ["你 到底 想 说什么？"] },
    { type: "dictee", audio: "她五点就起床了。", traduction: "Elle s'est levée dès cinq heures.", reponses: ["她五点就起床了。"] },
  ],
});

Cours.lecon("mandarin", {
  id: "b1-u01-l02",
  titre: "被, 叫, 让 : subir et faire faire",
  objectifs: ["Employer 叫 et 让 au passif", "Distinguer 让 passif et 让 « faire faire »", "Reconnaître le 被 de l'écrit"],
  vocabulaire: [
    { id: "zh.piping", en: "批评", rom: "pīpíng", fr: "critiquer / réprimander", exemple: { en: "他被老板批评了。", rom: "tā bèi lǎobǎn pīpíng le.", fr: "Il s'est fait réprimander par le patron." } },
    { id: "zh.jiao-b1-u01-l01", en: "叫 / 让", rom: "jiào / ràng", fr: "(passif oral) / faire faire", exemple: { en: "我的伞让人拿走了。", rom: "wǒ de sǎn ràng rén ná zǒu le.", fr: "Quelqu'un a pris mon parapluie." } },
    { id: "zh.xuan", en: "选", rom: "xuǎn", fr: "choisir / élire", exemple: { en: "她被选为班长。", rom: "tā bèi xuǎn wéi bānzhǎng.", fr: "Elle a été élue déléguée de classe." } },
    { id: "zh.gandong", en: "感动", rom: "gǎndòng", fr: "émouvoir / ému", exemple: { en: "我被这部电影感动了。", rom: "wǒ bèi zhè bù diànyǐng gǎndòng le.", fr: "Ce film m'a ému." } },
    { id: "zh.chao-xing", en: "吵醒", rom: "chǎo xǐng", fr: "réveiller (par le bruit)", exemple: { en: "我叫邻居吵醒了。", rom: "wǒ jiào línjū chǎo xǐng le.", fr: "J'ai été réveillé par les voisins." } },
    { id: "zh.yunxu", en: "允许", rom: "yǔnxǔ", fr: "autoriser", exemple: { en: "爸爸不允许我去。", rom: "bàba bù yǔnxǔ wǒ qù.", fr: "Papa ne m'autorise pas à y aller." } },
  ],
  grammaire: `## Le passif à l'oral
*被* → *叫, 让, 给* : *钱包**让**小偷偷了。* (qiánbāo ràng xiǎotōu tōu le)
| | L'auteur est |
|---|---|
| *被* | facultatif : *被偷了* |
| *叫, 让* | **obligatoire** (au besoin *人*) : *让**人**偷了* |

On ajoute parfois *给* devant le verbe : *让他**给**弄坏了。*

## 被 n'est plus toujours négatif
À l'écrit et dans les médias : *他**被选为**主席。* (bèi xuǎn wéi zhǔxí) — Il a été élu président.

## 让 : faire faire, laisser
- *妈妈**让**我洗碗。* (māma ràng wǒ xǐ wǎn) — Maman me fait faire la vaisselle.
- ***让**我看看。* (ràng wǒ kànkan) — Laisse-moi voir.
- *他**不让**我走。* (tā bú ràng wǒ zǒu) — Il ne me laisse pas partir.

## Comment les distinguer ?
| 让 + personne + verbe | Sens |
|---|---|
| verbe **nu** | faire faire : *让我洗碗* |
| verbe + **résultat / 了**, objet en tête | passif : *伞让人拿走了* |

Autres « faire » : *叫* (jiào) dire de, *请* (qǐng) prier de, *使* (shǐ) rendre, à l'écrit.`,
  romanisation: {"让":"ràng","他被老板批评了。":"tā bèi lǎobǎn pīpíng le.","他让老板批评了。":"tā ràng lǎobǎn pīpíng le.","他叫老板批评了。":"tā jiào lǎobǎn pīpíng le."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 妈妈让我洗碗 »", options: ["Maman me fait faire la vaisselle.", "Maman fait la vaisselle à ma place.", "J'ai cassé le bol de maman."], reponse: "Maman me fait faire la vaisselle." },
    { type: "paires", paires: [["批评", "critiquer / réprimander"], ["叫 / 让", "(passif oral) / faire faire"], ["选", "choisir / élire"], ["感动", "émouvoir / ému"], ["吵醒", "réveiller (par le bruit)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Avec le passif 让, l'auteur est", options: ["obligatoire", "interdit", "facultatif"], reponse: "obligatoire" },
    { type: "ordre", question: "Il s'est fait réprimander par le patron.", mots: ["他", "被", "老板", "批评", "了。"], reponses: ["他 被 老板 批评 了。"] },
    { type: "trous", question: "___我看看。", indice: "laisse", reponses: ["让"] },
    { type: "dictee", audio: "我的伞让人拿走了。", traduction: "Quelqu'un a pris mon parapluie.", reponses: ["我的伞让人拿走了。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 我被感动了 »", options: ["j'ai été ému", "j'ai été déplacé", "j'ai froid"], reponse: "j'ai été ému" },
    { type: "ecoute", audio: "她被选为班长。", traduction: "Elle a été élue déléguée de classe.", options: ["她被选为班长。", "我被这部电影感动了。", "我叫邻居吵醒了。"], reponse: "她被选为班长。" },
    { type: "traduction", sens: "fr-en", question: "Il s'est fait réprimander par le patron.", reponses: ["他被老板批评了。 / 他让老板批评了。 / 他叫老板批评了。"] },
    { type: "ordre", question: "Papa ne m'autorise pas à y aller.", mots: ["爸爸", "不", "允许", "我", "去。"], reponses: ["爸爸 不 允许 我 去。"] },
    { type: "dictee", audio: "我叫邻居吵醒了。", traduction: "J'ai été réveillé par les voisins.", reponses: ["我叫邻居吵醒了。"] },
  ],
});

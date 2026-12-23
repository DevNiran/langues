Cours.lecon("mandarin", {
  id: "c2-u02-l02",
  titre: "Le chinois classique",
  objectifs: ["Lire une phrase de Confucius", "Connaître les mots-outils classiques", "Reconnaître le classique dans la langue moderne"],
  vocabulaire: [
    { id: "zh.wenyanwen", en: "文言文", rom: "wényánwén", fr: "chinois classique", exemple: { en: "文言文比白话文难。", rom: "wényánwén bǐ báihuàwén nán.", fr: "Le chinois classique est plus difficile que le moderne." } },
    { id: "zh.xue-er-shi-xi-zhi", en: "学而时习之", rom: "xué ér shí xí zhī", fr: "étudier et mettre en pratique en temps voulu", note: "Confucius ; 说 se lit ici yuè.", exemple: { en: "学而时习之，不亦说乎？", rom: "xué ér shí xí zhī, bú yì yuè hū?", fr: "Étudier et s'exercer en temps voulu, n'est-ce pas une joie ?" } },
    { id: "zh.ji-suo-bu-yu", en: "己所不欲", rom: "jǐ suǒ bú yù", fr: "ce qu'on ne veut pas pour soi", note: "Confucius.", exemple: { en: "己所不欲，勿施于人。", rom: "jǐ suǒ bú yù, wù shī yú rén.", fr: "Ne fais pas aux autres ce que tu ne veux pas qu'on te fasse." } },
    { id: "zh.wen-gu-zhi-xin", en: "温故知新", rom: "wēn gù zhī xīn", fr: "revoir l'ancien pour comprendre le neuf", exemple: { en: "学习要温故知新。", rom: "xuéxí yào wēn gù zhī xīn.", fr: "Pour apprendre, il faut revoir l'ancien et découvrir le neuf." } },
    { id: "zh.lunyu", en: "论语", rom: "Lúnyǔ", fr: "les Entretiens (de Confucius)", exemple: { en: "我正在读《论语》。", rom: "wǒ zhèngzài dú Lúnyǔ.", fr: "Je suis en train de lire les Entretiens." } },
    { id: "zh.shengren", en: "圣人", rom: "shèngrén", fr: "sage", exemple: { en: "孔子被称为圣人。", rom: "Kǒngzǐ bèi chēngwéi shèngrén.", fr: "On appelle Confucius « le Sage »." } },
  ],
  grammaire: `## Quatre clés
| | |
|---|---|
| mots d'**une** syllabe | *友* = *朋友* |
| *也* final | = « est » : *…者，…**也*** |
| *乎* final | = *吗* |
| *吾, 汝* wú, rǔ | je, tu |

## Les mots-outils
| Classique | Moderne | Rôle |
|---|---|---|
| *之* zhī | *的*, ou *他 / 它* | lien, ou pronom objet |
| *而* ér | *并且, 但是* | et, mais |
| *勿* wù | *不要* | défense |
| *于* yú | *在, 对, 比* | à, envers, que |
| *者* zhě | *…的人* | celui qui |

## Lire mot à mot
*学 而 时 习 之* : étudier / et / en temps voulu / pratiquer / cela.
*己 所 不 欲 ， 勿 施 于 人* : soi / ce que / ne pas / vouloir, / ne… pas / faire / à / autrui.

## Il survit partout
Dans les chengyu, sur les panneaux (*请**勿**入内*), dans la presse (*…**之**一*), et dans des mots comme *作**者*** auteur, *记**者*** journaliste.`,
  romanisation: {"吗":"ma","了":"le","的":"de","不要":"bú yào","可以":"kěyǐ","应该":"yīnggāi","人":"rén","文言文比白话文难。":"wényánwén bǐ báihuàwén nán.","文言文比白话文更难。":"wényánwén bǐ báihuàwén gèng nán."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 乎 » final équivaut à", options: ["吗", "了", "的"], reponse: "吗" },
    { type: "paires", paires: [["文言文", "chinois classique"], ["学而时习之", "étudier et mettre en pratique en temps voulu"], ["己所不欲", "ce qu'on ne veut pas pour soi"], ["温故知新", "revoir l'ancien pour comprendre le neuf"], ["论语", "les Entretiens (de Confucius)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 吾 »", options: ["je", "tu", "il"], reponse: "je" },
    { type: "ordre", question: "Le chinois classique est plus difficile que le moderne.", mots: ["文言文", "比", "白话文", "难。"], reponses: ["文言文 比 白话文 难。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 勿 » équivaut à", options: ["不要", "可以", "应该"], reponse: "不要" },
    { type: "dictee", audio: "学而时习之，不亦说乎？", traduction: "Étudier et s'exercer en temps voulu, n'est-ce pas une joie ?", reponses: ["学而时习之，不亦说乎？"] },
    { type: "trous", question: "己所不欲，勿施于___。", indice: "autrui", reponses: ["人"] },
    { type: "ecoute", audio: "己所不欲，勿施于人。", traduction: "Ne fais pas aux autres ce que tu ne veux pas qu'on te fasse.", options: ["己所不欲，勿施于人。", "学习要温故知新。", "我正在读《论语》。"], reponse: "己所不欲，勿施于人。" },
    { type: "traduction", sens: "fr-en", question: "Le chinois classique est plus difficile que le moderne.", reponses: ["文言文比白话文难。 / 文言文比白话文更难。"] },
    { type: "ordre", question: "On appelle Confucius « le Sage ».", mots: ["孔子", "被", "称为", "圣人。"], reponses: ["孔子 被 称为 圣人。"] },
    { type: "dictee", audio: "我正在读《论语》。", traduction: "Je suis en train de lire les Entretiens.", reponses: ["我正在读《论语》。"] },
  ],
});

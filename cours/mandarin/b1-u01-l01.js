Cours.lecon("mandarin", {
  id: "b1-u01-l01",
  titre: "把 et 被 en détail",
  objectifs: ["Maîtriser les compléments après 把", "Employer 给, 叫, 让 au passif", "Éviter les erreurs courantes"],
  vocabulaire: [
    { id: "zh.dang-cheng", en: "当成", rom: "dàng chéng", fr: "prendre pour", exemple: { en: "我把他当成老师了。", rom: "wǒ bǎ tā dàng chéng lǎoshī le.", fr: "Je l'ai pris pour un professeur." } },
    { id: "zh.fanyi-cheng", en: "翻译成", rom: "fānyì chéng", fr: "traduire en", exemple: { en: "请把这句话翻译成中文。", rom: "qǐng bǎ zhè jù huà fānyì chéng Zhōngwén.", fr: "Traduisez cette phrase en chinois." } },
    { id: "zh.jiao-gei", en: "交给", rom: "jiāo gěi", fr: "remettre à", exemple: { en: "把作业交给老师。", rom: "bǎ zuòyè jiāo gěi lǎoshī.", fr: "Remets tes devoirs au professeur." } },
    { id: "zh.piping", en: "批评", rom: "pīpíng", fr: "critiquer / réprimander", exemple: { en: "他被老板批评了。", rom: "tā bèi lǎobǎn pīpíng le.", fr: "Il s'est fait réprimander par le patron." } },
    { id: "zh.jiao-b1-u01-l01", en: "叫 / 让", rom: "jiào / ràng", fr: "(passif oral) / faire faire", exemple: { en: "我的伞让人拿走了。", rom: "wǒ de sǎn ràng rén ná zǒu le.", fr: "Quelqu'un a pris mon parapluie." } },
    { id: "zh.ban-b1-u01-l01", en: "搬", rom: "bān", fr: "déplacer / déménager", exemple: { en: "我们把沙发搬出去了。", rom: "wǒmen bǎ shāfā bān chūqù le.", fr: "Nous avons sorti le canapé." } },
  ],
  grammaire: `## Ce qui peut suivre le verbe après 把
| Type | Exemple |
|---|---|
| résultat | *把衣服洗**干净*** |
| lieu : *在, 到* | *把车停**在门口*** (tíng zài ménkǒu) |
| destinataire : *给* | *把书还**给他*** (huán gěi tā) |
| transformation : *成* | *把美元换**成人民币*** |
| direction | *把椅子搬**进来*** |
| durée, fois | *把课文读**一遍*** (dú yí biàn) |
| redoublement | *把房间打扫**打扫*** |

Avec un **lieu**, un **destinataire** ou une **transformation**, *把* est quasi obligatoire.

## Le passif à l'oral
*被* → *叫, 让, 给* : *钱包**让**小偷偷了。* Avec *叫* et *让*, l'auteur est **obligatoire** (au besoin *人*).

## 被 n'est plus toujours négatif
*他**被选为**主席。* (bèi xuǎn wéi zhǔxí) — Il a été élu président.

## 让 : faire faire
*妈妈**让**我洗碗。* (māma ràng wǒ xǐ wǎn) — Maman me fait faire la vaisselle.`,
  romanisation: {"成":"chéng","给":"gěi","我把他当成老师了。":"wǒ bǎ tā dàng chéng lǎoshī le","我把他当成了老师。":"wǒ bǎ tā dàng chéng le lǎoshī"},
  exercices: [
    { type: "trous", question: "请把这句话翻译___中文。", indice: "en", reponses: ["成"] },
    { type: "paires", paires: [["当成", "prendre pour"], ["翻译成", "traduire en"], ["交给", "remettre à"], ["批评", "critiquer / réprimander"], ["叫 / 让", "(passif oral) / faire faire"]] },
    { type: "trous", question: "把作业交___老师。", indice: "à", reponses: ["给"] },
    { type: "ordre", question: "Je l'ai pris pour un professeur.", mots: ["我", "把他", "当成", "老师了。"], reponses: ["我 把他 当成 老师了。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 妈妈让我洗碗 »", options: ["Maman me fait faire la vaisselle.", "Maman fait la vaisselle à ma place.", "J'ai cassé le bol de maman."], reponse: "Maman me fait faire la vaisselle." },
    { type: "dictee", audio: "请把这句话翻译成中文。", traduction: "Traduisez cette phrase en chinois.", reponses: ["请把这句话翻译成中文。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Avec le passif 让, l'auteur est", options: ["obligatoire", "interdit", "facultatif"], reponse: "obligatoire" },
    { type: "ecoute", audio: "把作业交给老师。", traduction: "Remets tes devoirs au professeur.", options: ["把作业交给老师。", "他被老板批评了。", "我的伞让人拿走了。"], reponse: "把作业交给老师。" },
    { type: "traduction", sens: "fr-en", question: "Je l'ai pris pour un professeur.", reponses: ["我把他当成老师了。 / 我把他当成了老师。"] },
    { type: "ordre", question: "Nous avons sorti le canapé.", mots: ["我们", "把", "沙发", "搬", "出去了。"], reponses: ["我们 把 沙发 搬 出去了。"] },
    { type: "dictee", audio: "我的伞让人拿走了。", traduction: "Quelqu'un a pris mon parapluie.", reponses: ["我的伞让人拿走了。"] },
  ],
});

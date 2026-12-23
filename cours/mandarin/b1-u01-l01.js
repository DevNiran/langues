Cours.lecon("mandarin", {
  id: "b1-u01-l01",
  titre: "把 en détail",
  objectifs: ["Choisir ce qui suit le verbe", "Reconnaître les cas où 把 est obligatoire", "Dire « prendre pour » et « traduire en »"],
  vocabulaire: [
    { id: "zh.dang-cheng", en: "当成", rom: "dàng chéng", fr: "prendre pour", exemple: { en: "我把他当成老师了。", rom: "wǒ bǎ tā dàng chéng lǎoshī le.", fr: "Je l'ai pris pour un professeur." } },
    { id: "zh.fanyi-cheng", en: "翻译成", rom: "fānyì chéng", fr: "traduire en", exemple: { en: "请把这句话翻译成中文。", rom: "qǐng bǎ zhè jù huà fānyì chéng Zhōngwén.", fr: "Traduisez cette phrase en chinois." } },
    { id: "zh.jiao-gei", en: "交给", rom: "jiāo gěi", fr: "remettre à", exemple: { en: "把作业交给老师。", rom: "bǎ zuòyè jiāo gěi lǎoshī.", fr: "Remets tes devoirs au professeur." } },
    { id: "zh.ban-b1-u01-l01", en: "搬", rom: "bān", fr: "déplacer / déménager", exemple: { en: "我们把沙发搬出去了。", rom: "wǒmen bǎ shāfā bān chūqù le.", fr: "Nous avons sorti le canapé." } },
    { id: "zh.ting", en: "停", rom: "tíng", fr: "garer / s'arrêter", exemple: { en: "他把车停在门口。", rom: "tā bǎ chē tíng zài ménkǒu.", fr: "Il a garé la voiture devant la porte." } },
    { id: "zh.shoushi", en: "收拾", rom: "shōushi", fr: "ranger", exemple: { en: "你把房间收拾一下。", rom: "nǐ bǎ fángjiān shōushi yíxià.", fr: "Range un peu ta chambre." } },
  ],
  grammaire: `## Ce qui peut suivre le verbe
| Type | Exemple |
|---|---|
| résultat | *把衣服洗**干净*** |
| lieu : *在, 到* | *把车停**在门口*** (tíng zài ménkǒu) |
| destinataire : *给* | *把书还**给他*** (huán gěi tā) |
| transformation : *成* | *把美元换**成人民币*** |
| direction | *把椅子搬**进来*** |
| durée, fois | *把课文读**一遍*** (dú yí biàn) |
| redoublement | *把房间打扫**打扫*** |

## Quand 把 est obligatoire
Avec un **lieu**, un **destinataire** ou une **transformation**, on n'a presque pas le choix :
*我放书在桌子上* ✘ → *我**把**书放在桌子上* ✔

## Les verbes en 成
*当成* prendre pour, *看成* (kàn chéng) lire de travers, *变成* (biàn chéng) devenir, *翻译成* traduire en : *我把「大」看**成**了「太」。* — J'ai lu « 太 » au lieu de « 大 ».

## L'ordre de tous les éléments
qui + moment + négation + **把** + objet + verbe + complément : *我昨天没**把**钥匙放在包里。*`,
  romanisation: {"成":"chéng","给":"gěi","他把车停在门口。":"tā bǎ chē tíng zài ménkǒu.","他停把车门口。":"tā tíng bǎ chē ménkǒu.","他把车门口停。":"tā bǎ chē ménkǒu tíng.","我把他当成老师了。":"wǒ bǎ tā dàng chéng lǎoshī le.","我把他当成了老师。":"wǒ bǎ tā dàng chéng le lǎoshī."},
  exercices: [
    { type: "trous", question: "请把这句话翻译___中文。", indice: "en", reponses: ["成"] },
    { type: "paires", paires: [["当成", "prendre pour"], ["翻译成", "traduire en"], ["交给", "remettre à"], ["搬", "déplacer / déménager"], ["停", "garer / s'arrêter"]] },
    { type: "trous", question: "把作业交___老师。", indice: "à", reponses: ["给"] },
    { type: "ordre", question: "Je l'ai pris pour un professeur.", mots: ["我", "把", "他", "当成", "老师", "了。"], reponses: ["我 把 他 当成 老师 了。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Phrase correcte :", options: ["他把车停在门口。", "他停把车门口。", "他把车门口停。"], reponse: "他把车停在门口。" },
    { type: "dictee", audio: "请把这句话翻译成中文。", traduction: "Traduisez cette phrase en chinois.", reponses: ["请把这句话翻译成中文。"] },
    { type: "traduction", sens: "fr-en", question: "Je l'ai pris pour un professeur.", reponses: ["我把他当成老师了。 / 我把他当成了老师。"] },
    { type: "ecoute", audio: "把作业交给老师。", traduction: "Remets tes devoirs au professeur.", options: ["把作业交给老师。", "我们把沙发搬出去了。", "他把车停在门口。"], reponse: "把作业交给老师。" },
    { type: "ordre", question: "Range un peu ta chambre.", mots: ["你", "把", "房间", "收拾", "一下。"], reponses: ["你 把 房间 收拾 一下。"] },
    { type: "dictee", audio: "他把车停在门口。", traduction: "Il a garé la voiture devant la porte.", reponses: ["他把车停在门口。"] },
  ],
});

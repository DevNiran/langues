Cours.lecon("mandarin", {
  id: "a2-u02-l01",
  titre: "Compléments de résultat",
  objectifs: ["Exprimer le résultat d'une action", "Nier un résultat", "Reconnaître les compléments courants"],
  vocabulaire: [
    { id: "zh.kan-wan", en: "看完", rom: "kàn wán", fr: "finir de regarder / lire", exemple: { en: "这本书我看完了。", rom: "zhè běn shū wǒ kàn wán le.", fr: "Ce livre, je l'ai fini." } },
    { id: "zh.ting-dong", en: "听懂", rom: "tīng dǒng", fr: "comprendre (à l'oreille)", exemple: { en: "你听懂了吗？", rom: "nǐ tīng dǒng le ma?", fr: "As-tu compris ?" } },
    { id: "zh.zhao-dao", en: "找到", rom: "zhǎo dào", fr: "trouver", exemple: { en: "我找到钥匙了。", rom: "wǒ zhǎo dào yàoshi le.", fr: "J'ai trouvé mes clés." } },
    { id: "zh.zuo-hao", en: "做好", rom: "zuò hǎo", fr: "finir de préparer", exemple: { en: "饭做好了，来吃吧！", rom: "fàn zuò hǎo le, lái chī ba!", fr: "Le repas est prêt, venez manger !" } },
    { id: "zh.shuo-cuo", en: "说错", rom: "shuō cuò", fr: "se tromper en parlant", exemple: { en: "对不起，我说错了。", rom: "duìbuqǐ, wǒ shuō cuò le.", fr: "Pardon, je me suis trompé." } },
    { id: "zh.kan-jian", en: "看见", rom: "kàn jiàn", fr: "voir / apercevoir", exemple: { en: "我没看见他。", rom: "wǒ méi kàn jiàn tā.", fr: "Je ne l'ai pas vu." } },
  ],
  grammaire: `## Faire ≠ réussir
| Action | + Résultat |
|---|---|
| *看* regarder | *看**见*** voir |
| *听* écouter | *听**懂*** comprendre |
| *找* chercher | *找**到*** trouver |
| *学* étudier | *学**会*** (huì) maîtriser |

## Les compléments à connaître
| | Sens | Exemple |
|---|---|---|
| *完* wán | fini | *吃完* |
| *好* hǎo | bien fait, prêt | *准备好* (zhǔnbèi) |
| *到* dào | atteint | *买到* réussir à acheter |
| *懂* dǒng | compris | *看懂* |
| *见* jiàn | perçu | *听见* |
| *错* cuò | erreur | *写错* |
| *干净* gānjìng | propre | *洗干净* |

## Négation : 没, sans 了
*我**没**听懂。* (wǒ méi tīng dǒng) — Je n'ai pas compris.

Rien ne se glisse entre le verbe et son résultat.`,
  romanisation: {"完":"wán","懂":"dǒng","找到":"zhǎo dào","找错":"zhǎo cuò","找完":"zhǎo wán","我没听懂。":"wǒ méi tīng dǒng","我没有听懂。":"wǒ méiyǒu tīng dǒng"},
  exercices: [
    { type: "trous", question: "这本书我看___了。", indice: "finir", reponses: ["完"] },
    { type: "paires", paires: [["看完", "finir de regarder / lire"], ["听懂", "comprendre (à l'oreille)"], ["找到", "trouver"], ["做好", "finir de préparer"], ["说错", "se tromper en parlant"]] },
    { type: "trous", question: "你听___了吗？", indice: "comprendre", reponses: ["懂"] },
    { type: "ordre", question: "Ce livre, je l'ai fini.", mots: ["这本书", "我", "看完了。"], reponses: ["这本书 我 看完了。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« chercher » → « trouver »", options: ["找到", "找错", "找完"], reponse: "找到" },
    { type: "dictee", audio: "我找到钥匙了。", traduction: "J'ai trouvé mes clés.", reponses: ["我找到钥匙了。"] },
    { type: "traduction", sens: "fr-en", question: "Je n'ai pas compris. (à l'oreille)", reponses: ["我没听懂。 / 我没有听懂。"] },
    { type: "ecoute", audio: "饭做好了，来吃吧！", traduction: "Le repas est prêt, venez manger !", options: ["饭做好了，来吃吧！", "对不起，我说错了。", "我没看见他。"], reponse: "饭做好了，来吃吧！" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 写错 »", options: ["mal écrire", "finir d'écrire", "bien écrire"], reponse: "mal écrire" },
    { type: "ordre", question: "Je ne l'ai pas vu.", mots: ["我", "没", "看见", "他。"], reponses: ["我 没 看见 他。"] },
    { type: "dictee", audio: "对不起，我说错了。", traduction: "Pardon, je me suis trompé.", reponses: ["对不起，我说错了。"] },
  ],
});

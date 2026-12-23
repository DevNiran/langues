Cours.lecon("mandarin", {
  id: "a2-u05-l02",
  titre: "被 : l'objet subit",
  objectifs: ["Construire une phrase avec 被", "Dire par qui", "Savoir quand s'en passer"],
  vocabulaire: [
    { id: "zh.bei-a2-u05-l01", en: "被", rom: "bèi", fr: "(passif : par)", exemple: { en: "我的自行车被偷了。", rom: "wǒ de zìxíngchē bèi tōu le.", fr: "On m'a volé mon vélo." } },
    { id: "zh.chi-diao", en: "吃掉", rom: "chī diào", fr: "manger entièrement", exemple: { en: "蛋糕被他吃掉了。", rom: "dàngāo bèi tā chī diào le.", fr: "Le gâteau a été mangé par lui." } },
    { id: "zh.tou", en: "偷", rom: "tōu", fr: "voler (dérober)", exemple: { en: "小心，别被人偷了。", rom: "xiǎoxīn, bié bèi rén tōu le.", fr: "Attention à ne pas te le faire voler." } },
    { id: "zh.ma-a2-u05-l02", en: "骂", rom: "mà", fr: "gronder / insulter", exemple: { en: "弟弟被妈妈骂了。", rom: "dìdi bèi māma mà le.", fr: "Mon petit frère s'est fait gronder par maman." } },
    { id: "zh.lin-shi", en: "淋湿", rom: "lín shī", fr: "tremper (pluie)", exemple: { en: "我的衣服被淋湿了。", rom: "wǒ de yīfu bèi lín shī le.", fr: "Mes vêtements ont été trempés par la pluie." } },
    { id: "zh.faxian", en: "发现", rom: "fāxiàn", fr: "découvrir", exemple: { en: "他被老师发现了。", rom: "tā bèi lǎoshī fāxiàn le.", fr: "Il s'est fait prendre par le professeur." } },
  ],
  grammaire: `## Le modèle
**objet + 被 + (qui) + verbe + résultat**
| Objet | 被 | Qui | Verbe + résultat |
|---|---|---|---|
| *蛋糕* | *被* | *他* | *吃掉了* |
| *我的车* | *被* | | *偷了* |

L'auteur est **facultatif**. Mais le verbe ne reste jamais seul : résultat ou *了*.

## Souvent pour une mésaventure
Volé, grondé, cassé, mouillé : *被* raconte surtout ce qu'on **subit**.

## 把 et 被 : le miroir
- *他**把**蛋糕吃掉了。* — Il a mangé le gâteau. (sujet : celui qui agit)
- *蛋糕**被**他吃掉了。* — Le gâteau a été mangé. (sujet : l'objet)

## Négation : avant 被
*他**没被**骂。* (tā méi bèi mà) — Il ne s'est pas fait gronder.

## Souvent, on s'en passe
*饭做好了。* (fàn zuò hǎo le) — Le repas est prêt : le contexte suffit, sans *被*.`,
  romanisation: {"被":"bèi","蛋糕被他吃掉了":"dàngāo bèi tā chī diào le","他被蛋糕吃掉了":"tā bèi dàngāo chī diào le","蛋糕把他吃掉了":"dàngāo bǎ tā chī diào le","他没被骂。":"tā méi bèi mà.","他被没骂。":"tā bèi méi mà.","他被骂不。":"tā bèi mà bù.","我的自行车被偷了。":"wǒ de zìxíngchē bèi tōu le.","我的自行车被人偷了。":"wǒ de zìxíngchē bèi rén tōu le."},
  exercices: [
    { type: "trous", question: "我的自行车___偷了。", indice: "(passif)", reponses: ["被"] },
    { type: "paires", paires: [["被", "(passif : par)"], ["吃掉", "manger entièrement"], ["偷", "voler (dérober)"], ["骂", "gronder / insulter"], ["淋湿", "tremper (pluie)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 被偷了 »", options: ["on l'a volé", "il l'a volé et rendu", "il va le voler"], reponse: "on l'a volé" },
    { type: "ordre", question: "On m'a volé mon vélo.", mots: ["我的", "自行车", "被", "偷了。"], reponses: ["我的 自行车 被 偷了。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Même sens que « 他把蛋糕吃掉了 » :", options: ["蛋糕被他吃掉了", "他被蛋糕吃掉了", "蛋糕把他吃掉了"], reponse: "蛋糕被他吃掉了" },
    { type: "dictee", audio: "蛋糕被他吃掉了。", traduction: "Le gâteau a été mangé par lui.", reponses: ["蛋糕被他吃掉了。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il ne s'est pas fait gronder. »", options: ["他没被骂。", "他被没骂。", "他被骂不。"], reponse: "他没被骂。" },
    { type: "ecoute", audio: "小心，别被人偷了。", traduction: "Attention à ne pas te le faire voler.", options: ["小心，别被人偷了。", "弟弟被妈妈骂了。", "我的衣服被淋湿了。"], reponse: "小心，别被人偷了。" },
    { type: "traduction", sens: "fr-en", question: "On m'a volé mon vélo.", reponses: ["我的自行车被偷了。 / 我的自行车被人偷了。"] },
    { type: "ordre", question: "Il s'est fait prendre par le professeur.", mots: ["他", "被", "老师", "发现了。"], reponses: ["他 被 老师 发现了。"] },
    { type: "dictee", audio: "我的衣服被淋湿了。", traduction: "Mes vêtements ont été trempés par la pluie.", reponses: ["我的衣服被淋湿了。"] },
  ],
});

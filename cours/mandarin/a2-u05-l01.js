Cours.lecon("mandarin", {
  id: "a2-u05-l01",
  titre: "把 et 被",
  objectifs: ["Construire une phrase avec 把", "Construire une phrase avec 被", "Savoir quand les employer"],
  vocabulaire: [
    { id: "zh.ba", en: "把", rom: "bǎ", fr: "(avance l'objet)", exemple: { en: "请把门关上。", rom: "qǐng bǎ mén guān shàng.", fr: "Fermez la porte, s'il vous plaît." } },
    { id: "zh.bei-a2-u05-l01", en: "被", rom: "bèi", fr: "(passif : par)", exemple: { en: "我的自行车被偷了。", rom: "wǒ de zìxíngchē bèi tōu le.", fr: "On m'a volé mon vélo." } },
    { id: "zh.fang", en: "放", rom: "fàng", fr: "poser / mettre", exemple: { en: "把书放在桌子上。", rom: "bǎ shū fàng zài zhuōzi shàng.", fr: "Pose le livre sur la table." } },
    { id: "zh.nong-huai", en: "弄坏", rom: "nòng huài", fr: "abîmer / casser", exemple: { en: "他把我的手机弄坏了。", rom: "tā bǎ wǒ de shǒujī nòng huài le.", fr: "Il a cassé mon téléphone." } },
    { id: "zh.chi-diao", en: "吃掉", rom: "chī diào", fr: "manger entièrement", exemple: { en: "蛋糕被他吃掉了。", rom: "dàngāo bèi tā chī diào le.", fr: "Le gâteau a été mangé par lui." } },
    { id: "zh.wang", en: "忘", rom: "wàng", fr: "oublier", exemple: { en: "别忘了带护照。", rom: "bié wàng le dài hùzhào.", fr: "N'oublie pas de prendre ton passeport." } },
  ],
  grammaire: `## 把 : que fait-on à l'objet ?
| Qui | 把 + objet | Verbe | Résultat |
|---|---|---|---|
| *他* | *把门* | *关* | *上了* |
| *我* | *把作业* | *做* | *完了* |

## Trois conditions
1. un objet **précis**, connu
2. un verbe d'**action** (pas *是, 有, 喜欢, 知道*)
3. **quelque chose après** le verbe : résultat, lieu, *了*

*我把饭吃* ✘ → *我把饭吃**完了*** ✔

## 被 : l'objet subit
**objet + 被 + (qui) + verbe + résultat**
*蛋糕**被**(他)吃掉了。* Souvent pour une **mésaventure**.

## Négation : avant 把 / 被
*我**没把**作业做完。* (wǒ méi bǎ zuòyè zuò wán) — Je n'ai pas fini mes devoirs.

## Souvent, on s'en passe
*饭做好了。* : le contexte suffit, sans *被*.`,
  romanisation: {"把":"bǎ","被":"bèi","我把饭吃完了。":"wǒ bǎ fàn chī wán le","我把饭吃。":"wǒ bǎ fàn chī","我把喜欢你。":"wǒ bǎ xǐhuan nǐ","把书放在桌子上。":"bǎ shū fàng zài zhuōzi shàng","把书放桌子上。":"bǎ shū fàng zhuōzi shàng"},
  exercices: [
    { type: "trous", question: "请___门关上。", indice: "(avance l'objet)", reponses: ["把"] },
    { type: "paires", paires: [["把", "(avance l'objet)"], ["被", "(passif : par)"], ["放", "poser / mettre"], ["弄坏", "abîmer / casser"], ["吃掉", "manger entièrement"]] },
    { type: "trous", question: "我的自行车___偷了。", indice: "(passif)", reponses: ["被"] },
    { type: "ordre", question: "Fermez la porte, s'il vous plaît.", mots: ["请", "把门", "关上。"], reponses: ["请 把门 关上。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Phrase correcte :", options: ["我把饭吃完了。", "我把饭吃。", "我把喜欢你。"], reponse: "我把饭吃完了。" },
    { type: "dictee", audio: "我的自行车被偷了。", traduction: "On m'a volé mon vélo.", reponses: ["我的自行车被偷了。"] },
    { type: "traduction", sens: "fr-en", question: "Pose le livre sur la table.", reponses: ["把书放在桌子上。 / 把书放桌子上。"] },
    { type: "ecoute", audio: "把书放在桌子上。", traduction: "Pose le livre sur la table.", options: ["把书放在桌子上。", "他把我的手机弄坏了。", "蛋糕被他吃掉了。"], reponse: "把书放在桌子上。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 被偷了 »", options: ["on l'a volé", "il l'a volé et rendu", "il va le voler"], reponse: "on l'a volé" },
    { type: "ordre", question: "N'oublie pas de prendre ton passeport.", mots: ["别", "忘了", "带", "护照。"], reponses: ["别 忘了 带 护照。"] },
    { type: "dictee", audio: "蛋糕被他吃掉了。", traduction: "Le gâteau a été mangé par lui.", reponses: ["蛋糕被他吃掉了。"] },
  ],
});

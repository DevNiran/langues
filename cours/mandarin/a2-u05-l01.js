Cours.lecon("mandarin", {
  id: "a2-u05-l01",
  titre: "把 : que fait-on à l'objet ?",
  objectifs: ["Construire une phrase avec 把", "Connaître ses trois conditions", "La mettre au négatif"],
  vocabulaire: [
    { id: "zh.ba", en: "把", rom: "bǎ", fr: "(avance l'objet)", exemple: { en: "请把门关上。", rom: "qǐng bǎ mén guān shàng.", fr: "Fermez la porte, s'il vous plaît." } },
    { id: "zh.fang", en: "放", rom: "fàng", fr: "poser / mettre", exemple: { en: "把书放在桌子上。", rom: "bǎ shū fàng zài zhuōzi shang.", fr: "Pose le livre sur la table." } },
    { id: "zh.nong-huai", en: "弄坏", rom: "nòng huài", fr: "abîmer / casser", exemple: { en: "他把我的手机弄坏了。", rom: "tā bǎ wǒ de shǒujī nòng huài le.", fr: "Il a cassé mon téléphone." } },
    { id: "zh.wang", en: "忘", rom: "wàng", fr: "oublier", exemple: { en: "别忘了带护照。", rom: "bié wàng le dài hùzhào.", fr: "N'oublie pas de prendre ton passeport." } },
    { id: "zh.dakai", en: "打开", rom: "dǎkāi", fr: "ouvrir / allumer", exemple: { en: "请把窗户打开。", rom: "qǐng bǎ chuānghu dǎkāi.", fr: "Ouvrez la fenêtre, s'il vous plaît." } },
    { id: "zh.zuoye", en: "作业", rom: "zuòyè", fr: "devoirs", exemple: { en: "我把作业做完了。", rom: "wǒ bǎ zuòyè zuò wán le.", fr: "J'ai fini mes devoirs." } },
  ],
  grammaire: `## L'objet passe devant le verbe
| Qui | 把 + objet | Verbe | Résultat |
|---|---|---|---|
| *他* | *把门* | *关* | *上了* |
| *我* | *把作业* | *做* | *完了* |

## Trois conditions
1. un objet **précis**, connu
2. un verbe d'**action** (pas *是, 有, 喜欢, 知道*)
3. **quelque chose après** le verbe : résultat, lieu, *了*

*我把饭吃* ✘ → *我把饭吃**完了*** ✔

## Négation et « pouvoir » : avant 把
- *我**没把**作业做完。* (wǒ méi bǎ zuòyè zuò wán) — Je n'ai pas fini mes devoirs.
- ***别把**手机忘了！* (bié bǎ shǒujī wàng le) — N'oublie pas ton téléphone !
- *你**能把**门关上吗？* (nǐ néng bǎ mén guān shàng ma) — Peux-tu fermer la porte ?

## Avec ou sans ?
*我做完作业了* et *我把作业做完了* disent la même chose ; avec *把*, on insiste sur **ce qu'il advient** de l'objet.`,
  romanisation: {"把":"bǎ","我把饭吃完了。":"wǒ bǎ fàn chī wán le.","我把饭吃。":"wǒ bǎ fàn chī.","我把喜欢你。":"wǒ bǎ xǐhuan nǐ.","我没把作业做完。":"wǒ méi bǎ zuòyè zuò wán.","我把作业没做完了。":"wǒ bǎ zuòyè méi zuò wán le.","我把没作业做完。":"wǒ bǎ méi zuòyè zuò wán.","把书放在桌子上。":"bǎ shū fàng zài zhuōzi shang.","把书放桌子上。":"bǎ shū fàng zhuōzi shang."},
  exercices: [
    { type: "trous", question: "请___门关上。", indice: "(avance l'objet)", reponses: ["把"] },
    { type: "paires", paires: [["把", "(avance l'objet)"], ["放", "poser / mettre"], ["弄坏", "abîmer / casser"], ["忘", "oublier"], ["打开", "ouvrir / allumer"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Phrase correcte :", options: ["我把饭吃完了。", "我把饭吃。", "我把喜欢你。"], reponse: "我把饭吃完了。" },
    { type: "ordre", question: "Fermez la porte, s'il vous plaît.", mots: ["请", "把", "门", "关上。"], reponses: ["请 把 门 关上。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je n'ai pas fini mes devoirs. »", options: ["我没把作业做完。", "我把作业没做完了。", "我把没作业做完。"], reponse: "我没把作业做完。" },
    { type: "dictee", audio: "把书放在桌子上。", traduction: "Pose le livre sur la table.", reponses: ["把书放在桌子上。"] },
    { type: "traduction", sens: "fr-en", question: "Pose le livre sur la table.", reponses: ["把书放在桌子上。 / 把书放桌子上。"] },
    { type: "ecoute", audio: "他把我的手机弄坏了。", traduction: "Il a cassé mon téléphone.", options: ["他把我的手机弄坏了。", "别忘了带护照。", "请把窗户打开。"], reponse: "他把我的手机弄坏了。" },
    { type: "ordre", question: "J'ai fini mes devoirs.", mots: ["我", "把", "作业", "做完了。"], reponses: ["我 把 作业 做完了。"] },
    { type: "dictee", audio: "请把窗户打开。", traduction: "Ouvrez la fenêtre, s'il vous plaît.", reponses: ["请把窗户打开。"] },
  ],
});

Cours.lecon("mandarin", {
  id: "a2-u01-l01",
  titre: "Les deux 了",
  objectifs: ["Distinguer les deux 了", "Exprimer un changement", "Exprimer une durée"],
  vocabulaire: [
    { id: "zh.xiayu-le", en: "下雨了", rom: "xiàyǔ le", fr: "il s'est mis à pleuvoir", exemple: { en: "下雨了，我们回家吧。", rom: "xiàyǔ le, wǒmen huí jiā ba.", fr: "Il pleut maintenant, rentrons." } },
    { id: "zh.bu-le", en: "不…了", rom: "bù le", fr: "ne… plus", exemple: { en: "我不抽烟了。", rom: "wǒ bù chōuyān le.", fr: "Je ne fume plus." } },
    { id: "zh.kuai-le", en: "快…了", rom: "kuài le", fr: "être sur le point de", exemple: { en: "火车快到了。", rom: "huǒchē kuài dào le.", fr: "Le train va bientôt arriver." } },
    { id: "zh.xue-le-san-nian", en: "学了三年", rom: "xué le sān nián", fr: "avoir étudié trois ans", exemple: { en: "我学了三年中文。", rom: "wǒ xué le sān nián Zhōngwén.", fr: "J'ai étudié le chinois pendant trois ans." } },
    { id: "zh.zhangda", en: "长大", rom: "zhǎngdà", fr: "grandir", exemple: { en: "孩子长大了。", rom: "háizi zhǎngdà le.", fr: "L'enfant a grandi." } },
    { id: "zh.gai-le", en: "该…了", rom: "gāi le", fr: "il est temps de", exemple: { en: "我该走了。", rom: "wǒ gāi zǒu le.", fr: "Il est temps que j'y aille." } },
  ],
  grammaire: `## Deux places, deux sens
| Place | Sens | Exemple |
|---|---|---|
| **après le verbe** | action **accomplie** | *我吃**了**一个苹果。* |
| **en fin de phrase** | **changement** : maintenant, c'est différent | *他会走路**了**。* il sait marcher maintenant |

## Le changement partout
- *天黑**了**。* (tiān hēi le) — Il fait nuit (ça y est).
- *我三十岁**了**。* — J'ai trente ans maintenant.
- *没有**了**。* — Il n'y en a plus.

## Les deux ensemble : jusqu'à maintenant
| | |
|---|---|
| *我学**了**三年中文。* | j'ai étudié 3 ans (c'est **fini**, peut-être) |
| *我学**了**三年中文**了**。* | cela **fait** 3 ans que j'étudie (je **continue**) |

## Enchaîner
*我下**了**班就回家。* (wǒ xià le bān jiù huí jiā) — Dès que j'ai fini le travail, je rentre.`,
  romanisation: {"快":"kuài","要":"yào","快要":"kuàiyào","我该走了。":"wǒ gāi zǒu le","我要走了。":"wǒ yào zǒu le","孩子长大了。":"háizi zhǎngdà le"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 我不抽烟了。 »", options: ["Je ne fume plus.", "Je n'ai jamais fumé.", "Je n'ai pas fumé hier."], reponse: "Je ne fume plus." },
    { type: "paires", paires: [["下雨了", "il s'est mis à pleuvoir"], ["不…了", "ne… plus"], ["快…了", "être sur le point de"], ["学了三年", "avoir étudié trois ans"], ["长大", "grandir"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 我学了三年中文了。 »", options: ["J'étudie depuis trois ans et je continue.", "J'ai arrêté il y a trois ans.", "Je vais étudier trois ans."], reponse: "J'étudie depuis trois ans et je continue." },
    { type: "ordre", question: "Il pleut maintenant, rentrons.", mots: ["下雨了，", "我们", "回家吧。"], reponses: ["下雨了， 我们 回家吧。"] },
    { type: "trous", question: "火车___到了。", indice: "bientôt", reponses: ["快 / 要 / 快要"] },
    { type: "dictee", audio: "我不抽烟了。", traduction: "Je ne fume plus.", reponses: ["我不抽烟了。"] },
    { type: "traduction", sens: "fr-en", question: "Il est temps que j'y aille.", reponses: ["我该走了。 / 我要走了。"] },
    { type: "ecoute", audio: "我学了三年中文。", traduction: "J'ai étudié le chinois pendant trois ans.", options: ["我学了三年中文。", "我该走了。", "火车快到了。"], reponse: "我学了三年中文。" },
    { type: "traduction", sens: "fr-en", question: "L'enfant a grandi.", reponses: ["孩子长大了。"] },
    { type: "ordre", question: "Le train va bientôt arriver.", mots: ["火车", "快到了。"], reponses: ["火车 快到了。"] },
    { type: "dictee", audio: "我该走了。", traduction: "Il est temps que j'y aille.", reponses: ["我该走了。"] },
  ],
});

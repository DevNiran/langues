Cours.lecon("mandarin", {
  id: "a1-u11-l03",
  titre: "过 : je l'ai déjà vécu",
  objectifs: ["Dire qu'on a déjà fait l'expérience", "Dire « jamais »", "Distinguer 过 et 了"],
  vocabulaire: [
    { id: "zh.guo", en: "过", rom: "guo", fr: "(expérience)", exemple: { en: "你去过中国吗？", rom: "nǐ qù guo Zhōngguó ma?", fr: "Es-tu déjà allé en Chine ?" } },
    { id: "zh.yiqian", en: "以前", rom: "yǐqián", fr: "avant / autrefois", exemple: { en: "我以前住在上海。", rom: "wǒ yǐqián zhù zài Shànghǎi.", fr: "Avant, j'habitais à Shanghai." } },
    { id: "zh.conglai", en: "从来", rom: "cónglái", fr: "jamais (avec 没)", exemple: { en: "我从来没坐过飞机。", rom: "wǒ cónglái méi zuò guo fēijī.", fr: "Je n'ai jamais pris l'avion." } },
    { id: "zh.ci", en: "次", rom: "cì", fr: "fois", exemple: { en: "我去过两次。", rom: "wǒ qù guo liǎng cì.", fr: "J'y suis allé deux fois." } },
    { id: "zh.di-yi-ci", en: "第一次", rom: "dì yī cì", fr: "la première fois", exemple: { en: "这是我第一次来北京。", rom: "zhè shì wǒ dì yī cì lái Běijīng.", fr: "C'est la première fois que je viens à Pékin." } },
    { id: "zh.tingshuo", en: "听说", rom: "tīngshuō", fr: "avoir entendu dire", exemple: { en: "我没听说过这个人。", rom: "wǒ méi tīngshuō guo zhège rén.", fr: "Je n'ai jamais entendu parler de cette personne." } },
  ],
  grammaire: `## Verbe + 过 : au moins une fois dans ma vie
| | |
|---|---|
| affirmatif | *我吃**过**北京烤鸭。* (wǒ chī guo Běijīng kǎoyā) — J'ai déjà mangé du canard laqué. |
| négatif | *我**没**吃**过**。* — Je n'en ai jamais mangé. |
| question | *你吃**过**吗？* — Tu en as déjà mangé ? |

À la négation, *过* **reste** (alors que *了* disparaît).

## Plus fort : 从来没…过
*我**从来没**见**过**雪。* (wǒ cónglái méi jiàn guo xuě) — Je n'ai jamais vu la neige.

## 了 ou 过 ?
| Phrase | Sens |
|---|---|
| *他去**了**中国。* | Il est parti en Chine (il y est peut-être encore). |
| *他去**过**中国。* | Il est déjà allé en Chine (il en est revenu). |

## Combien de fois ? après 过
*去**过三次*** (qù guo sān cì) — y être allé trois fois`,
  romanisation: {"过":"guo","我没吃过。":"wǒ méi chī guo.","我没吃了。":"wǒ méi chī le.","我不吃过。":"wǒ bù chī guo.","次":"cì","你去过中国吗？":"nǐ qù guo Zhōngguó ma?","你去过中国没有？":"nǐ qù guo Zhōngguó méiyǒu?"},
  exercices: [
    { type: "trous", question: "你去___中国吗？", indice: "déjà (expérience)", reponses: ["过"] },
    { type: "paires", paires: [["过", "(expérience)"], ["以前", "avant / autrefois"], ["从来", "jamais (avec 没)"], ["次", "fois"], ["第一次", "la première fois"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 他去了中国。 »", options: ["Il est parti en Chine.", "Il est revenu de Chine.", "Il n'est jamais allé en Chine."], reponse: "Il est parti en Chine." },
    { type: "ordre", question: "Es-tu déjà allé en Chine ?", mots: ["你", "去过", "中国", "吗？"], reponses: ["你 去过 中国 吗？"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je n'en ai jamais mangé. »", options: ["我没吃过。", "我没吃了。", "我不吃过。"], reponse: "我没吃过。" },
    { type: "dictee", audio: "我以前住在上海。", traduction: "Avant, j'habitais à Shanghai.", reponses: ["我以前住在上海。"] },
    { type: "trous", question: "我去过两___。", indice: "fois", reponses: ["次"] },
    { type: "ecoute", audio: "我从来没坐过飞机。", traduction: "Je n'ai jamais pris l'avion.", options: ["我从来没坐过飞机。", "我去过两次。", "这是我第一次来北京。"], reponse: "我从来没坐过飞机。" },
    { type: "traduction", sens: "fr-en", question: "Es-tu déjà allé en Chine ?", reponses: ["你去过中国吗？ / 你去过中国没有？"] },
    { type: "ordre", question: "Je n'ai jamais entendu parler de cette personne.", mots: ["我", "没", "听说过", "这", "个", "人。"], reponses: ["我 没 听说过 这 个 人。"] },
    { type: "dictee", audio: "这是我第一次来北京。", traduction: "C'est la première fois que je viens à Pékin.", reponses: ["这是我第一次来北京。"] },
  ],
});

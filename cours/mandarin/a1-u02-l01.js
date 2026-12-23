Cours.lecon("mandarin", {
  id: "a1-u02-l01",
  titre: "人, 口, 大, 小, 中",
  objectifs: ["Lire cinq caractères de base", "Les tracer dans le bon ordre", "Les combiner"],
  vocabulaire: [
    { id: "zh.ren", en: "人", rom: "rén", fr: "personne", note: "Deux jambes qui marchent.", exemple: { en: "他是好人。", rom: "tā shì hǎo rén.", fr: "C'est quelqu'un de bien." } },
    { id: "zh.kou", en: "口", rom: "kǒu", fr: "bouche", note: "Sert aussi à compter les membres d'une famille.", exemple: { en: "我家有三口人。", rom: "wǒ jiā yǒu sān kǒu rén.", fr: "Nous sommes trois dans ma famille." } },
    { id: "zh.da", en: "大", rom: "dà", fr: "grand", note: "Une personne, bras écartés.", exemple: { en: "这个房子很大。", rom: "zhège fángzi hěn dà.", fr: "Cette maison est grande." } },
    { id: "zh.xiao", en: "小", rom: "xiǎo", fr: "petit", exemple: { en: "小猫很可爱。", rom: "xiǎo māo hěn kě'ài.", fr: "Le petit chat est mignon." } },
    { id: "zh.zhong", en: "中", rom: "zhōng", fr: "milieu / centre", note: "中国 : « le pays du milieu ».", exemple: { en: "我喜欢中国。", rom: "wǒ xǐhuan Zhōngguó.", fr: "J'aime la Chine." } },
    { id: "zh.chukou", en: "出口", rom: "chūkǒu", fr: "sortie", note: "Entrée : 入口 (rùkǒu).", exemple: { en: "请问，出口在哪儿？", rom: "qǐngwèn, chūkǒu zài nǎr?", fr: "Excusez-moi, où est la sortie ?" } },
  ],
  grammaire: `## Un caractère = une syllabe = une idée
| Caractère | On y voit | Pinyin |
|---|---|---|
| *人* | deux jambes | rén |
| *口* | une bouche ouverte | kǒu |
| *大* | une personne bras écartés | dà |
| *小* | un trait entre deux petits points | xiǎo |
| *中* | un trait au milieu d'une boîte | zhōng |

## On les assemble
- *大人* (dàren) — un adulte
- *人口* (rénkǒu) — la population
- *大小* (dàxiǎo) — la taille (grand-petit)

## L'ordre des traits
1. de **haut** en **bas**
2. de **gauche** à **droite**
3. l'**horizontal** avant le vertical
4. on **ferme** la boîte en dernier : *口*`,
  romanisation: {"人":"rén","小":"xiǎo"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 大 »", options: ["grand", "petit", "personne"], reponse: "grand" },
    { type: "paires", paires: [["人", "personne"], ["口", "bouche"], ["大", "grand"], ["小", "petit"], ["中", "milieu / centre"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 口 »", options: ["bouche", "milieu", "maison"], reponse: "bouche" },
    { type: "ordre", question: "Nous sommes trois dans ma famille.", mots: ["我家", "有", "三口人。"], reponses: ["我家 有 三口人。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 出口 »", options: ["sortie", "entrée", "population"], reponse: "sortie" },
    { type: "dictee", audio: "这个房子很大。", traduction: "Cette maison est grande.", reponses: ["这个房子很大。"] },
    { type: "trous", question: "他是好___。", indice: "personne", reponses: ["人"] },
    { type: "ecoute", audio: "小猫很可爱。", traduction: "Le petit chat est mignon.", options: ["小猫很可爱。", "我喜欢中国。", "请问，出口在哪儿？"], reponse: "小猫很可爱。" },
    { type: "traduction", sens: "fr-en", question: "petit", reponses: ["小"] },
    { type: "ordre", question: "Excusez-moi, où est la sortie ?", mots: ["请问，", "出口", "在哪儿？"], reponses: ["请问， 出口 在哪儿？"] },
    { type: "dictee", audio: "我喜欢中国。", traduction: "J'aime la Chine.", reponses: ["我喜欢中国。"] },
  ],
});

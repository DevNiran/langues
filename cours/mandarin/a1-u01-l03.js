Cours.lecon("mandarin", {
  id: "a1-u01-l03",
  titre: "Le pinyin : zh, ch, sh, j, q, x, ü",
  objectifs: ["Prononcer les consonnes propres au chinois", "Lire les voyelles du pinyin (e, ü, -ian)", "Ne plus lire le pinyin « à la française »"],
  vocabulaire: [
    { id: "zh.zhongguo", en: "中国", rom: "Zhōngguó", fr: "la Chine", note: "zh : comme « dj » avec la langue recourbée vers l'arrière.", exemple: { en: "我在中国。", rom: "wǒ zài Zhōngguó.", fr: "Je suis en Chine." } },
    { id: "zh.chi", en: "吃", rom: "chī", fr: "manger", note: "ch : « tch » avec la langue recourbée, et un souffle." },
    { id: "zh.shu", en: "书", rom: "shū", fr: "livre" },
    { id: "zh.ren", en: "人", rom: "rén", fr: "personne", note: "r : entre le « j » de « je » et le r anglais, langue recourbée." },
    { id: "zh.ji", en: "几", rom: "jǐ", fr: "combien ? (petit nombre)", note: "j : « dj » avec la langue contre les dents du bas." },
    { id: "zh.qi", en: "七", rom: "qī", fr: "sept", note: "q : « tch » soufflé, lèvres étirées. Jamais « ki » !" },
    { id: "zh.xie", en: "写", rom: "xiě", fr: "écrire", note: "x : entre « s » et « ch », lèvres étirées." },
    { id: "zh.lu", en: "绿", rom: "lǜ", fr: "vert", note: "ü : le « u » français. « lu » (路) avec un simple u se dit « lou »." },
    { id: "zh.lu4", en: "路", rom: "lù", fr: "route", note: "u se dit « ou »." },
    { id: "zh.he", en: "喝", rom: "hē", fr: "boire", note: "e : un « eu » venu du fond de la gorge.", exemple: { en: "我喝茶。", rom: "wǒ hē chá.", fr: "Je bois du thé." } },
    { id: "zh.cha", en: "茶", rom: "chá", fr: "thé" },
    { id: "zh.qian", en: "钱", rom: "qián", fr: "argent", note: "-ian se dit « iène » : « tchiène »." },
  ],
  romanisation: {
    "我": "wǒ", "喝": "hē", "茶。": "chá.", "我 喝 茶。": "wǒ hē chá.", "我吃饭。": "wǒ chī fàn.", "饭": "fàn",
    "我是中国人。": "wǒ shì Zhōngguó rén.", "中国人": "Zhōngguó rén", "我写书。": "wǒ xiě shū.",
  },
  grammaire: `## Le pinyin n'est pas du français
Le pinyin utilise l'alphabet latin, mais avec ses propres règles. Les pièges les plus fréquents :

| Pinyin | Se dit à peu près | Exemple |
|---|---|---|
| **zh** | « dj », langue recourbée | *中* zhōng |
| **ch** | « tch » soufflé, langue recourbée | *吃* chī |
| **sh** | « ch », langue recourbée | *书* shū |
| **r** | entre « j » et le r anglais | *人* rén |
| **j** | « dj », langue en bas, lèvres étirées | *几* jǐ |
| **q** | « tch » soufflé, lèvres étirées | *七* qī |
| **x** | entre « s » et « ch », lèvres étirées | *写* xiě |
| **z / c** | « dz » / « ts » soufflé | |
| **h** | souffle rauque, du fond de la gorge | *喝* hē |

## Les voyelles
- **u** = « ou » : *路* lù (route).
- **ü** = le « u » français : *绿* lǜ (vert). Après j, q, x, on écrit **u** mais on dit **ü** : *去* qù.
- **e** = « eu » venu de la gorge : *喝* hē.
- **-ian** = « iène » : *钱* qián.
- **-i** après zh, ch, sh, r, z, c, s : ce n'est pas un « i », juste la consonne prolongée : *吃* chī.

## L'ordre de la phrase
Comme en français : **sujet – verbe – objet**. *我喝茶。* (je bois du thé). Le verbe ne change jamais.`,
  exercices: [
    { type: "qcm", sansRom: true, consigne: "Comment se prononce le « q » de « qī » (sept) ?", question: "七", options: ["tch soufflé", "k", "kou"], reponse: "tch soufflé" },
    { type: "qcm", sansRom: true, consigne: "Comment se prononce le « u » de « lù » (route) ?", question: "路", options: ["ou", "u (comme en français)", "eu"], reponse: "ou" },
    { type: "ecoute", audio: "绿", traduction: "vert", options: ["lǜ", "lù"], reponse: "lǜ", explication: "Lèvres arrondies et serrées : ü." },
    { type: "ecoute", audio: "书", traduction: "livre", options: ["shū", "xū", "sū"], reponse: "shū" },
    { type: "ecoute", audio: "七", traduction: "sept", options: ["qī", "chī", "jī"], reponse: "qī" },
    { type: "paires", paires: [["中国", "la Chine"], ["吃", "manger"], ["喝", "boire"], ["钱", "argent"]] },
    { type: "dictee", audio: "茶", traduction: "thé", reponses: ["茶"], explication: "En pinyin : « chá »." },
    { type: "dictee", audio: "人", traduction: "personne", reponses: ["人"] },
    { type: "ordre", question: "Je bois du thé.", mots: ["我", "喝", "茶。"], reponses: ["我 喝 茶。"] },
    { type: "traduction", sens: "fr-en", question: "la Chine", reponses: ["中国"] },
    { type: "qcm", sansRom: true, consigne: "Dans « chī » (manger), le « i » se prononce…", question: "吃", options: ["comme un prolongement du « ch »", "comme un « i » français"], reponse: "comme un prolongement du « ch »" },
    { type: "dictee", audio: "我是中国人。", traduction: "Je suis chinois(e).", reponses: ["我是中国人。"] },
    { type: "traduction", sens: "fr-en", question: "écrire", reponses: ["写"] },
    { type: "trous", question: "我___茶。 (boire)", indice: "boire", reponses: ["喝"] },
    { type: "traduction", sens: "fr-en", question: "livre", reponses: ["书"] },
    { type: "traduction", sens: "en-fr", question: "我吃饭。", reponses: ["Je mange. / Je mange du riz. / Je prends mon repas."] },
  ],
});

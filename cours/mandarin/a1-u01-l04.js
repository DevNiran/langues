Cours.lecon("mandarin", {
  id: "a1-u01-l04",
  titre: "Xièxie : la politesse",
  objectifs: ["Remercier et répondre à un merci", "S'excuser et répondre à des excuses", "Demander poliment avec 请"],
  vocabulaire: [
    { id: "zh.xiexie", en: "谢谢", rom: "xièxie", fr: "merci", note: "La 2ᵉ syllabe est au ton neutre.", exemple: { en: "谢谢你！", rom: "xièxie nǐ!", fr: "Merci (à toi) !" } },
    { id: "zh.bukeqi", en: "不客气", rom: "bú kèqi", fr: "de rien", note: "Mot à mot : « ne faites pas de manières ». Aussi : « 不用谢 » (bú yòng xiè)." },
    { id: "zh.duibuqi", en: "对不起", rom: "duìbuqǐ", fr: "pardon / je suis désolé(e)", note: "Pour une vraie faute." },
    { id: "zh.meiguanxi", en: "没关系", rom: "méi guānxi", fr: "ce n'est pas grave", note: "La réponse à « 对不起 »." },
    { id: "zh.buhaoyisi", en: "不好意思", rom: "bù hǎoyìsi", fr: "excusez-moi / désolé (léger)", note: "Pour déranger quelqu'un, un petit retard, une gêne : très fréquent." },
    { id: "zh.qing", en: "请", rom: "qǐng", fr: "s'il vous plaît / je vous en prie", note: "Se place au début : « 请坐 » (asseyez-vous, je vous prie).", exemple: { en: "请喝茶。", rom: "qǐng hē chá.", fr: "Prenez du thé, je vous prie." } },
    { id: "zh.qingzuo", en: "请坐", rom: "qǐng zuò", fr: "asseyez-vous, je vous prie" },
    { id: "zh.qingwen", en: "请问", rom: "qǐngwèn", fr: "excusez-moi (pour poser une question)", note: "Mot à mot : « je vous prie, je demande ».", exemple: { en: "请问，厕所在哪儿？", rom: "qǐngwèn, cèsuǒ zài nǎr?", fr: "Excusez-moi, où sont les toilettes ?" } },
    { id: "zh.dui", en: "对", rom: "duì", fr: "oui, c'est exact", note: "Le chinois n'a pas de vrai « oui » : on reprend le verbe ou on dit 对 / 是." },
    { id: "zh.buyong", en: "不用了", rom: "bú yòng le", fr: "non merci, ce n'est pas la peine" },
    { id: "zh.mafan", en: "麻烦你了", rom: "máfan nǐ le", fr: "merci pour le dérangement", note: "Pour remercier quelqu'un qui se donne de la peine pour vous." },
    { id: "zh.zhu", en: "祝你好运！", rom: "zhù nǐ hǎo yùn!", fr: "bonne chance !" },
  ],
  romanisation: {
    "谢谢": "xièxie", "谢谢你": "xièxie nǐ", "你": "nǐ", "请": "qǐng", "喝": "hē", "茶。": "chá.", "请 喝 茶。": "qǐng hē chá.", "坐。": "zuò.", "请 坐。": "qǐng zuò.", "请坐。": "qǐng zuò.",
    "对不起！": "duìbuqǐ!", "没关系。": "méi guānxi.", "谢谢老师！": "xièxie lǎoshī!", "不客气。": "bú kèqi.", "谢谢你！": "xièxie nǐ!",
  },
  grammaire: `## Remercier
| Situation | On dit | Réponse |
|---|---|---|
| Merci | *谢谢* xièxie | *不客气* bú kèqi (de rien) |
| Quelqu'un s'est donné de la peine | *麻烦你了* máfan nǐ le | *不客气* |

Entre proches, les Chinois remercient moins qu'en français : trop de « merci » peut sembler distant.

## S'excuser : trois niveaux
- *不好意思* — excusez-moi, désolé (petite gêne). **Le plus fréquent.**
- *对不起* — pardon, je suis désolé (vraie faute).
- *请问* — excusez-moi… (avant une question à un inconnu).

Réponse à des excuses : *没关系* (ce n'est pas grave).

## 请 : s'il vous plaît
Il se place **au début**, devant le verbe :
- *请坐。* — Asseyez-vous, je vous prie.
- *请喝茶。* — Prenez du thé.

Pour demander quelque chose dans un magasin, on utilise plutôt *我要…* (je voudrais…), qu'on verra plus tard.

## Oui et non
Il n'y a pas de mot unique pour « oui » : on **reprend le verbe** de la question. « 你是老师吗？ » → « 是。 » (oui) ou « 不是。 » (non). Pour confirmer, on dit aussi *对* (c'est exact).`,
  exercices: [
    { type: "paires", paires: [["谢谢", "merci"], ["不客气", "de rien"], ["对不起", "pardon"], ["没关系", "ce n'est pas grave"]] },
    { type: "qcm", consigne: "Quelqu'un vous dit « 谢谢 ». Que répondez-vous ?", question: "谢谢", options: ["不客气", "没关系", "请问"], reponse: "不客气" },
    { type: "qcm", consigne: "Quelqu'un vous dit « 对不起 ». Que répondez-vous ?", question: "对不起", options: ["没关系", "不客气", "谢谢"], reponse: "没关系" },
    { type: "qcm", consigne: "Vous voulez demander votre chemin à un passant. Vous commencez par…", question: "Aborder quelqu'un", options: ["请问", "对不起", "请坐"], reponse: "请问" },
    { type: "ecoute", audio: "不好意思", traduction: "excusez-moi", options: ["不好意思", "不客气", "不用了"], reponse: "不好意思" },
    { type: "traduction", sens: "fr-en", question: "Merci !", reponses: ["谢谢", "谢谢你"], explication: "En pinyin : « xièxie » (ou « xiexie »)." },
    { type: "dictee", audio: "没关系。", traduction: "Ce n'est pas grave.", reponses: ["没关系。"] },
    { type: "ordre", question: "Prenez du thé, je vous prie.", mots: ["请", "喝", "茶。"], reponses: ["请 喝 茶。"] },
    { type: "traduction", sens: "fr-en", question: "Asseyez-vous, je vous prie.", reponses: ["请坐。"] },
    { type: "trous", question: "___问，厕所在哪儿？ (excusez-moi…)", indice: "« je vous prie »", reponses: ["请"] },
    { type: "dictee", audio: "谢谢老师！", traduction: "Merci, professeur !", reponses: ["谢谢老师！"] },
    { type: "traduction", sens: "fr-en", question: "Pardon ! (vraie faute)", reponses: ["对不起！"] },
    { type: "ecoute", audio: "麻烦你了", traduction: "merci pour le dérangement", options: ["麻烦你了", "没关系", "不用了"], reponse: "麻烦你了" },
    { type: "traduction", sens: "fr-en", question: "De rien.", reponses: ["不客气。"] },
    { type: "traduction", sens: "en-fr", question: "祝你好运！", reponses: ["Bonne chance !"] },
  ],
});

Cours.lecon("mandarin", {
  id: "a1-u01-l01",
  titre: "Nǐ hǎo : saluer",
  objectifs: ["Saluer et prendre congé", "Se présenter : 我叫…", "Demander « et toi ? » avec 呢"],
  vocabulaire: [
    { id: "zh.nihao", en: "你好", rom: "nǐ hǎo", fr: "bonjour", note: "Mot à mot : « toi bien ». Se prononce « ní hǎo » : deux 3ᵉ tons à la suite, le premier monte.", exemple: { en: "你好，王老师！", rom: "nǐ hǎo, Wáng lǎoshī!", fr: "Bonjour, professeur Wang !" } },
    { id: "zh.ninhao", en: "您好", rom: "nín hǎo", fr: "bonjour (respectueux)", note: "您 est le « vous » de politesse : pour une personne âgée, un client, un supérieur." },
    { id: "zh.zaoshanghao", en: "早上好", rom: "zǎoshang hǎo", fr: "bonjour (le matin)", note: "Entre proches, simplement « 早 » (zǎo)." },
    { id: "zh.wanshanghao", en: "晚上好", rom: "wǎnshang hǎo", fr: "bonsoir" },
    { id: "zh.zaijian", en: "再见", rom: "zàijiàn", fr: "au revoir", note: "Mot à mot : « encore voir »." },
    { id: "zh.mingtianjian", en: "明天见", rom: "míngtiān jiàn", fr: "à demain" },
    { id: "zh.wanan", en: "晚安", rom: "wǎn'ān", fr: "bonne nuit" },
    { id: "zh.wojiao", en: "我叫…", rom: "wǒ jiào…", fr: "je m'appelle…", exemple: { en: "我叫安娜。", rom: "wǒ jiào Ānnà.", fr: "Je m'appelle Anna." } },
    { id: "zh.nijiaoshenme", en: "你叫什么名字？", rom: "nǐ jiào shénme míngzi?", fr: "comment tu t'appelles ?", note: "Mot à mot : « tu t'appelles quel nom ? ». Le mot interrogatif reste à la place de la réponse." },
    { id: "zh.renshi", en: "很高兴认识你", rom: "hěn gāoxìng rènshi nǐ", fr: "enchanté(e)", note: "Mot à mot : « très content de te connaître »." },
    { id: "zh.ne", en: "你呢？", rom: "nǐ ne?", fr: "et toi ?", note: "呢 renvoie la question : « 我很好，你呢？ » (je vais bien, et toi ?).", exemple: { en: "我很好，你呢？", rom: "wǒ hěn hǎo, nǐ ne?", fr: "Je vais bien, et toi ?" } },
    { id: "zh.nihaoma", en: "你好吗？", rom: "nǐ hǎo ma?", fr: "comment vas-tu ?", note: "吗 à la fin transforme une phrase en question oui / non. Plus naturel au quotidien : « 最近怎么样？ »." },
  ],
  romanisation: {
    "呢": "ne", "安娜": "Ānnà", "王": "Wáng", "老师": "lǎoshī", "我": "wǒ", "叫": "jiào", "我叫安娜。": "wǒ jiào Ānnà.", "我 叫 安娜。": "wǒ jiào Ānnà.", "安娜。": "Ānnà.",
    "我很好。": "wǒ hěn hǎo.", "你好，老师。": "nǐ hǎo, lǎoshī.", "再见，明天见！": "zàijiàn, míngtiān jiàn!",
    "我叫王明。很高兴认识你。": "wǒ jiào Wáng Míng. hěn gāoxìng rènshi nǐ.", "王明": "Wáng Míng",
  },
  grammaire: `## Saluer
| Moment | Formule | Pinyin |
|---|---|---|
| Toute la journée | *你好* | nǐ hǎo |
| Avec respect | *您好* | nín hǎo |
| Le matin | *早上好* | zǎoshang hǎo |
| Le soir | *晚上好* | wǎnshang hǎo |
| Avant de dormir | *晚安* | wǎn'ān |

## Se présenter
1. *你好！* — Bonjour !
2. *我叫安娜。* — Je m'appelle Anna.
3. *很高兴认识你。* — Enchantée.

## Pas de conjugaison
Le verbe ne change jamais : *我叫* (je m'appelle), *你叫* (tu t'appelles), *他叫* (il s'appelle). C'est la grande bonne nouvelle du chinois.

## Poser une question
- **吗** en fin de phrase : oui / non. *你好吗？* (comment vas-tu ?)
- **什么** à la place de la réponse : *你叫什么名字？* (comment t'appelles-tu ?)
- **呢** pour renvoyer la question : *我很好，你呢？* (je vais bien, et toi ?)

La voix ne monte pas à la fin d'une question : c'est le petit mot qui fait la question, car en chinois la mélodie sert aux **tons**.

## Comment lire le chinois ?
Le chinois s'écrit en **caractères** (汉字). Sous chaque mot, vous voyez sa lecture en **pinyin**, avec les accents qui notent les tons. Vous pouvez **répondre en pinyin**, avec ou sans les accents. La leçon suivante est consacrée aux tons.`,
  exercices: [
    { type: "paires", paires: [["你好", "bonjour"], ["再见", "au revoir"], ["晚安", "bonne nuit"], ["明天见", "à demain"]] },
    { type: "qcm", question: "你好吗？", audio: "你好吗？", options: ["comment vas-tu ?", "comment t'appelles-tu ?", "et toi ?"], reponse: "comment vas-tu ?" },
    { type: "qcm", consigne: "Vous saluez un client âgé dans une boutique. Que dites-vous ?", question: "Saluer avec respect", options: ["您好", "你好吗", "晚安"], reponse: "您好" },
    { type: "traduction", sens: "fr-en", question: "Bonjour.", reponses: ["你好"], explication: "Vous pouvez répondre en pinyin : « ni hao »." },
    { type: "traduction", sens: "en-fr", question: "明天见", reponses: ["À demain"] },
    { type: "ecoute", audio: "再见", traduction: "au revoir", options: ["再见", "你好", "晚安"], reponse: "再见" },
    { type: "ordre", question: "Je m'appelle Anna.", mots: ["我", "叫", "安娜。"], reponses: ["我 叫 安娜。"] },
    { type: "dictee", audio: "你好，老师。", traduction: "Bonjour, professeur.", reponses: ["你好，老师。"], explication: "En pinyin : « nǐ hǎo, lǎoshī »." },
    { type: "trous", question: "我很好，你___？ (et toi ?)", indice: "particule « et toi ? »", reponses: ["呢"] },
    { type: "qcm", consigne: "Quel petit mot transforme « 你好 » en question ?", question: "你好___？", options: ["吗", "呢", "叫"], reponse: "吗" },
    { type: "traduction", sens: "fr-en", question: "Comment tu t'appelles ?", reponses: ["你叫什么名字？"] },
    { type: "dictee", audio: "我很好，你呢？", traduction: "Je vais bien, et toi ?", reponses: ["我很好，你呢？"] },
    { type: "traduction", sens: "fr-en", question: "Bonsoir.", reponses: ["晚上好"] },
    { type: "traduction", sens: "fr-en", question: "Je m'appelle Wang Ming. Enchanté.", reponses: ["我叫王明。很高兴认识你。"] },
    { type: "traduction", sens: "en-fr", question: "很高兴认识你。", reponses: ["Enchanté. / Enchantée. / Ravi de te connaître. / Ravie de te connaître."] },
  ],
});

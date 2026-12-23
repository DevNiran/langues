Cours.lecon("mandarin", {
  id: "c1-u06-l01",
  titre: "Texte : parler deux langues",
  objectifs: ["Lire un texte de niveau journal", "Repérer les tournures écrites", "Défendre une idée"],
  vocabulaire: [
    { id: "zh.shuangyu", en: "双语", rom: "shuāngyǔ", fr: "bilingue", exemple: { en: "他上的是双语学校。", rom: "tā shàng de shì shuāngyǔ xuéxiào.", fr: "L'école qu'il fréquente est bilingue." } },
    { id: "zh.fang-ai", en: "妨碍", rom: "fáng'ài", fr: "gêner, entraver", exemple: { en: "噪音妨碍孩子学习。", rom: "zàoyīn fáng'ài háizi xuéxí.", fr: "Le bruit gêne les enfants dans leurs études." } },
    { id: "zh.zhuanzhuli", en: "专注力", rom: "zhuānzhùlì", fr: "concentration", exemple: { en: "下棋能提高专注力。", rom: "xiàqí néng tígāo zhuānzhùlì.", fr: "Jouer aux échecs améliore la concentration." } },
    { id: "zh.kuada", en: "夸大", rom: "kuādà", fr: "exagérer", exemple: { en: "不要夸大它的作用。", rom: "bú yào kuādà tā de zuòyòng.", fr: "Il ne faut pas en exagérer l'effet." } },
    { id: "zh.wujie", en: "误解", rom: "wùjiě", fr: "malentendu, idée fausse", exemple: { en: "这是一种常见的误解。", rom: "zhè shì yì zhǒng chángjiàn de wùjiě.", fr: "C'est une idée fausse courante." } },
    { id: "zh.jiaodu", en: "角度", rom: "jiǎodù", fr: "angle, point de vue", exemple: { en: "我们换个角度看问题。", rom: "wǒmen huàn ge jiǎodù kàn wèntí.", fr: "Regardons le problème sous un autre angle." } },
  ],
  grammaire: `## Le texte
*长期以来，人们普遍认为双语会妨碍儿童的发展。* *然而，近年来的研究表明，事实恰恰相反。*

*会说两种语言的人，时时刻刻都在两种语言之间进行选择，而自己往往并没有意识到。* *这种训练有助于提高专注力。*

*不过，我们也不应该夸大它的作用。* *掌握两种语言并不会使人变得更聪明，只不过多打开了一扇门而已。*

*很多人以为，只有从小开始学，才能说得流利。* *这其实是一种误解：关键在于使用这门语言的频率。*

*说另一种语言，与其说是翻译词语，不如说是换一个角度看世界。*

## La traduction
Pendant longtemps, on a généralement pensé que le bilinguisme entravait le développement de l'enfant. Cependant, les études de ces dernières années montrent que c'est exactement l'inverse. Ceux qui parlent deux langues choisissent à chaque instant entre les deux, souvent sans en avoir conscience. Cet entraînement contribue à améliorer la concentration. Mais il ne faut pas en exagérer l'effet : maîtriser deux langues ne rend pas plus intelligent, cela ouvre simplement une porte de plus. Beaucoup s'imaginent qu'il faut commencer petit pour parler couramment. C'est en réalité une idée fausse : la clé est la fréquence à laquelle on emploie la langue. Parler une autre langue, c'est moins traduire des mots que regarder le monde sous un autre angle.

## À repérer
- *长期以来* (chángqī yǐlái) — depuis longtemps
- *恰恰相反* (qiàqià xiāngfǎn) — exactement l'inverse
- *有助于* (yǒuzhù yú) — contribuer à
- *只不过…而已* (zhǐ búguò … éryǐ) — seulement, rien de plus
- *以为* (yǐwéi) — croire **à tort** ; *认为* (rènwéi) — estimer
- *关键在于* (guānjiàn zàiyú) — la clé réside dans`,
  romanisation: {"妨碍儿童发展":"fáng'ài értóng fāzhǎn","提高专注力":"tígāo zhuānzhùlì","使人更聪明":"shǐ rén gèng cōngming","以为":"yǐwéi","认为":"rènwéi","觉得":"juéde","已":"yǐ","这是一种常见的误解。":"zhè shì yì zhǒng chángjiàn de wùjiě.","这是一个常见的误解。":"zhè shì yí ge chángjiàn de wùjiě."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "以前人们怎么看双语？", options: ["妨碍儿童发展", "提高专注力", "使人更聪明"], reponse: "妨碍儿童发展" },
    { type: "paires", paires: [["双语", "bilingue"], ["妨碍", "gêner, entraver"], ["专注力", "concentration"], ["夸大", "exagérer"], ["误解", "malentendu, idée fausse"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Selon le texte, un adulte peut-il parler couramment ?", options: ["Oui, s'il emploie souvent la langue.", "Non, il faut commencer petit.", "Oui, s'il est très intelligent."], reponse: "Oui, s'il emploie souvent la langue." },
    { type: "ordre", question: "L'école qu'il fréquente est bilingue.", mots: ["他", "上", "的", "是", "双语", "学校。"], reponses: ["他 上 的 是 双语 学校。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "我___他是老师，原来是学生。 (croire à tort)", options: ["以为", "认为", "觉得"], reponse: "以为" },
    { type: "dictee", audio: "噪音妨碍孩子学习。", traduction: "Le bruit gêne les enfants dans leurs études.", reponses: ["噪音妨碍孩子学习。"] },
    { type: "trous", question: "只不过多打开了一扇门而___。", indice: "rien de plus", reponses: ["已"] },
    { type: "ecoute", audio: "下棋能提高专注力。", traduction: "Jouer aux échecs améliore la concentration.", options: ["下棋能提高专注力。", "不要夸大它的作用。", "这是一种常见的误解。"], reponse: "下棋能提高专注力。" },
    { type: "traduction", sens: "fr-en", question: "C'est une idée fausse courante.", reponses: ["这是一种常见的误解。 / 这是一个常见的误解。"] },
    { type: "ordre", question: "Regardons le problème sous un autre angle.", mots: ["我们", "换", "个", "角度", "看", "问题。"], reponses: ["我们 换 个 角度 看 问题。"] },
    { type: "dictee", audio: "这是一种常见的误解。", traduction: "C'est une idée fausse courante.", reponses: ["这是一种常见的误解。"] },
  ],
});

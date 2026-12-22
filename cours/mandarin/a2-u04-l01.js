Cours.lecon("mandarin", {
  id: "a2-u04-l01",
  titre: "Les connecteurs",
  objectifs: ["Donner une cause", "Opposer deux idées", "Poser une condition"],
  vocabulaire: [
    { id: "zh.yinwei-suoyi", en: "因为…所以…", rom: "yīnwèi suǒyǐ", fr: "comme… (alors)", exemple: { en: "因为下雨，所以我没去。", rom: "yīnwèi xiàyǔ, suǒyǐ wǒ méi qù.", fr: "Comme il pleuvait, je n'y suis pas allé." } },
    { id: "zh.suiran-danshi", en: "虽然…但是…", rom: "suīrán dànshì", fr: "bien que…", exemple: { en: "虽然很贵，但是很好。", rom: "suīrán hěn guì, dànshì hěn hǎo.", fr: "C'est cher, mais c'est très bien." } },
    { id: "zh.ruguo-jiu", en: "如果…就…", rom: "rúguǒ jiù", fr: "si… (alors)", exemple: { en: "如果你有空，就来吧。", rom: "rúguǒ nǐ yǒu kòng, jiù lái ba.", fr: "Si tu es libre, viens." } },
    { id: "zh.budan-erqie", en: "不但…而且…", rom: "búdàn érqiě", fr: "non seulement… mais aussi", exemple: { en: "他不但聪明，而且努力。", rom: "tā búdàn cōngming, érqiě nǔlì.", fr: "Il est non seulement intelligent, mais aussi travailleur." } },
    { id: "zh.xian-zai", en: "先…再…", rom: "xiān zài", fr: "d'abord… ensuite", exemple: { en: "我们先吃饭，再看电影。", rom: "wǒmen xiān chī fàn, zài kàn diànyǐng.", fr: "Mangeons d'abord, puis allons au cinéma." } },
    { id: "zh.huozhe", en: "或者 / 还是", rom: "huòzhě / háishi", fr: "ou (affirmation / question)", exemple: { en: "你喝茶还是咖啡？", rom: "nǐ hē chá háishi kāfēi?", fr: "Tu prends du thé ou du café ?" } },
  ],
  grammaire: `## Les connecteurs vont par paires
| Sens | Première partie | Seconde partie |
|---|---|---|
| cause | *因为* | *所以* |
| concession | *虽然* | *但是 / 可是* |
| condition | *如果* | *就* |
| ajout | *不但* | *而且* |
| dès que | *一* | *就* |

On garde **les deux** (« bien que… **mais** »), même si le français n'en met qu'un.

## 就 se place après le sujet
*如果下雨，我**就**不去。* (rúguǒ xiàyǔ, wǒ jiù bú qù)

## À l'oral, on allège
*下雨，我不去。* — (S'il) pleut, je n'y vais pas.

## Deux « ou »
| Question | Affirmation |
|---|---|
| *茶**还是**咖啡？* | *茶**或者**咖啡都行。* (dōu xíng) |

## Dès que
*我**一**到家**就**睡觉。* (wǒ yí dào jiā jiù shuìjiào) — Dès que j'arrive, je dors.`,
  romanisation: {"所以":"suǒyǐ","但是":"dànshì","可是":"kěshì","不过":"búguò","茶还是咖啡？":"chá háishi kāfēi","茶或者咖啡？":"chá huòzhě kāfēi","茶和咖啡？":"chá hé kāfēi","就":"jiù","如果你有空，就来吧。":"rúguǒ nǐ yǒu kòng, jiù lái ba","如果你有时间，就来吧。":"rúguǒ nǐ yǒu shíjiān, jiù lái ba","有空就来吧。":"yǒu kòng jiù lái ba"},
  exercices: [
    { type: "trous", question: "因为下雨，___我没去。", indice: "(alors)", reponses: ["所以"] },
    { type: "paires", paires: [["因为…所以…", "comme… (alors)"], ["虽然…但是…", "bien que…"], ["如果…就…", "si… (alors)"], ["不但…而且…", "non seulement… mais aussi"], ["先…再…", "d'abord… ensuite"]] },
    { type: "trous", question: "虽然很贵，___很好。", indice: "mais", reponses: ["但是 / 可是 / 不过"] },
    { type: "ordre", question: "Comme il pleuvait, je n'y suis pas allé.", mots: ["因为", "下雨，", "所以", "我", "没去。"], reponses: ["因为 下雨， 所以 我 没去。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Thé ou café ? »", options: ["茶还是咖啡？", "茶或者咖啡？", "茶和咖啡？"], reponse: "茶还是咖啡？" },
    { type: "dictee", audio: "虽然很贵，但是很好。", traduction: "C'est cher, mais c'est très bien.", reponses: ["虽然很贵，但是很好。"] },
    { type: "trous", question: "我一到家___睡觉。", indice: "(aussitôt)", reponses: ["就"] },
    { type: "ecoute", audio: "如果你有空，就来吧。", traduction: "Si tu es libre, viens.", options: ["如果你有空，就来吧。", "他不但聪明，而且努力。", "我们先吃饭，再看电影。"], reponse: "如果你有空，就来吧。" },
    { type: "traduction", sens: "fr-en", question: "Si tu es libre, viens.", reponses: ["如果你有空，就来吧。 / 如果你有时间，就来吧。 / 有空就来吧。"] },
    { type: "ordre", question: "Tu prends du thé ou du café ?", mots: ["你", "喝茶", "还是", "咖啡？"], reponses: ["你 喝茶 还是 咖啡？"] },
    { type: "dictee", audio: "我们先吃饭，再看电影。", traduction: "Mangeons d'abord, puis allons au cinéma.", reponses: ["我们先吃饭，再看电影。"] },
  ],
});

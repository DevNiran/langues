Cours.lecon("mandarin", {
  id: "b2-u02-l01",
  titre: "La langue écrite : 之, 其, 以, 于",
  objectifs: ["Comprendre quatre mots de l'écrit", "Traduire l'écrit en oral", "Lire un avis officiel"],
  vocabulaire: [
    { id: "zh.zhi-yi", en: "之一", rom: "zhī yī", fr: "l'un des", exemple: { en: "长城是世界奇迹之一。", rom: "Chángchéng shì shìjiè qíjì zhī yī.", fr: "La Grande Muraille est l'une des merveilles du monde." } },
    { id: "zh.weiyu", en: "位于", rom: "wèiyú", fr: "être situé à", exemple: { en: "该公司位于上海。", rom: "gāi gōngsī wèiyú Shànghǎi.", fr: "Cette société est située à Shanghai." } },
    { id: "zh.yiji", en: "以及", rom: "yǐjí", fr: "ainsi que", exemple: { en: "请带护照以及照片。", rom: "qǐng dài hùzhào yǐjí zhàopiàn.", fr: "Veuillez apporter votre passeport ainsi que des photos." } },
    { id: "zh.youyu", en: "由于", rom: "yóuyú", fr: "en raison de", exemple: { en: "由于天气原因，航班取消。", rom: "yóuyú tiānqì yuányīn, hángbān qǔxiāo.", fr: "En raison de la météo, le vol est annulé." } },
    { id: "zh.ran-er", en: "然而", rom: "rán'ér", fr: "cependant (écrit)", exemple: { en: "然而，情况并不简单。", rom: "rán'ér, qíngkuàng bìng bù jiǎndān.", fr: "Cependant, la situation n'est pas simple." } },
    { id: "zh.jinzhi", en: "禁止", rom: "jìnzhǐ", fr: "interdire", exemple: { en: "此处禁止停车。", rom: "cǐ chù jìnzhǐ tíngchē.", fr: "Stationnement interdit ici." } },
  ],
  grammaire: `## Quatre héritages du chinois classique
| | Équivaut à | Exemple |
|---|---|---|
| *之* zhī | *的* | *百分**之**十* (bǎi fēn zhī shí) 10 % |
| *其* qí | *他的, 它的, 那个* | ***其**中* parmi eux |
| *以* yǐ | *用, 为了* | ***以**茶代酒* prendre du thé au lieu d'alcool |
| *于* yú | *在, 从, 比* | *生**于**1990年* né en 1990 |

## Écrit → oral
| Écrit | Oral |
|---|---|
| *此* cǐ | *这* |
| *该* gāi | *这个* |
| *是否* shìfǒu | *是不是* |
| *如何* rúhé | *怎么* |
| *与* yǔ | *和* |
| *无* wú | *没有* |
| *将* jiāng | *会* ou *把* |

## Lire un panneau
- *请勿吸烟* (qǐng wù xīyān) — Prière de ne pas fumer
- *闲人免进* (xiánrén miǎn jìn) — Entrée réservée au personnel`,
  romanisation: {"这":"zhè","那":"nà","哪":"nǎ","是不是":"shì bu shì","不是":"bú shì","还是":"háishi","之":"zhī","于":"yú","此处禁止停车。":"cǐ chù jìnzhǐ tíngchē","这里禁止停车。":"zhèlǐ jìnzhǐ tíngchē"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "écrit « 此 »", options: ["这", "那", "哪"], reponse: "这" },
    { type: "paires", paires: [["之一", "l'un des"], ["位于", "être situé à"], ["以及", "ainsi que"], ["由于", "en raison de"], ["然而", "cependant (écrit)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "écrit « 是否 »", options: ["是不是", "不是", "还是"], reponse: "是不是" },
    { type: "ordre", question: "La Grande Muraille est l'une des merveilles du monde.", mots: ["长城", "是", "世界", "奇迹", "之一。"], reponses: ["长城 是 世界 奇迹 之一。"] },
    { type: "trous", question: "长城是世界奇迹___一。", indice: "l'un (des)", reponses: ["之"] },
    { type: "dictee", audio: "该公司位于上海。", traduction: "Cette société est située à Shanghai.", reponses: ["该公司位于上海。"] },
    { type: "trous", question: "该公司位___上海。", indice: "à", reponses: ["于"] },
    { type: "ecoute", audio: "请带护照以及照片。", traduction: "Veuillez apporter votre passeport ainsi que des photos.", options: ["请带护照以及照片。", "由于天气原因，航班取消。", "然而，情况并不简单。"], reponse: "请带护照以及照片。" },
    { type: "traduction", sens: "fr-en", question: "Stationnement interdit ici.", reponses: ["此处禁止停车。 / 这里禁止停车。"] },
    { type: "ordre", question: "Stationnement interdit ici.", mots: ["此处", "禁止", "停车。"], reponses: ["此处 禁止 停车。"] },
    { type: "dictee", audio: "然而，情况并不简单。", traduction: "Cependant, la situation n'est pas simple.", reponses: ["然而，情况并不简单。"] },
  ],
});

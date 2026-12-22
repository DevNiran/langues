Cours.lecon("mandarin", {
  id: "a1-u10-l01",
  titre: "Les adjectifs avec 很",
  objectifs: ["Décrire avec un adjectif", "Employer 很", "Nuancer l'intensité"],
  vocabulaire: [
    { id: "zh.hen", en: "很", rom: "hěn", fr: "très (ou simple lien)", exemple: { en: "她很高兴。", rom: "tā hěn gāoxìng.", fr: "Elle est contente." } },
    { id: "zh.piaoliang", en: "漂亮", rom: "piàoliang", fr: "joli / beau", exemple: { en: "这个城市很漂亮。", rom: "zhège chéngshì hěn piàoliang.", fr: "Cette ville est belle." } },
    { id: "zh.leng", en: "冷", rom: "lěng", fr: "froid", exemple: { en: "今天非常冷。", rom: "jīntiān fēicháng lěng.", fr: "Il fait extrêmement froid aujourd'hui." } },
    { id: "zh.re", en: "热", rom: "rè", fr: "chaud", exemple: { en: "夏天太热了。", rom: "xiàtiān tài rè le.", fr: "L'été, il fait trop chaud." } },
    { id: "zh.lei", en: "累", rom: "lèi", fr: "fatigué", exemple: { en: "我有点儿累。", rom: "wǒ yǒudiǎnr lèi.", fr: "Je suis un peu fatigué." } },
    { id: "zh.nan", en: "难", rom: "nán", fr: "difficile", exemple: { en: "汉字难不难？", rom: "Hànzì nán bu nán?", fr: "Les caractères sont-ils difficiles ?" } },
  ],
  grammaire: `## Pas de 是 devant un adjectif
| ✘ | ✔ |
|---|---|
| *她是高兴* | *她**很**高兴* |

*很* sert de **lien** ; prononcé sans insister, il ne veut presque plus dire « très ».

Sans *很*, la phrase semble **comparer** : *他高。* — C'est lui le (plus) grand.

## Négation et question : sans 很
- *她**不**高兴。*
- *她高兴**吗**？ / 她高**不**高兴？*

## Du moins au plus
| | |
|---|---|
| *有点儿* yǒudiǎnr | un peu (trop) — négatif |
| *比较* bǐjiào | assez |
| *很* | (très) |
| *真* zhēn | vraiment |
| *非常* fēicháng | extrêmement |
| *太…了* | trop |

## Devant un nom : 的
*漂亮**的**衣服* (piàoliang de yīfu). Un adjectif d'une syllabe s'en passe : *大房子*.`,
  romanisation: {"很":"hěn","她不高兴。":"tā bù gāoxìng","她不是高兴。":"tā bú shì gāoxìng","她没高兴。":"tā méi gāoxìng","的":"de","我很累。":"wǒ hěn lèi","我累了。":"wǒ lèi le","今天很冷。":"jīntiān hěn lěng","今天非常冷。":"jīntiān fēicháng lěng"},
  exercices: [
    { type: "trous", question: "她___高兴。", indice: "(lien)", reponses: ["很"] },
    { type: "paires", paires: [["很", "très (ou simple lien)"], ["漂亮", "joli / beau"], ["冷", "froid"], ["热", "chaud"], ["累", "fatigué"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Elle n'est pas contente. »", options: ["她不高兴。", "她不是高兴。", "她没高兴。"], reponse: "她不高兴。" },
    { type: "ordre", question: "Elle est contente.", mots: ["她", "很", "高兴。"], reponses: ["她 很 高兴。"] },
    { type: "trous", question: "漂亮___衣服", indice: "(devant un nom)", reponses: ["的"] },
    { type: "dictee", audio: "这个城市很漂亮。", traduction: "Cette ville est belle.", reponses: ["这个城市很漂亮。"] },
    { type: "traduction", sens: "fr-en", question: "Je suis fatigué.", reponses: ["我很累。 / 我累了。"] },
    { type: "ecoute", audio: "今天非常冷。", traduction: "Il fait extrêmement froid aujourd'hui.", options: ["今天非常冷。", "我有点儿累。", "夏天太热了。"], reponse: "今天非常冷。" },
    { type: "traduction", sens: "fr-en", question: "Il fait très froid aujourd'hui.", reponses: ["今天很冷。 / 今天非常冷。"] },
    { type: "ordre", question: "L'été, il fait trop chaud.", mots: ["夏天", "太热了。"], reponses: ["夏天 太热了。"] },
    { type: "dictee", audio: "我有点儿累。", traduction: "Je suis un peu fatigué.", reponses: ["我有点儿累。"] },
  ],
});

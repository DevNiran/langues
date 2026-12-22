Cours.lecon("mandarin", {
  id: "a1-u11-l02",
  titre: "正在 : en train de",
  objectifs: ["Dire ce qu'on est en train de faire", "Dire que deux actions sont simultanées", "Décrire un état"],
  vocabulaire: [
    { id: "zh.zai-a1-u11-l02", en: "在", rom: "zài", fr: "être en train de", exemple: { en: "我在看书。", rom: "wǒ zài kàn shū.", fr: "Je suis en train de lire." } },
    { id: "zh.zhengzai", en: "正在", rom: "zhèngzài", fr: "être justement en train de", exemple: { en: "他正在打电话。", rom: "tā zhèngzài dǎ diànhuà.", fr: "Il est justement au téléphone." } },
    { id: "zh.zhe-a1-u11-l02", en: "着", rom: "zhe", fr: "(état qui dure)", exemple: { en: "门开着呢。", rom: "mén kāi zhe ne.", fr: "La porte est ouverte." } },
    { id: "zh.deng", en: "等", rom: "děng", fr: "attendre", exemple: { en: "我在等朋友。", rom: "wǒ zài děng péngyou.", fr: "J'attends un ami." } },
    { id: "zh.de-shihou", en: "的时候", rom: "de shíhou", fr: "quand / pendant que", exemple: { en: "我吃饭的时候不看手机。", rom: "wǒ chī fàn de shíhou bú kàn shǒujī.", fr: "Quand je mange, je ne regarde pas mon téléphone." } },
    { id: "zh.yibian", en: "一边", rom: "yìbiān", fr: "tout en (en double)", exemple: { en: "他一边吃，一边看电视。", rom: "tā yìbiān chī, yìbiān kàn diànshì.", fr: "Il mange en regardant la télévision." } },
  ],
  grammaire: `## 在 + verbe (+ 呢)
| | |
|---|---|
| *我**在**吃饭。* | Je suis en train de manger. |
| *我**正在**吃饭**呢**。* | Je suis justement en train de manger. |

Négatif : *我**没在**吃饭。* (wǒ méi zài chī fàn)

## Deux 在 !
| *在* + **lieu** | *在* + **verbe** |
|---|---|
| *我在**家*** je suis à la maison | *我在**看书*** je suis en train de lire |

Les deux ensemble : *我**在家**看书。*

## 着 : l'état, pas l'action
- *他**穿着**红衣服。* (tā chuān zhe hóng yīfu) — Il **porte** du rouge.
- *她**坐着**。* (tā zuò zhe) — Elle est assise.

## Pendant que
*…**的时候*** se place **après** l'action : *睡觉**的时候*** (shuìjiào) — pendant le sommeil`,
  romanisation: {"在":"zài","正在":"zhèngzài","着":"zhe","我在等朋友。":"wǒ zài děng péngyou","我在等一个朋友。":"wǒ zài děng yí ge péngyou","我正在等朋友。":"wǒ zhèngzài děng péngyou"},
  exercices: [
    { type: "trous", question: "我___看书。", indice: "suis en train de", reponses: ["在 / 正在"] },
    { type: "paires", paires: [["在", "être en train de"], ["正在", "être justement en train de"], ["着", "(état qui dure)"], ["等", "attendre"], ["的时候", "quand / pendant que"]] },
    { type: "trous", question: "门开___呢。", indice: "(état)", reponses: ["着"] },
    { type: "ordre", question: "Je suis en train de lire.", mots: ["我", "在", "看书。"], reponses: ["我 在 看书。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 我在家 »", options: ["Je suis à la maison.", "Je rentre à la maison.", "Je construis une maison."], reponse: "Je suis à la maison." },
    { type: "dictee", audio: "他正在打电话。", traduction: "Il est justement au téléphone.", reponses: ["他正在打电话。"] },
    { type: "traduction", sens: "fr-en", question: "J'attends un ami.", reponses: ["我在等朋友。 / 我在等一个朋友。 / 我正在等朋友。"] },
    { type: "ecoute", audio: "我在等朋友。", traduction: "J'attends un ami.", options: ["我在等朋友。", "我吃饭的时候不看手机。", "他一边吃，一边看电视。"], reponse: "我在等朋友。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 一边吃，一边看电视 »", options: ["manger en regardant la télévision", "manger puis regarder la télévision", "manger devant une fenêtre"], reponse: "manger en regardant la télévision" },
    { type: "ordre", question: "Il mange en regardant la télévision.", mots: ["他", "一边", "吃，", "一边", "看电视。"], reponses: ["他 一边 吃， 一边 看电视。"] },
    { type: "dictee", audio: "我吃饭的时候不看手机。", traduction: "Quand je mange, je ne regarde pas mon téléphone.", reponses: ["我吃饭的时候不看手机。"] },
  ],
});

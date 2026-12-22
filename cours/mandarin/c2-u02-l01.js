Cours.lecon("mandarin", {
  id: "c2-u02-l01",
  titre: "Littérature, moderne et classique",
  objectifs: ["Lire un poème Tang", "Lire une phrase de chinois classique", "Situer les grands auteurs"],
  vocabulaire: [
    { id: "zh.shi-c2-u02-l01", en: "诗", rom: "shī", fr: "poème / poésie", exemple: { en: "李白写了很多诗。", rom: "Lǐ Bái xiě le hěn duō shī.", fr: "Li Bai a écrit beaucoup de poèmes." } },
    { id: "zh.chuang-qian-ming-yue-guang", en: "床前明月光", rom: "chuáng qián míng yuè guāng", fr: "devant mon lit, le clair de lune", note: "Li Bai.", exemple: { en: "床前明月光，疑是地上霜。", rom: "chuáng qián míng yuè guāng, yí shì dì shàng shuāng.", fr: "Devant mon lit, le clair de lune ; on dirait du givre au sol." } },
    { id: "zh.guxiang", en: "故乡", rom: "gùxiāng", fr: "pays natal", exemple: { en: "低头思故乡。", rom: "dī tóu sī gùxiāng.", fr: "Je baisse la tête et songe au pays natal." } },
    { id: "zh.wenyanwen", en: "文言文", rom: "wényánwén", fr: "chinois classique", exemple: { en: "文言文比白话文难。", rom: "wényánwén bǐ báihuàwén nán.", fr: "Le chinois classique est plus difficile que le moderne." } },
    { id: "zh.xue-er-shi-xi-zhi", en: "学而时习之", rom: "xué ér shí xí zhī", fr: "étudier et mettre en pratique en temps voulu", note: "Confucius ; 说 se lit ici yuè.", exemple: { en: "学而时习之，不亦说乎？", rom: "xué ér shí xí zhī, bú yì yuè hū?", fr: "Étudier et s'exercer en temps voulu, n'est-ce pas une joie ?" } },
    { id: "zh.zuojia", en: "作家", rom: "zuòjiā", fr: "écrivain", exemple: { en: "鲁迅是伟大的作家。", rom: "Lǔ Xùn shì wěidà de zuòjiā.", fr: "Lu Xun est un grand écrivain." } },
  ],
  grammaire: `## Pensée d'une nuit calme (*静夜思*), Li Bai
| Vers | Traduction |
|---|---|
| *床前明月光* | Devant mon lit, le clair de lune |
| *疑是地上霜* | on dirait du givre sur le sol. |
| *举头望明月* (jǔ tóu wàng míng yuè) | Je lève la tête, je regarde la lune ; |
| *低头思故乡* | je baisse la tête, je songe au pays natal. |

Quatre vers de **cinq** syllabes, rime en **-ang**. Tous les écoliers le savent par cœur.

## Le chinois classique en quatre clés
| | |
|---|---|
| mots d'**une** syllabe | *友* = *朋友* |
| *也* final | = « est » : *…者，…**也*** |
| *乎* final | = *吗* |
| *吾, 汝* wú, rǔ | je, tu |

## Repères
| | |
|---|---|
| *孔子* Confucius | *论语* (Entretiens) |
| *李白, 杜甫* | poètes Tang |
| *曹雪芹* Cao Xueqin | *红楼梦* (Le Rêve dans le pavillon rouge) |
| *鲁迅* | *狂人日记* (Le Journal d'un fou), 1918 |
| *莫言* Mo Yan | prix Nobel 2012 |`,
  romanisation: {"李白":"Lǐ Bái","鲁迅":"Lǔ Xùn","孔子":"Kǒngzǐ","吗":"ma","了":"le","的":"de","故乡":"gùxiāng","李白写了很多诗。":"Lǐ Bái xiě le hěn duō shī","李白写了许多诗。":"Lǐ Bái xiě le xǔduō shī"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Auteur de « 静夜思 »", options: ["李白", "鲁迅", "孔子"], reponse: "李白" },
    { type: "paires", paires: [["诗", "poème / poésie"], ["床前明月光", "devant mon lit, le clair de lune"], ["故乡", "pays natal"], ["文言文", "chinois classique"], ["学而时习之", "étudier et mettre en pratique en temps voulu"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 乎 » final équivaut à", options: ["吗", "了", "的"], reponse: "吗" },
    { type: "ordre", question: "Li Bai a écrit beaucoup de poèmes.", mots: ["李白", "写了", "很多", "诗。"], reponses: ["李白 写了 很多 诗。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 吾 »", options: ["je", "tu", "il"], reponse: "je" },
    { type: "dictee", audio: "床前明月光，疑是地上霜。", traduction: "Devant mon lit, le clair de lune ; on dirait du givre au sol.", reponses: ["床前明月光，疑是地上霜。"] },
    { type: "trous", question: "低头思___", indice: "pays natal", reponses: ["故乡"] },
    { type: "ecoute", audio: "低头思故乡。", traduction: "Je baisse la tête et songe au pays natal.", options: ["低头思故乡。", "文言文比白话文难。", "学而时习之，不亦说乎？"], reponse: "低头思故乡。" },
    { type: "traduction", sens: "fr-en", question: "Li Bai a écrit beaucoup de poèmes.", reponses: ["李白写了很多诗。 / 李白写了许多诗。"] },
    { type: "ordre", question: "Lu Xun est un grand écrivain.", mots: ["鲁迅", "是", "伟大的", "作家。"], reponses: ["鲁迅 是 伟大的 作家。"] },
    { type: "dictee", audio: "学而时习之，不亦说乎？", traduction: "Étudier et s'exercer en temps voulu, n'est-ce pas une joie ?", reponses: ["学而时习之，不亦说乎？"] },
  ],
});

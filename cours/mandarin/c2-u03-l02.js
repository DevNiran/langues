Cours.lecon("mandarin", {
  id: "c2-u03-l02",
  titre: "Premiers pas en cantonais",
  objectifs: ["Connaître les tons du cantonais", "Lire les caractères propres au cantonais", "Dire trois phrases utiles"],
  vocabulaire: [
    { id: "zh.yueyu", en: "粤语", rom: "Yuèyǔ", fr: "cantonais", exemple: { en: "香港人说粤语。", rom: "Xiānggǎng rén shuō Yuèyǔ.", fr: "Les Hongkongais parlent cantonais." } },
    { id: "zh.shengdiao", en: "声调", rom: "shēngdiào", fr: "ton", exemple: { en: "粤语的声调更多。", rom: "Yuèyǔ de shēngdiào gèng duō.", fr: "Le cantonais a davantage de tons." } },
    { id: "zh.xianggang", en: "香港", rom: "Xiānggǎng", fr: "Hong Kong", exemple: { en: "我去过香港两次。", rom: "wǒ qù guo Xiānggǎng liǎng cì.", fr: "Je suis allé deux fois à Hong Kong." } },
    { id: "zh.guangdong", en: "广东", rom: "Guǎngdōng", fr: "le Guangdong (région de Canton)", exemple: { en: "广东菜很清淡。", rom: "Guǎngdōng cài hěn qīngdàn.", fr: "La cuisine cantonaise est légère." } },
    { id: "zh.dianxin", en: "点心", rom: "diǎnxin", fr: "dim sum / en-cas", exemple: { en: "我们去吃点心吧。", rom: "wǒmen qù chī diǎnxin ba.", fr: "Allons manger des dim sum." } },
    { id: "zh.fantizi-c2-u03-l02", en: "繁体字", rom: "fántǐzì", fr: "caractères traditionnels (écrit simplifié)", exemple: { en: "香港用繁体字。", rom: "Xiānggǎng yòng fántǐzì.", fr: "Hong Kong emploie les caractères traditionnels." } },
  ],
  grammaire: `## Dix mots pour commencer
Les chiffres du **jyutping** notent les tons.
| Écrit | Jyutping | Sens |
|---|---|---|
| *你好* | nei5 hou2 | bonjour |
| *早晨* | zou2 san4 | bonjour (le matin) |
| *唔該* | m4 goi1 | merci (service), s'il vous plaît |
| *多謝* | do1 ze6 | merci (cadeau) |
| *我係…* | ngo5 hai6 | je suis |
| *幾多錢？* | gei2 do1 cin2 | combien ? |
| *拜拜* | baai1 baai3 | au revoir |

## Des caractères à lui
| Cantonais | Mandarin | |
|---|---|---|
| *唔* m4 | *不* | ne… pas |
| *係* hai6 | *是* | être |
| *佢* keoi5 | *他 / 她* | il, elle |
| *喺* hai2 | *在* | se trouver |
| *食* sik6 | *吃* | manger |

## Les tons
**Six** tons (neuf si l'on compte les syllabes en -p, -t, -k).

## Les mots passés par le cantonais
*dim sum* (*點心*), *kumquat* (*金橘*), *wok* (*鑊*)`,
  romanisation: {"再见":"zàijiàn","对不起":"duìbuqǐ","是":"shì","不":"bù","他":"tā","我":"wǒ","在":"zài","声调":"shēngdiào","香港人说粤语。":"Xiānggǎng rén shuō Yuèyǔ.","香港人讲粤语。":"Xiānggǎng rén jiǎng Yuèyǔ."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« merci » pour un service, en cantonais", options: ["唔該", "再见", "对不起"], reponse: "唔該" },
    { type: "paires", paires: [["粤语", "cantonais"], ["声调", "ton"], ["香港", "Hong Kong"], ["广东", "le Guangdong (région de Canton)"], ["点心", "dim sum / en-cas"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "係 en cantonais =", options: ["是", "不", "他"], reponse: "是" },
    { type: "ordre", question: "Les Hongkongais parlent cantonais.", mots: ["香港人", "说", "粤语。"], reponses: ["香港人 说 粤语。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "佢 en cantonais =", options: ["他", "我", "在"], reponse: "他" },
    { type: "dictee", audio: "粤语的声调更多。", traduction: "Le cantonais a davantage de tons.", reponses: ["粤语的声调更多。"] },
    { type: "trous", question: "粤语的___更多。", indice: "tons", reponses: ["声调"] },
    { type: "ecoute", audio: "我去过香港两次。", traduction: "Je suis allé deux fois à Hong Kong.", options: ["我去过香港两次。", "广东菜很清淡。", "我们去吃点心吧。"], reponse: "我去过香港两次。" },
    { type: "traduction", sens: "fr-en", question: "Les Hongkongais parlent cantonais.", reponses: ["香港人说粤语。 / 香港人讲粤语。"] },
    { type: "ordre", question: "Hong Kong emploie les caractères traditionnels.", mots: ["香港", "用", "繁体字。"], reponses: ["香港 用 繁体字。"] },
    { type: "dictee", audio: "我们去吃点心吧。", traduction: "Allons manger des dim sum.", reponses: ["我们去吃点心吧。"] },
  ],
});

Cours.lecon("mandarin", {
  id: "b2-u01-l01",
  titre: "Les chengyu courants",
  objectifs: ["Comprendre dix chengyu", "Les placer dans une phrase", "Connaître une histoire d'origine"],
  vocabulaire: [
    { id: "zh.mamahuhu", en: "马马虎虎", rom: "mǎmǎhūhū", fr: "couci-couça / à peu près", note: "« cheval cheval tigre tigre ».", exemple: { en: "我的法语马马虎虎。", rom: "wǒ de Fǎyǔ mǎmǎhūhū.", fr: "Mon français est couci-couça." } },
    { id: "zh.ru-xiang-sui-su", en: "入乡随俗", rom: "rù xiāng suí sú", fr: "à Rome, fais comme les Romains", exemple: { en: "到了中国，就要入乡随俗。", rom: "dào le Zhōngguó, jiù yào rù xiāng suí sú.", fr: "En Chine, il faut faire comme les Chinois." } },
    { id: "zh.yi-ju-liang-de", en: "一举两得", rom: "yì jǔ liǎng dé", fr: "faire d'une pierre deux coups", exemple: { en: "骑车上班是一举两得。", rom: "qí chē shàngbān shì yì jǔ liǎng dé.", fr: "Aller au travail à vélo, c'est faire d'une pierre deux coups." } },
    { id: "zh.hua-she-tian-zu", en: "画蛇添足", rom: "huà shé tiān zú", fr: "en faire trop, tout gâcher", note: "« dessiner un serpent et lui ajouter des pattes ».", exemple: { en: "别画蛇添足了。", rom: "bié huà shé tiān zú le.", fr: "N'en rajoute pas." } },
    { id: "zh.ban-tu-er-fei", en: "半途而废", rom: "bàn tú ér fèi", fr: "abandonner à mi-chemin", exemple: { en: "学习不能半途而废。", rom: "xuéxí bù néng bàn tú ér fèi.", fr: "Dans les études, on ne doit pas abandonner en route." } },
    { id: "zh.luan-qi-ba-zao", en: "乱七八糟", rom: "luàn qī bā zāo", fr: "sens dessus dessous", exemple: { en: "他的房间乱七八糟。", rom: "tā de fángjiān luàn qī bā zāo.", fr: "Sa chambre est sens dessus dessous." } },
  ],
  grammaire: `## Quatre caractères, toute une histoire
Un chengyu ne se modifie **pas**. Beaucoup viennent de textes anciens.

## L'histoire du serpent
Pour gagner une cruche de vin, des hommes dessinent un serpent. Le plus rapide, fier de lui, ajoute des **pattes** : ce n'est plus un serpent, il **perd**. D'où *画蛇添足*.

## Encore cinq
| Chengyu | Mot à mot | Sens |
|---|---|---|
| *对牛弹琴* duì niú tán qín | jouer du luth à un bœuf | parler à un sourd |
| *守株待兔* shǒu zhū dài tù | attendre un lièvre près d'une souche | attendre que ça tombe du ciel |
| *井底之蛙* jǐng dǐ zhī wā | grenouille au fond du puits | esprit borné |
| *自相矛盾* zì xiāng máodùn | lance contre bouclier | se contredire |
| *塞翁失马* sài wēng shī mǎ | le vieil homme perd son cheval | à quelque chose malheur est bon |

## Dans la phrase
Le plus souvent **prédicat** (*他半途而废了*) ou **qualificatif** avec *的*.`,
  romanisation: {"随俗":"suí sú","我的法语马马虎虎。":"wǒ de Fǎyǔ mǎmǎhūhū","我法语马马虎虎。":"wǒ Fǎyǔ mǎmǎhūhū"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 画蛇添足 »", options: ["en faire trop", "bien dessiner", "avoir peur"], reponse: "en faire trop" },
    { type: "paires", paires: [["马马虎虎", "couci-couça / à peu près"], ["入乡随俗", "à Rome, fais comme les Romains"], ["一举两得", "faire d'une pierre deux coups"], ["画蛇添足", "en faire trop, tout gâcher"], ["半途而废", "abandonner à mi-chemin"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 对牛弹琴 »", options: ["parler à un sourd", "jouer très bien", "nourrir les animaux"], reponse: "parler à un sourd" },
    { type: "ordre", question: "Mon français est couci-couça.", mots: ["我的", "法语", "马马虎虎。"], reponses: ["我的 法语 马马虎虎。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 半途而废 »", options: ["abandonner à mi-chemin", "réussir à moitié", "partir en voyage"], reponse: "abandonner à mi-chemin" },
    { type: "dictee", audio: "到了中国，就要入乡随俗。", traduction: "En Chine, il faut faire comme les Chinois.", reponses: ["到了中国，就要入乡随俗。"] },
    { type: "trous", question: "入乡___", indice: "suivre les coutumes", reponses: ["随俗"] },
    { type: "ecoute", audio: "骑车上班是一举两得。", traduction: "Aller au travail à vélo, c'est faire d'une pierre deux coups.", options: ["骑车上班是一举两得。", "学习不能半途而废。", "他的房间乱七八糟。"], reponse: "骑车上班是一举两得。" },
    { type: "traduction", sens: "fr-en", question: "Mon français est couci-couça.", reponses: ["我的法语马马虎虎。 / 我法语马马虎虎。"] },
    { type: "ordre", question: "Sa chambre est sens dessus dessous.", mots: ["他的", "房间", "乱七八糟。"], reponses: ["他的 房间 乱七八糟。"] },
    { type: "dictee", audio: "学习不能半途而废。", traduction: "Dans les études, on ne doit pas abandonner en route.", reponses: ["学习不能半途而废。"] },
  ],
});

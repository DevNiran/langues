Cours.lecon("mandarin", {
  id: "b2-u07-l01",
  titre: "Texte : quitter Shanghai",
  objectifs: ["Suivre une argumentation", "Repérer les connecteurs", "Résumer un point de vue"],
  vocabulaire: [
    { id: "zh.cizhi", en: "辞职", rom: "cízhí", fr: "démissionner", exemple: { en: "他上个月辞职了。", rom: "tā shàng ge yuè cízhí le.", fr: "Il a démissionné le mois dernier." } },
    { id: "zh.bandao", en: "搬到", rom: "bāndào", fr: "déménager à", exemple: { en: "我们搬到了一个小镇。", rom: "wǒmen bāndào le yí ge xiǎo zhèn.", fr: "Nous avons déménagé dans une petite ville." } },
    { id: "zh.yali", en: "压力", rom: "yālì", fr: "pression, stress", exemple: { en: "大城市的工作压力很大。", rom: "dà chéngshì de gōngzuò yālì hěn dà.", fr: "La pression au travail est forte dans les grandes villes." } },
    { id: "zh.shouru", en: "收入", rom: "shōurù", fr: "revenu", exemple: { en: "收入比以前少了一半。", rom: "shōurù bǐ yǐqián shǎo le yíbàn.", fr: "Les revenus ont baissé de moitié." } },
    { id: "zh.houhui", en: "后悔", rom: "hòuhuǐ", fr: "regretter", exemple: { en: "我们从来没后悔过。", rom: "wǒmen cónglái méi hòuhuǐguo.", fr: "Nous n'avons jamais regretté." } },
    { id: "zh.quedian", en: "缺点", rom: "quēdiǎn", fr: "défaut, inconvénient", exemple: { en: "住在乡下也有缺点。", rom: "zhù zài xiāngxia yě yǒu quēdiǎn.", fr: "Vivre à la campagne a aussi des inconvénients." } },
  ],
  grammaire: `## Le texte
*两年前，我和丈夫决定辞职，离开上海，搬到一个小镇去住。* *朋友们都说我们疯了。*

*说实话，刚开始我也很担心。* *大城市什么都有，不过房价太高，工作压力也太大。* *由于天天加班，我们几乎没有时间见面。*

*现在丈夫在家上网工作，而我开了一家小小的面包店。* *收入虽然少了，但是花的钱也少了。*

*当然，这里也有缺点。* *医院离得很远，冬天的时候还常常停电。*

*尽管如此，我们从来没后悔过。* *孩子们可以在外面跑来跑去，我们每天晚上都一起吃饭。* *对我来说，这就是幸福。*

## La traduction
Il y a deux ans, mon mari et moi avons décidé de démissionner, de quitter Shanghai et d'aller vivre dans une petite ville. Tous nos amis disaient que nous étions fous. Pour être honnête, au début, j'étais inquiète aussi. Dans une grande ville, il y a tout, mais les logements sont trop chers et la pression au travail trop forte. À cause des heures supplémentaires quotidiennes, nous n'avions presque pas le temps de nous voir. Maintenant, mon mari travaille en ligne à la maison, et moi j'ai ouvert une toute petite boulangerie. Nos revenus ont certes baissé, mais nos dépenses aussi. Bien sûr, il y a des inconvénients : l'hôpital est loin et, l'hiver, il y a souvent des coupures de courant. Malgré cela, nous n'avons jamais regretté. Les enfants peuvent courir dehors, et nous dînons ensemble tous les soirs. Pour moi, c'est cela, le bonheur.

## À réutiliser
- *说实话* (shuō shíhuà) — à vrai dire
- *几乎没有* (jīhū méiyǒu) — presque pas
- *而* (ér) — tandis que, et moi
- *尽管如此* (jǐnguǎn rúcǐ) — malgré cela
- *从来没…过* (cónglái méi … guo) — jamais`,
  romanisation: {"天天加班":"tiāntiān jiābān","孩子太小":"háizi tài xiǎo","常常停电":"chángcháng tíngdiàn","开面包店":"kāi miànbāodiàn","上网工作":"shàngwǎng gōngzuò","在医院工作":"zài yīyuàn gōngzuò","过":"guo","对我来说，这就是幸福。":"duì wǒ láishuō, zhè jiù shì xìngfú."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "他们为什么几乎没有时间见面？", options: ["天天加班", "孩子太小", "常常停电"], reponse: "天天加班" },
    { type: "paires", paires: [["辞职", "démissionner"], ["搬到", "déménager à"], ["压力", "pression, stress"], ["收入", "revenu"], ["后悔", "regretter"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "她现在做什么工作？", options: ["开面包店", "上网工作", "在医院工作"], reponse: "开面包店" },
    { type: "ordre", question: "Il a démissionné le mois dernier.", mots: ["他", "上", "个", "月", "辞职", "了。"], reponses: ["他 上 个 月 辞职 了。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quel inconvénient cite-t-elle ?", options: ["Les coupures de courant en hiver.", "Le bruit des voisins.", "L'absence d'école."], reponse: "Les coupures de courant en hiver." },
    { type: "dictee", audio: "我们搬到了一个小镇。", traduction: "Nous avons déménagé dans une petite ville.", reponses: ["我们搬到了一个小镇。"] },
    { type: "trous", question: "我们从来没后悔___。", indice: "jamais", reponses: ["过"] },
    { type: "ecoute", audio: "大城市的工作压力很大。", traduction: "La pression au travail est forte dans les grandes villes.", options: ["大城市的工作压力很大。", "收入比以前少了一半。", "我们从来没后悔过。"], reponse: "大城市的工作压力很大。" },
    { type: "traduction", sens: "fr-en", question: "Pour moi, c'est cela, le bonheur.", reponses: ["对我来说，这就是幸福。"] },
    { type: "ordre", question: "Vivre à la campagne a aussi des inconvénients.", mots: ["住", "在", "乡下", "也", "有", "缺点。"], reponses: ["住 在 乡下 也 有 缺点。"] },
    { type: "dictee", audio: "我们从来没后悔过。", traduction: "Nous n'avons jamais regretté.", reponses: ["我们从来没后悔过。"] },
  ],
});

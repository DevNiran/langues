Cours.lecon("japonais", {
  id: "b2-u07-l01",
  titre: "Texte : quitter Tokyo",
  objectifs: ["Suivre une argumentation", "Repérer les connecteurs", "Résumer un point de vue"],
  vocabulaire: [
    { id: "ja.inaka", en: "田舎", rom: "inaka", fr: "campagne", exemple: { en: "田舎で暮らしてみたいです。", rom: "inaka de kurashite mitai desu.", fr: "J'aimerais essayer de vivre à la campagne." } },
    { id: "ja.yameru", en: "辞める", rom: "yameru", fr: "quitter (un travail)", exemple: { en: "去年会社を辞めました。", rom: "kyonen kaisha o yamemashita.", fr: "J'ai quitté mon entreprise l'an dernier." } },
    { id: "ja.zangyo", en: "残業", rom: "zangyō", fr: "heures supplémentaires", exemple: { en: "残業が多くて疲れます。", rom: "zangyō ga ōkute tsukaremasu.", fr: "Il y a beaucoup d'heures supplémentaires, c'est fatigant." } },
    { id: "ja.shunyu", en: "収入", rom: "shūnyū", fr: "revenu", exemple: { en: "収入は半分に減りました。", rom: "shūnyū wa hanbun ni herimashita.", fr: "Les revenus ont baissé de moitié." } },
    { id: "ja.kokai", en: "後悔", rom: "kōkai", fr: "regret", exemple: { en: "一度も後悔したことがない。", rom: "ichido mo kōkai shita koto ga nai.", fr: "Je ne l'ai jamais regretté, pas une fois." } },
    { id: "ja.shiawase", en: "幸せ", rom: "shiawase", fr: "bonheur, heureux", exemple: { en: "今の生活がとても幸せです。", rom: "ima no seikatsu ga totemo shiawase desu.", fr: "Je suis très heureuse de ma vie actuelle." } },
  ],
  grammaire: `## Le texte
*二年前、私と夫は会社を辞めて、東京から田舎に引っ越すことにしました。* *友達には「どうかしている」と言われました。*

*正直に言うと、私も最初は不安でした。* *都会には何でもある一方で、家賃が高すぎます。* *それに、残業のせいで、顔を合わせる時間もほとんどありませんでした。*

*今、夫は家で仕事をし、私は小さなパン屋をやっています。* *収入は減りましたが、使うお金も減りました。*

*もちろん、不便なこともあります。* *病院が遠いうえに、冬は雪で道が通れなくなることもあります。*

*それでも、後悔したことは一度もありません。* *子供たちは外を走り回り、夜は毎日みんなで食卓を囲みます。* *私にとっては、これこそが幸せなのです。*

## La traduction
Il y a deux ans, mon mari et moi avons décidé de quitter nos entreprises et de partir de Tokyo pour la campagne. Nos amis nous ont dit que nous perdions la tête. Pour être honnête, au début, j'étais inquiète aussi. En ville, il y a tout, mais les loyers sont trop élevés. Et puis, à cause des heures supplémentaires, nous n'avions presque pas le temps de nous voir. Maintenant, mon mari travaille à la maison et je tiens une petite boulangerie. Nos revenus ont diminué, mais nos dépenses aussi. Bien sûr, il y a des choses peu pratiques. L'hôpital est loin et, en plus, il arrive en hiver que la neige coupe la route. Malgré tout, je n'ai jamais regretté. Les enfants courent dehors, et chaque soir nous nous retrouvons tous à table. Pour moi, c'est précisément cela, le bonheur.

## À réutiliser
- *正直に言うと* (shōjiki ni iu to) — pour être honnête
- *ほとんど〜ない* (hotondo) — presque pas
- *それでも* (sore demo) — malgré tout
- *〜こそ* (koso) — précisément
- *〜のです* — explique, insiste`,
  romanisation: {"残業のせいで":"zangyō no sei de","雪のせいで":"yuki no sei de","子供のおかげで":"kodomo no okage de","パン屋をやっています":"pan'ya o yatte imasu","家で仕事をしています":"ie de shigoto o shite imasu","病院で働いています":"byōin de hataraite imasu","も":"mo","去年会社を辞めました。":"kyonen kaisha o yamemashita.","去年、会社を辞めました。":"kyonen, kaisha o yamemashita.","去年会社を辞めた。":"kyonen kaisha o yameta."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "なぜ会う時間がほとんどありませんでしたか。", options: ["残業のせいで", "雪のせいで", "子供のおかげで"], reponse: "残業のせいで" },
    { type: "paires", paires: [["田舎", "campagne"], ["辞める", "quitter (un travail)"], ["残業", "heures supplémentaires"], ["収入", "revenu"], ["後悔", "regret"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "今、彼女は何をしていますか。", options: ["パン屋をやっています", "家で仕事をしています", "病院で働いています"], reponse: "パン屋をやっています" },
    { type: "ordre", question: "J'aimerais essayer de vivre à la campagne.", mots: ["田舎", "で", "暮らして", "みたい", "です。"], reponses: ["田舎 で 暮らして みたい です。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Que devient la route en hiver ?", options: ["Elle est parfois coupée par la neige.", "Elle est pleine de touristes.", "Elle est réservée aux bus."], reponse: "Elle est parfois coupée par la neige." },
    { type: "dictee", audio: "去年会社を辞めました。", traduction: "J'ai quitté mon entreprise l'an dernier.", reponses: ["去年会社を辞めました。"] },
    { type: "trous", question: "後悔したことは一度___ありません。", indice: "pas une seule fois", reponses: ["も"] },
    { type: "ecoute", audio: "残業が多くて疲れます。", traduction: "Il y a beaucoup d'heures supplémentaires, c'est fatigant.", options: ["残業が多くて疲れます。", "収入は半分に減りました。", "一度も後悔したことがない。"], reponse: "残業が多くて疲れます。" },
    { type: "traduction", sens: "fr-en", question: "J'ai quitté mon entreprise l'an dernier.", reponses: ["去年会社を辞めました。 / 去年、会社を辞めました。 / 去年会社を辞めた。"] },
    { type: "ordre", question: "Je suis très heureuse de ma vie actuelle.", mots: ["今", "の", "生活", "が", "とても", "幸せ", "です。"], reponses: ["今 の 生活 が とても 幸せ です。"] },
    { type: "dictee", audio: "一度も後悔したことがない。", traduction: "Je ne l'ai jamais regretté, pas une fois.", reponses: ["一度も後悔したことがない。"] },
  ],
});

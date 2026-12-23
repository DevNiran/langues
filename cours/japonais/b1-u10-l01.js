Cours.lecon("japonais", {
  id: "b1-u10-l01",
  titre: "Texte : le mauvais train",
  objectifs: ["Suivre un récit complet", "Repérer les enchaînements", "Raconter à son tour"],
  vocabulaire: [
    { id: "ja.norimachigaeru", en: "乗り間違える", rom: "norimachigaeru", fr: "se tromper de train", exemple: { en: "電車を乗り間違えました。", rom: "densha o norimachigaemashita.", fr: "Je me suis trompé de train." } },
    { id: "ja.shuten", en: "終点", rom: "shūten", fr: "terminus", exemple: { en: "次は終点です。", rom: "tsugi wa shūten desu.", fr: "Prochain arrêt, terminus." } },
    { id: "ja.ki-ga-tsuku", en: "気がつく", rom: "ki ga tsuku", fr: "s'apercevoir, revenir à soi", exemple: { en: "気がつくと朝でした。", rom: "ki ga tsuku to asa deshita.", fr: "Quand je m'en suis aperçu, c'était le matin." } },
    { id: "ja.ekiin", en: "駅員", rom: "ekiin", fr: "employé de gare", exemple: { en: "駅員さんに聞いてみました。", rom: "ekiin-san ni kiite mimashita.", fr: "J'ai essayé de demander à l'employé de gare." } },
    { id: "ja.shinsetsu", en: "親切", rom: "shinsetsu", fr: "gentil", exemple: { en: "とても親切な人でした。", rom: "totemo shinsetsu na hito deshita.", fr: "C'était quelqu'un de très gentil." } },
    { id: "ja.okage-de", en: "おかげで", rom: "okage de", fr: "grâce à", exemple: { en: "あなたのおかげで助かりました。", rom: "anata no okage de tasukarimashita.", fr: "Grâce à vous, j'ai été tiré d'affaire." } },
  ],
  grammaire: `## Le texte
Touchez chaque phrase pour l'écouter. Essayez de comprendre avant de lire la traduction.

*日本に来たばかりのころ、電車を乗り間違えてしまいました。* *とても疲れていたので、座るとすぐに寝てしまいました。*

*気がつくと、窓の外に海が見えました。* *電車の中には、私しかいませんでした。*

*あわてて降りて、駅員さんに「ここはどこですか」と聞きました。* *駅員さんは笑って、「終点ですよ」と教えてくれました。*

*次の電車まで一時間もありました。* *駅員さんは、待っている間にお茶を出してくれました。*

*私の日本語は下手でしたが、最後までゆっくり聞いてくれました。*

*道に迷ったおかげで、いい思い出ができました。*

## La traduction
Peu après mon arrivée au Japon, je me suis trompé de train. Comme j'étais très fatigué, je me suis endormi à peine assis. Quand j'ai rouvert les yeux, on voyait la mer par la fenêtre. Dans le train, il n'y avait plus que moi. Je suis vite descendu et j'ai demandé à l'employé : « Où sommes-nous ? » Il m'a répondu en riant : « C'est le terminus ! » Il y avait une heure entière jusqu'au train suivant. Pendant l'attente, l'employé m'a offert du thé. Mon japonais était mauvais, mais il m'a écouté patiemment jusqu'au bout. C'est grâce au fait de m'être perdu que j'ai ce beau souvenir.

## À remarquer
- *〜た**ばかり*** (ta bakari) — venir juste de
- *座る**と**すぐに* — à peine assis
- *私**しか**いません* (watashi shika imasen) — il n'y a que moi (toujours négatif)
- *一時間**も*** — une heure entière (c'est long)
- *〜て**くれました*** — il a fait cela pour moi`,
  romanisation: {"疲れていたから":"tsukarete ita kara","夜だったから":"yoru datta kara","本を読んでいたから":"hon o yonde ita kara","海":"umi","山":"yama","空港":"kūkō","しか":"shika","電車を乗り間違えました。":"densha o norimachigaemashita.","電車を乗り間違えてしまいました。":"densha o norimachigaete shimaimashita.","電車を間違えました。":"densha o machigaemashita."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "どうして電車で寝てしまいましたか。", options: ["疲れていたから", "夜だったから", "本を読んでいたから"], reponse: "疲れていたから" },
    { type: "paires", paires: [["乗り間違える", "se tromper de train"], ["終点", "terminus"], ["気がつく", "s'apercevoir, revenir à soi"], ["駅員", "employé de gare"], ["親切", "gentil"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "窓の外に何が見えましたか。", options: ["海", "山", "空港"], reponse: "海" },
    { type: "ordre", question: "Je me suis trompé de train.", mots: ["電車", "を", "乗り間違えました。"], reponses: ["電車 を 乗り間違えました。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Qu'a fait l'employé pendant l'attente ?", options: ["Il a servi du thé.", "Il a appelé un taxi.", "Il a vendu un billet."], reponse: "Il a servi du thé." },
    { type: "dictee", audio: "次は終点です。", traduction: "Prochain arrêt, terminus.", reponses: ["次は終点です。"] },
    { type: "trous", question: "電車の中には私___いませんでした。", indice: "que moi", reponses: ["しか"] },
    { type: "ecoute", audio: "気がつくと朝でした。", traduction: "Quand je m'en suis aperçu, c'était le matin.", options: ["気がつくと朝でした。", "駅員さんに聞いてみました。", "とても親切な人でした。"], reponse: "気がつくと朝でした。" },
    { type: "traduction", sens: "fr-en", question: "Je me suis trompé de train.", reponses: ["電車を乗り間違えました。 / 電車を乗り間違えてしまいました。 / 電車を間違えました。"] },
    { type: "ordre", question: "Grâce à vous, j'ai été tiré d'affaire.", mots: ["あなた", "の", "おかげ", "で", "助かりました。"], reponses: ["あなた の おかげ で 助かりました。"] },
    { type: "dictee", audio: "とても親切な人でした。", traduction: "C'était quelqu'un de très gentil.", reponses: ["とても親切な人でした。"] },
  ],
});

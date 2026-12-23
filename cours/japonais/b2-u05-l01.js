Cours.lecon("japonais", {
  id: "b2-u05-l01",
  titre: "せいで, にもかかわらず, 一方で",
  objectifs: ["Exprimer cause heureuse ou fâcheuse", "Concéder", "Opposer deux faits"],
  vocabulaire: [
    { id: "ja.sei-de", en: "せいで", rom: "sei de", fr: "à cause de (reproche)", exemple: { en: "雨のせいで試合が中止になった。", rom: "ame no sei de shiai ga chūshi ni natta.", fr: "À cause de la pluie, le match a été annulé." } },
    { id: "ja.ni-mo-kakawarazu", en: "にもかかわらず", rom: "ni mo kakawarazu", fr: "malgré", exemple: { en: "雨にもかかわらず大勢来た。", rom: "ame ni mo kakawarazu ōzei kita.", fr: "Malgré la pluie, beaucoup de monde est venu." } },
    { id: "ja.ippo-de", en: "一方で", rom: "ippō de", fr: "d'un autre côté", exemple: { en: "便利な一方で問題もある。", rom: "benri na ippō de mondai mo aru.", fr: "C'est pratique, mais d'un autre côté il y a des problèmes." } },
    { id: "ja.noni", en: "のに", rom: "noni", fr: "alors que, bien que", exemple: { en: "約束したのに来なかった。", rom: "yakusoku shita noni konakatta.", fr: "Il avait promis, et pourtant il n'est pas venu." } },
    { id: "ja.shitagatte", en: "したがって", rom: "shitagatte", fr: "par conséquent", exemple: { en: "したがって計画を変えます。", rom: "shitagatte keikaku o kaemasu.", fr: "Par conséquent, nous modifions le plan." } },
    { id: "ja.dake-de-naku", en: "だけでなく", rom: "dake de naku", fr: "non seulement", exemple: { en: "英語だけでなく中国語も話せる。", rom: "eigo dake de naku chūgokugo mo hanaseru.", fr: "Il parle non seulement anglais, mais aussi chinois." } },
  ],
  grammaire: `## La cause, avec un jugement
| Forme | Nuance |
|---|---|
| *おかげで* | grâce à |
| *せいで* | par la faute de |
| *ために* | neutre, écrit |
| *ので, から* | courant |
| *によって* | par, du fait de (écrit) |

## Concéder
| Forme | Registre |
|---|---|
| *けど, が* | courant |
| *のに* | déception, reproche |
| *ても* | même si |
| *にもかかわらず* | écrit |
| *とはいえ* (to wa ie) | cela dit |

*のに* ne peut pas être suivi d'un ordre ou d'une volonté : *高い**けど**買おう*, jamais *高いのに買おう*.

## Opposer et ajouter
- *〜**一方で*** — tandis que
- *〜に**対して*** (ni taishite) — par contraste avec
- *〜**どころか*** (dokoro ka) — loin de : *休む**どころか**毎日残業だ。* (yasumu dokoro ka mainichi zangyō da)
- *〜**うえに*** (ue ni) — en plus

## En tête de phrase
| Oral | Écrit |
|---|---|
| *だから* | *したがって, そのため* |
| *でも* | *しかし, だが* |
| *それに* | *さらに* (sara ni) |
| *つまり* | *すなわち* (sunawachi) |`,
  romanisation: {"雨のせいで":"ame no sei de","雨のおかげで":"ame no okage de","雨のように":"ame no yō ni","のに":"noni","なく":"naku","しかし":"shikashi","それに":"sore ni","だから":"dakara","雨にもかかわらず大勢来た。":"ame ni mo kakawarazu ōzei kita.","雨にもかかわらず大勢の人が来た。":"ame ni mo kakawarazu ōzei no hito ga kita.","雨にもかかわらず大勢来ました。":"ame ni mo kakawarazu ōzei kimashita."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Cause fâcheuse :", options: ["雨のせいで", "雨のおかげで", "雨のように"], reponse: "雨のせいで" },
    { type: "paires", paires: [["せいで", "à cause de (reproche)"], ["にもかかわらず", "malgré"], ["一方で", "d'un autre côté"], ["のに", "alors que, bien que"], ["したがって", "par conséquent"]] },
    { type: "trous", question: "約束した___来なかった。", indice: "et pourtant", reponses: ["のに"] },
    { type: "ordre", question: "À cause de la pluie, le match a été annulé.", mots: ["雨", "の", "せい", "で", "試合", "が", "中止", "に", "なった。"], reponses: ["雨 の せい で 試合 が 中止 に なった。"] },
    { type: "trous", question: "英語だけで___中国語も話せる。", indice: "non seulement", reponses: ["なく"] },
    { type: "dictee", audio: "雨にもかかわらず大勢来た。", traduction: "Malgré la pluie, beaucoup de monde est venu.", reponses: ["雨にもかかわらず大勢来た。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Version écrite de でも :", options: ["しかし", "それに", "だから"], reponse: "しかし" },
    { type: "ecoute", audio: "便利な一方で問題もある。", traduction: "C'est pratique, mais d'un autre côté il y a des problèmes.", options: ["便利な一方で問題もある。", "約束したのに来なかった。", "したがって計画を変えます。"], reponse: "便利な一方で問題もある。" },
    { type: "traduction", sens: "fr-en", question: "Malgré la pluie, beaucoup de monde est venu.", reponses: ["雨にもかかわらず大勢来た。 / 雨にもかかわらず大勢の人が来た。 / 雨にもかかわらず大勢来ました。"] },
    { type: "ordre", question: "Il parle non seulement anglais, mais aussi chinois.", mots: ["英語", "だけ", "で", "なく", "中国語", "も", "話せる。"], reponses: ["英語 だけ で なく 中国語 も 話せる。"] },
    { type: "dictee", audio: "したがって計画を変えます。", traduction: "Par conséquent, nous modifions le plan.", reponses: ["したがって計画を変えます。"] },
  ],
});

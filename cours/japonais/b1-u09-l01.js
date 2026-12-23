Cours.lecon("japonais", {
  id: "b1-u09-l01",
  titre: "ために, ように, ことにする",
  objectifs: ["Exprimer le but", "Annoncer une décision", "Parler d'une habitude qu'on prend"],
  vocabulaire: [
    { id: "ja.tame-ni", en: "ために", rom: "tame ni", fr: "pour, afin de", exemple: { en: "家族のために働いています。", rom: "kazoku no tame ni hataraite imasu.", fr: "Je travaille pour ma famille." } },
    { id: "ja.yo-ni", en: "ように", rom: "yō ni", fr: "pour que, de façon à", exemple: { en: "忘れないように書いてください。", rom: "wasurenai yō ni kaite kudasai.", fr: "Écrivez-le pour ne pas l'oublier." } },
    { id: "ja.koto-ni-suru", en: "ことにする", rom: "koto ni suru", fr: "décider de", exemple: { en: "引っ越すことにしました。", rom: "hikkosu koto ni shimashita.", fr: "J'ai décidé de déménager." } },
    { id: "ja.koto-ni-naru", en: "ことになる", rom: "koto ni naru", fr: "il a été décidé que", exemple: { en: "大阪で働くことになりました。", rom: "ōsaka de hataraku koto ni narimashita.", fr: "Il a été décidé que je travaillerais à Osaka." } },
    { id: "ja.yo-ni-naru-b1-u09-l01", en: "ようになる", rom: "yō ni naru", fr: "en arriver à, devenir capable", exemple: { en: "漢字が読めるようになりました。", rom: "kanji ga yomeru yō ni narimashita.", fr: "J'arrive maintenant à lire les kanji." } },
    { id: "ja.tsumori", en: "つもり", rom: "tsumori", fr: "intention", exemple: { en: "来年留学するつもりです。", rom: "rainen ryūgaku suru tsumori desu.", fr: "J'ai l'intention d'étudier à l'étranger l'an prochain." } },
  ],
  grammaire: `## ために ou ように ?
| | Avec | Exemple |
|---|---|---|
| *ために* | un acte **voulu**, même sujet | *家を買う**ために**貯金する* (ie o kau tame ni chokin suru) |
| *ように* | un état, une capacité, une négation | *聞こえる**ように**話す* (kikoeru yō ni hanasu) parler de façon à être entendu |

*ために* veut aussi dire « à cause de » : *雨の**ために**中止* (ame no tame ni chūshi) — annulé à cause de la pluie.

## Décider
- *〜**ことにする*** — c'est moi qui décide
- *〜**ことになる*** — d'autres décident, ou c'est le cours des choses
- *〜ことに**している*** — je me suis fait une règle de
- *〜ことに**なっている*** — le règlement veut que

Pour annoncer son mariage, on dit modestement *結婚する**ことになりました*** (kekkon suru koto ni narimashita).

## Changer
- *〜**ようになる*** — un nouveau savoir-faire ou une habitude
- *〜**ようにする*** — s'efforcer de : *毎日歩く**ようにしています**。* (mainichi aruku yō ni shite imasu)
- *〜**なくなる*** — ne plus : *食べ**なくなった*** (tabenaku natta)

## Intentions, du flou au ferme
*〜たいと思う* < *〜**(よ)う**と思う* (yō to omou) < *〜つもりだ* < *〜予定だ* (yotei da)`,
  romanisation: {"ように":"yō ni","ために":"tame ni","大阪で働くことになりました。":"ōsaka de hataraku koto ni narimashita.","大阪で働くことにしました。":"ōsaka de hataraku koto ni shimashita.","大阪で働くようにしました。":"ōsaka de hataraku yō ni shimashita.","引っ越すことにしました。":"hikkosu koto ni shimashita.","引っ越すことにした。":"hikkosu koto ni shita.","漢字が読めるようになりました。":"kanji ga yomeru yō ni narimashita.","漢字を読むことにしました。":"kanji o yomu koto ni shimashita.","漢字を読むつもりです。":"kanji o yomu tsumori desu."},
  exercices: [
    { type: "trous", question: "忘れない___書いてください。", indice: "pour ne pas", reponses: ["ように"] },
    { type: "paires", paires: [["ために", "pour, afin de"], ["ように", "pour que, de façon à"], ["ことにする", "décider de"], ["ことになる", "il a été décidé que"], ["ようになる", "en arriver à, devenir capable"]] },
    { type: "trous", question: "家を買う___貯金しています。", indice: "afin de (acte voulu)", reponses: ["ために"] },
    { type: "ordre", question: "Je travaille pour ma famille.", mots: ["家族", "の", "ために", "働いて", "います。"], reponses: ["家族 の ために 働いて います。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Votre entreprise vous mute à Osaka :", options: ["大阪で働くことになりました。", "大阪で働くことにしました。", "大阪で働くようにしました。"], reponse: "大阪で働くことになりました。" },
    { type: "dictee", audio: "忘れないように書いてください。", traduction: "Écrivez-le pour ne pas l'oublier.", reponses: ["忘れないように書いてください。"] },
    { type: "traduction", sens: "fr-en", question: "J'ai décidé de déménager.", reponses: ["引っ越すことにしました。 / 引っ越すことにした。"] },
    { type: "ecoute", audio: "引っ越すことにしました。", traduction: "J'ai décidé de déménager.", options: ["引っ越すことにしました。", "大阪で働くことになりました。", "漢字が読めるようになりました。"], reponse: "引っ越すことにしました。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'arrive maintenant à lire les kanji. »", options: ["漢字が読めるようになりました。", "漢字を読むことにしました。", "漢字を読むつもりです。"], reponse: "漢字が読めるようになりました。" },
    { type: "ordre", question: "J'ai l'intention d'étudier à l'étranger l'an prochain.", mots: ["来年", "留学する", "つもり", "です。"], reponses: ["来年 留学する つもり です。"] },
    { type: "dictee", audio: "漢字が読めるようになりました。", traduction: "J'arrive maintenant à lire les kanji.", reponses: ["漢字が読めるようになりました。"] },
  ],
});

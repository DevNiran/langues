Cours.lecon("japonais", {
  id: "b2-u04-l01",
  titre: "L'oral rapide",
  objectifs: ["Décoder les contractions", "Comprendre un débit naturel", "Employer les hésitations"],
  vocabulaire: [
    { id: "ja.chatta", en: "〜ちゃった", rom: "chatta", fr: "(fait complètement, ou hélas)", note: "= 食べてしまった.", exemple: { en: "ケーキ、全部食べちゃった。", rom: "kēki, zenbu tabechatta.", fr: "J'ai mangé tout le gâteau, oups." } },
    { id: "ja.toku", en: "〜とく", rom: "toku", fr: "faire à l'avance", note: "= 買っておく.", exemple: { en: "ビール、買っとくね。", rom: "bīru, kattoku ne.", fr: "Je m'occupe d'acheter la bière." } },
    { id: "ja.teru", en: "〜てる", rom: "teru", fr: "en train de", note: "= している.", exemple: { en: "何してるの？", rom: "nani shiteru no?", fr: "Tu fais quoi ?" } },
    { id: "ja.n-da", en: "〜んだ", rom: "n da", fr: "(explication)", exemple: { en: "今日忙しいんだ。", rom: "kyō isogashii n da.", fr: "C'est qu'aujourd'hui, je suis occupé." } },
    { id: "ja.nanka", en: "なんか", rom: "nanka", fr: "genre / un truc", exemple: { en: "なんか変だよ。", rom: "nanka hen da yo.", fr: "Il y a un truc bizarre." } },
    { id: "ja.maji-de", en: "マジで", rom: "maji de", fr: "sérieux ?", exemple: { en: "えっ、マジで？", rom: "e, maji de?", fr: "Hein, sérieux ?" } },
  ],
  grammaire: `## Les contractions à connaître
| Complet | Oral |
|---|---|
| *〜てしまう* | *〜**ちゃう*** (chau) |
| *〜ておく* | *〜**とく*** |
| *〜ている* | *〜**てる*** |
| *〜てはだめ* | *〜**ちゃ**だめ* |
| *〜なければ* | *〜**なきゃ*** |
| *〜のだ* | *〜**んだ*** |
| *〜という* | *〜**って**いう* |
| *分からない* | *分か**んない*** (wakannai) |
| *じゃないか* | *じゃ**ん*** |

## んだ / の : je t'explique
*どうした**の**？ — 頭が痛い**んだ**。* — Qu'est-ce qu'il y a ? — C'est que j'ai mal à la tête.

## Montrer qu'on écoute (aizuchi)
*うん, へえ, そうなんだ, なるほど* (naruhodo) : toutes les quelques secondes ! Le **silence** inquiète.

## Hésiter à la japonaise
*えーと* (ēto), *あのー* (anō), *なんか* (nanka)`,
  romanisation: {"食べてしまった":"tabete shimatta","食べたかった":"tabetakatta","食べていた":"tabete ita","買っておく":"katte oku","買ってくる":"katte kuru","買っている":"katte iru","てる":"teru","マジで？":"maji de","マジ？":"maji","本当？":"hontō"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 食べちゃった » =", options: ["食べてしまった", "食べたかった", "食べていた"], reponse: "食べてしまった" },
    { type: "paires", paires: [["〜ちゃった", "(fait complètement, ou hélas)"], ["〜とく", "faire à l'avance"], ["〜てる", "en train de"], ["〜んだ", "(explication)"], ["なんか", "genre / un truc"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 買っとく » =", options: ["買っておく", "買ってくる", "買っている"], reponse: "買っておく" },
    { type: "ordre", question: "J'ai mangé tout le gâteau, oups.", mots: ["ケーキ、", "全部", "食べちゃった。"], reponses: ["ケーキ、 全部 食べちゃった。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 分かんない »", options: ["je ne sais pas", "j'ai compris", "c'est divisé"], reponse: "je ne sais pas" },
    { type: "dictee", audio: "ビール、買っとくね。", traduction: "Je m'occupe d'acheter la bière.", reponses: ["ビール、買っとくね。"] },
    { type: "trous", question: "何し___の？", indice: "en train de (contracté)", reponses: ["てる"] },
    { type: "ecoute", audio: "何してるの？", traduction: "Tu fais quoi ?", options: ["何してるの？", "今日忙しいんだ。", "なんか変だよ。"], reponse: "何してるの？" },
    { type: "traduction", sens: "fr-en", question: "Sérieux ?", reponses: ["マジで？ / マジ？ / 本当？ / ほんとう？"] },
    { type: "ordre", question: "Il y a un truc bizarre.", mots: ["なんか", "変だよ。"], reponses: ["なんか 変だよ。"] },
    { type: "dictee", audio: "今日忙しいんだ。", traduction: "C'est qu'aujourd'hui, je suis occupé.", reponses: ["今日忙しいんだ。"] },
  ],
});

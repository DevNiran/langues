Cours.lecon("japonais", {
  id: "c1-u03-l01",
  titre: "Le kansai-ben",
  objectifs: ["Reconnaître le parler d'Osaka", "Comprendre la négation en へん", "Connaître les mots clés"],
  vocabulaire: [
    { id: "ja.okini", en: "おおきに", rom: "ōkini", fr: "merci (Kansai)", note: "Se dit surtout chez les commerçants.", exemple: { en: "まいど、おおきに！", rom: "maido, ōkini!", fr: "Merci, à la prochaine !" } },
    { id: "ja.akan", en: "あかん", rom: "akan", fr: "non / pas bon (Kansai)", note: "Standard : だめ.", exemple: { en: "それはあかんで。", rom: "sore wa akan de.", fr: "Ça, ça ne va pas." } },
    { id: "ja.honma", en: "ほんま", rom: "honma", fr: "vraiment (Kansai)", note: "Standard : 本当.", exemple: { en: "ほんまにおいしいわ。", rom: "honma ni oishii wa.", fr: "C'est vraiment bon." } },
    { id: "ja.nande-ya-nen", en: "なんでやねん", rom: "nande ya nen", fr: "mais n'importe quoi !", note: "La réplique du duo comique.", exemple: { en: "なんでやねん！", rom: "nande ya nen!", fr: "Mais n'importe quoi !" } },
    { id: "ja.hen", en: "〜へん", rom: "hen", fr: "ne… pas (Kansai)", exemple: { en: "全然分からへん。", rom: "zenzen wakarahen.", fr: "Je n'y comprends rien." } },
    { id: "ja.ya", en: "〜や", rom: "ya", fr: "c'est (Kansai)", exemple: { en: "今日は休みや。", rom: "kyō wa yasumi ya.", fr: "Aujourd'hui, c'est repos." } },
  ],
  grammaire: `## Tokyo → Osaka
| Standard | Kansai |
|---|---|
| *だ* | *や* |
| *だよ* | *やで* |
| *だろう* | *やろ* |
| *〜ない* | *〜へん* : *食べへん, 行かへん* |
| *〜ている* | *〜てる, 〜とる* |
| *とても* | *めっちゃ* |
| *いい* | *ええ* |
| *どうして* | *なんで* |
| *面白い* | *おもろい* |

## La mélodie aussi change
*ありがとう* : à Tokyo la voix monte sur « ri » ; à Osaka elle monte vers « to ».

## L'humour
Le **manzai** oppose le *boke* (celui qui dit des bêtises) et le *tsukkomi* (celui qui corrige : *なんでやねん！*).

## Faut-il le parler ?
Comprenez-le, employez un mot ou deux avec le sourire. L'imiter entièrement sonne faux.`,
  romanisation: {"だめ":"dame","赤い":"akai","いい":"ii","や":"ya","おおきに！":"ōkini"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« あかん » en standard", options: ["だめ", "赤い", "いい"], reponse: "だめ" },
    { type: "paires", paires: [["おおきに", "merci (Kansai)"], ["あかん", "non / pas bon (Kansai)"], ["ほんま", "vraiment (Kansai)"], ["なんでやねん", "mais n'importe quoi !"], ["〜へん", "ne… pas (Kansai)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 分からへん »", options: ["je ne comprends pas", "j'ai compris", "c'est différent"], reponse: "je ne comprends pas" },
    { type: "ordre", question: "Merci, à la prochaine !", mots: ["まいど、", "おおきに！"], reponses: ["まいど、 おおきに！"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ほんま？ »", options: ["Vraiment ?", "Combien ?", "Un livre ?"], reponse: "Vraiment ?" },
    { type: "dictee", audio: "それはあかんで。", traduction: "Ça, ça ne va pas.", reponses: ["それはあかんで。"] },
    { type: "trous", question: "今日は休み___。(Kansai)", indice: "c'est", reponses: ["や"] },
    { type: "ecoute", audio: "ほんまにおいしいわ。", traduction: "C'est vraiment bon.", options: ["ほんまにおいしいわ。", "なんでやねん！", "全然分からへん。"], reponse: "ほんまにおいしいわ。" },
    { type: "traduction", sens: "fr-en", question: "Merci ! (à Osaka)", reponses: ["おおきに！"] },
    { type: "ordre", question: "Je n'y comprends rien.", mots: ["全然", "分からへん。"], reponses: ["全然 分からへん。"] },
    { type: "dictee", audio: "なんでやねん！", traduction: "Mais n'importe quoi !", reponses: ["なんでやねん！"] },
  ],
});

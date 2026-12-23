Cours.lecon("japonais", {
  id: "c2-u02-l01",
  titre: "La littérature",
  objectifs: ["Lire un incipit célèbre", "Comprendre un haïku", "Reconnaître le japonais classique"],
  vocabulaire: [
    { id: "ja.wagahai", en: "吾輩", rom: "wagahai", fr: "moi (pompeux, ancien)", exemple: { en: "吾輩は猫である。", rom: "wagahai wa neko de aru.", fr: "Je suis un chat." } },
    { id: "ja.haiku", en: "俳句", rom: "haiku", fr: "haïku", exemple: { en: "俳句には季語が必要だ。", rom: "haiku ni wa kigo ga hitsuyō da.", fr: "Un haïku exige un mot de saison." } },
    { id: "ja.furuike", en: "古池", rom: "furuike", fr: "vieil étang", note: "Bashō.", exemple: { en: "古池や蛙飛び込む水の音", rom: "furuike ya kawazu tobikomu mizu no oto", fr: "Vieil étang, une grenouille plonge, bruit de l'eau." } },
    { id: "ja.yukiguni", en: "雪国", rom: "yukiguni", fr: "pays de neige", exemple: { en: "『雪国』は川端康成の小説だ。", rom: "yukiguni wa Kawabata Yasunari no shōsetsu da.", fr: "« Pays de neige » est un roman de Kawabata Yasunari." } },
    { id: "ja.sakusha", en: "作者", rom: "sakusha", fr: "auteur", exemple: { en: "作者の意図は何だろう。", rom: "sakusha no ito wa nan darō.", fr: "Quelle est donc l'intention de l'auteur ?" } },
    { id: "ja.boto", en: "冒頭", rom: "bōtō", fr: "début (d'un texte)", exemple: { en: "冒頭の一文が有名だ。", rom: "bōtō no ichibun ga yūmei da.", fr: "La première phrase est célèbre." } },
  ],
  grammaire: `## Deux débuts que tout le monde connaît
- *吾輩は猫である。名前はまだ無い。* (wagahai wa neko de aru. namae wa mada nai.) — « Je suis un chat. Je n'ai pas encore de nom. » (Natsume Sōseki, 1905). Le **je** pompeux et le *である* font tout l'humour.
- *国境の長いトンネルを抜けると雪国であった。* (… to yukiguni de atta) — « Au sortir du long tunnel de la frontière, c'était le pays de neige. » (Kawabata). **Aucun sujet** : le lecteur est dans le train.

## Le haïku
**5 – 7 – 5** temps, un **mot de saison** (*季語* kigo), une **coupure** (*や, かな, けり*).

## Traces du japonais classique
| Classique | Moderne |
|---|---|
| *〜ぬ / 〜ず* | *ない* |
| *〜べし* | *べき* |
| *〜なり* | *である* |
| *〜けり* | *た* (avec émotion) |

## Repères
| Auteur | Œuvre |
|---|---|
| *紫式部* Murasaki Shikibu | *源氏物語* (Le Dit du Genji), XIᵉ siècle |
| *夏目漱石* Natsume Sōseki | *こころ* |
| *川端康成* Kawabata, Nobel 1968 | *雪国* |
| *大江健三郎* Ōe Kenzaburō, Nobel 1994 | *個人的な体験* |`,
  romanisation: {"ない":"nai","たい":"tai","ます":"masu","ある":"aru","冒頭の一文が有名だ。":"bōtō no ichibun ga yūmei da.","冒頭の一文は有名だ。":"bōtō no ichibun wa yūmei da.","冒頭の一文が有名である。":"bōtō no ichibun ga yūmei de aru."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "L'humour de « 吾輩は猫である » vient", options: ["du ton pompeux du chat", "d'un jeu de mots sur neko", "de la rime"], reponse: "du ton pompeux du chat" },
    { type: "paires", paires: [["吾輩", "moi (pompeux, ancien)"], ["俳句", "haïku"], ["古池", "vieil étang"], ["雪国", "pays de neige"], ["作者", "auteur"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Rythme du haïku", options: ["5 – 7 – 5", "7 – 7 – 7", "5 – 5 – 7"], reponse: "5 – 7 – 5" },
    { type: "ordre", question: "Je suis un chat.", mots: ["吾輩", "は", "猫", "で", "ある。"], reponses: ["吾輩 は 猫 で ある。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 〜ず » équivaut à", options: ["ない", "たい", "ます"], reponse: "ない" },
    { type: "dictee", audio: "俳句には季語が必要だ。", traduction: "Un haïku exige un mot de saison.", reponses: ["俳句には季語が必要だ。"] },
    { type: "trous", question: "吾輩は猫で___。", indice: "suis", reponses: ["ある"] },
    { type: "ecoute", audio: "古池や蛙飛び込む水の音", traduction: "Vieil étang, une grenouille plonge, bruit de l'eau.", options: ["古池や蛙飛び込む水の音", "『雪国』は川端康成の小説だ。", "作者の意図は何だろう。"], reponse: "古池や蛙飛び込む水の音" },
    { type: "traduction", sens: "fr-en", question: "La première phrase est célèbre. (style écrit)", reponses: ["冒頭の一文が有名だ。 / 冒頭の一文は有名だ。 / 冒頭の一文が有名である。"] },
    { type: "ordre", question: "La première phrase est célèbre.", mots: ["冒頭", "の", "一文", "が", "有名", "だ。"], reponses: ["冒頭 の 一文 が 有名 だ。"] },
    { type: "dictee", audio: "作者の意図は何だろう。", traduction: "Quelle est donc l'intention de l'auteur ?", reponses: ["作者の意図は何だろう。"] },
  ],
});

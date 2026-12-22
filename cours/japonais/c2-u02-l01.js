Cours.lecon("japonais", {
  id: "c2-u02-l01",
  titre: "Littérature et presse",
  objectifs: ["Lire un incipit célèbre", "Comprendre un haïku", "Décoder un titre de presse"],
  vocabulaire: [
    { id: "ja.wagahai", en: "吾輩", rom: "wagahai", fr: "moi (pompeux, ancien)", exemple: { en: "吾輩は猫である。", rom: "wagahai wa neko de aru.", fr: "Je suis un chat." } },
    { id: "ja.haiku", en: "俳句", rom: "haiku", fr: "haïku", exemple: { en: "俳句には季語が必要だ。", rom: "haiku ni wa kigo ga hitsuyō da.", fr: "Un haïku exige un mot de saison." } },
    { id: "ja.furuike", en: "古池", rom: "furuike", fr: "vieil étang", note: "Bashō.", exemple: { en: "古池や蛙飛び込む水の音", rom: "furuike ya kawazu tobikomu mizu no oto", fr: "Vieil étang, une grenouille plonge, bruit de l'eau." } },
    { id: "ja.midashi", en: "見出し", rom: "midashi", fr: "titre (de presse)", exemple: { en: "見出しだけ読んだ。", rom: "midashi dake yonda.", fr: "Je n'ai lu que les titres." } },
    { id: "ja.shusho", en: "首相", rom: "shushō", fr: "Premier ministre", exemple: { en: "首相が辞任を表明した。", rom: "shushō ga jinin o hyōmei shita.", fr: "Le Premier ministre a annoncé sa démission." } },
    { id: "ja.yukiguni", en: "雪国", rom: "yukiguni", fr: "pays de neige", exemple: { en: "『雪国』は川端康成の小説だ。", rom: "\"yukiguni\" wa Kawabata Yasunari no shōsetsu da.", fr: "« Pays de neige » est un roman de Kawabata Yasunari." } },
  ],
  grammaire: `## Deux débuts que tout le monde connaît
- *吾輩は猫である。名前はまだ無い。* (wagahai wa neko de aru. namae wa mada nai.) — « Je suis un chat. Je n'ai pas encore de nom. » (Natsume Sōseki, 1905). Le **je** pompeux et le *である* font tout l'humour.
- *国境の長いトンネルを抜けると雪国であった。* (… to yukiguni de atta) — « Au sortir du long tunnel de la frontière, c'était le pays de neige. » (Kawabata). **Aucun sujet** : le lecteur est dans le train.

## Le haïku
**5 – 7 – 5** temps, un **mot de saison** (*季語* kigo), une **coupure** (*や, かな, けり*).

## Les titres de presse
| Procédé | Exemple |
|---|---|
| particule finale, verbe supprimé | *首相、訪米**へ*** — va se rendre aux États-Unis |
| nom seul | *会談中止* — entretiens annulés |
| kanji abrégés des pays | *米* États-Unis, *仏* France, *英* Royaume-Uni, *中* Chine |

## Traces du japonais classique
*〜ぬ / 〜ず* = ない ; *〜べし* = べき ; *〜なり* = である`,
  romanisation: {"ある":"aru","見出しだけ読んだ。":"midashi dake yonda","見出しだけ読みました。":"midashi dake yomimashita","見出ししか読んでいない。":"midashi shika yonde inai"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "L'humour de « 吾輩は猫である » vient", options: ["du ton pompeux du chat", "d'un jeu de mots sur neko", "de la rime"], reponse: "du ton pompeux du chat" },
    { type: "paires", paires: [["吾輩", "moi (pompeux, ancien)"], ["俳句", "haïku"], ["古池", "vieil étang"], ["見出し", "titre (de presse)"], ["首相", "Premier ministre"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 仏 » dans un titre de presse", options: ["France", "États-Unis", "Allemagne"], reponse: "France" },
    { type: "ordre", question: "Un haïku exige un mot de saison.", mots: ["俳句には", "季語が", "必要だ。"], reponses: ["俳句には 季語が 必要だ。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Rythme du haïku", options: ["5 – 7 – 5", "7 – 7 – 7", "5 – 5 – 7"], reponse: "5 – 7 – 5" },
    { type: "dictee", audio: "古池や蛙飛び込む水の音", traduction: "Vieil étang, une grenouille plonge, bruit de l'eau.", reponses: ["古池や蛙飛び込む水の音"] },
    { type: "trous", question: "吾輩は猫で___。", indice: "suis", reponses: ["ある"] },
    { type: "ecoute", audio: "首相が辞任を表明した。", traduction: "Le Premier ministre a annoncé sa démission.", options: ["首相が辞任を表明した。", "『雪国』は川端康成の小説だ。", "吾輩は猫である。"], reponse: "首相が辞任を表明した。" },
    { type: "traduction", sens: "fr-en", question: "Je n'ai lu que les titres.", reponses: ["見出しだけ読んだ。 / 見出しだけ読みました。 / 見出ししか読んでいない。"] },
    { type: "ordre", question: "Je suis un chat.", mots: ["吾輩は", "猫である。"], reponses: ["吾輩は 猫である。"] },
    { type: "dictee", audio: "『雪国』は川端康成の小説だ。", traduction: "« Pays de neige » est un roman de Kawabata Yasunari.", reponses: ["『雪国』は川端康成の小説だ。"] },
  ],
});

Cours.lecon("japonais", {
  id: "c2-u01-l01",
  titre: "L'implicite : lire l'atmosphère",
  objectifs: ["Comprendre un refus voilé", "Lire l'atmosphère", "Distinguer façade et sentiment"],
  vocabulaire: [
    { id: "ja.kuki-o-yomu", en: "空気を読む", rom: "kūki o yomu", fr: "lire l'atmosphère / sentir la situation", exemple: { en: "もう少し空気を読んで。", rom: "mō sukoshi kūki o yonde.", fr: "Sens un peu mieux la situation." } },
    { id: "ja.honne", en: "本音", rom: "honne", fr: "ce qu'on pense vraiment", exemple: { en: "本音を言うと、疲れた。", rom: "honne o iu to, tsukareta.", fr: "Pour être franc, je suis fatigué." } },
    { id: "ja.tatemae", en: "建前", rom: "tatemae", fr: "position de façade", exemple: { en: "それは建前にすぎない。", rom: "sore wa tatemae ni suginai.", fr: "Ce n'est qu'une façade." } },
    { id: "ja.muzukashii-desu-ne", en: "難しいですね", rom: "muzukashii desu ne", fr: "c'est difficile (= non)", exemple: { en: "それはちょっと難しいですね。", rom: "sore wa chotto muzukashii desu ne.", fr: "C'est un peu difficile… (non)." } },
    { id: "ja.sassuru", en: "察する", rom: "sassuru", fr: "deviner sans qu'on dise", exemple: { en: "彼の気持ちを察した。", rom: "kare no kimochi o sasshita.", fr: "J'ai deviné ce qu'il ressentait." } },
    { id: "ja.maemuki-ni-kento-shimasu", en: "前向きに検討します", rom: "maemuki ni kentō shimasu", fr: "nous étudierons cela positivement", note: "Très souvent : non.", exemple: { en: "前向きに検討します。", rom: "maemuki ni kentō shimasu.", fr: "Nous allons étudier cela positivement." } },
  ],
  grammaire: `## Ce qu'on entend, ce que ça veut dire
| Phrase | Sens probable |
|---|---|
| *ちょっと…* | non |
| *難しいですね。* | non |
| *考えておきます。* (kangaete okimasu) | sans doute non |
| *今度飲みに行きましょう。* | politesse, pas un rendez-vous |
| *日本語、お上手ですね。* | encouragement |

## À Kyoto, la légende du bubuzuke
*ぶぶ漬けでもどうですか。* — « Un petit bol de riz au thé ? » voudrait dire : il est temps de **partir**.

## Pourquoi ?
Préserver l'**harmonie** (*和* wa) : le refus frontal ferait perdre la face. Celui qui écoute doit **deviner** (*察する*).

## L'humour
- *ダジャレ* (dajare), jeu de mots : *布団が吹っ飛んだ。* (futon ga futtonda) — Le futon s'est envolé.
- autodérision et « tsukkomi »
- l'ironie directe est rare et passe mal`,
  romanisation: {"空気":"kūki","本音を言うと、疲れた。":"honne o iu to, tsukareta","本音を言うと、疲れました。":"honne o iu to, tsukaremashita","正直に言うと、疲れた。":"shōjiki ni iu to, tsukareta"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« それはちょっと… »", options: ["non", "oui, un peu", "c'est tout petit"], reponse: "non" },
    { type: "paires", paires: [["空気を読む", "lire l'atmosphère / sentir la situation"], ["本音", "ce qu'on pense vraiment"], ["建前", "position de façade"], ["難しいですね", "c'est difficile (= non)"], ["察する", "deviner sans qu'on dise"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 本音 »", options: ["ce qu'on pense vraiment", "une façade", "un vrai son"], reponse: "ce qu'on pense vraiment" },
    { type: "ordre", question: "Sens un peu mieux la situation.", mots: ["もう", "少し", "空気を", "読んで。"], reponses: ["もう 少し 空気を 読んで。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 考えておきます » d'un client", options: ["probablement non", "oui, c'est signé", "je réfléchis à voix haute"], reponse: "probablement non" },
    { type: "dictee", audio: "本音を言うと、疲れた。", traduction: "Pour être franc, je suis fatigué.", reponses: ["本音を言うと、疲れた。"] },
    { type: "trous", question: "___を読む", indice: "atmosphère", reponses: ["空気 / くうき"] },
    { type: "ecoute", audio: "それは建前にすぎない。", traduction: "Ce n'est qu'une façade.", options: ["それは建前にすぎない。", "それはちょっと難しいですね。", "彼の気持ちを察した。"], reponse: "それは建前にすぎない。" },
    { type: "traduction", sens: "fr-en", question: "Pour être franc, je suis fatigué.", reponses: ["本音を言うと、疲れた。 / 本音を言うと、疲れました。 / 正直に言うと、疲れた。"] },
    { type: "ordre", question: "Nous allons étudier cela positivement.", mots: ["前向きに", "検討", "します。"], reponses: ["前向きに 検討 します。"] },
    { type: "dictee", audio: "彼の気持ちを察した。", traduction: "J'ai deviné ce qu'il ressentait.", reponses: ["彼の気持ちを察した。"] },
  ],
});

Cours.lecon("japonais", {
  id: "b1-u04-l01",
  titre: "ね, よ, かな : les particules de fin",
  objectifs: ["Chercher l'accord", "Donner une information", "S'interroger à voix haute"],
  vocabulaire: [
    { id: "ja.ne", en: "ね", rom: "ne", fr: "n'est-ce pas / hein", exemple: { en: "今日は寒いですね。", rom: "kyō wa samui desu ne.", fr: "Il fait froid aujourd'hui, hein." } },
    { id: "ja.yo", en: "よ", rom: "yo", fr: "(j'informe, j'insiste)", exemple: { en: "財布、落ちましたよ。", rom: "saifu, ochimashita yo.", fr: "Votre portefeuille est tombé !" } },
    { id: "ja.kana", en: "かな", rom: "kana", fr: "je me demande si", exemple: { en: "間に合うかな。", rom: "maniau kana.", fr: "Je me demande si on sera à l'heure." } },
    { id: "ja.yo-ne", en: "よね", rom: "yo ne", fr: "c'est bien ça, non ?", exemple: { en: "会議は三時ですよね。", rom: "kaigi wa sanji desu yo ne.", fr: "La réunion est bien à trois heures, non ?" } },
    { id: "ja.na", en: "な", rom: "na", fr: "(réflexion à soi-même)", exemple: { en: "夏休み、いいなあ。", rom: "natsuyasumi, ii nā.", fr: "Les vacances d’été, quelle chance !" } },
    { id: "ja.kke", en: "っけ", rom: "kke", fr: "c'était quoi déjà ?", exemple: { en: "名前は何だっけ？", rom: "namae wa nan da kke?", fr: "C'était quoi son nom, déjà ?" } },
  ],
  grammaire: `## Un petit mot, toute une attitude
| Particule | Attitude |
|---|---|
| *ね* | nous sommes d'accord |
| *よ* | tu ne le sais pas, je te le dis |
| *よね* | je crois le savoir, confirme |
| *かな* | je me demande |
| *な(あ)* | je me parle, je soupire |
| *っけ* | j'essaie de me souvenir |

## Comparer
- *おいしいです**ね**。* — on mange ensemble
- *おいしいです**よ**。* — goûte, je te le recommande

## Attention à よ
Trop de *よ* avec un supérieur paraît donner des **leçons**.

## Genre et style
*ぞ, ぜ* (rudes), *わ* (doux à Tokyo, neutre à Osaka) : surtout dans les mangas. À comprendre plus qu'à imiter.

## Nuancer une demande
*手伝ってくれない**かな**。* (tetsudatte kurenai kana) — Tu ne pourrais pas m'aider, par hasard ?`,
  romanisation: {"ね":"ne","よ":"yo","よね":"yo ne","ぞ":"zo","なあ":"nā","寒いですね。":"samui desu ne","寒いね。":"samui ne"},
  exercices: [
    { type: "trous", question: "今日は寒いです___。", indice: "hein", reponses: ["ね"] },
    { type: "paires", paires: [["ね", "n'est-ce pas / hein"], ["よ", "(j'informe, j'insiste)"], ["かな", "je me demande si"], ["よね", "c'est bien ça, non ?"], ["な", "(réflexion à soi-même)"]] },
    { type: "trous", question: "財布、落ちました___。", indice: "(j'informe)", reponses: ["よ"] },
    { type: "ordre", question: "C'était quoi son nom, déjà ?", mots: ["名前は", "何", "だっけ？"], reponses: ["名前は 何 だっけ？"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous vérifiez une heure que vous croyez connaître :", options: ["よね", "ぞ", "なあ"], reponse: "よね" },
    { type: "dictee", audio: "今日は寒いですね。", traduction: "Il fait froid aujourd'hui, hein.", reponses: ["今日は寒いですね。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 何だっけ？ »", options: ["C'était quoi déjà ?", "Qu'est-ce que tu veux ?", "Tais-toi !"], reponse: "C'était quoi déjà ?" },
    { type: "ecoute", audio: "財布、落ちましたよ。", traduction: "Votre portefeuille est tombé !", options: ["財布、落ちましたよ。", "会議は三時ですよね。", "夏休み、いいなあ。"], reponse: "財布、落ちましたよ。" },
    { type: "traduction", sens: "fr-en", question: "Il fait froid, hein.", reponses: ["寒いですね。 / 寒いね。 / さむいですね"] },
    { type: "ordre", question: "Les vacances d’été, quelle chance !", mots: ["夏休み、", "いいなあ。"], reponses: ["夏休み、 いいなあ。"] },
    { type: "dictee", audio: "会議は三時ですよね。", traduction: "La réunion est bien à trois heures, non ?", reponses: ["会議は三時ですよね。"] },
  ],
});

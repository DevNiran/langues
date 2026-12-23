Cours.lecon("japonais", {
  id: "c1-u04-l02",
  titre: "Idiomes et proverbes",
  objectifs: ["Comprendre les idiomes du corps", "Citer un proverbe", "Reconnaître les images d'animaux"],
  vocabulaire: [
    { id: "ja.neko-no-te-mo-karitai", en: "猫の手も借りたい", rom: "neko no te mo karitai", fr: "être débordé", note: "« emprunter même la patte du chat ».", exemple: { en: "猫の手も借りたいほど忙しい。", rom: "neko no te mo karitai hodo isogashii.", fr: "Je suis débordé." } },
    { id: "ja.kao-ga-hiroi", en: "顔が広い", rom: "kao ga hiroi", fr: "connaître beaucoup de monde", note: "« avoir le visage large ».", exemple: { en: "彼は業界で顔が広い。", rom: "kare wa gyōkai de kao ga hiroi.", fr: "Il connaît tout le monde dans le métier." } },
    { id: "ja.kuchi-ga-katai", en: "口が堅い", rom: "kuchi ga katai", fr: "savoir garder un secret", exemple: { en: "彼女は口が堅いから大丈夫。", rom: "kanojo wa kuchi ga katai kara daijōbu.", fr: "Elle sait garder un secret, pas d'inquiétude." } },
    { id: "ja.hara-ga-tatsu", en: "腹が立つ", rom: "hara ga tatsu", fr: "se mettre en colère", exemple: { en: "彼の態度に腹が立った。", rom: "kare no taido ni hara ga tatta.", fr: "Son attitude m'a mis en colère." } },
    { id: "ja.kubi-ni-naru", en: "首になる", rom: "kubi ni naru", fr: "être viré", exemple: { en: "遅刻ばかりして首になった。", rom: "chikoku bakari shite kubi ni natta.", fr: "À force de retards, il s'est fait virer." } },
    { id: "ja.saru-mo-ki-kara-ochiru", en: "猿も木から落ちる", rom: "saru mo ki kara ochiru", fr: "même les meilleurs se trompent", exemple: { en: "猿も木から落ちると言うでしょう。", rom: "saru mo ki kara ochiru to iu deshō.", fr: "On dit bien que même les singes tombent des arbres." } },
  ],
  grammaire: `## Le corps
| Idiome | Mot à mot | Sens |
|---|---|---|
| *目がない* me ga nai | ne pas avoir d'yeux | adorer, être fou de |
| *口が堅い* | la bouche est dure | garder un secret |
| *顔が広い* | le visage est large | connaître du monde |
| *腹が立つ* | le ventre se dresse | se mettre en colère |
| *首になる* | devenir un cou | être viré |
| *手を抜く* te o nuku | retirer la main | bâcler |
| *耳が痛い* mimi ga itai | avoir mal aux oreilles | une critique qui touche juste |

La particule est fixe : *甘いもの**に**目がない* (amai mono ni me ga nai) — adorer les sucreries.

## Proverbes
- *猿も木から落ちる。* — Même les singes tombent des arbres.
- *七転び八起き。* (nanakorobi yaoki) — Tomber sept fois, se relever huit.
- *石の上にも三年。* (ishi no ue ni mo sannen) — Trois ans sur une pierre (et elle se réchauffe) : la patience paie.
- *花より団子。* (hana yori dango) — Les boulettes plutôt que les fleurs : l'utile avant le beau.`,
  romanisation: {"目":"me","彼は顔が広い。":"kare wa kao ga hiroi.","彼は顔が広いです。":"kare wa kao ga hiroi desu."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 首になる »", options: ["être viré", "avoir mal au cou", "devenir chef"], reponse: "être viré" },
    { type: "paires", paires: [["猫の手も借りたい", "être débordé"], ["顔が広い", "connaître beaucoup de monde"], ["口が堅い", "savoir garder un secret"], ["腹が立つ", "se mettre en colère"], ["首になる", "être viré"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 手を抜く »", options: ["bâcler", "aider", "se couper la main"], reponse: "bâcler" },
    { type: "ordre", question: "Je suis débordé.", mots: ["猫", "の", "手", "も", "借りたい", "ほど", "忙しい。"], reponses: ["猫 の 手 も 借りたい ほど 忙しい。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 花より団子 »", options: ["l'utile avant le beau", "offrir des fleurs", "un goûter au jardin"], reponse: "l'utile avant le beau" },
    { type: "dictee", audio: "彼は業界で顔が広い。", traduction: "Il connaît tout le monde dans le métier.", reponses: ["彼は業界で顔が広い。"] },
    { type: "trous", question: "甘いものに___がない。", indice: "(adorer)", reponses: ["目 / め"] },
    { type: "ecoute", audio: "彼女は口が堅いから大丈夫。", traduction: "Elle sait garder un secret, pas d'inquiétude.", options: ["彼女は口が堅いから大丈夫。", "彼の態度に腹が立った。", "遅刻ばかりして首になった。"], reponse: "彼女は口が堅いから大丈夫。" },
    { type: "traduction", sens: "fr-en", question: "Il connaît beaucoup de monde.", reponses: ["彼は顔が広い。 / 彼は顔が広いです。"] },
    { type: "ordre", question: "On dit bien que même les singes tombent des arbres.", mots: ["猿", "も", "木", "から", "落ちる", "と", "言う", "でしょう。"], reponses: ["猿 も 木 から 落ちる と 言う でしょう。"] },
    { type: "dictee", audio: "遅刻ばかりして首になった。", traduction: "À force de retards, il s'est fait virer.", reponses: ["遅刻ばかりして首になった。"] },
  ],
});

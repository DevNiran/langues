Cours.lecon("japonais", {
  id: "c1-u04-l01",
  titre: "Expressions en quatre kanji",
  objectifs: ["Comprendre les yojijukugo courants", "Les employer à propos", "Connaître quelques idiomes"],
  vocabulaire: [
    { id: "ja.isseki-nicho", en: "一石二鳥", rom: "isseki nichō", fr: "faire d'une pierre deux coups", exemple: { en: "運動もできて、一石二鳥だ。", rom: "undō mo dekite, isseki nichō da.", fr: "En plus on fait du sport, c'est faire d'une pierre deux coups." } },
    { id: "ja.junin-toiro", en: "十人十色", rom: "jūnin toiro", fr: "à chacun ses goûts", exemple: { en: "好みは十人十色だ。", rom: "konomi wa jūnin toiro da.", fr: "Les goûts, c'est à chacun les siens." } },
    { id: "ja.ichigo-ichie", en: "一期一会", rom: "ichigo ichie", fr: "une rencontre unique", exemple: { en: "一期一会を大切にする。", rom: "ichigo ichie o taisetsu ni suru.", fr: "Je chéris chaque rencontre comme unique." } },
    { id: "ja.jigo-jitoku", en: "自業自得", rom: "jigō jitoku", fr: "on récolte ce qu'on sème", exemple: { en: "それは自業自得だよ。", rom: "sore wa jigō jitoku da yo.", fr: "Tu l'as bien cherché." } },
    { id: "ja.neko-no-te-mo-karitai", en: "猫の手も借りたい", rom: "neko no te mo karitai", fr: "être débordé", note: "« emprunter même la patte du chat ».", exemple: { en: "猫の手も借りたいほど忙しい。", rom: "neko no te mo karitai hodo isogashii.", fr: "Je suis débordé." } },
    { id: "ja.kao-ga-hiroi", en: "顔が広い", rom: "kao ga hiroi", fr: "connaître beaucoup de monde", note: "« avoir le visage large ».", exemple: { en: "彼は顔が広い。", rom: "kare wa kao ga hiroi.", fr: "Il a le bras long." } },
  ],
  grammaire: `## Quatre kanji, une idée
| Expression | Mot à mot | Sens |
|---|---|---|
| *一石二鳥* | une pierre deux oiseaux | d'une pierre deux coups |
| *十人十色* | dix personnes, dix couleurs | à chacun ses goûts |
| *一期一会* | une vie, une rencontre | moment unique (cérémonie du thé) |
| *以心伝心* ishin denshin | de cœur à cœur | se comprendre sans parler |
| *弱肉強食* jakuniku kyōshoku | la chair des faibles nourrit les forts | loi de la jungle |
| *三日坊主* mikka bōzu | moine trois jours | qui abandonne vite |

## Idiomes du corps
| | |
|---|---|
| *目がない* me ga nai | adorer (sans yeux) |
| *口が堅い* kuchi ga katai | savoir garder un secret |
| *腹が立つ* hara ga tatsu | se mettre en colère |
| *首になる* kubi ni naru | être viré |

## Proverbes
- *猿も木から落ちる。* (saru mo ki kara ochiru) — Même les singes tombent des arbres.
- *七転び八起き。* (nanakorobi yaoki) — Tomber sept fois, se relever huit.`,
  romanisation: {"二鳥":"nichō","十色":"toiro","自業自得だよ。":"jigō jitoku da yo","自業自得だ。":"jigō jitoku da","自業自得。":"jigō jitoku","それは自業自得だよ。":"sore wa jigō jitoku da yo"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 三日坊主 »", options: ["qui abandonne vite", "moine célèbre", "long week-end"], reponse: "qui abandonne vite" },
    { type: "paires", paires: [["一石二鳥", "faire d'une pierre deux coups"], ["十人十色", "à chacun ses goûts"], ["一期一会", "une rencontre unique"], ["自業自得", "on récolte ce qu'on sème"], ["猫の手も借りたい", "être débordé"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 首になる »", options: ["être viré", "avoir mal au cou", "devenir chef"], reponse: "être viré" },
    { type: "ordre", question: "En plus on fait du sport, c'est faire d'une pierre deux coups.", mots: ["運動も", "できて、", "一石二鳥だ。"], reponses: ["運動も できて、 一石二鳥だ。"] },
    { type: "trous", question: "一石___", indice: "deux oiseaux", reponses: ["二鳥 / にちょう"] },
    { type: "dictee", audio: "一期一会を大切にする。", traduction: "Je chéris chaque rencontre comme unique.", reponses: ["一期一会を大切にする。"] },
    { type: "trous", question: "好みは十人___だ。", indice: "dix couleurs", reponses: ["十色 / といろ"] },
    { type: "ecoute", audio: "猫の手も借りたいほど忙しい。", traduction: "Je suis débordé.", options: ["猫の手も借りたいほど忙しい。", "彼は顔が広い。", "好みは十人十色だ。"], reponse: "猫の手も借りたいほど忙しい。" },
    { type: "traduction", sens: "fr-en", question: "Tu l'as bien cherché. (en 4 kanji)", reponses: ["自業自得だよ。 / 自業自得だ。 / 自業自得。 / それは自業自得だよ。"] },
    { type: "ordre", question: "Les goûts, c'est à chacun les siens.", mots: ["好みは", "十人十色だ。"], reponses: ["好みは 十人十色だ。"] },
    { type: "dictee", audio: "彼は顔が広い。", traduction: "Il a le bras long.", reponses: ["彼は顔が広い。"] },
  ],
});

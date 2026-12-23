Cours.lecon("japonais", {
  id: "c1-u04-l01",
  titre: "Expressions en quatre kanji",
  objectifs: ["Comprendre les yojijukugo courants", "Les employer à propos", "Les retenir par l'image"],
  vocabulaire: [
    { id: "ja.isseki-nicho", en: "一石二鳥", rom: "isseki nichō", fr: "faire d'une pierre deux coups", exemple: { en: "運動もできて、一石二鳥だ。", rom: "undō mo dekite, isseki nichō da.", fr: "En plus on fait du sport, c'est faire d'une pierre deux coups." } },
    { id: "ja.junin-toiro", en: "十人十色", rom: "jūnin toiro", fr: "à chacun ses goûts", exemple: { en: "好みは十人十色だ。", rom: "konomi wa jūnin toiro da.", fr: "Les goûts, c'est à chacun les siens." } },
    { id: "ja.ichigo-ichie", en: "一期一会", rom: "ichigo ichie", fr: "une rencontre unique", exemple: { en: "一期一会を大切にする。", rom: "ichigo ichie o taisetsu ni suru.", fr: "Je chéris chaque rencontre comme unique." } },
    { id: "ja.jigo-jitoku", en: "自業自得", rom: "jigō jitoku", fr: "on récolte ce qu'on sème", exemple: { en: "それは自業自得だよ。", rom: "sore wa jigō jitoku da yo.", fr: "Tu l'as bien cherché." } },
    { id: "ja.mikka-bozu", en: "三日坊主", rom: "mikka bōzu", fr: "qui abandonne vite", exemple: { en: "日記はいつも三日坊主だ。", rom: "nikki wa itsumo mikka bōzu da.", fr: "Mon journal, je l'abandonne toujours au bout de trois jours." } },
    { id: "ja.ishin-denshin", en: "以心伝心", rom: "ishin denshin", fr: "se comprendre sans parler", exemple: { en: "あの二人は以心伝心だ。", rom: "ano futari wa ishin denshin da.", fr: "Ces deux-là se comprennent sans un mot." } },
  ],
  grammaire: `## Quatre kanji, une idée
| Expression | Mot à mot | Sens |
|---|---|---|
| *一石二鳥* | une pierre deux oiseaux | d'une pierre deux coups |
| *十人十色* | dix personnes, dix couleurs | à chacun ses goûts |
| *一期一会* | une vie, une rencontre | moment unique (cérémonie du thé) |
| *以心伝心* | de cœur à cœur | se comprendre sans parler |
| *弱肉強食* jakuniku kyōshoku | la chair des faibles nourrit les forts | loi de la jungle |
| *三日坊主* | moine trois jours | qui abandonne vite |

## Encore cinq utiles
| | |
|---|---|
| *試行錯誤* shikō sakugo | tâtonner, procéder par essais |
| *一生懸命* isshō kenmei | de toutes ses forces |
| *四苦八苦* shiku hakku | avoir toutes les peines du monde |
| *半信半疑* hanshin hangi | mi-figue, mi-raisin : croire à moitié |
| *臨機応変* rinki ōhen | s'adapter à la situation |

## Dans la phrase
Le plus souvent comme un **nom** avec *だ*, *の* ou *に* : *一生懸命**に**働く* (isshō kenmei ni hataraku) — travailler de toutes ses forces.`,
  romanisation: {"二鳥":"nichō","十色":"toiro","自業自得だよ。":"jigō jitoku da yo.","自業自得だ。":"jigō jitoku da.","自業自得。":"jigō jitoku.","それは自業自得だよ。":"sore wa jigō jitoku da yo."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 三日坊主 »", options: ["qui abandonne vite", "moine célèbre", "long week-end"], reponse: "qui abandonne vite" },
    { type: "paires", paires: [["一石二鳥", "faire d'une pierre deux coups"], ["十人十色", "à chacun ses goûts"], ["一期一会", "une rencontre unique"], ["自業自得", "on récolte ce qu'on sème"], ["三日坊主", "qui abandonne vite"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 半信半疑 »", options: ["croire à moitié", "parler à moitié prix", "se fâcher à moitié"], reponse: "croire à moitié" },
    { type: "ordre", question: "En plus on fait du sport, c'est faire d'une pierre deux coups.", mots: ["運動", "も", "できて、", "一石二鳥", "だ。"], reponses: ["運動 も できて、 一石二鳥 だ。"] },
    { type: "trous", question: "一石___", indice: "deux oiseaux", reponses: ["二鳥 / にちょう"] },
    { type: "dictee", audio: "好みは十人十色だ。", traduction: "Les goûts, c'est à chacun les siens.", reponses: ["好みは十人十色だ。"] },
    { type: "trous", question: "好みは十人___だ。", indice: "dix couleurs", reponses: ["十色 / といろ"] },
    { type: "ecoute", audio: "一期一会を大切にする。", traduction: "Je chéris chaque rencontre comme unique.", options: ["一期一会を大切にする。", "それは自業自得だよ。", "日記はいつも三日坊主だ。"], reponse: "一期一会を大切にする。" },
    { type: "traduction", sens: "fr-en", question: "Tu l'as bien cherché. (en 4 kanji)", reponses: ["自業自得だよ。 / 自業自得だ。 / 自業自得。 / それは自業自得だよ。"] },
    { type: "ordre", question: "Ces deux-là se comprennent sans un mot.", mots: ["あの", "二人", "は", "以心伝心", "だ。"], reponses: ["あの 二人 は 以心伝心 だ。"] },
    { type: "dictee", audio: "日記はいつも三日坊主だ。", traduction: "Mon journal, je l'abandonne toujours au bout de trois jours.", reponses: ["日記はいつも三日坊主だ。"] },
  ],
});

Cours.lecon("japonais", {
  id: "b1-u06-l02",
  titre: "〜と言う, 〜って : rapporter des paroles",
  objectifs: ["Rapporter une affirmation", "Rapporter une question ou un ordre", "Rapporter entre amis"],
  vocabulaire: [
    { id: "ja.to-iu", en: "と言う", rom: "to iu", fr: "dire que", exemple: { en: "彼は来ないと言いました。", rom: "kare wa konai to iimashita.", fr: "Il a dit qu'il ne viendrait pas." } },
    { id: "ja.tte", en: "って", rom: "tte", fr: "(dit) que (familier)", exemple: { en: "今日は忙しいって。", rom: "kyō wa isogashii tte.", fr: "Il dit qu'il est occupé aujourd'hui." } },
    { id: "ja.tsutaeru", en: "伝える", rom: "tsutaeru", fr: "transmettre (un message)", exemple: { en: "田中さんにそう伝えてください。", rom: "Tanaka-san ni sō tsutaete kudasai.", fr: "Dites-le à Tanaka, s'il vous plaît." } },
    { id: "ja.yo-ni-iu", en: "〜ように言う", rom: "yō ni iu", fr: "dire de (faire)", exemple: { en: "医者に休むように言われた。", rom: "isha ni yasumu yō ni iwareta.", fr: "Le médecin m'a dit de me reposer." } },
    { id: "ja.ka-kiku", en: "〜か聞く", rom: "ka kiku", fr: "demander si / où / quand", exemple: { en: "駅はどこか聞きました。", rom: "eki wa doko ka kikimashita.", fr: "J'ai demandé où était la gare." } },
    { id: "ja.dengon", en: "伝言", rom: "dengon", fr: "message (à transmettre)", exemple: { en: "部長から伝言があります。", rom: "buchō kara dengon ga arimasu.", fr: "Il y a un message du chef de service." } },
  ],
  grammaire: `## Direct et indirect
| Direct | Indirect |
|---|---|
| *「行きます」と言いました。* | *行く**と**言いました。* |

À l'intérieur : **forme neutre**, et le temps de départ ne change **pas** : *行く**と**言いました* — il a dit qu'il **irait**.

## Rapporter une question
| Question | Rapportée |
|---|---|
| oui / non | *来る**かどうか**聞いた* (kuru ka dō ka kiita) — demandé **s'il** vient |
| avec mot interrogatif | *いつ来る**か**聞いた* (itsu kuru ka kiita) — demandé **quand** il vient |

## Rapporter un ordre
| | |
|---|---|
| fais | *来る**ように**言いました。* (kuru yō ni) |
| ne fais pas | *来**ないように**言いました。* (konai yō ni) |

## 言いました ou 言っていました ?
Pour transmettre un message, on dit *言っ**ていました*** (itte imashita) : *田中さんは遅れると**言っていました**。* — Tanaka dit qu'il sera en retard.

## Entre amis
*って* remplace *と言っていた* : *来ない**って**。* — Il ne vient pas, qu'il dit.`,
  romanisation: {"と":"to","ように":"yō ni","来るかどうか聞いた":"kuru ka dō ka kiita","来ると聞いた":"kuru to kiita","来るように聞いた":"kuru yō ni kiita","田中さんにそう伝えてください。":"Tanaka-san ni sō tsutaete kudasai.","田中さんに伝えてください。":"Tanaka-san ni tsutaete kudasai."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 忙しいって。 »", options: ["Il dit qu'il est occupé.", "Je suis occupé, laisse-moi.", "Est-il occupé ?"], reponse: "Il dit qu'il est occupé." },
    { type: "paires", paires: [["と言う", "dire que"], ["って", "(dit) que (familier)"], ["伝える", "transmettre (un message)"], ["〜ように言う", "dire de (faire)"], ["〜か聞く", "demander si / où / quand"]] },
    { type: "trous", question: "彼は来ない___言いました。", indice: "que", reponses: ["と"] },
    { type: "ordre", question: "Il a dit qu'il ne viendrait pas.", mots: ["彼", "は", "来ない", "と", "言いました。"], reponses: ["彼 は 来ない と 言いました。"] },
    { type: "trous", question: "医者に休む___言われた。", indice: "(dit de)", reponses: ["ように"] },
    { type: "dictee", audio: "今日は忙しいって。", traduction: "Il dit qu'il est occupé aujourd'hui.", reponses: ["今日は忙しいって。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« demandé s'il vient »", options: ["来るかどうか聞いた", "来ると聞いた", "来るように聞いた"], reponse: "来るかどうか聞いた" },
    { type: "ecoute", audio: "田中さんにそう伝えてください。", traduction: "Dites-le à Tanaka, s'il vous plaît.", options: ["田中さんにそう伝えてください。", "医者に休むように言われた。", "駅はどこか聞きました。"], reponse: "田中さんにそう伝えてください。" },
    { type: "traduction", sens: "fr-en", question: "Dites-le à Tanaka, s'il vous plaît.", reponses: ["田中さんにそう伝えてください。 / 田中さんに伝えてください。"] },
    { type: "ordre", question: "Il y a un message du chef de service.", mots: ["部長", "から", "伝言", "が", "あります。"], reponses: ["部長 から 伝言 が あります。"] },
    { type: "dictee", audio: "駅はどこか聞きました。", traduction: "J'ai demandé où était la gare.", reponses: ["駅はどこか聞きました。"] },
  ],
});

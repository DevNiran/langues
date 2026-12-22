Cours.lecon("japonais", {
  id: "a1-u03-l03",
  titre: "Pays, langues, nationalités",
  objectifs: ["Dire son pays", "Dire sa nationalité", "Dire quelles langues on parle"],
  vocabulaire: [
    { id: "ja.nihon-a1-u03-l03", en: "にほん", rom: "nihon", fr: "le Japon", exemple: { en: "にほんは きれいです。", rom: "nihon wa kirei desu.", fr: "Le Japon est beau." } },
    { id: "ja.furansujin", en: "フランスじん", rom: "furansujin", fr: "Français(e)", exemple: { en: "かれは フランスじんです。", rom: "kare wa furansujin desu.", fr: "Il est français." } },
    { id: "ja.nihongo", en: "にほんご", rom: "nihongo", fr: "langue japonaise", exemple: { en: "にほんごを べんきょうしています。", rom: "nihongo o benkyō shite imasu.", fr: "J'étudie le japonais." } },
    { id: "ja.kuni", en: "くに", rom: "kuni", fr: "pays", exemple: { en: "おくには どちらですか。", rom: "okuni wa dochira desu ka.", fr: "De quel pays êtes-vous ?" } },
    { id: "ja.kara", en: "から", rom: "kara", fr: "de / depuis", exemple: { en: "カナダから きました。", rom: "kanada kara kimashita.", fr: "Je viens du Canada." } },
    { id: "ja.eigo", en: "えいご", rom: "eigo", fr: "anglais (langue)", exemple: { en: "えいごが わかりますか。", rom: "eigo ga wakarimasu ka.", fr: "Comprenez-vous l'anglais ?" } },
  ],
  grammaire: `## Un pays, deux petits mots
| Pays | + じん : habitant | + ご : langue |
|---|---|---|
| *にほん* | *にほんじん* (nihonjin) | *にほんご* (nihongo) |
| *フランス* | *フランスじん* | *フランスご* |
| *ちゅうごく* (Chine) | *ちゅうごくじん* | *ちゅうごくご* |
| *アメリカ* | *アメリカじん* | *えいご* |

## Je viens de…
- *フランス**から** きました。* (furansu kara kimashita)
- *しゅっしんは リヨンです。* (shusshin wa riyon desu) — Je suis originaire de Lyon.

## Je parle un peu
*にほんごが **すこし** わかります。* (nihongo ga sukoshi wakarimasu) — Je comprends un peu le japonais.`,
  romanisation: {"じん":"jin","から":"kara","わたしは フランスじんです。":"watashi wa furansujin desu","フランスじんです。":"furansujin desu","フランスご":"furansugo","フランスじん":"furansujin","フランスから":"furansu kara","にほんご":"nihongo"},
  exercices: [
    { type: "trous", question: "わたしは フランス___です。", indice: "habitant", reponses: ["じん"] },
    { type: "paires", paires: [["にほん", "le Japon"], ["フランスじん", "Français(e)"], ["にほんご", "langue japonaise"], ["くに", "pays"], ["から", "de / depuis"]] },
    { type: "trous", question: "フランス___ きました。", indice: "de", reponses: ["から"] },
    { type: "ordre", question: "Le Japon est beau.", mots: ["にほんは", "きれいです。"], reponses: ["にほんは きれいです。"] },
    { type: "traduction", sens: "fr-en", question: "Je suis français.", reponses: ["わたしは フランスじんです。 / 私はフランス人です / フランスじんです。 / フランス人です"] },
    { type: "dictee", audio: "かれは フランスじんです。", traduction: "Il est français.", reponses: ["かれは フランスじんです。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« la langue française »", options: ["フランスご", "フランスじん", "フランスから"], reponse: "フランスご" },
    { type: "ecoute", audio: "にほんごを べんきょうしています。", traduction: "J'étudie le japonais.", options: ["にほんごを べんきょうしています。", "おくには どちらですか。", "カナダから きました。"], reponse: "にほんごを べんきょうしています。" },
    { type: "traduction", sens: "fr-en", question: "langue japonaise", reponses: ["にほんご / 日本語"] },
    { type: "ordre", question: "Je viens du Canada.", mots: ["カナダから", "きました。"], reponses: ["カナダから きました。"] },
    { type: "dictee", audio: "おくには どちらですか。", traduction: "De quel pays êtes-vous ?", reponses: ["おくには どちらですか。"] },
  ],
});

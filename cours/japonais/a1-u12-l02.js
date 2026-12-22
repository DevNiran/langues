Cours.lecon("japonais", {
  id: "a1-u12-l02",
  titre: "Inviter : 〜ませんか",
  objectifs: ["Proposer une sortie", "Accepter", "Refuser poliment"],
  vocabulaire: [
    { id: "ja.issho-ni", en: "いっしょに", rom: "issho ni", fr: "ensemble", exemple: { en: "いっしょに いきませんか。", rom: "issho ni ikimasen ka.", fr: "On y va ensemble ?" } },
    { id: "ja.ikimasho", en: "いきましょう", rom: "ikimashō", fr: "allons-y", exemple: { en: "じゃあ、 いきましょう。", rom: "jā, ikimashō.", fr: "Bon, allons-y." } },
    { id: "ja.ii-desu-ne", en: "いいですね", rom: "ii desu ne", fr: "bonne idée", exemple: { en: "いいですね、 そう しましょう。", rom: "ii desu ne, sō shimashō.", fr: "Bonne idée, faisons ça." } },
    { id: "ja.zannen", en: "ざんねん", rom: "zannen", fr: "dommage", exemple: { en: "ざんねんですが、 いけません。", rom: "zannen desu ga, ikemasen.", fr: "C'est dommage, mais je ne peux pas venir." } },
    { id: "ja.yotei", en: "よてい", rom: "yotei", fr: "projet / quelque chose de prévu", exemple: { en: "どようびは よていが あります。", rom: "doyōbi wa yotei ga arimasu.", fr: "Samedi, j'ai quelque chose de prévu." } },
    { id: "ja.kondo", en: "こんど", rom: "kondo", fr: "la prochaine fois", exemple: { en: "また こんど おねがいします。", rom: "mata kondo onegai shimasu.", fr: "Une prochaine fois, volontiers." } },
  ],
  grammaire: `## Inviter : verbe + ませんか
Une question **négative**, très polie :
*えいがを み**ませんか**。* (eiga o mimasen ka) — Ça vous dit de voir un film ?

## Proposer : verbe + ましょう
| Forme | Sens |
|---|---|
| *いき**ましょう*** | allons-y |
| *いき**ましょうか*** | on y va ? |

## Accepter, refuser
| Oui | Non, en douceur |
|---|---|
| *いいですね！* (ii desu ne) | *すみません、 ちょっと…* (sumimasen, chotto) |
| *ぜひ！* (zehi) avec plaisir | *その ひは ちょっと…* (sono hi wa chotto) |

On dit rarement *いいえ* : la phrase **inachevée** suffit, l'autre a compris.`,
  romanisation: {"ません":"masen","ましょう":"mashō","いっしょに たべませんか。":"issho ni tabemasen ka","いっしょに たべましょうか。":"issho ni tabemashō ka","ざんねんです。":"zannen desu"},
  exercices: [
    { type: "trous", question: "いっしょに いき___か。(inviter)", indice: "on y va ?", reponses: ["ません"] },
    { type: "paires", paires: [["いっしょに", "ensemble"], ["いきましょう", "allons-y"], ["いいですね", "bonne idée"], ["ざんねん", "dommage"], ["よてい", "projet / quelque chose de prévu"]] },
    { type: "trous", question: "じゃあ、 いき___。", indice: "allons-y", reponses: ["ましょう"] },
    { type: "ordre", question: "Bonne idée, faisons ça.", mots: ["いいですね、", "そう", "しましょう。"], reponses: ["いいですね、 そう しましょう。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« どようびは ちょっと… »", options: ["un refus poli", "un accord", "une question sur l'heure"], reponse: "un refus poli" },
    { type: "dictee", audio: "どようびは よていが あります。", traduction: "Samedi, j'ai quelque chose de prévu.", reponses: ["どようびは よていが あります。"] },
    { type: "traduction", sens: "fr-en", question: "On mange ensemble ?", reponses: ["いっしょに たべませんか。 / 一緒に食べませんか / いっしょに たべましょうか。"] },
    { type: "ecoute", audio: "また こんど おねがいします。", traduction: "Une prochaine fois, volontiers.", options: ["また こんど おねがいします。", "いっしょに いきませんか。", "じゃあ、 いきましょう。"], reponse: "また こんど おねがいします。" },
    { type: "traduction", sens: "en-fr", question: "ざんねんです。", reponses: ["C'est dommage. / Dommage."] },
    { type: "ordre", question: "Bon, allons-y.", mots: ["じゃあ、", "いきましょう。"], reponses: ["じゃあ、 いきましょう。"] },
    { type: "dictee", audio: "いっしょに いきませんか。", traduction: "On y va ensemble ?", reponses: ["いっしょに いきませんか。"] },
  ],
});

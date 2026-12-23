Cours.lecon("japonais", {
  id: "a2-u11-l02",
  titre: "もう, まだ : déjà, pas encore",
  objectifs: ["Dire déjà", "Dire pas encore", "Dire toujours et ne… plus"],
  vocabulaire: [
    { id: "ja.mo-a2-u11-l02", en: "もう", rom: "mō", fr: "déjà", exemple: { en: "もう しゅくだいを しました。", rom: "mō shukudai o shimashita.", fr: "J'ai déjà fait mes devoirs." } },
    { id: "ja.mada", en: "まだ", rom: "mada", fr: "pas encore / encore", exemple: { en: "まだ たべて いません。", rom: "mada tabete imasen.", fr: "Je n'ai pas encore mangé." } },
    { id: "ja.mo-sugu", en: "もう すぐ", rom: "mō sugu", fr: "bientôt", exemple: { en: "もう すぐ はるです。", rom: "mō sugu haru desu.", fr: "C'est bientôt le printemps." } },
    { id: "ja.mo-ichido", en: "もう いちど", rom: "mō ichido", fr: "encore une fois", exemple: { en: "もう いちど いって ください。", rom: "mō ichido itte kudasai.", fr: "Redites-le, s'il vous plaît." } },
    { id: "ja.sakki", en: "さっき", rom: "sakki", fr: "tout à l'heure (passé)", exemple: { en: "さっき でんわが ありました。", rom: "sakki denwa ga arimashita.", fr: "Il y a eu un appel tout à l'heure." } },
    { id: "ja.mada-desu", en: "まだです", rom: "mada desu", fr: "pas encore (réponse)", exemple: { en: "いいえ、 まだです。", rom: "iie, mada desu.", fr: "Non, pas encore." } },
  ],
  grammaire: `## Quatre combinaisons
| | + affirmation | + négation |
|---|---|---|
| *もう* | déjà | ne… **plus** |
| *まだ* | encore, toujours | **pas encore** |

- *もう たべ**ました**。* — J'ai déjà mangé.
- *もう たべ**ません**。* — Je ne mange plus.
- *まだ ねて **います**。* (mada nete imasu) — Il dort encore.
- *まだ たべて **いません**。* — Je n'ai pas encore mangé.

## « Pas encore » se dit au présent
*まだ たべて **いません***, pas *まだ たべませんでした*.

## Répondre
*もう たべましたか。* — *はい、 **もう** たべました。* / *いいえ、 **まだです**。*

## もう + quantité : encore un
*もう **ひとつ*** (mō hitotsu) un de plus ; *もう **すこし*** (mō sukoshi) encore un peu`,
  romanisation: {"もう":"mō","まだ":"mada","もう いちど いって ください。":"mō ichido itte kudasai."},
  exercices: [
    { type: "trous", question: "___ しゅくだいを しました。", indice: "déjà", reponses: ["もう"] },
    { type: "paires", paires: [["もう", "déjà"], ["まだ", "pas encore / encore"], ["もう すぐ", "bientôt"], ["もう いちど", "encore une fois"], ["さっき", "tout à l'heure (passé)"]] },
    { type: "trous", question: "___ たべて いません。", indice: "pas encore", reponses: ["まだ"] },
    { type: "ordre", question: "J'ai déjà fait mes devoirs.", mots: ["もう", "しゅくだいを", "しました。"], reponses: ["もう しゅくだいを しました。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« もう たべません »", options: ["Je ne mange plus.", "Je n'ai pas encore mangé.", "J'ai déjà mangé."], reponse: "Je ne mange plus." },
    { type: "dictee", audio: "まだ たべて いません。", traduction: "Je n'ai pas encore mangé.", reponses: ["まだ たべて いません。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« まだ ねて います »", options: ["Il dort encore.", "Il ne dort plus.", "Il va bientôt dormir."], reponse: "Il dort encore." },
    { type: "ecoute", audio: "もう すぐ はるです。", traduction: "C'est bientôt le printemps.", options: ["もう すぐ はるです。", "もう いちど いって ください。", "さっき でんわが ありました。"], reponse: "もう すぐ はるです。" },
    { type: "traduction", sens: "fr-en", question: "Redites-le, s'il vous plaît.", reponses: ["もう いちど いって ください。 / もう一度言ってください。"] },
    { type: "ordre", question: "Il y a eu un appel tout à l'heure.", mots: ["さっき", "でんわが", "ありました。"], reponses: ["さっき でんわが ありました。"] },
    { type: "dictee", audio: "もう いちど いって ください。", traduction: "Redites-le, s'il vous plaît.", reponses: ["もう いちど いって ください。"] },
  ],
});

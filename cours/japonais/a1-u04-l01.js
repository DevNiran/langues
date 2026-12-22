Cours.lecon("japonais", {
  id: "a1-u04-l01",
  titre: "Kore, sore, are",
  objectifs: ["Montrer un objet", "Employer この, その, あの", "Dire ici et là"],
  vocabulaire: [
    { id: "ja.kore", en: "これ", rom: "kore", fr: "ceci (près de moi)", exemple: { en: "これを ください。", rom: "kore o kudasai.", fr: "Donnez-moi ceci, s'il vous plaît." } },
    { id: "ja.sore", en: "それ", rom: "sore", fr: "cela (près de vous)", exemple: { en: "それは なんですか。", rom: "sore wa nan desu ka.", fr: "Qu'est-ce que c'est (près de vous) ?" } },
    { id: "ja.are", en: "あれ", rom: "are", fr: "cela là-bas", exemple: { en: "あれは ふじさんです。", rom: "are wa Fujisan desu.", fr: "Là-bas, c'est le mont Fuji." } },
    { id: "ja.kono", en: "この", rom: "kono", fr: "ce… -ci", exemple: { en: "この ほんは おもしろいです。", rom: "kono hon wa omoshiroi desu.", fr: "Ce livre est intéressant." } },
    { id: "ja.koko", en: "ここ", rom: "koko", fr: "ici", exemple: { en: "ここは トイレです。", rom: "koko wa toire desu.", fr: "Ici, ce sont les toilettes." } },
    { id: "ja.dore", en: "どれ", rom: "dore", fr: "lequel", exemple: { en: "あなたの かさは どれですか。", rom: "anata no kasa wa dore desu ka.", fr: "Lequel est votre parapluie ?" } },
  ],
  grammaire: `## Ko – so – a – do
| | près de moi | près de toi | loin | ? |
|---|---|---|---|---|
| chose | *これ* kore | *それ* sore | *あれ* are | *どれ* dore |
| + nom | *この* kono | *その* sono | *あの* ano | *どの* dono |
| lieu | *ここ* koko | *そこ* soko | *あそこ* asoko | *どこ* doko |

## これ ou この ?
- *これ* est **seul** : ***これ**は ほんです。*
- *この* est **suivi d'un nom** : ***この** ほんは…*

## Le point de vue s'inverse
*— **それ**は なんですか。 — **これ**は とけいです。* L'objet est près de celui qui répond.`,
  romanisation: {"あれ":"are","これ":"kore","それ":"sore","この":"kono","これを ください。":"kore o kudasai","これ ください。":"kore kudasai","どこ":"doko","どれ":"dore","ここ":"koko"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Objet loin de nous deux :", options: ["あれ", "これ", "それ"], reponse: "あれ" },
    { type: "paires", paires: [["これ", "ceci (près de moi)"], ["それ", "cela (près de vous)"], ["あれ", "cela là-bas"], ["この", "ce… -ci"], ["ここ", "ici"]] },
    { type: "trous", question: "___ ほんは おもしろいです。", indice: "ce…-ci", reponses: ["この"] },
    { type: "ordre", question: "Ce livre est intéressant.", mots: ["この", "ほんは", "おもしろいです。"], reponses: ["この ほんは おもしろいです。"] },
    { type: "trous", question: "___は なんですか。(près de moi)", indice: "ceci", reponses: ["これ"] },
    { type: "dictee", audio: "あなたの かさは どれですか。", traduction: "Lequel est votre parapluie ?", reponses: ["あなたの かさは どれですか。"] },
    { type: "traduction", sens: "fr-en", question: "Donnez-moi ceci, s'il vous plaît.", reponses: ["これを ください。 / これ ください。"] },
    { type: "ecoute", audio: "これを ください。", traduction: "Donnez-moi ceci, s'il vous plaît.", options: ["これを ください。", "それは なんですか。", "あれは ふじさんです。"], reponse: "これを ください。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Où ? »", options: ["どこ", "どれ", "ここ"], reponse: "どこ" },
    { type: "ordre", question: "Là-bas, c'est le mont Fuji.", mots: ["あれは", "ふじさんです。"], reponses: ["あれは ふじさんです。"] },
    { type: "dictee", audio: "それは なんですか。", traduction: "Qu'est-ce que c'est (près de vous) ?", reponses: ["それは なんですか。"] },
  ],
});

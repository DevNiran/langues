Cours.lecon("neerlandais", {
  id: "a1-u09-l01",
  titre: "In het café",
  objectifs: ["Commander au café", "Se débrouiller au restaurant", "Demander l'addition"],
  vocabulaire: [
    { id: "nl.ik-wil-graag", en: "ik wil graag", fr: "je voudrais", exemple: { en: "Ik wil graag een koffie.", fr: "Je voudrais un café." } },
    { id: "nl.mag-ik", en: "mag ik", fr: "puis-je avoir", exemple: { en: "Mag ik de kaart, alstublieft?", fr: "Puis-je avoir la carte, s'il vous plaît ?" } },
    { id: "nl.de-rekening", en: "de rekening", fr: "l'addition", exemple: { en: "De rekening, alstublieft.", fr: "L'addition, s'il vous plaît." } },
    { id: "nl.lekker", en: "lekker", fr: "bon / délicieux", exemple: { en: "De soep is erg lekker.", fr: "La soupe est très bonne." } },
    { id: "nl.het-broodje", en: "het broodje", fr: "le sandwich / le petit pain", exemple: { en: "Een broodje kaas, graag.", fr: "Un sandwich au fromage, s'il vous plaît." } },
    { id: "nl.bestellen", en: "bestellen", fr: "commander", exemple: { en: "Wilt u al bestellen?", fr: "Voulez-vous déjà commander ?" } },
  ],
  grammaire: `## Commander
- *Mag ik een biertje?* — Une bière, s'il vous plaît.
- *Voor mij de soep.*
- *Wat raadt u aan?* — Que conseillez-vous ?

## Sur la carte
| Néerlandais | Français |
|---|---|
| *het voorgerecht* | l'entrée |
| *het hoofdgerecht* | le plat |
| *het nagerecht / toetje* | le dessert |
| *plat water / met bubbels* | eau plate / gazeuse |

## À goûter
*een broodje haring, bitterballen, patat (NL) / frieten (BE), stroopwafel, koffie verkeerd* (café au lait : « café à l'envers »)

## Alsjeblieft, alstublieft
Tu / vous. Sert aussi à dire « **voilà** ». *Eet smakelijk!* — Bon appétit !`,
  exercices: [
    { type: "trous", question: "De ___, alstublieft.", indice: "addition", reponses: ["rekening"] },
    { type: "paires", paires: [["ik wil graag", "je voudrais"], ["mag ik", "puis-je avoir"], ["de rekening", "l'addition"], ["lekker", "bon / délicieux"], ["het broodje", "le sandwich / le petit pain"]] },
    { type: "trous", question: "Ik wil ___ een koffie.", indice: "(poli)", reponses: ["graag"] },
    { type: "ordre", question: "Je voudrais un café.", mots: ["Ik", "wil", "graag", "een", "koffie."], reponses: ["Ik wil graag een koffie."] },
    { type: "traduction", sens: "fr-en", question: "La soupe est très bonne.", reponses: ["De soep is erg lekker. / De soep is heel lekker."] },
    { type: "dictee", audio: "Mag ik de kaart, alstublieft?", traduction: "Puis-je avoir la carte, s'il vous plaît ?", reponses: ["Mag ik de kaart, alstublieft?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Eet smakelijk! »", options: ["Bon appétit !", "Il fait mauvais goût !", "À votre santé !"], reponse: "Bon appétit !" },
    { type: "ecoute", audio: "De rekening, alstublieft.", traduction: "L'addition, s'il vous plaît.", options: ["De rekening, alstublieft.", "De soep is erg lekker.", "Een broodje kaas, graag."], reponse: "De rekening, alstublieft." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« een koffie verkeerd »", options: ["un café au lait", "un café raté", "un café froid"], reponse: "un café au lait" },
    { type: "ordre", question: "Voulez-vous déjà commander ?", mots: ["Wilt", "u", "al", "bestellen?"], reponses: ["Wilt u al bestellen?"] },
    { type: "dictee", audio: "Een broodje kaas, graag.", traduction: "Un sandwich au fromage, s'il vous plaît.", reponses: ["Een broodje kaas, graag."] },
  ],
});

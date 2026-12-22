Cours.lecon("neerlandais", {
  id: "c1-u01-l01",
  titre: "Flamand et néerlandais",
  objectifs: ["Distinguer usages belges et néerlandais", "Reconnaître ge et gij", "Adapter son vocabulaire"],
  vocabulaire: [
    { id: "nl.gij", en: "gij", fr: "tu / vous (Flandre)", exemple: { en: "Zijt gij van Gent?", fr: "Tu es de Gand ?" } },
    { id: "nl.goesting", en: "goesting", fr: "envie (Flandre)", note: "Aux Pays-Bas : zin.", exemple: { en: "Ik heb goesting in frieten.", fr: "J'ai envie de frites." } },
    { id: "nl.de-gsm", en: "de gsm", fr: "le portable (Belgique)", note: "Pays-Bas : mobiel.", exemple: { en: "Waar is mijn gsm?", fr: "Où est mon portable ?" } },
    { id: "nl.plezant", en: "plezant", fr: "amusant (Flandre)", exemple: { en: "Het was een plezante avond.", fr: "C'était une soirée amusante." } },
    { id: "nl.proper", en: "proper", fr: "propre (Flandre)", note: "Pays-Bas : schoon.", exemple: { en: "Zijn uw handen proper?", fr: "Tes mains sont-elles propres ?" } },
    { id: "nl.salut", en: "salut", fr: "salut (Flandre)", exemple: { en: "Salut, tot morgen!", fr: "Salut, à demain !" } },
  ],
  grammaire: `## Une seule langue, deux usages
| Français | Pays-Bas | Flandre |
|---|---|---|
| frites | *patat* | *frieten* |
| portable | *mobiel* | *gsm* |
| confiture | *jam* | *confituur* |
| ce midi | *tussen de middag* | *deze middag* |
| jupe / robe | *rok / jurk* | *rok / kleed* |
| ordinateur portable | *laptop* | *laptop* |

## Ge, gij
En Flandre parlée : *ge zijt* (tu es), *ge hebt*, *hebde gij* (as-tu ?). Le possessif : *uw* — sans valeur de politesse !

## Pièges
- *lopen* : marcher (NL), **courir** (BE)
- *middag* : l'après-midi (NL), **midi** (BE)
- *poepen* : faire caca (NL)… et tout autre chose en Flandre (vulgaire)

## Le ton
Les Néerlandais sont plus directs ; les Flamands adoucissent et vouvoient davantage.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« goesting » aux Pays-Bas", options: ["zin", "gust", "smaak"], reponse: "zin" },
    { type: "paires", paires: [["gij", "tu / vous (Flandre)"], ["goesting", "envie (Flandre)"], ["de gsm", "le portable (Belgique)"], ["plezant", "amusant (Flandre)"], ["proper", "propre (Flandre)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Zijt gij…? » =", options: ["Ben jij…?", "Zijn zij…?", "Is hij…?"], reponse: "Ben jij…?" },
    { type: "ordre", question: "Tu es de Gand ?", mots: ["Zijt", "gij", "van", "Gent?"], reponses: ["Zijt gij van Gent?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« lopen » en Flandre", options: ["courir", "marcher seulement", "nager"], reponse: "courir" },
    { type: "dictee", audio: "Ik heb goesting in frieten.", traduction: "J'ai envie de frites.", reponses: ["Ik heb goesting in frieten."] },
    { type: "trous", question: "aux Pays-Bas « patat », en Flandre « ___ »", indice: "frites", reponses: ["frieten"] },
    { type: "ecoute", audio: "Waar is mijn gsm?", traduction: "Où est mon portable ?", options: ["Waar is mijn gsm?", "Het was een plezante avond.", "Zijn uw handen proper?"], reponse: "Waar is mijn gsm?" },
    { type: "traduction", sens: "fr-en", question: "J'ai envie de frites. (Flandre)", reponses: ["Ik heb goesting in frieten."] },
    { type: "ordre", question: "Salut, à demain !", mots: ["Salut,", "tot", "morgen!"], reponses: ["Salut, tot morgen!"] },
    { type: "dictee", audio: "Zijn uw handen proper?", traduction: "Tes mains sont-elles propres ?", reponses: ["Zijn uw handen proper?"] },
  ],
});

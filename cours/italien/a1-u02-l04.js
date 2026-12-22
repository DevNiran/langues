Cours.lecon("italien", {
  id: "a1-u02-l04",
  titre: "Masculin, féminin, pluriel",
  objectifs: ["Former le pluriel", "Choisir i, gli, le", "Accorder l'adjectif"],
  vocabulaire: [
    { id: "it.i-libri", en: "i libri", fr: "les livres", exemple: { en: "I libri sono nuovi.", fr: "Les livres sont neufs." } },
    { id: "it.gli-amici", en: "gli amici", fr: "les amis", exemple: { en: "Gli amici di Sara sono simpatici.", fr: "Les amis de Sara sont sympathiques." } },
    { id: "it.le-case", en: "le case", fr: "les maisons", exemple: { en: "Le case sono vecchie.", fr: "Les maisons sont vieilles." } },
    { id: "it.rosso", en: "rosso", fr: "rouge", exemple: { en: "Le scarpe rosse sono belle.", fr: "Les chaussures rouges sont belles." } },
    { id: "it.grande", en: "grande", fr: "grand", exemple: { en: "Abbiamo due grandi finestre.", fr: "Nous avons deux grandes fenêtres." } },
    { id: "it.l-uomo", en: "l'uomo", fr: "l'homme", note: "Pluriel irrégulier : uomini.", exemple: { en: "Gli uomini sono stanchi.", fr: "Les hommes sont fatigués." } },
  ],
  grammaire: `## La dernière voyelle change
| Singulier | Pluriel | Exemple |
|---|---|---|
| -o (m.) | -i | *libro → libri* |
| -a (f.) | -e | *casa → case* |
| -e (m. ou f.) | -i | *notte → notti* |
| accent, consonne | rien | *città → città, bar → bar* |

## Les articles pluriels
| Singulier | Pluriel |
|---|---|
| il | *i* |
| lo, l' (m.) | *gli* |
| la, l' (f.) | *le* |

## L'adjectif
- en **-o** : 4 formes — *rosso, rossa, rossi, rosse*
- en **-e** : 2 formes — *grande, grandi*`,
  exercices: [
    { type: "trous", question: "___ amici di Sara", indice: "les", reponses: ["Gli"] },
    { type: "paires", paires: [["i libri", "les livres"], ["gli amici", "les amis"], ["le case", "les maisons"], ["rosso", "rouge"], ["grande", "grand"]] },
    { type: "trous", question: "Due cas___", indice: "terminaison du pluriel", reponses: ["e"] },
    { type: "ordre", question: "Les livres sont neufs.", mots: ["I", "libri", "sono", "nuovi."], reponses: ["I libri sono nuovi."] },
    { type: "traduction", sens: "fr-en", question: "Les livres sont rouges.", reponses: ["I libri sono rossi."] },
    { type: "dictee", audio: "Gli amici di Sara sono simpatici.", traduction: "Les amis de Sara sont sympathiques.", reponses: ["Gli amici di Sara sono simpatici."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "pluriel de « la notte »", options: ["le notti", "le notte", "i notti"], reponse: "le notti" },
    { type: "ecoute", audio: "Le case sono vecchie.", traduction: "Les maisons sont vieilles.", options: ["Le case sono vecchie.", "Le scarpe rosse sono belle.", "Abbiamo due grandi finestre."], reponse: "Le case sono vecchie." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "pluriel de « la città »", options: ["le città", "le citte", "le cittai"], reponse: "le città" },
    { type: "ordre", question: "Les hommes sont fatigués.", mots: ["Gli", "uomini", "sono", "stanchi."], reponses: ["Gli uomini sono stanchi."] },
    { type: "dictee", audio: "Abbiamo due grandi finestre.", traduction: "Nous avons deux grandes fenêtres.", reponses: ["Abbiamo due grandi finestre."] },
  ],
});

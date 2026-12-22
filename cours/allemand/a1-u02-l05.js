Cours.lecon("allemand", {
  id: "a1-u02-l05",
  titre: "L'alphabet et épeler",
  objectifs: ["Dire l'alphabet", "Épeler son nom", "Lire ß et les trémas"],
  vocabulaire: [
    { id: "de.der-buchstabe", en: "der Buchstabe", fr: "la lettre (de l'alphabet)", exemple: { en: "Das ist ein schwieriger Buchstabe.", fr: "C'est une lettre difficile." } },
    { id: "de.buchstabieren", en: "buchstabieren", fr: "épeler", exemple: { en: "Können Sie das buchstabieren?", fr: "Pouvez-vous épeler ça ?" } },
    { id: "de.der-name", en: "der Name", fr: "le nom", exemple: { en: "Mein Name ist Schmidt.", fr: "Mon nom est Schmidt." } },
    { id: "de.wie-schreibt-man", en: "wie schreibt man", fr: "comment écrit-on", exemple: { en: "Wie schreibt man das?", fr: "Comment écrit-on ça ?" } },
    { id: "de.die-stra-e", en: "die Straße", fr: "la rue", exemple: { en: "Die Straße ist lang.", fr: "La rue est longue." } },
    { id: "de.das-wort", en: "das Wort", fr: "le mot", exemple: { en: "Das Wort ist sehr lang.", fr: "Le mot est très long." } },
  ],
  grammaire: `## Les lettres piégeuses
| Lettre | Se dit à peu près |
|---|---|
| E | « é » |
| G | « gué » |
| J | « yott » |
| V | « faou » |
| W | « vé » |
| Y | « upsilone » |
| Z | « tsett » |

## Ä, Ö, Ü, ß
- *ä* ≈ è ; *ö* ≈ eu ; *ü* ≈ u français
- *ß* (Eszett) = **ss** : *Straße, heißen*. Sur un clavier sans ß, écrivez *ss* ; sans tréma : *ae, oe, ue*.

## Un tréma change le mot
*schon* (déjà) / *schön* (beau)`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ß » se prononce", options: ["ss", "b", "z"], reponse: "ss" },
    { type: "paires", paires: [["der Buchstabe", "la lettre (de l'alphabet)"], ["buchstabieren", "épeler"], ["der Name", "le nom"], ["wie schreibt man", "comment écrit-on"], ["die Straße", "la rue"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le V allemand se lit", options: ["f (Vater)", "v (vélo)", "ou"], reponse: "f (Vater)" },
    { type: "ordre", question: "C'est une lettre difficile.", mots: ["Das", "ist", "ein", "schwieriger", "Buchstabe."], reponses: ["Das ist ein schwieriger Buchstabe."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« beau »", options: ["schön", "schon", "schone"], reponse: "schön" },
    { type: "dictee", audio: "Können Sie das buchstabieren?", traduction: "Pouvez-vous épeler ça ?", reponses: ["Können Sie das buchstabieren?"] },
    { type: "traduction", sens: "fr-en", question: "Comment écrit-on ça ?", reponses: ["Wie schreibt man das?"] },
    { type: "ecoute", audio: "Mein Name ist Schmidt.", traduction: "Mon nom est Schmidt.", options: ["Mein Name ist Schmidt.", "Wie schreibt man das?", "Die Straße ist lang."], reponse: "Mein Name ist Schmidt." },
    { type: "trous", question: "Mein ___ ist Schmidt.", indice: "nom", reponses: ["Name"] },
    { type: "ordre", question: "Le mot est très long.", mots: ["Das", "Wort", "ist", "sehr", "lang."], reponses: ["Das Wort ist sehr lang."] },
    { type: "dictee", audio: "Die Straße ist lang.", traduction: "La rue est longue.", reponses: ["Die Straße ist lang."] },
  ],
});

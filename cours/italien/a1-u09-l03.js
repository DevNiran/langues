Cours.lecon("italien", {
  id: "a1-u09-l03",
  titre: "Questo e quello : ce…-ci, ce…-là",
  objectifs: ["Montrer ce qui est près ou loin", "Accorder quello comme l'article", "Employer questo et quello seuls"],
  vocabulaire: [
    { id: "it.questo", en: "questo", fr: "ce / cet (ci), celui-ci", exemple: { en: "Questo caffè è freddo.", fr: "Ce café est froid." } },
    { id: "it.questa", en: "questa", fr: "cette (ci), celle-ci", exemple: { en: "Questa è mia sorella.", fr: "Voici ma sœur." } },
    { id: "it.quel", en: "quel", fr: "ce (là)", exemple: { en: "Quel ragazzo parla tedesco.", fr: "Ce garçon-là parle allemand." } },
    { id: "it.quella", en: "quella", fr: "cette (là), celle-là", exemple: { en: "Vorrei provare quella giacca.", fr: "Je voudrais essayer cette veste-là." } },
    { id: "it.quegli", en: "quegli", fr: "ces (là, masculin)", exemple: { en: "Quegli stivali sono bellissimi.", fr: "Ces bottes-là sont magnifiques." } },
    { id: "it.qui", en: "qui / lì", fr: "ici / là", exemple: { en: "Io sto qui, tu stai lì.", fr: "Moi, je suis ici, toi, tu es là." } },
  ],
  grammaire: `## Près : questo
Quatre formes : *quest**o**, quest**a**, quest**i**, quest**e***. Devant voyelle : *quest'anno*.

## Loin : quello suit l'article
| Article | Quello | Exemple |
|---|---|---|
| il | *quel* | *quel libro* |
| lo | *quello* | *quello zaino* |
| l' | *quell'* | *quell'amico* |
| la | *quella* | *quella casa* |
| i | *quei* | *quei libri* |
| gli | *quegli* | *quegli amici* |
| le | *quelle* | *quelle case* |

## Tout seul : celui-ci, celui-là
Quatre formes seulement : *quello, quella, quelli, quelle*. *Prendo **quello** rosso.* — Je prends le rouge.

## Une chose, sans la nommer
*Che cos'è **questo**?* — Qu'est-ce que c'est ? *Questo non mi piace.* — Ça, ça ne me plaît pas.`,
  exercices: [
    { type: "trous", question: "___ ragazzo parla tedesco. (là-bas)", indice: "ce", reponses: ["Quel"] },
    { type: "paires", paires: [["questo", "ce / cet (ci), celui-ci"], ["questa", "cette (ci), celle-ci"], ["quel", "ce (là)"], ["quella", "cette (là), celle-là"], ["quegli", "ces (là, masculin)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ces livres-là »", options: ["quei libri", "quelli libri", "quegli libri"], reponse: "quei libri" },
    { type: "ordre", question: "Ce café est froid.", mots: ["Questo", "caffè", "è", "freddo."], reponses: ["Questo caffè è freddo."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« cet ami-là »", options: ["quell'amico", "quel amico", "quello amico"], reponse: "quell'amico" },
    { type: "dictee", audio: "Questa è mia sorella.", traduction: "Voici ma sœur.", reponses: ["Questa è mia sorella."] },
    { type: "traduction", sens: "fr-en", question: "Ce café est froid.", reponses: ["Questo caffè è freddo. / Il caffè è freddo."] },
    { type: "ecoute", audio: "Quel ragazzo parla tedesco.", traduction: "Ce garçon-là parle allemand.", options: ["Quel ragazzo parla tedesco.", "Vorrei provare quella giacca.", "Quegli stivali sono bellissimi."], reponse: "Quel ragazzo parla tedesco." },
    { type: "traduction", sens: "fr-en", question: "Je prends le rouge.", reponses: ["Prendo quello rosso. / Io prendo quello rosso."] },
    { type: "ordre", question: "Moi, je suis ici, toi, tu es là.", mots: ["Io", "sto", "qui,", "tu", "stai", "lì."], reponses: ["Io sto qui, tu stai lì."] },
    { type: "dictee", audio: "Quegli stivali sono bellissimi.", traduction: "Ces bottes-là sont magnifiques.", reponses: ["Quegli stivali sono bellissimi."] },
  ],
});

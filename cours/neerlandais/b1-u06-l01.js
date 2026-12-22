Cours.lecon("neerlandais", {
  id: "b1-u06-l01",
  titre: "Donner son avis",
  objectifs: ["Donner son avis", "Exprimer accord et désaccord", "Justifier"],
  vocabulaire: [
    { id: "nl.volgens-mij", en: "volgens mij", fr: "à mon avis", exemple: { en: "Volgens mij heeft hij gelijk.", fr: "À mon avis, il a raison." } },
    { id: "nl.ik-vind-dat", en: "ik vind dat", fr: "je trouve que", exemple: { en: "Ik vind dat het te duur is.", fr: "Je trouve que c'est trop cher." } },
    { id: "nl.het-ermee-eens-zijn", en: "het ermee eens zijn", fr: "être d'accord", exemple: { en: "Ik ben het met je eens.", fr: "Je suis d'accord avec toi." } },
    { id: "nl.het-ligt-eraan", en: "het ligt eraan", fr: "ça dépend", exemple: { en: "Het ligt eraan hoe laat het is.", fr: "Ça dépend de l'heure qu'il est." } },
    { id: "nl.het-nadeel", en: "het nadeel", fr: "l'inconvénient", exemple: { en: "Het nadeel is de prijs.", fr: "L'inconvénient, c'est le prix." } },
    { id: "nl.het-voordeel", en: "het voordeel", fr: "l'avantage", exemple: { en: "Het voordeel van de fiets is duidelijk.", fr: "L'avantage du vélo est clair." } },
  ],
  grammaire: `## Trois « penser »
| Verbe | Emploi | Exemple |
|---|---|---|
| ***vinden*** | opinion, goût | *Ik **vind** het mooi.* |
| ***denken*** | supposition | *Ik **denk** dat hij komt.* |
| ***geloven*** | croyance | *Ik **geloof** je.* |

## D'accord ?
- *Ik ben het **met je** eens.* — avec quelqu'un
- *Ik ben het **ermee** eens.* — avec une idée
- *Ik ben het er **niet** mee eens.*

## Structurer
*ten eerste… ten tweede…* (premièrement, deuxièmement), *aan de ene kant… aan de andere kant* (d'un côté… de l'autre), *bijvoorbeeld*, *kortom* (bref)

## Volgens mij : inversion
*Volgens mij **is** dat waar.*`,
  exercices: [
    { type: "trous", question: "Volgens ___ heeft hij gelijk.", indice: "moi", reponses: ["mij"] },
    { type: "paires", paires: [["volgens mij", "à mon avis"], ["ik vind dat", "je trouve que"], ["het ermee eens zijn", "être d'accord"], ["het ligt eraan", "ça dépend"], ["het nadeel", "l'inconvénient"]] },
    { type: "trous", question: "Ik ben het met je ___.", indice: "d'accord", reponses: ["eens"] },
    { type: "ordre", question: "À mon avis, il a raison.", mots: ["Volgens", "mij", "heeft", "hij", "gelijk."], reponses: ["Volgens mij heeft hij gelijk."] },
    { type: "traduction", sens: "fr-en", question: "Je trouve que c'est trop cher.", reponses: ["Ik vind dat het te duur is. / Ik vind het te duur."] },
    { type: "dictee", audio: "Ik vind dat het te duur is.", traduction: "Je trouve que c'est trop cher.", reponses: ["Ik vind dat het te duur is."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je trouve ce film beau. »", options: ["Ik vind deze film mooi.", "Ik denk deze film mooi.", "Ik geloof deze film mooi."], reponse: "Ik vind deze film mooi." },
    { type: "ecoute", audio: "Ik ben het met je eens.", traduction: "Je suis d'accord avec toi.", options: ["Ik ben het met je eens.", "Het ligt eraan hoe laat het is.", "Het nadeel is de prijs."], reponse: "Ik ben het met je eens." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« kortom »", options: ["bref", "court", "viens vite"], reponse: "bref" },
    { type: "ordre", question: "L'avantage du vélo est clair.", mots: ["Het", "voordeel", "van", "de", "fiets", "is", "duidelijk."], reponses: ["Het voordeel van de fiets is duidelijk."] },
    { type: "dictee", audio: "Het nadeel is de prijs.", traduction: "L'inconvénient, c'est le prix.", reponses: ["Het nadeel is de prijs."] },
  ],
});

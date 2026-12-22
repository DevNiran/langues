Cours.lecon("italien", {
  id: "c2-u04-l01",
  titre: "Les derniers détails",
  objectifs: ["Distinguer voyelles ouvertes et fermées", "Maîtriser le raddoppiamento", "Placer les accents écrits"],
  vocabulaire: [
    { id: "it.la-pesca", en: "la pesca", fr: "la pêche (fruit : è ouvert ; activité : é fermé)", exemple: { en: "Mangio una pesca matura.", fr: "Je mange une pêche mûre." } },
    { id: "it.la-botte", en: "la botte", fr: "le tonneau", note: "Botte, o ouvert = des coups.", exemple: { en: "Il vino sta nella botte.", fr: "Le vin est dans le tonneau." } },
    { id: "it.venti-c2-u04-l01", en: "venti", fr: "vingt (é) / vents (è)", exemple: { en: "Oggi soffiano venti forti.", fr: "Aujourd'hui, des vents forts soufflent." } },
    { id: "it.ancora", en: "ancora", fr: "encore / ancre", note: "Àncora, accent au début = ancre.", exemple: { en: "Ne voglio ancora.", fr: "J'en veux encore." } },
    { id: "it.il-principe", en: "il principe", fr: "le prince", note: "Princìpi = principes.", exemple: { en: "I principi vivono nel castello.", fr: "Les princes vivent dans le château." } },
    { id: "it.la-pronuncia", en: "la pronuncia", fr: "la prononciation", exemple: { en: "La tua pronuncia è ottima.", fr: "Ta prononciation est excellente." } },
  ],
  grammaire: `## Ouvert ou fermé
| Mot | Fermé | Ouvert |
|---|---|---|
| *pesca* | la pêche (activité) | la pêche (fruit) |
| *venti* | vingt | les vents |
| *botte* | tonneau | coups |

La moitié du pays ne fait pas la différence : ne vous angoissez pas.

## Le raddoppiamento sintattico
Après *a, da* (Rome), *è, e, che, già, più, tre, va…*, la consonne suivante se **double** à l'oral (centre et sud) :
- *a Roma* → « arroma »
- *è vero* → « evvero »
- *che bello* → « chebbello »

## L'accent déplace le sens
*àncora* ancre / *ancòra* encore ; *prìncipi* princes / *princìpi* principes ; *càpito* j'arrive / *capìto* compris / *capitò* il arriva

## À l'écrit
Accent seulement sur la **dernière** syllabe : *città, perché, più*. *perché* prend un accent **aigu**, *è, cioè, caffè* un accent **grave**.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« perché » s'écrit avec", options: ["é", "è", "e"], reponse: "é" },
    { type: "paires", paires: [["la pesca", "la pêche (fruit : è ouvert ; activité : é fermé)"], ["la botte", "le tonneau"], ["venti", "vingt (é) / vents (è)"], ["ancora", "encore / ancre"], ["il principe", "le prince"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« chebbello » =", options: ["che bello", "c'è bello", "qui bello"], reponse: "che bello" },
    { type: "ordre", question: "Je mange une pêche mûre.", mots: ["Mangio", "una", "pesca", "matura."], reponses: ["Mangio una pesca matura."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« princìpi »", options: ["principes", "princes", "débuts de mois"], reponse: "principes" },
    { type: "dictee", audio: "Il vino sta nella botte.", traduction: "Le vin est dans le tonneau.", reponses: ["Il vino sta nella botte."] },
    { type: "trous", question: "Il vino sta nella ___.", indice: "tonneau", reponses: ["botte"] },
    { type: "ecoute", audio: "Oggi soffiano venti forti.", traduction: "Aujourd'hui, des vents forts soufflent.", options: ["Oggi soffiano venti forti.", "Ne voglio ancora.", "I principi vivono nel castello."], reponse: "Oggi soffiano venti forti." },
    { type: "traduction", sens: "fr-en", question: "Ta prononciation est excellente.", reponses: ["La tua pronuncia è ottima. / La tua pronuncia è eccellente."] },
    { type: "ordre", question: "Ta prononciation est excellente.", mots: ["La", "tua", "pronuncia", "è", "ottima."], reponses: ["La tua pronuncia è ottima."] },
    { type: "dictee", audio: "I principi vivono nel castello.", traduction: "Les princes vivent dans le château.", reponses: ["I principi vivono nel castello."] },
  ],
});

Cours.lecon("neerlandais", {
  id: "a1-u09-l02",
  titre: "Hoeveel kost het?",
  objectifs: ["Demander un prix", "Faire ses courses", "Payer"],
  vocabulaire: [
    { id: "nl.hoeveel-kost", en: "hoeveel kost", fr: "combien coûte", exemple: { en: "Hoeveel kost dit boek?", fr: "Combien coûte ce livre ?" } },
    { id: "nl.duur", en: "duur", fr: "cher", exemple: { en: "Dat is te duur.", fr: "C'est trop cher." } },
    { id: "nl.goedkoop", en: "goedkoop", fr: "bon marché", exemple: { en: "De markt is goedkoop.", fr: "Le marché est bon marché." } },
    { id: "nl.de-winkel", en: "de winkel", fr: "le magasin", exemple: { en: "De winkel sluit om zes uur.", fr: "Le magasin ferme à six heures." } },
    { id: "nl.pinnen", en: "pinnen", fr: "payer par carte", exemple: { en: "Kan ik hier pinnen?", fr: "Puis-je payer par carte ici ?" } },
    { id: "nl.de-maat", en: "de maat", fr: "la taille", exemple: { en: "Heeft u een grotere maat?", fr: "Avez-vous une taille plus grande ?" } },
  ],
  grammaire: `## Prix
- *Hoeveel kost dat? / Wat kost dat?*
- *Dat is dan 12 euro 50.* → *twaalf euro vijftig, twaalfvijftig*
- *Anders nog iets?* — Et avec ça ? — *Nee, dat was het.* — Non, c'est tout.

## Quantités, sans « de »
*een kilo appels, een fles water, een stuk kaas, twee ons ham* (**un ons** = 100 g)

## Payer
On paie presque partout **par carte** : *Pinnen, graag.* Certains magasins n'acceptent plus les espèces (*contant*).

## Choisir
*Ik neem deze.* — Je prends celui-ci. *Ik kijk even rond.* — Je regarde seulement.`,
  exercices: [
    { type: "trous", question: "___ kost dit?", indice: "combien", reponses: ["Hoeveel"] },
    { type: "paires", paires: [["hoeveel kost", "combien coûte"], ["duur", "cher"], ["goedkoop", "bon marché"], ["de winkel", "le magasin"], ["pinnen", "payer par carte"]] },
    { type: "trous", question: "Een kilo ___ (de appel, pluriel)", indice: "pommes", reponses: ["appels"] },
    { type: "ordre", question: "Combien coûte ce livre ?", mots: ["Hoeveel", "kost", "dit", "boek?"], reponses: ["Hoeveel kost dit boek?"] },
    { type: "traduction", sens: "fr-en", question: "C'est trop cher.", reponses: ["Dat is te duur. / Het is te duur."] },
    { type: "dictee", audio: "Dat is te duur.", traduction: "C'est trop cher.", reponses: ["Dat is te duur."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Pinnen, graag. »", options: ["Par carte, s'il vous plaît.", "Des pommes de pin, merci.", "Une épingle, s'il vous plaît."], reponse: "Par carte, s'il vous plaît." },
    { type: "ecoute", audio: "De markt is goedkoop.", traduction: "Le marché est bon marché.", options: ["De markt is goedkoop.", "De winkel sluit om zes uur.", "Kan ik hier pinnen?"], reponse: "De markt is goedkoop." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« twee ons »", options: ["200 g", "20 g", "2 kg"], reponse: "200 g" },
    { type: "ordre", question: "Avez-vous une taille plus grande ?", mots: ["Heeft", "u", "een", "grotere", "maat?"], reponses: ["Heeft u een grotere maat?"] },
    { type: "dictee", audio: "Kan ik hier pinnen?", traduction: "Puis-je payer par carte ici ?", reponses: ["Kan ik hier pinnen?"] },
  ],
});

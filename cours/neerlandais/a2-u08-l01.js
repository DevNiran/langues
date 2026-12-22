Cours.lecon("neerlandais", {
  id: "a2-u08-l01",
  titre: "In het hotel",
  objectifs: ["Réserver une chambre", "Poser les bonnes questions", "Signaler un problème"],
  vocabulaire: [
    { id: "nl.de-kamer", en: "de kamer", fr: "la chambre / la pièce", exemple: { en: "Heeft u nog een kamer vrij?", fr: "Avez-vous encore une chambre libre ?" } },
    { id: "nl.reserveren", en: "reserveren", fr: "réserver", exemple: { en: "Ik heb een kamer gereserveerd.", fr: "J'ai réservé une chambre." } },
    { id: "nl.de-nacht", en: "de nacht", fr: "la nuit", exemple: { en: "Voor drie nachten, alstublieft.", fr: "Pour trois nuits, s'il vous plaît." } },
    { id: "nl.het-ontbijt", en: "het ontbijt", fr: "le petit-déjeuner", exemple: { en: "Is het ontbijt inbegrepen?", fr: "Le petit-déjeuner est-il compris ?" } },
    { id: "nl.kapot", en: "kapot", fr: "cassé / en panne", exemple: { en: "De verwarming is kapot.", fr: "Le chauffage est en panne." } },
    { id: "nl.de-handdoek", en: "de handdoek", fr: "la serviette", exemple: { en: "Mag ik nog een handdoek?", fr: "Puis-je avoir encore une serviette ?" } },
  ],
  grammaire: `## À la réception
- *Ik heb gereserveerd op naam van Martin.*
- *Hoe laat moet ik uitchecken?*
- *Wat is het wachtwoord van de wifi?* — Quel est le mot de passe du wifi ?

## Les chambres
*de eenpersoonskamer* (simple), *de tweepersoonskamer* (double), *met uitzicht op zee* (vue sur mer)

## Signaler
| Problème | Phrase |
|---|---|
| panne | *De douche doet het niet.* |
| manque | *Er is geen zeep.* (savon) |
| bruit | *Er is te veel lawaai.* |

***Het doet het niet*** = ça ne marche pas : à retenir !

## Étages
*de begane grond* (Belgique : *gelijkvloers*) = RDC ; *de eerste verdieping* = 1ᵉʳ étage`,
  exercices: [
    { type: "trous", question: "Heeft u een kamer ___?", indice: "libre", reponses: ["vrij"] },
    { type: "paires", paires: [["de kamer", "la chambre / la pièce"], ["reserveren", "réserver"], ["de nacht", "la nuit"], ["het ontbijt", "le petit-déjeuner"], ["kapot", "cassé / en panne"]] },
    { type: "trous", question: "De douche ___ het niet.", indice: "marche", reponses: ["doet"] },
    { type: "ordre", question: "Avez-vous encore une chambre libre ?", mots: ["Heeft", "u", "nog", "een", "kamer", "vrij?"], reponses: ["Heeft u nog een kamer vrij?"] },
    { type: "traduction", sens: "fr-en", question: "J'ai réservé une chambre.", reponses: ["Ik heb een kamer gereserveerd."] },
    { type: "dictee", audio: "Ik heb een kamer gereserveerd.", traduction: "J'ai réservé une chambre.", reponses: ["Ik heb een kamer gereserveerd."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« chambre double »", options: ["tweepersoonskamer", "dubbelhuis", "tweekamer"], reponse: "tweepersoonskamer" },
    { type: "ecoute", audio: "Voor drie nachten, alstublieft.", traduction: "Pour trois nuits, s'il vous plaît.", options: ["Voor drie nachten, alstublieft.", "Is het ontbijt inbegrepen?", "De verwarming is kapot."], reponse: "Voor drie nachten, alstublieft." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« le petit-déjeuner »", options: ["het ontbijt", "de lunch", "het toetje"], reponse: "het ontbijt" },
    { type: "ordre", question: "Puis-je avoir encore une serviette ?", mots: ["Mag", "ik", "nog", "een", "handdoek?"], reponses: ["Mag ik nog een handdoek?"] },
    { type: "dictee", audio: "De verwarming is kapot.", traduction: "Le chauffage est en panne.", reponses: ["De verwarming is kapot."] },
  ],
});

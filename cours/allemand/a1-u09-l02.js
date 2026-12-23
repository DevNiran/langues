Cours.lecon("allemand", {
  id: "a1-u09-l02",
  titre: "Was kostet das? : les prix",
  objectifs: ["Demander un prix", "Faire ses courses", "Exprimer une quantité"],
  vocabulaire: [
    { id: "de.was-kostet", en: "was kostet", fr: "combien coûte", exemple: { en: "Was kostet das Brot?", fr: "Combien coûte le pain ?" } },
    { id: "de.teuer", en: "teuer", fr: "cher", exemple: { en: "Das ist zu teuer.", fr: "C'est trop cher." } },
    { id: "de.billig", en: "billig", fr: "bon marché", exemple: { en: "Hier ist Obst billig.", fr: "Ici, les fruits sont bon marché." } },
    { id: "de.der-supermarkt", en: "der Supermarkt", fr: "le supermarché", exemple: { en: "Der Supermarkt ist heute geschlossen.", fr: "Le supermarché est fermé aujourd'hui." } },
    { id: "de.die-kasse", en: "die Kasse", fr: "la caisse", exemple: { en: "Bitte zahlen Sie an der Kasse.", fr: "Veuillez payer à la caisse." } },
    { id: "de.das-stuck", en: "das Stück", fr: "le morceau, la pièce", exemple: { en: "Ein Stück Käse, bitte.", fr: "Un morceau de fromage, s'il vous plaît." } },
  ],
  grammaire: `## Prix
- *Was kost**et** das?* / *Was kost**en** die Äpfel?*
- *3,50 € = drei Euro fünfzig*
- *Das macht zwölf Euro.* — Ça fait douze euros.

## Quantités, sans « de »
| | |
|---|---|
| *ein Kilo Äpfel* | un kilo **de** pommes |
| *eine Flasche Wasser* | une bouteille **d'**eau |
| *200 Gramm Käse* | 200 grammes **de** fromage |
| *ein Stück Kuchen* | une part **de** gâteau |

## Au magasin
- *Kann ich Ihnen helfen?* — Puis-je vous aider ?
- *Ich schaue nur.* — Je regarde seulement.
- *Sonst noch etwas? — Nein, das ist alles.* — Autre chose ? — Non, c'est tout.

## À savoir
Presque tout est fermé le **dimanche**. La bouteille est consignée : *das Pfand*. Beaucoup de petits commerces préfèrent *bar* (espèces) à *mit Karte*.`,
  exercices: [
    { type: "trous", question: "Was ___ die Äpfel?", indice: "coûtent", reponses: ["kosten"] },
    { type: "paires", paires: [["was kostet", "combien coûte"], ["teuer", "cher"], ["billig", "bon marché"], ["der Supermarkt", "le supermarché"], ["die Kasse", "la caisse"]] },
    { type: "trous", question: "Ein Kilo ___ (der Apfel, pluriel)", indice: "pommes", reponses: ["Äpfel"] },
    { type: "ordre", question: "Combien coûte le pain ?", mots: ["Was", "kostet", "das", "Brot?"], reponses: ["Was kostet das Brot?"] },
    { type: "traduction", sens: "fr-en", question: "C'est trop cher.", reponses: ["Das ist zu teuer."] },
    { type: "dictee", audio: "Das ist zu teuer.", traduction: "C'est trop cher.", reponses: ["Das ist zu teuer."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« une bouteille d'eau »", options: ["eine Flasche Wasser", "eine Flasche von Wasser", "ein Wasser Flasche"], reponse: "eine Flasche Wasser" },
    { type: "ecoute", audio: "Hier ist Obst billig.", traduction: "Ici, les fruits sont bon marché.", options: ["Hier ist Obst billig.", "Der Supermarkt ist heute geschlossen.", "Bitte zahlen Sie an der Kasse."], reponse: "Hier ist Obst billig." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Zahlen Sie bar? »", options: ["Vous payez en espèces ?", "Vous payez au bar ?", "Vous payez par carte ?"], reponse: "Vous payez en espèces ?" },
    { type: "ordre", question: "Un morceau de fromage, s'il vous plaît.", mots: ["Ein", "Stück", "Käse,", "bitte."], reponses: ["Ein Stück Käse, bitte."] },
    { type: "dictee", audio: "Bitte zahlen Sie an der Kasse.", traduction: "Veuillez payer à la caisse.", reponses: ["Bitte zahlen Sie an der Kasse."] },
  ],
});

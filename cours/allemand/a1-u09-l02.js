Cours.lecon("allemand", {
  id: "a1-u09-l02",
  titre: "Was kostet das?",
  objectifs: ["Demander un prix", "Faire ses courses", "Exprimer une quantité"],
  vocabulaire: [
    { id: "de.was-kostet", en: "was kostet", fr: "combien coûte", exemple: { en: "Was kostet das Brot?", fr: "Combien coûte le pain ?" } },
    { id: "de.teuer", en: "teuer", fr: "cher", exemple: { en: "Das ist zu teuer.", fr: "C'est trop cher." } },
    { id: "de.billig", en: "billig", fr: "bon marché", exemple: { en: "Hier ist Obst billig.", fr: "Ici, les fruits sont bon marché." } },
    { id: "de.der-supermarkt", en: "der Supermarkt", fr: "le supermarché", exemple: { en: "Der Supermarkt ist heute geschlossen.", fr: "Le supermarché est fermé aujourd'hui." } },
    { id: "de.die-kasse", en: "die Kasse", fr: "la caisse", exemple: { en: "Bitte zahlen Sie an der Kasse.", fr: "Veuillez payer à la caisse." } },
    { id: "de.die-gro-e", en: "die Größe", fr: "la taille", exemple: { en: "Haben Sie das in Größe achtunddreißig?", fr: "Avez-vous ça en taille trente-huit ?" } },
  ],
  grammaire: `## Prix
- *Was kost**et** das?* / *Was kost**en** die Äpfel?*
- *3,50 € = drei Euro fünfzig*
- *Das macht zwölf Euro.* — Ça fait douze euros.

## Quantités, sans « de »
*ein Kilo Äpfel, eine Flasche Wasser, ein Stück Kuchen, 200 Gramm Käse*

## Dieser
| m. | f. | n. | pl. |
|---|---|---|---|
| *dieser* | *diese* | *dieses* | *diese* |

*Ich nehme **diesen** Pullover.*

## À savoir
Les magasins sont fermés le **dimanche**. La bouteille est consignée : *das Pfand*. Beaucoup de petits commerces préfèrent *bar* (espèces) à *mit Karte*.`,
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
    { type: "ordre", question: "Avez-vous ça en taille trente-huit ?", mots: ["Haben", "Sie", "das", "in", "Größe", "achtunddreißig?"], reponses: ["Haben Sie das in Größe achtunddreißig?"] },
    { type: "dictee", audio: "Bitte zahlen Sie an der Kasse.", traduction: "Veuillez payer à la caisse.", reponses: ["Bitte zahlen Sie an der Kasse."] },
  ],
});

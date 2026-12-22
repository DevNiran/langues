Cours.lecon("allemand", {
  id: "a1-u09-l01",
  titre: "Im Restaurant",
  objectifs: ["Commander un repas", "Lire la carte", "Payer"],
  vocabulaire: [
    { id: "de.die-speisekarte", en: "die Speisekarte", fr: "la carte / le menu", exemple: { en: "Die Speisekarte, bitte.", fr: "La carte, s'il vous plaît." } },
    { id: "de.bestellen", en: "bestellen", fr: "commander", exemple: { en: "Wir möchten gern bestellen.", fr: "Nous aimerions commander." } },
    { id: "de.zahlen", en: "zahlen", fr: "payer", exemple: { en: "Wir möchten zahlen, bitte.", fr: "Nous voudrions payer, s'il vous plaît." } },
    { id: "de.das-essen", en: "das Essen", fr: "le repas / la nourriture", exemple: { en: "Das Essen schmeckt sehr gut.", fr: "Le repas est très bon." } },
    { id: "de.lecker", en: "lecker", fr: "délicieux", exemple: { en: "Der Kuchen ist lecker!", fr: "Le gâteau est délicieux !" } },
    { id: "de.das-wasser", en: "das Wasser", fr: "l'eau", exemple: { en: "Ein Wasser ohne Kohlensäure, bitte.", fr: "Une eau plate, s'il vous plaît." } },
  ],
  grammaire: `## Commander
- *Ich nehme die Suppe.* — Je prends la soupe.
- *Für mich ein Schnitzel, bitte.*
- *Was empfehlen Sie?* — Que recommandez-vous ?

## Sur la carte
| Allemand | Français |
|---|---|
| *die Vorspeise* | l'entrée |
| *das Hauptgericht* | le plat principal |
| *der Nachtisch* | le dessert |
| *die Beilage* | l'accompagnement |

**L'eau** est gazeuse par défaut ! Demandez *stilles Wasser*.

## Payer
*Zusammen oder getrennt?* — Ensemble ou séparément ? On annonce le total avec pourboire : *Zwanzig, bitte.* — *Stimmt so.* (gardez la monnaie)

## Bon appétit
*Guten Appetit!* ou *Mahlzeit!*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Zusammen oder getrennt? »", options: ["Une ou plusieurs additions ?", "Avec ou sans glace ?", "Dedans ou dehors ?"], reponse: "Une ou plusieurs additions ?" },
    { type: "paires", paires: [["die Speisekarte", "la carte / le menu"], ["bestellen", "commander"], ["zahlen", "payer"], ["das Essen", "le repas / la nourriture"], ["lecker", "délicieux"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Stimmt so. »", options: ["Gardez la monnaie.", "C'est tout.", "C'est faux."], reponse: "Gardez la monnaie." },
    { type: "ordre", question: "La carte, s'il vous plaît.", mots: ["Die", "Speisekarte,", "bitte."], reponses: ["Die Speisekarte, bitte."] },
    { type: "trous", question: "Das Essen ___ gut.", indice: "a bon goût", reponses: ["schmeckt"] },
    { type: "dictee", audio: "Wir möchten gern bestellen.", traduction: "Nous aimerions commander.", reponses: ["Wir möchten gern bestellen."] },
    { type: "traduction", sens: "fr-en", question: "La carte, s'il vous plaît.", reponses: ["Die Speisekarte, bitte. / Die Karte, bitte."] },
    { type: "ecoute", audio: "Wir möchten zahlen, bitte.", traduction: "Nous voudrions payer, s'il vous plaît.", options: ["Wir möchten zahlen, bitte.", "Das Essen schmeckt sehr gut.", "Der Kuchen ist lecker!"], reponse: "Wir möchten zahlen, bitte." },
    { type: "traduction", sens: "fr-en", question: "Nous voudrions payer.", reponses: ["Wir möchten zahlen. / Wir möchten bezahlen. / Wir möchten bitte zahlen."] },
    { type: "ordre", question: "Une eau plate, s'il vous plaît.", mots: ["Ein", "Wasser", "ohne", "Kohlensäure,", "bitte."], reponses: ["Ein Wasser ohne Kohlensäure, bitte."] },
    { type: "dictee", audio: "Der Kuchen ist lecker!", traduction: "Le gâteau est délicieux !", reponses: ["Der Kuchen ist lecker!"] },
  ],
});

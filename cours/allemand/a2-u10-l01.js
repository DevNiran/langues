Cours.lecon("allemand", {
  id: "a2-u10-l01",
  titre: "Im Hotel",
  objectifs: ["Réserver une chambre", "Poser les bonnes questions", "Signaler un problème"],
  vocabulaire: [
    { id: "de.das-zimmer", en: "das Zimmer", fr: "la chambre / la pièce", exemple: { en: "Haben Sie ein Zimmer frei?", fr: "Avez-vous une chambre libre ?" } },
    { id: "de.die-ubernachtung", en: "die Übernachtung", fr: "la nuitée", exemple: { en: "Zwei Übernachtungen mit Frühstück, bitte.", fr: "Deux nuits avec petit-déjeuner, s'il vous plaît." } },
    { id: "de.reservieren", en: "reservieren", fr: "réserver", exemple: { en: "Ich habe ein Doppelzimmer reserviert.", fr: "J'ai réservé une chambre double." } },
    { id: "de.der-schlussel", en: "der Schlüssel", fr: "la clé", exemple: { en: "Hier ist Ihr Schlüssel.", fr: "Voici votre clé." } },
    { id: "de.kaputt", en: "kaputt", fr: "cassé / en panne", exemple: { en: "Die Heizung ist kaputt.", fr: "Le chauffage est en panne." } },
    { id: "de.das-handtuch", en: "das Handtuch", fr: "la serviette", exemple: { en: "Könnte ich noch ein Handtuch haben?", fr: "Pourrais-je avoir encore une serviette ?" } },
  ],
  grammaire: `## À la réception
- *Ich habe auf den Namen Martin reserviert.* — J'ai réservé au nom de Martin.
- *Ist das Frühstück inbegriffen?* — Le petit-déjeuner est-il compris ?
- *Wann muss ich auschecken?* — À quelle heure dois-je libérer la chambre ?

## Les chambres
*das Einzelzimmer* (simple), *das Doppelzimmer* (double), *mit Bad, mit Blick auf den See* (vue sur le lac)

## Signaler
| Problème | Phrase |
|---|---|
| panne | *Die Dusche funktioniert nicht.* |
| manque | *Es fehlt ein Kissen.* (oreiller) |
| bruit | *Es ist zu laut.* |

## Au rez-de-chaussée
*das Erdgeschoss* = RDC, *der erste Stock* = 1ᵉʳ étage`,
  exercices: [
    { type: "trous", question: "Haben Sie ein Zimmer ___?", indice: "libre", reponses: ["frei"] },
    { type: "paires", paires: [["das Zimmer", "la chambre / la pièce"], ["die Übernachtung", "la nuitée"], ["reservieren", "réserver"], ["der Schlüssel", "la clé"], ["kaputt", "cassé / en panne"]] },
    { type: "trous", question: "Die Dusche ___ nicht.", indice: "marche", reponses: ["funktioniert / geht"] },
    { type: "ordre", question: "Avez-vous une chambre libre ?", mots: ["Haben", "Sie", "ein", "Zimmer", "frei?"], reponses: ["Haben Sie ein Zimmer frei?"] },
    { type: "traduction", sens: "fr-en", question: "J'ai réservé une chambre.", reponses: ["Ich habe ein Zimmer reserviert."] },
    { type: "dictee", audio: "Zwei Übernachtungen mit Frühstück, bitte.", traduction: "Deux nuits avec petit-déjeuner, s'il vous plaît.", reponses: ["Zwei Übernachtungen mit Frühstück, bitte."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« chambre double »", options: ["das Doppelzimmer", "das Zweizimmer", "das Paarzimmer"], reponse: "das Doppelzimmer" },
    { type: "ecoute", audio: "Ich habe ein Doppelzimmer reserviert.", traduction: "J'ai réservé une chambre double.", options: ["Ich habe ein Doppelzimmer reserviert.", "Hier ist Ihr Schlüssel.", "Die Heizung ist kaputt."], reponse: "Ich habe ein Doppelzimmer reserviert." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« C'est trop bruyant. »", options: ["Es ist zu laut.", "Es ist zu leise.", "Es ist zu lauter."], reponse: "Es ist zu laut." },
    { type: "ordre", question: "Pourrais-je avoir encore une serviette ?", mots: ["Könnte", "ich", "noch", "ein", "Handtuch", "haben?"], reponses: ["Könnte ich noch ein Handtuch haben?"] },
    { type: "dictee", audio: "Die Heizung ist kaputt.", traduction: "Le chauffage est en panne.", reponses: ["Die Heizung ist kaputt."] },
  ],
});

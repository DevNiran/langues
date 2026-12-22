Cours.lecon("italien", {
  id: "a2-u07-l01",
  titre: "In albergo",
  objectifs: ["Réserver une chambre", "Poser des questions utiles", "Signaler un problème"],
  vocabulaire: [
    { id: "it.la-camera", en: "la camera", fr: "la chambre", exemple: { en: "Vorrei una camera singola.", fr: "Je voudrais une chambre simple." } },
    { id: "it.la-prenotazione", en: "la prenotazione", fr: "la réservation", exemple: { en: "Ho una prenotazione per stasera.", fr: "J'ai une réservation pour ce soir." } },
    { id: "it.la-chiave", en: "la chiave", fr: "la clé", exemple: { en: "Ecco la chiave della camera.", fr: "Voici la clé de la chambre." } },
    { id: "it.la-colazione", en: "la colazione", fr: "le petit-déjeuner", exemple: { en: "La colazione è inclusa?", fr: "Le petit-déjeuner est inclus ?" } },
    { id: "it.non-funziona", en: "non funziona", fr: "ne marche pas", exemple: { en: "Il riscaldamento non funziona.", fr: "Le chauffage ne marche pas." } },
    { id: "it.l-asciugamano", en: "l'asciugamano", fr: "la serviette (de toilette)", exemple: { en: "Mancano gli asciugamani.", fr: "Il manque les serviettes." } },
  ],
  grammaire: `## À la réception
- *Ho una prenotazione a nome Martin.*
- *Per tre notti.* — Pour trois nuits.
- *A che ora è la colazione?*
- *C'è il wi-fi?*

## Les types de chambre
*singola* (simple), *doppia* (deux lits), *matrimoniale* (grand lit), *con bagno*, *con vista sul mare*

## Se plaindre
| Problème | Phrase |
|---|---|
| panne | *La doccia non funziona.* |
| manque | *Manca il sapone.* / *Mancano le lenzuola.* |
| bruit | *C'è troppo rumore.* |`,
  exercices: [
    { type: "trous", question: "Vorrei una ___ doppia.", indice: "chambre", reponses: ["camera"] },
    { type: "paires", paires: [["la camera", "la chambre"], ["la prenotazione", "la réservation"], ["la chiave", "la clé"], ["la colazione", "le petit-déjeuner"], ["non funziona", "ne marche pas"]] },
    { type: "trous", question: "La doccia non ___.", indice: "marche", reponses: ["funziona"] },
    { type: "ordre", question: "Je voudrais une chambre simple.", mots: ["Vorrei", "una", "camera", "singola."], reponses: ["Vorrei una camera singola."] },
    { type: "traduction", sens: "fr-en", question: "J'ai une réservation.", reponses: ["Ho una prenotazione. / Ho prenotato."] },
    { type: "dictee", audio: "Ho una prenotazione per stasera.", traduction: "J'ai une réservation pour ce soir.", reponses: ["Ho una prenotazione per stasera."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "chambre avec un grand lit :", options: ["matrimoniale", "singola", "doppia separata"], reponse: "matrimoniale" },
    { type: "ecoute", audio: "Ecco la chiave della camera.", traduction: "Voici la clé de la chambre.", options: ["Ecco la chiave della camera.", "La colazione è inclusa?", "Il riscaldamento non funziona."], reponse: "Ecco la chiave della camera." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il manque le savon. »", options: ["Manca il sapone.", "Mancano il sapone.", "Falta il sapone."], reponse: "Manca il sapone." },
    { type: "ordre", question: "Il manque les serviettes.", mots: ["Mancano", "gli", "asciugamani."], reponses: ["Mancano gli asciugamani."] },
    { type: "dictee", audio: "Il riscaldamento non funziona.", traduction: "Le chauffage ne marche pas.", reponses: ["Il riscaldamento non funziona."] },
  ],
});

Cours.lecon("anglais", {
  id: "a2-u09-l01",
  titre: "En voyage",
  objectifs: ["Se débrouiller à la gare et à l'aéroport", "Réserver une chambre", "Signaler un problème"],
  vocabulaire: [
    { id: "en.ticket", en: "ticket", fr: "billet", exemple: { en: "I'd like two tickets to London.", fr: "Je voudrais deux billets pour Londres." } },
    { id: "en.return-ticket", en: "return ticket", fr: "aller-retour", note: "Aux États-Unis : round trip.", exemple: { en: "A return ticket, please, for tomorrow.", fr: "Un aller-retour, s'il vous plaît, pour demain." } },
    { id: "en.platform", en: "platform", fr: "quai", exemple: { en: "Which platform does it leave from?", fr: "De quel quai part-il ?" } },
    { id: "en.flight", en: "flight", fr: "vol", exemple: { en: "My flight is delayed.", fr: "Mon vol est retardé." } },
    { id: "en.delayed", en: "delayed", fr: "retardé", exemple: { en: "The train is delayed again.", fr: "Le train est encore retardé." } },
    { id: "en.book-a-room", en: "book a room", fr: "réserver une chambre", exemple: { en: "I'd like to book a room.", fr: "Je voudrais réserver une chambre." } },
    { id: "en.passport", en: "passport", fr: "passeport", exemple: { en: "Can I see your passport, please?", fr: "Puis-je voir votre passeport, s'il vous plaît ?" } },
    { id: "en.boarding-pass", en: "boarding pass", fr: "carte d'embarquement", exemple: { en: "Here is my boarding pass.", fr: "Voici ma carte d'embarquement." } },
  ],
  grammaire: `## À la gare
- *A single to Oxford, please.* — Un aller simple pour Oxford.
- *What time is the next train?* — À quelle heure est le prochain train ?
- *Do I have to change?* — Y a-t-il un changement ?

## À l'aéroport
| Mot | Sens |
|---|---|
| *check-in* | enregistrement |
| *gate* | porte |
| *hand luggage* | bagage à main |
| *customs* | douane |

## À l'hôtel
- *I have a reservation in the name of Martin.*
- *Is breakfast included?* — Le petit-déjeuner est-il compris ?
- *The shower doesn't work.* — La douche ne marche pas.

## Voyage : trois mots
*trip* (séjour), *journey* (trajet), *travel* (les voyages en général, sans « a »)`,
  exercices: [
    { type: "trous", question: "I'd like to ___ a room.", indice: "réserver", reponses: ["book / reserve"] },
    { type: "paires", paires: [["ticket", "billet"], ["return ticket", "aller-retour"], ["platform", "quai"], ["flight", "vol"], ["delayed", "retardé"]] },
    { type: "trous", question: "My flight is ___.", indice: "retardé", reponses: ["delayed"] },
    { type: "ordre", question: "Je voudrais deux billets pour Londres.", mots: ["I'd", "like", "two", "tickets", "to", "London."], reponses: ["I'd like two tickets to London."] },
    { type: "traduction", sens: "fr-en", question: "Je voudrais un aller-retour pour Londres.", reponses: ["I'd like a return ticket to London. / I'd like a return to London. / I'd like a round trip ticket to London."] },
    { type: "dictee", audio: "A return ticket, please, for tomorrow.", traduction: "Un aller-retour, s'il vous plaît, pour demain.", reponses: ["A return ticket, please, for tomorrow."] },
    { type: "traduction", sens: "fr-en", question: "Le petit-déjeuner est-il compris ?", reponses: ["Is breakfast included?"] },
    { type: "ecoute", audio: "Which platform does it leave from?", traduction: "De quel quai part-il ?", options: ["Which platform does it leave from?", "My flight is delayed.", "The train is delayed again."], reponse: "Which platform does it leave from?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« La douche ne marche pas. »", options: ["The shower doesn't work.", "The shower doesn't walk.", "The shower isn't walking."], reponse: "The shower doesn't work." },
    { type: "ordre", question: "Voici ma carte d'embarquement.", mots: ["Here", "is", "my", "boarding", "pass."], reponses: ["Here is my boarding pass."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le quai d'un train :", options: ["platform", "quay", "gate"], reponse: "platform" },
    { type: "dictee", audio: "Can I see your passport, please?", traduction: "Puis-je voir votre passeport, s'il vous plaît ?", reponses: ["Can I see your passport, please?"] },
    { type: "traduction", sens: "en-fr", question: "What time is the next train?", reponses: ["À quelle heure est le prochain train ? / À quelle heure part le prochain train ? / Le prochain train est à quelle heure ?"] },
  ],
});

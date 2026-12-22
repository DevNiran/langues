Cours.lecon("italien", {
  id: "a1-u10-l02",
  titre: "I trasporti",
  objectifs: ["Prendre les transports", "Acheter un billet", "Dire comment on voyage"],
  vocabulaire: [
    { id: "it.il-treno", en: "il treno", fr: "le train", exemple: { en: "Il treno è in ritardo.", fr: "Le train est en retard." } },
    { id: "it.il-biglietto", en: "il biglietto", fr: "le billet", exemple: { en: "Un biglietto per Napoli, per favore.", fr: "Un billet pour Naples, s'il vous plaît." } },
    { id: "it.la-fermata", en: "la fermata", fr: "l'arrêt", exemple: { en: "Scendo alla prossima fermata.", fr: "Je descends au prochain arrêt." } },
    { id: "it.partire", en: "partire", fr: "partir", exemple: { en: "A che ora parte l'aereo?", fr: "À quelle heure part l'avion ?" } },
    { id: "it.arrivare", en: "arrivare", fr: "arriver", exemple: { en: "Arriviamo alle dieci di sera.", fr: "Nous arrivons à dix heures du soir." } },
    { id: "it.il-binario", en: "il binario", fr: "le quai / la voie", exemple: { en: "Da che binario parte?", fr: "De quel quai part-il ?" } },
  ],
  grammaire: `## In ou a ?
*in treno, in macchina, in aereo, in autobus, in bici* mais ***a** piedi* (à pied)

## À la gare
| Italien | Français |
|---|---|
| *solo andata* | aller simple |
| *andata e ritorno* | aller-retour |
| *la biglietteria* | le guichet |
| *timbrare* | composter |
| *lo sciopero* | la grève |

**N'oubliez pas** de *timbrare* un billet papier de train régional avant de monter !

## Verbes utiles
*salire su* — monter dans ; *scendere da* — descendre de ; *perdere il treno* — rater le train`,
  exercices: [
    { type: "trous", question: "Vado ___ treno.", indice: "en", reponses: ["in"] },
    { type: "paires", paires: [["il treno", "le train"], ["il biglietto", "le billet"], ["la fermata", "l'arrêt"], ["partire", "partir"], ["arrivare", "arriver"]] },
    { type: "trous", question: "Vado ___ piedi.", indice: "à", reponses: ["a"] },
    { type: "ordre", question: "Le train est en retard.", mots: ["Il", "treno", "è", "in", "ritardo."], reponses: ["Il treno è in ritardo."] },
    { type: "traduction", sens: "fr-en", question: "Un aller-retour pour Rome, s'il vous plaît.", reponses: ["Un'andata e ritorno per Roma, per favore. / Un biglietto andata e ritorno per Roma, per favore. / Andata e ritorno per Roma, per favore. / Un biglietto di andata e ritorno per Roma, per favore."] },
    { type: "dictee", audio: "Un biglietto per Napoli, per favore.", traduction: "Un billet pour Naples, s'il vous plaît.", reponses: ["Un biglietto per Napoli, per favore."] },
    { type: "traduction", sens: "fr-en", question: "Le train est en retard.", reponses: ["Il treno è in ritardo."] },
    { type: "ecoute", audio: "Scendo alla prossima fermata.", traduction: "Je descends au prochain arrêt.", options: ["Scendo alla prossima fermata.", "A che ora parte l'aereo?", "Arriviamo alle dieci di sera."], reponse: "Scendo alla prossima fermata." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« salire » veut dire", options: ["monter", "salir", "sortir"], reponse: "monter" },
    { type: "ordre", question: "De quel quai part-il ?", mots: ["Da", "che", "binario", "parte?"], reponses: ["Da che binario parte?"] },
    { type: "dictee", audio: "Arriviamo alle dieci di sera.", traduction: "Nous arrivons à dix heures du soir.", reponses: ["Arriviamo alle dieci di sera."] },
  ],
});

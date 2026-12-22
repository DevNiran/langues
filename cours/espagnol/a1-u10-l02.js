Cours.lecon("espagnol", {
  id: "a1-u10-l02",
  titre: "Les transports",
  objectifs: ["Parler des transports", "Acheter un billet", "Dire comment on se déplace"],
  vocabulaire: [
    { id: "es.el-tren", en: "el tren", fr: "le train", exemple: { en: "El tren sale a las diez.", fr: "Le train part à dix heures." } },
    { id: "es.el-autobus", en: "el autobús", fr: "le bus", exemple: { en: "Voy en autobús.", fr: "J'y vais en bus." } },
    { id: "es.el-billete", en: "el billete", fr: "le billet", note: "Amérique : el boleto.", exemple: { en: "Un billete de ida y vuelta.", fr: "Un billet aller-retour." } },
    { id: "es.la-parada", en: "la parada", fr: "l'arrêt", exemple: { en: "¿Dónde está la parada?", fr: "Où est l'arrêt ?" } },
    { id: "es.salir", en: "salir", fr: "partir / sortir", note: "Faux ami de « salir ».", exemple: { en: "¿A qué hora sale el avión?", fr: "À quelle heure part l'avion ?" } },
    { id: "es.llegar", en: "llegar", fr: "arriver", exemple: { en: "Llegamos a Sevilla mañana.", fr: "Nous arrivons à Séville demain." } },
  ],
  grammaire: `## En ou a ?
*en tren, en coche, en avión, en metro, en bici* mais ***a** pie* (à pied).

## À la gare
| Espagnol | Français |
|---|---|
| *la taquilla* | le guichet |
| *el andén* | le quai |
| *ida* | aller simple |
| *ida y vuelta* | aller-retour |
| *el retraso* | le retard |

## Les verbes
- *coger* / *tomar el metro* — prendre le métro. En Amérique latine, dites toujours **tomar** : *coger* y est vulgaire !
- *subir a* — monter dans ; *bajar de* — descendre de`,
  exercices: [
    { type: "trous", question: "Voy ___ tren.", indice: "en", reponses: ["en"] },
    { type: "paires", paires: [["el tren", "le train"], ["el autobús", "le bus"], ["el billete", "le billet"], ["la parada", "l'arrêt"], ["salir", "partir / sortir"]] },
    { type: "trous", question: "Voy ___ pie.", indice: "à", reponses: ["a"] },
    { type: "ordre", question: "Le train part à dix heures.", mots: ["El", "tren", "sale", "a", "las", "diez."], reponses: ["El tren sale a las diez."] },
    { type: "traduction", sens: "fr-en", question: "Un aller-retour pour Madrid, s'il vous plaît.", reponses: ["Un billete de ida y vuelta a Madrid, por favor. / Ida y vuelta a Madrid, por favor. / Un billete de ida y vuelta para Madrid, por favor."] },
    { type: "dictee", audio: "Voy en autobús.", traduction: "J'y vais en bus.", reponses: ["Voy en autobús."] },
    { type: "traduction", sens: "fr-en", question: "Le train part à dix heures.", reponses: ["El tren sale a las diez."] },
    { type: "ecoute", audio: "Un billete de ida y vuelta.", traduction: "Un billet aller-retour.", options: ["Un billete de ida y vuelta.", "¿Dónde está la parada?", "¿A qué hora sale el avión?"], reponse: "Un billete de ida y vuelta." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Au Mexique, « prendre le bus » :", options: ["tomar el autobús", "coger el autobús", "prender el autobús"], reponse: "tomar el autobús" },
    { type: "ordre", question: "Nous arrivons à Séville demain.", mots: ["Llegamos", "a", "Sevilla", "mañana."], reponses: ["Llegamos a Sevilla mañana."] },
    { type: "dictee", audio: "¿A qué hora sale el avión?", traduction: "À quelle heure part l'avion ?", reponses: ["¿A qué hora sale el avión?"] },
  ],
});

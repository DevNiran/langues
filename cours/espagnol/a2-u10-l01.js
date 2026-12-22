Cours.lecon("espagnol", {
  id: "a2-u10-l01",
  titre: "Les faux amis",
  objectifs: ["Déjouer les pièges les plus courants", "Trouver le bon mot", "Éviter les malentendus gênants"],
  vocabulaire: [
    { id: "es.embarazada", en: "embarazada", fr: "enceinte", note: "« Embarrassé » = avergonzado.", exemple: { en: "Mi hermana está embarazada.", fr: "Ma sœur est enceinte." } },
    { id: "es.largo", en: "largo", fr: "long", note: "« Large » = ancho.", exemple: { en: "Es un viaje muy largo.", fr: "C'est un très long voyage." } },
    { id: "es.subir", en: "subir", fr: "monter", note: "« Subir » = sufrir.", exemple: { en: "Subimos al tercer piso.", fr: "Nous montons au troisième étage." } },
    { id: "es.entender", en: "entender", fr: "comprendre", note: "« Entendre » = oír.", exemple: { en: "No entiendo la pregunta.", fr: "Je ne comprends pas la question." } },
    { id: "es.el-vaso", en: "el vaso", fr: "le verre", note: "« Vase » = jarrón.", exemple: { en: "Un vaso de agua, por favor.", fr: "Un verre d'eau, s'il vous plaît." } },
    { id: "es.el-nombre-propio", en: "el nombre propio", fr: "le nom propre", exemple: { en: "Es un nombre propio.", fr: "C'est un nom propre." } },
  ],
  grammaire: `## Ils trompent tout le monde
| Espagnol | Sens réel | Le mot français se dit |
|---|---|---|
| *embarazada* | enceinte | *avergonzado* |
| *constipado* | enrhumé | *estreñido* |
| *salir* | sortir, partir | *ensuciar* (salir) |
| *largo* | long | *ancho* (large) |
| *subir* | monter | *sufrir* (subir) |
| *entender* | comprendre | *oír* (entendre) |
| *quitar* | enlever | *dejar* (quitter) |
| *gato* | chat | *pastel* (gâteau) |
| *cuadro* | tableau | *marco* (cadre) |
| *criar* | élever | *gritar* (crier) |

## Contester, attendre
*contestar* = répondre ; *atender* = s'occuper de ; attendre = *esperar*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Está embarazada. »", options: ["Elle est enceinte.", "Elle est gênée.", "Elle est embarrassante."], reponse: "Elle est enceinte." },
    { type: "paires", paires: [["embarazada", "enceinte"], ["largo", "long"], ["subir", "monter"], ["entender", "comprendre"], ["el vaso", "le verre"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« long »", options: ["largo", "ancho", "longo"], reponse: "largo" },
    { type: "ordre", question: "Ma sœur est enceinte.", mots: ["Mi", "hermana", "está", "embarazada."], reponses: ["Mi hermana está embarazada."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je n'entends rien. »", options: ["No oigo nada.", "No entiendo nada.", "No escucho a nadie."], reponse: "No oigo nada." },
    { type: "dictee", audio: "Es un viaje muy largo.", traduction: "C'est un très long voyage.", reponses: ["Es un viaje muy largo."] },
    { type: "trous", question: "Un ___ de agua", indice: "verre", reponses: ["vaso"] },
    { type: "ecoute", audio: "Subimos al tercer piso.", traduction: "Nous montons au troisième étage.", options: ["Subimos al tercer piso.", "No entiendo la pregunta.", "Un vaso de agua, por favor."], reponse: "Subimos al tercer piso." },
    { type: "traduction", sens: "fr-en", question: "Le chat monte sur la table.", reponses: ["El gato sube a la mesa. / El gato se sube a la mesa."] },
    { type: "ordre", question: "C'est un nom propre.", mots: ["Es", "un", "nombre", "propio."], reponses: ["Es un nombre propio."] },
    { type: "dictee", audio: "Un vaso de agua, por favor.", traduction: "Un verre d'eau, s'il vous plaît.", reponses: ["Un vaso de agua, por favor."] },
  ],
});

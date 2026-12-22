Cours.lecon("espagnol", {
  id: "a2-u09-l01",
  titre: "À l'hôtel",
  objectifs: ["Réserver une chambre", "Poser des questions pratiques", "Signaler un problème"],
  vocabulaire: [
    { id: "es.la-habitacion", en: "la habitación", fr: "la chambre", exemple: { en: "Quisiera una habitación doble.", fr: "Je voudrais une chambre double." } },
    { id: "es.reservar", en: "reservar", fr: "réserver", exemple: { en: "He reservado por internet.", fr: "J'ai réservé par internet." } },
    { id: "es.la-llave", en: "la llave", fr: "la clé", exemple: { en: "Aquí tiene la llave.", fr: "Voici la clé." } },
    { id: "es.el-desayuno", en: "el desayuno", fr: "le petit-déjeuner", exemple: { en: "¿Está incluido el desayuno?", fr: "Le petit-déjeuner est-il compris ?" } },
    { id: "es.no-funciona", en: "no funciona", fr: "ne marche pas", exemple: { en: "La ducha no funciona.", fr: "La douche ne marche pas." } },
    { id: "es.la-toalla", en: "la toalla", fr: "la serviette", exemple: { en: "Faltan toallas en el baño.", fr: "Il manque des serviettes dans la salle de bains." } },
  ],
  grammaire: `## À la réception
- *Tengo una reserva a nombre de Martin.* — J'ai une réservation au nom de Martin.
- *Para tres noches.* — Pour trois nuits.
- *¿A qué hora hay que dejar la habitación?* — À quelle heure faut-il libérer la chambre ?

## Se plaindre poliment
| Problème | Phrase |
|---|---|
| panne | *El aire acondicionado no funciona.* |
| manque | *Faltan toallas.* |
| bruit | *Hay mucho ruido.* |

## Faltar comme gustar
***Falta** una almohada.* — Il manque un oreiller. ***Faltan** dos sillas.*`,
  exercices: [
    { type: "trous", question: "___ una reserva a nombre de Díaz.", indice: "j'ai", reponses: ["Tengo"] },
    { type: "paires", paires: [["la habitación", "la chambre"], ["reservar", "réserver"], ["la llave", "la clé"], ["el desayuno", "le petit-déjeuner"], ["no funciona", "ne marche pas"]] },
    { type: "trous", question: "La ducha no ___.", indice: "marche", reponses: ["funciona"] },
    { type: "ordre", question: "Je voudrais une chambre double.", mots: ["Quisiera", "una", "habitación", "doble."], reponses: ["Quisiera una habitación doble."] },
    { type: "traduction", sens: "fr-en", question: "Je voudrais une chambre pour deux nuits.", reponses: ["Quisiera una habitación para dos noches. / Quiero una habitación para dos noches. / Querría una habitación para dos noches."] },
    { type: "dictee", audio: "He reservado por internet.", traduction: "J'ai réservé par internet.", reponses: ["He reservado por internet."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il manque des serviettes. »", options: ["Faltan toallas.", "Falta toallas.", "Mancan toallas."], reponse: "Faltan toallas." },
    { type: "ecoute", audio: "Aquí tiene la llave.", traduction: "Voici la clé.", options: ["Aquí tiene la llave.", "¿Está incluido el desayuno?", "La ducha no funciona."], reponse: "Aquí tiene la llave." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« une chambre double »", options: ["una habitación doble", "una cámara doble", "una sala doble"], reponse: "una habitación doble" },
    { type: "ordre", question: "Il manque des serviettes dans la salle de bains.", mots: ["Faltan", "toallas", "en", "el", "baño."], reponses: ["Faltan toallas en el baño."] },
    { type: "dictee", audio: "La ducha no funciona.", traduction: "La douche ne marche pas.", reponses: ["La ducha no funciona."] },
  ],
});

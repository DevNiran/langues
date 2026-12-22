Cours.lecon("espagnol", {
  id: "a1-u06-l04",
  titre: "Quiero, puedo, pido : les diphtongues",
  objectifs: ["Repérer les verbes à diphtongue", "Les conjuguer", "Exprimer vouloir et pouvoir"],
  vocabulaire: [
    { id: "es.querer", en: "querer", fr: "vouloir / aimer (qqn)", exemple: { en: "Quiero aprender a bailar.", fr: "Je veux apprendre à danser." } },
    { id: "es.poder", en: "poder", fr: "pouvoir", exemple: { en: "¿Puedes venir mañana?", fr: "Peux-tu venir demain ?" } },
    { id: "es.pedir", en: "pedir", fr: "demander (qqch) / commander", exemple: { en: "Pido una ensalada.", fr: "Je commande une salade." } },
    { id: "es.dormir", en: "dormir", fr: "dormir", exemple: { en: "Duermo ocho horas.", fr: "Je dors huit heures." } },
    { id: "es.pensar", en: "pensar", fr: "penser", note: "Penser à = pensar en.", exemple: { en: "Pienso en ti cada día.", fr: "Je pense à toi chaque jour." } },
    { id: "es.volver", en: "volver", fr: "revenir / rentrer", exemple: { en: "Vuelvo a casa tarde.", fr: "Je rentre tard à la maison." } },
  ],
  grammaire: `## La voyelle change sous l'accent
| | e → ie | o → ue | e → i |
|---|---|---|---|
| yo | *quiero* | *puedo* | *pido* |
| tú | *quieres* | *puedes* | *pides* |
| él, ella | *quiere* | *puede* | *pide* |
| nosotros | *queremos* | *podemos* | *pedimos* |
| vosotros | *queréis* | *podéis* | *pedís* |
| ellos | *quieren* | *pueden* | *piden* |

Rien ne change avec **nosotros** et **vosotros** : on parle des verbes « en botte ».

## Pedir ou preguntar ?
- *pedir* : demander **pour obtenir** — *pido un café*
- *preguntar* : **poser une question**`,
  exercices: [
    { type: "trous", question: "Yo ___ (querer) un café.", indice: "veux", reponses: ["quiero"] },
    { type: "paires", paires: [["querer", "vouloir / aimer (qqn)"], ["poder", "pouvoir"], ["pedir", "demander (qqch) / commander"], ["dormir", "dormir"], ["pensar", "penser"]] },
    { type: "trous", question: "¿Tú ___ (poder) ayudarme?", indice: "peux", reponses: ["puedes"] },
    { type: "ordre", question: "Je veux apprendre à danser.", mots: ["Quiero", "aprender", "a", "bailar."], reponses: ["Quiero aprender a bailar."] },
    { type: "trous", question: "Nosotros ___ (dormir) bien.", indice: "dormons", reponses: ["dormimos"] },
    { type: "dictee", audio: "¿Puedes venir mañana?", traduction: "Peux-tu venir demain ?", reponses: ["¿Puedes venir mañana?"] },
    { type: "traduction", sens: "fr-en", question: "Je rentre tard.", reponses: ["Vuelvo tarde. / Vuelvo a casa tarde."] },
    { type: "ecoute", audio: "Pido una ensalada.", traduction: "Je commande une salade.", options: ["Pido una ensalada.", "Duermo ocho horas.", "Pienso en ti cada día."], reponse: "Pido una ensalada." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je commande une salade. »", options: ["Pido una ensalada.", "Pregunto una ensalada.", "Pide una ensalada."], reponse: "Pido una ensalada." },
    { type: "ordre", question: "Je rentre tard à la maison.", mots: ["Vuelvo", "a", "casa", "tarde."], reponses: ["Vuelvo a casa tarde."] },
    { type: "dictee", audio: "Pienso en ti cada día.", traduction: "Je pense à toi chaque jour.", reponses: ["Pienso en ti cada día."] },
  ],
});

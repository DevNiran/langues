Cours.lecon("italien", {
  id: "a1-u10-l01",
  titre: "Dov'è…?",
  objectifs: ["Demander son chemin", "Comprendre les indications", "Situer un lieu"],
  vocabulaire: [
    { id: "it.dov-e", en: "dov'è", fr: "où est", exemple: { en: "Scusi, dov'è la stazione?", fr: "Pardon, où est la gare ?" } },
    { id: "it.a-destra", en: "a destra", fr: "à droite", exemple: { en: "Giri a destra al semaforo.", fr: "Tournez à droite au feu." } },
    { id: "it.a-sinistra", en: "a sinistra", fr: "à gauche", exemple: { en: "Il bagno è a sinistra.", fr: "Les toilettes sont à gauche." } },
    { id: "it.dritto", en: "dritto", fr: "tout droit", exemple: { en: "Vada sempre dritto.", fr: "Allez toujours tout droit." } },
    { id: "it.vicino-a", en: "vicino a", fr: "près de", exemple: { en: "L'albergo è vicino al mare.", fr: "L'hôtel est près de la mer." } },
    { id: "it.lontano", en: "lontano", fr: "loin", exemple: { en: "È lontano da qui?", fr: "C'est loin d'ici ?" } },
  ],
  grammaire: `## Demander
- *Scusi, dov'è il museo?* (vous) / *Scusa…* (tu)
- *Come arrivo in centro?* — Comment je vais au centre ?
- *C'è un bancomat qui vicino?*

## Indiquer
| Tu | Lei | Sens |
|---|---|---|
| *gira* | *giri* | tourne(z) |
| *va'* | *vada* | va, allez |
| *prendi* | *prenda* | prends, prenez |
| *attraversa* | *attraversi* | traverse(z) |

## Situer
*davanti a* (devant), *dietro* (derrière), *accanto a* (à côté de), *di fronte a* (en face de), *tra / fra* (entre), *in fondo a* (au bout de)`,
  exercices: [
    { type: "trous", question: "Scusi, ___ la stazione?", indice: "où est", reponses: ["dov'è"] },
    { type: "paires", paires: [["dov'è", "où est"], ["a destra", "à droite"], ["a sinistra", "à gauche"], ["dritto", "tout droit"], ["vicino a", "près de"]] },
    { type: "trous", question: "L'albergo è vicino ___ mare.", indice: "à la (al)", reponses: ["al"] },
    { type: "ordre", question: "Pardon, où est la gare ?", mots: ["Scusi,", "dov'è", "la", "stazione?"], reponses: ["Scusi, dov'è la stazione?"] },
    { type: "traduction", sens: "fr-en", question: "Tournez à gauche.", reponses: ["Giri a sinistra. / Gira a sinistra."] },
    { type: "dictee", audio: "Giri a destra al semaforo.", traduction: "Tournez à droite au feu.", reponses: ["Giri a destra al semaforo."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« en face de »", options: ["di fronte a", "dietro", "accanto a"], reponse: "di fronte a" },
    { type: "ecoute", audio: "Il bagno è a sinistra.", traduction: "Les toilettes sont à gauche.", options: ["Il bagno è a sinistra.", "Vada sempre dritto.", "L'albergo è vicino al mare."], reponse: "Il bagno è a sinistra." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« C'est loin ? »", options: ["È lontano?", "È lunga?", "C'è lontano?"], reponse: "È lontano?" },
    { type: "ordre", question: "C'est loin d'ici ?", mots: ["È", "lontano", "da", "qui?"], reponses: ["È lontano da qui?"] },
    { type: "dictee", audio: "L'albergo è vicino al mare.", traduction: "L'hôtel est près de la mer.", reponses: ["L'albergo è vicino al mare."] },
  ],
});

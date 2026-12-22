Cours.lecon("allemand", {
  id: "a2-u09-l01",
  titre: "Ich werde…",
  objectifs: ["Parler de l'avenir", "Employer werden", "Exprimer une supposition"],
  vocabulaire: [
    { id: "de.ich-werde", en: "ich werde", fr: "je vais (+ verbe)", exemple: { en: "Ich werde dich anrufen.", fr: "Je t'appellerai." } },
    { id: "de.nachste-woche", en: "nächste Woche", fr: "la semaine prochaine", exemple: { en: "Nächste Woche fliege ich nach Rom.", fr: "La semaine prochaine, je prends l'avion pour Rome." } },
    { id: "de.bald", en: "bald", fr: "bientôt", exemple: { en: "Bald wird es Winter.", fr: "Ce sera bientôt l'hiver." } },
    { id: "de.wahrscheinlich", en: "wahrscheinlich", fr: "probablement", exemple: { en: "Er wird wahrscheinlich später kommen.", fr: "Il viendra probablement plus tard." } },
    { id: "de.versprechen", en: "versprechen", fr: "promettre", exemple: { en: "Ich verspreche es dir.", fr: "Je te le promets." } },
    { id: "de.werden", en: "werden", fr: "devenir", exemple: { en: "Mein Sohn will Koch werden.", fr: "Mon fils veut devenir cuisinier." } },
  ],
  grammaire: `## Le plus simple : le présent
Avec un mot de temps, le présent suffit : *Morgen **fahre** ich nach Köln.*

## Werden + infinitif à la fin
| | |
|---|---|
| ich | *werde* |
| du | *wirst* |
| er, sie, es | *wird* |
| wir | *werden* |
| ihr | *werdet* |
| sie, Sie | *werden* |

Pour une promesse, une prévision, une intention : *Es **wird** morgen **regnen**.*

## Une supposition
*Er **wird** wohl krank **sein**.* — Il doit être malade.

## Werden seul = devenir
*Ich werde müde.* — Je commence à être fatigué. *Es wird dunkel.* — La nuit tombe.`,
  exercices: [
    { type: "trous", question: "Ich ___ dich anrufen.", indice: "vais", reponses: ["werde"] },
    { type: "paires", paires: [["ich werde", "je vais (+ verbe)"], ["nächste Woche", "la semaine prochaine"], ["bald", "bientôt"], ["wahrscheinlich", "probablement"], ["versprechen", "promettre"]] },
    { type: "trous", question: "Es ___ morgen regnen.", indice: "va", reponses: ["wird"] },
    { type: "ordre", question: "Je t'appellerai.", mots: ["Ich", "werde", "dich", "anrufen."], reponses: ["Ich werde dich anrufen."] },
    { type: "traduction", sens: "fr-en", question: "Demain, je vais à Cologne.", reponses: ["Morgen fahre ich nach Köln. / Ich fahre morgen nach Köln. / Morgen werde ich nach Köln fahren."] },
    { type: "dictee", audio: "Nächste Woche fliege ich nach Rom.", traduction: "La semaine prochaine, je prends l'avion pour Rome.", reponses: ["Nächste Woche fliege ich nach Rom."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il veut devenir médecin. »", options: ["Er will Arzt werden.", "Er will Arzt bekommen.", "Er will Arzt sein werden."], reponse: "Er will Arzt werden." },
    { type: "ecoute", audio: "Bald wird es Winter.", traduction: "Ce sera bientôt l'hiver.", options: ["Bald wird es Winter.", "Er wird wahrscheinlich später kommen.", "Ich verspreche es dir."], reponse: "Bald wird es Winter." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Er wird wohl krank sein. »", options: ["Il doit être malade.", "Il était malade.", "Il est bien malade."], reponse: "Il doit être malade." },
    { type: "ordre", question: "Mon fils veut devenir cuisinier.", mots: ["Mein", "Sohn", "will", "Koch", "werden."], reponses: ["Mein Sohn will Koch werden."] },
    { type: "dictee", audio: "Ich verspreche es dir.", traduction: "Je te le promets.", reponses: ["Ich verspreche es dir."] },
  ],
});

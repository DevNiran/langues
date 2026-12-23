Cours.lecon("italien", {
  id: "b2-u01-l02",
  titre: "Avrei voluto : le conditionnel passé",
  objectifs: ["Former le conditionnel passé", "Exprimer un regret", "Faire un reproche"],
  vocabulaire: [
    { id: "it.avrei-voluto", en: "avrei voluto", fr: "j'aurais voulu", exemple: { en: "Avrei voluto vederti.", fr: "J'aurais voulu te voir." } },
    { id: "it.sarei-andato", en: "sarei andato", fr: "je serais allé", exemple: { en: "Sarei andato volentieri.", fr: "J'y serais allé volontiers." } },
    { id: "it.avresti-dovuto", en: "avresti dovuto", fr: "tu aurais dû", exemple: { en: "Avresti dovuto chiamarmi.", fr: "Tu aurais dû m'appeler." } },
    { id: "it.avrei-potuto", en: "avrei potuto", fr: "j'aurais pu", exemple: { en: "Avrei potuto aiutarti.", fr: "J'aurais pu t'aider." } },
    { id: "it.mi-sarebbe-piaciuto", en: "mi sarebbe piaciuto", fr: "ça m'aurait plu / j'aurais aimé", exemple: { en: "Mi sarebbe piaciuto restare.", fr: "J'aurais aimé rester." } },
    { id: "it.peccato", en: "peccato", fr: "dommage", exemple: { en: "Peccato, sarebbe stato bello.", fr: "Dommage, ça aurait été bien." } },
  ],
  grammaire: `## Conditionnel de avere ou essere + participe
| Avec avere | Avec essere |
|---|---|
| *avrei mangiato* | *sarei andato, -a* |
| *avresti mangiato* | *saresti andato, -a* |
| *avrebbe mangiato* | *sarebbe andato, -a* |
| *avremmo mangiato* | *saremmo andati, -e* |
| *avreste mangiato* | *sareste andati, -e* |
| *avrebbero mangiato* | *sarebbero andati, -e* |

## Trois emplois
| Emploi | Exemple |
|---|---|
| regret | ***Avrei voluto** studiare musica.* |
| reproche, conseil trop tardif | ***Avresti dovuto** dirmelo.* |
| futur vu du passé | *Ha detto che **sarebbe venuto**.* |

## Avec dovere et potere
L'auxiliaire suit souvent l'infinitif : ***Sarei** dovuto **andare**.* — J'aurais dû y aller. ***Avrei** dovuto **dirlo**.*`,
  exercices: [
    { type: "trous", question: "___ voluto vederti.", indice: "j'aurais", reponses: ["Avrei"] },
    { type: "paires", paires: [["avrei voluto", "j'aurais voulu"], ["sarei andato", "je serais allé"], ["avresti dovuto", "tu aurais dû"], ["avrei potuto", "j'aurais pu"], ["mi sarebbe piaciuto", "ça m'aurait plu / j'aurais aimé"]] },
    { type: "trous", question: "Anna ___ andata volentieri.", indice: "serait", reponses: ["sarebbe"] },
    { type: "ordre", question: "J'aurais voulu te voir.", mots: ["Avrei", "voluto", "vederti."], reponses: ["Avrei voluto vederti."] },
    { type: "traduction", sens: "fr-en", question: "Tu aurais dû m'appeler.", reponses: ["Avresti dovuto chiamarmi. / Mi avresti dovuto chiamare. / Avresti dovuto telefonarmi."] },
    { type: "dictee", audio: "Sarei andato volentieri.", traduction: "J'y serais allé volontiers.", reponses: ["Sarei andato volentieri."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'aurais aimé rester. »", options: ["Mi sarebbe piaciuto restare.", "Mi avrebbe piaciuto restare.", "Mi piacerebbe restato."], reponse: "Mi sarebbe piaciuto restare." },
    { type: "ecoute", audio: "Avresti dovuto chiamarmi.", traduction: "Tu aurais dû m'appeler.", options: ["Avresti dovuto chiamarmi.", "Avrei potuto aiutarti.", "Mi sarebbe piaciuto restare."], reponse: "Avresti dovuto chiamarmi." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il a dit qu'il viendrait. »", options: ["Ha detto che sarebbe venuto.", "Ha detto che verrà venuto.", "Ha detto che fosse venuto."], reponse: "Ha detto che sarebbe venuto." },
    { type: "ordre", question: "Dommage, ça aurait été bien.", mots: ["Peccato,", "sarebbe", "stato", "bello."], reponses: ["Peccato, sarebbe stato bello."] },
    { type: "dictee", audio: "Mi sarebbe piaciuto restare.", traduction: "J'aurais aimé rester.", reponses: ["Mi sarebbe piaciuto restare."] },
  ],
});

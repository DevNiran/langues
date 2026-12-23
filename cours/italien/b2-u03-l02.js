Cours.lecon("italien", {
  id: "b2-u03-l02",
  titre: "Avrò finito : le futur antérieur",
  objectifs: ["Former le futur antérieur", "Dire ce qui sera fait avant", "Faire une supposition sur le passé"],
  vocabulaire: [
    { id: "it.avro-finito", en: "avrò finito", fr: "j'aurai fini", exemple: { en: "Alle otto avrò finito.", fr: "À huit heures, j'aurai fini." } },
    { id: "it.dopo-che", en: "dopo che", fr: "après que", exemple: { en: "Dopo che avrò mangiato, uscirò.", fr: "Après avoir mangé, je sortirai." } },
    { id: "it.appena", en: "appena", fr: "dès que", exemple: { en: "Ti chiamo appena sarò arrivato.", fr: "Je t'appelle dès que je serai arrivé." } },
    { id: "it.sara-successo", en: "sarà successo", fr: "il a dû arriver", exemple: { en: "Che cosa sarà successo?", fr: "Que s'est-il donc passé ?" } },
    { id: "it.avra-dimenticato", en: "avrà dimenticato", fr: "il a dû oublier", exemple: { en: "Avrà dimenticato l'appuntamento.", fr: "Il a dû oublier le rendez-vous." } },
    { id: "it.entro", en: "entro", fr: "d'ici / avant (délai)", exemple: { en: "Entro lunedì avremo deciso.", fr: "D'ici lundi, nous aurons décidé." } },
  ],
  grammaire: `## Futur de avere ou essere + participe
| Avec avere | Avec essere |
|---|---|
| *avrò finito* | *sarò partito, -a* |
| *avrai finito* | *sarai partito, -a* |
| *avrà finito* | *sarà partito, -a* |
| *avremo finito* | *saremo partiti, -e* |
| *avrete finito* | *sarete partiti, -e* |
| *avranno finito* | *saranno partiti, -e* |

## Le premier des deux futurs
*Quando **avrò finito**, ti **chiamerò**.* — Quand j'aurai fini, je t'appellerai. À l'oral, on se contente souvent de : *Quando **ho finito**, ti chiamo.*

## Supposer
| Présent | Passé |
|---|---|
| ***Sarà** stanco.* Il doit être fatigué. | ***Sarà stato** stanco.* Il devait être fatigué. |
| ***Avrà** trent'anni.* | ***Avrà perso** il treno.* Il a dû rater le train. |`,
  exercices: [
    { type: "trous", question: "Alle otto io ___ finito.", indice: "aurai", reponses: ["avrò"] },
    { type: "paires", paires: [["avrò finito", "j'aurai fini"], ["dopo che", "après que"], ["appena", "dès que"], ["sarà successo", "il a dû arriver"], ["avrà dimenticato", "il a dû oublier"]] },
    { type: "trous", question: "Quando loro ___ partiti, riposeremo.", indice: "seront", reponses: ["saranno"] },
    { type: "ordre", question: "À huit heures, j'aurai fini.", mots: ["Alle", "otto", "avrò", "finito."], reponses: ["Alle otto avrò finito."] },
    { type: "traduction", sens: "fr-en", question: "À huit heures, j'aurai fini.", reponses: ["Alle otto avrò finito."] },
    { type: "dictee", audio: "Dopo che avrò mangiato, uscirò.", traduction: "Après avoir mangé, je sortirai.", reponses: ["Dopo che avrò mangiato, uscirò."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Avrà perso il treno. »", options: ["Il a dû rater le train.", "Il ratera le train.", "Il aurait raté le train."], reponse: "Il a dû rater le train." },
    { type: "ecoute", audio: "Ti chiamo appena sarò arrivato.", traduction: "Je t'appelle dès que je serai arrivé.", options: ["Ti chiamo appena sarò arrivato.", "Che cosa sarà successo?", "Avrà dimenticato l'appuntamento."], reponse: "Ti chiamo appena sarò arrivato." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« D'ici lundi »", options: ["entro lunedì", "dentro lunedì", "da lunedì"], reponse: "entro lunedì" },
    { type: "ordre", question: "D'ici lundi, nous aurons décidé.", mots: ["Entro", "lunedì", "avremo", "deciso."], reponses: ["Entro lunedì avremo deciso."] },
    { type: "dictee", audio: "Avrà dimenticato l'appuntamento.", traduction: "Il a dû oublier le rendez-vous.", reponses: ["Avrà dimenticato l'appuntamento."] },
  ],
});

Cours.lecon("espagnol", {
  id: "b1-u09-l01",
  titre: "Devenir",
  objectifs: ["Traduire « devenir »", "Choisir le bon verbe", "Parler d'un changement"],
  vocabulaire: [
    { id: "es.ponerse", en: "ponerse", fr: "devenir (passager)", exemple: { en: "Se puso rojo de vergüenza.", fr: "Il est devenu rouge de honte." } },
    { id: "es.volverse", en: "volverse", fr: "devenir (caractère)", exemple: { en: "Se volvió muy egoísta.", fr: "Il est devenu très égoïste." } },
    { id: "es.hacerse", en: "hacerse", fr: "devenir (choix, métier)", exemple: { en: "Quiere hacerse médico.", fr: "Il veut devenir médecin." } },
    { id: "es.quedarse-b1-u09-l01", en: "quedarse", fr: "rester / se retrouver", exemple: { en: "Se quedó sin trabajo.", fr: "Il s'est retrouvé sans travail." } },
    { id: "es.llegar-a-ser", en: "llegar a ser", fr: "finir par devenir", exemple: { en: "Llegó a ser presidente.", fr: "Il a fini par devenir président." } },
    { id: "es.convertirse-en", en: "convertirse en", fr: "se transformer en", exemple: { en: "El pueblo se convirtió en ciudad.", fr: "Le village s'est transformé en ville." } },
  ],
  grammaire: `## Pas de verbe unique pour « devenir »
| Verbe | Type de changement | Exemple |
|---|---|---|
| ponerse | humeur, aspect, passager | *ponerse nervioso* |
| volverse | caractère, souvent négatif | *volverse loco* |
| hacerse | volontaire : métier, religion, âge | *hacerse rico* |
| llegar a ser | après des efforts | *llegar a ser famoso* |
| convertirse en | transformation, + nom | *convertirse en rana* |
| quedarse | résultat, souvent une perte | *quedarse ciego* |

## Parfois, un simple verbe
*envejecer* (vieillir), *engordar* (grossir), *enfadarse* (se fâcher), *enriquecerse* (s'enrichir)`,
  exercices: [
    { type: "trous", question: "Se ___ rojo. (passager, passé)", indice: "est devenu", reponses: ["puso"] },
    { type: "paires", paires: [["ponerse", "devenir (passager)"], ["volverse", "devenir (caractère)"], ["hacerse", "devenir (choix, métier)"], ["quedarse", "rester / se retrouver"], ["llegar a ser", "finir par devenir"]] },
    { type: "trous", question: "Quiere ___ médico.", indice: "devenir", reponses: ["hacerse / ser"] },
    { type: "ordre", question: "Il est devenu rouge de honte.", mots: ["Se", "puso", "rojo", "de", "vergüenza."], reponses: ["Se puso rojo de vergüenza."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« devenir fou »", options: ["volverse loco", "ponerse en loco", "llegar loco"], reponse: "volverse loco" },
    { type: "dictee", audio: "Se volvió muy egoísta.", traduction: "Il est devenu très égoïste.", reponses: ["Se volvió muy egoísta."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il s'est retrouvé seul. »", options: ["Se quedó solo.", "Se hizo solo.", "Se convirtió solo."], reponse: "Se quedó solo." },
    { type: "ecoute", audio: "Quiere hacerse médico.", traduction: "Il veut devenir médecin.", options: ["Quiere hacerse médico.", "Se quedó sin trabajo.", "Llegó a ser presidente."], reponse: "Quiere hacerse médico." },
    { type: "traduction", sens: "fr-en", question: "Je deviens nerveux.", reponses: ["Me pongo nervioso. / Me pongo nerviosa. / Me estoy poniendo nervioso."] },
    { type: "ordre", question: "Le village s'est transformé en ville.", mots: ["El", "pueblo", "se", "convirtió", "en", "ciudad."], reponses: ["El pueblo se convirtió en ciudad."] },
    { type: "dictee", audio: "Llegó a ser presidente.", traduction: "Il a fini par devenir président.", reponses: ["Llegó a ser presidente."] },
  ],
});

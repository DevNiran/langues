Cours.lecon("espagnol", {
  id: "b2-u04-l01",
  titre: "Se vende",
  objectifs: ["Exprimer « on » avec se", "Accorder le verbe", "Reconnaître le passif avec ser"],
  vocabulaire: [
    { id: "es.se-vende", en: "se vende", fr: "à vendre / on vend", exemple: { en: "Se vende piso céntrico.", fr: "Appartement à vendre au centre." } },
    { id: "es.se-habla", en: "se habla", fr: "on parle", exemple: { en: "Aquí se habla francés.", fr: "Ici, on parle français." } },
    { id: "es.se-dice-que", en: "se dice que", fr: "on dit que", exemple: { en: "Se dice que va a dimitir.", fr: "On dit qu'il va démissionner." } },
    { id: "es.fue-construido", en: "fue construido", fr: "a été construit", exemple: { en: "El puente fue construido en 1920.", fr: "Le pont a été construit en 1920." } },
    { id: "es.se-me-olvido", en: "se me olvidó", fr: "j'ai oublié (sans le vouloir)", exemple: { en: "Se me olvidó tu cumpleaños.", fr: "J'ai oublié ton anniversaire." } },
    { id: "es.uno-b2-u04-l01", en: "uno", fr: "on (moi, en général)", exemple: { en: "Uno se acostumbra a todo.", fr: "On s'habitue à tout." } },
  ],
  grammaire: `## Se + verbe accordé
| Singulier | Pluriel |
|---|---|
| *Se vend**e** un coche.* | *Se vend**en** coches.* |
| *Se habl**a** inglés.* | *Se habl**an** idiomas.* |

Le verbe s'accorde avec la **chose**.

## Les façons de dire « on »
- *Se come bien aquí.* — général
- ***Dicen** que…* — ils, les gens
- ***Uno** no sabe qué hacer.* — moi compris

## Passif avec ser
*La novela **fue escrita por** Cervantes.* Surtout à l'écrit. Le résultat prend *estar* : *está escrita*.

## Le « se » de l'accident
*Se me cayó el vaso.* — Le verre m'a échappé : ce n'est pas ma faute !`,
  exercices: [
    { type: "trous", question: "Aquí ___ habla español.", indice: "on", reponses: ["se"] },
    { type: "paires", paires: [["se vende", "à vendre / on vend"], ["se habla", "on parle"], ["se dice que", "on dit que"], ["fue construido", "a été construit"], ["se me olvidó", "j'ai oublié (sans le vouloir)"]] },
    { type: "trous", question: "Se ___ (vender) pisos.", indice: "vend, pluriel", reponses: ["venden"] },
    { type: "ordre", question: "Appartement à vendre au centre.", mots: ["Se", "vende", "piso", "céntrico."], reponses: ["Se vende piso céntrico."] },
    { type: "traduction", sens: "fr-en", question: "On mange bien ici.", reponses: ["Aquí se come bien. / Se come bien aquí."] },
    { type: "dictee", audio: "Aquí se habla francés.", traduction: "Ici, on parle français.", reponses: ["Aquí se habla francés."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai oublié (sans le vouloir). »", options: ["Se me olvidó.", "Me se olvidó.", "Se olvidó yo."], reponse: "Se me olvidó." },
    { type: "ecoute", audio: "Se dice que va a dimitir.", traduction: "On dit qu'il va démissionner.", options: ["Se dice que va a dimitir.", "El puente fue construido en 1920.", "Se me olvidó tu cumpleaños."], reponse: "Se dice que va a dimitir." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "La novela ___ escrita por Cervantes.", options: ["fue", "estuvo", "se"], reponse: "fue" },
    { type: "ordre", question: "On s'habitue à tout.", mots: ["Uno", "se", "acostumbra", "a", "todo."], reponses: ["Uno se acostumbra a todo."] },
    { type: "dictee", audio: "Se me olvidó tu cumpleaños.", traduction: "J'ai oublié ton anniversaire.", reponses: ["Se me olvidó tu cumpleaños."] },
  ],
});

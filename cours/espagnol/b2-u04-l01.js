Cours.lecon("espagnol", {
  id: "b2-u04-l01",
  titre: "Se vende, dicen, uno : dire « on »",
  objectifs: ["Exprimer « on » avec se", "Accorder le verbe", "Choisir entre se, uno et la 3e personne"],
  vocabulaire: [
    { id: "es.se-vende", en: "se vende", fr: "à vendre / on vend", exemple: { en: "Se vende piso céntrico.", fr: "Appartement à vendre au centre." } },
    { id: "es.se-habla", en: "se habla", fr: "on parle", exemple: { en: "Aquí se habla francés.", fr: "Ici, on parle français." } },
    { id: "es.se-dice-que", en: "se dice que", fr: "on dit que", exemple: { en: "Se dice que va a dimitir.", fr: "On dit qu'il va démissionner." } },
    { id: "es.se-me-olvido", en: "se me olvidó", fr: "j'ai oublié (sans le vouloir)", exemple: { en: "Se me olvidó tu cumpleaños.", fr: "J'ai oublié ton anniversaire." } },
    { id: "es.uno-b2-u04-l01", en: "uno", fr: "on (moi, en général)", exemple: { en: "Uno se acostumbra a todo.", fr: "On s'habitue à tout." } },
    { id: "es.llaman-a-la-puerta", en: "llaman a la puerta", fr: "on frappe à la porte", exemple: { en: "Abre, llaman a la puerta.", fr: "Ouvre, on frappe à la porte." } },
  ],
  grammaire: `## Se + verbe accordé
| Singulier | Pluriel |
|---|---|
| *Se vend**e** un coche.* | *Se vend**en** coches.* |
| *Se habl**a** inglés.* | *Se habl**an** idiomas.* |

Le verbe s'accorde avec la **chose**. Avec une personne et *a*, il reste au singulier : *Se busca **a** los testigos.*

## Quel « on » ?
| « On » = | Espagnol |
|---|---|
| tout le monde | ***Se** come bien aquí.* |
| des gens, eux | ***Dicen** que…, **Llaman** a la puerta.* |
| moi, comme tout le monde | ***Uno** no sabe qué hacer.* |
| nous | ***Vamos** al cine.* (On va au cinéma.) |

## Avec un verbe pronominal
« se se » est impossible : ***Uno se** acostumbra.* — On s'habitue.`,
  exercices: [
    { type: "trous", question: "Aquí ___ habla español.", indice: "on", reponses: ["se"] },
    { type: "paires", paires: [["se vende", "à vendre / on vend"], ["se habla", "on parle"], ["se dice que", "on dit que"], ["se me olvidó", "j'ai oublié (sans le vouloir)"], ["uno", "on (moi, en général)"]] },
    { type: "trous", question: "Se ___ (vender) pisos.", indice: "vend, pluriel", reponses: ["venden"] },
    { type: "ordre", question: "Appartement à vendre au centre.", mots: ["Se", "vende", "piso", "céntrico."], reponses: ["Se vende piso céntrico."] },
    { type: "traduction", sens: "fr-en", question: "On mange bien ici.", reponses: ["Aquí se come bien. / Se come bien aquí."] },
    { type: "dictee", audio: "Aquí se habla francés.", traduction: "Ici, on parle français.", reponses: ["Aquí se habla francés."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai oublié (sans le vouloir). »", options: ["Se me olvidó.", "Me se olvidó.", "Se olvidó yo."], reponse: "Se me olvidó." },
    { type: "ecoute", audio: "Se dice que va a dimitir.", traduction: "On dit qu'il va démissionner.", options: ["Se dice que va a dimitir.", "Se me olvidó tu cumpleaños.", "Uno se acostumbra a todo."], reponse: "Se dice que va a dimitir." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« On frappe à la porte. »", options: ["Llaman a la puerta.", "Se llama la puerta.", "Uno llama a puerta."], reponse: "Llaman a la puerta." },
    { type: "ordre", question: "Ouvre, on frappe à la porte.", mots: ["Abre,", "llaman", "a", "la", "puerta."], reponses: ["Abre, llaman a la puerta."] },
    { type: "dictee", audio: "Uno se acostumbra a todo.", traduction: "On s'habitue à tout.", reponses: ["Uno se acostumbra a todo."] },
  ],
});

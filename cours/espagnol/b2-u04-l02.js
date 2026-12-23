Cours.lecon("espagnol", {
  id: "b2-u04-l02",
  titre: "Fue construido : le passif",
  objectifs: ["Former le passif avec ser", "Distinguer action et résultat", "Savoir quand l'éviter"],
  vocabulaire: [
    { id: "es.fue-construido", en: "fue construido", fr: "a été construit", exemple: { en: "El puente fue construido en 1920.", fr: "Le pont a été construit en 1920." } },
    { id: "es.escrito-por", en: "escrito por", fr: "écrit par", exemple: { en: "La novela fue escrita por Cervantes.", fr: "Le roman a été écrit par Cervantes." } },
    { id: "es.esta-cerrado", en: "está cerrado", fr: "est fermé (résultat)", exemple: { en: "El museo está cerrado hoy.", fr: "Le musée est fermé aujourd'hui." } },
    { id: "es.ser-detenido", en: "ser detenido", fr: "être arrêté", exemple: { en: "Dos hombres fueron detenidos ayer.", fr: "Deux hommes ont été arrêtés hier." } },
    { id: "es.inaugurar", en: "inaugurar", fr: "inaugurer", exemple: { en: "La escuela será inaugurada en mayo.", fr: "L'école sera inaugurée en mai." } },
    { id: "es.la-ley", en: "la ley", fr: "la loi", exemple: { en: "La ley ha sido aprobada.", fr: "La loi a été adoptée." } },
  ],
  grammaire: `## Ser + participe accordé + por
*La novela **fue escrit**a **por** Cervantes.*

| Temps | Exemple |
|---|---|
| passé | *fue construido, fueron construid**os*** |
| passé composé | *ha **sido** aprobad**a*** |
| futur | *será inaugurad**a*** |

## Action ou résultat ?
| ser + participe | estar + participe |
|---|---|
| l'action | l'état qui reste |
| *La puerta **fue cerrada** a las ocho.* | *La puerta **está cerrada**.* |

## Surtout à l'écrit
À l'oral, on préfère :
- *se* : ***Se construyó** en 1920.*
- la 3ᵉ personne du pluriel : ***Me han robado** el móvil.* — On m'a volé mon portable.
- l'objet en tête, repris : ***Esta novela la** escribió Cervantes.*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "La novela ___ escrita por Cervantes.", options: ["fue", "estuvo", "se"], reponse: "fue" },
    { type: "paires", paires: [["fue construido", "a été construit"], ["escrito por", "écrit par"], ["está cerrado", "est fermé (résultat)"], ["ser detenido", "être arrêté"], ["inaugurar", "inaugurer"]] },
    { type: "trous", question: "Las casas fueron construid___ en 1950.", indice: "accord", reponses: ["as"] },
    { type: "ordre", question: "Le pont a été construit en 1920.", mots: ["El", "puente", "fue", "construido", "en", "1920."], reponses: ["El puente fue construido en 1920."] },
    { type: "trous", question: "El museo ___ cerrado hoy. (résultat)", indice: "est", reponses: ["está"] },
    { type: "dictee", audio: "La novela fue escrita por Cervantes.", traduction: "Le roman a été écrit par Cervantes.", reponses: ["La novela fue escrita por Cervantes."] },
    { type: "traduction", sens: "fr-en", question: "Le pont a été construit en 1920.", reponses: ["El puente fue construido en 1920. / El puente se construyó en 1920."] },
    { type: "ecoute", audio: "El museo está cerrado hoy.", traduction: "Le musée est fermé aujourd'hui.", options: ["El museo está cerrado hoy.", "Dos hombres fueron detenidos ayer.", "La escuela será inaugurada en mayo."], reponse: "El museo está cerrado hoy." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« On m'a volé mon portable. » (à l'oral)", options: ["Me han robado el móvil.", "Soy robado el móvil.", "Mi móvil está robado por."], reponse: "Me han robado el móvil." },
    { type: "ordre", question: "La loi a été adoptée.", mots: ["La", "ley", "ha", "sido", "aprobada."], reponses: ["La ley ha sido aprobada."] },
    { type: "dictee", audio: "La escuela será inaugurada en mayo.", traduction: "L'école sera inaugurée en mai.", reponses: ["La escuela será inaugurada en mayo."] },
  ],
});

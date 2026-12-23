Cours.lecon("espagnol", {
  id: "b2-u03-l03",
  titre: "Habré terminado : le futur antérieur",
  objectifs: ["Former le futur antérieur", "Annoncer ce qui sera fini", "Supposer un fait passé"],
  vocabulaire: [
    { id: "es.habre-terminado", en: "habré terminado", fr: "j'aurai fini", exemple: { en: "A las ocho habré terminado.", fr: "À huit heures, j'aurai fini." } },
    { id: "es.para-entonces", en: "para entonces", fr: "d'ici là", exemple: { en: "Para entonces ya habremos salido.", fr: "D'ici là, nous serons déjà partis." } },
    { id: "es.habra-sido", en: "habrá sido", fr: "ça a dû être", exemple: { en: "Habrá sido un error.", fr: "Ça a dû être une erreur." } },
    { id: "es.se-habra-dormido", en: "se habrá dormido", fr: "il a dû s'endormir", exemple: { en: "No contesta, se habrá dormido.", fr: "Il ne répond pas, il a dû s'endormir." } },
    { id: "es.dentro-de", en: "dentro de", fr: "dans (délai)", exemple: { en: "Dentro de un mes habré acabado.", fr: "Dans un mois, j'aurai fini." } },
    { id: "es.acabar", en: "acabar", fr: "finir", exemple: { en: "¿Habrás acabado el lunes?", fr: "Tu auras fini lundi ?" } },
  ],
  grammaire: `## Haber au futur + participe
*habré, habrás, habrá, habremos, habréis, habrán* + *terminado*

## Fini avant un moment futur
*El viernes ya **habré recibido** la respuesta.* — Vendredi, j'aurai déjà reçu la réponse.

Après *cuando*, attention : pas ce temps-ci, mais le subjonctif (*cuando **haya** terminado*).

## Supposer
| Moment | On sait | On suppose |
|---|---|---|
| maintenant | *Está en casa.* | ***Estará** en casa.* |
| tout juste passé | *Ha salido.* | ***Habrá salido**.* |
| autrefois | *Eran las diez.* | ***Serían** las diez.* |

*¿Dónde **habré puesto** las llaves?* — Où ai-je bien pu mettre les clés ?`,
  exercices: [
    { type: "trous", question: "A las ocho ___ terminado. (yo)", indice: "aurai", reponses: ["habré"] },
    { type: "paires", paires: [["habré terminado", "j'aurai fini"], ["para entonces", "d'ici là"], ["habrá sido", "ça a dû être"], ["se habrá dormido", "il a dû s'endormir"], ["dentro de", "dans (délai)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« No contesta, se habrá dormido. »", options: ["Il a dû s'endormir.", "Il s'endormira.", "Il ne dormira pas."], reponse: "Il a dû s'endormir." },
    { type: "ordre", question: "À huit heures, j'aurai fini.", mots: ["A", "las", "ocho", "habré", "terminado."], reponses: ["A las ocho habré terminado."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Où ai-je bien pu mettre les clés ? »", options: ["¿Dónde habré puesto las llaves?", "¿Dónde pondré las llaves?", "¿Dónde haya puesto las llaves?"], reponse: "¿Dónde habré puesto las llaves?" },
    { type: "dictee", audio: "Para entonces ya habremos salido.", traduction: "D'ici là, nous serons déjà partis.", reponses: ["Para entonces ya habremos salido."] },
    { type: "trous", question: "Para entonces ellos ya ___ salido.", indice: "seront", reponses: ["habrán"] },
    { type: "ecoute", audio: "Habrá sido un error.", traduction: "Ça a dû être une erreur.", options: ["Habrá sido un error.", "No contesta, se habrá dormido.", "Dentro de un mes habré acabado."], reponse: "Habrá sido un error." },
    { type: "traduction", sens: "fr-en", question: "Dans un mois, j'aurai fini.", reponses: ["Dentro de un mes habré terminado. / Dentro de un mes habré acabado. / En un mes habré terminado."] },
    { type: "ordre", question: "Tu auras fini lundi ?", mots: ["¿Habrás", "acabado", "el", "lunes?"], reponses: ["¿Habrás acabado el lunes?"] },
    { type: "dictee", audio: "Dentro de un mes habré acabado.", traduction: "Dans un mois, j'aurai fini.", reponses: ["Dentro de un mes habré acabado."] },
  ],
});

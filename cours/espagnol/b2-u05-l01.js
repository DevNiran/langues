Cours.lecon("espagnol", {
  id: "b2-u05-l01",
  titre: "Les périphrases",
  objectifs: ["Utiliser cinq périphrases", "Traduire « venir de », « depuis », « encore »", "Alléger ses phrases"],
  vocabulaire: [
    { id: "es.acabar-de", en: "acabar de", fr: "venir de", exemple: { en: "Acabo de llegar a casa.", fr: "Je viens d'arriver à la maison." } },
    { id: "es.llevar", en: "llevar", fr: "faire (depuis) … que", exemple: { en: "Llevo dos años viviendo aquí.", fr: "Ça fait deux ans que je vis ici." } },
    { id: "es.volver-a", en: "volver a", fr: "refaire / à nouveau", exemple: { en: "Volvió a llamar esta tarde.", fr: "Il a rappelé cet après-midi." } },
    { id: "es.seguir", en: "seguir", fr: "continuer à", exemple: { en: "¿Sigues trabajando allí?", fr: "Tu travailles toujours là-bas ?" } },
    { id: "es.dejar-de", en: "dejar de", fr: "arrêter de", exemple: { en: "Dejé de fumar en enero.", fr: "J'ai arrêté de fumer en janvier." } },
    { id: "es.ponerse-a", en: "ponerse a", fr: "se mettre à", exemple: { en: "Se puso a llorar.", fr: "Il s'est mis à pleurer." } },
  ],
  grammaire: `## Avec l'infinitif
| Périphrase | Sens |
|---|---|
| *acabar de* | venir de |
| *volver a* | re-, à nouveau |
| *dejar de* | cesser de |
| *ponerse a, echarse a* | se mettre à |
| *soler* | avoir l'habitude de : *suelo cenar tarde* |
| *estar a punto de* | être sur le point de |

## Avec le gérondif
| Périphrase | Sens |
|---|---|
| *llevar* + durée | depuis : *llevo una hora esperando* |
| *seguir, continuar* | continuer à |
| *ir* | peu à peu : *voy entendiendo* |

## Trois façons de dire « depuis »
*Llevo dos años aquí.* = *Vivo aquí **desde hace** dos años.* = ***Hace** dos años **que** vivo aquí.*`,
  exercices: [
    { type: "trous", question: "___ de comer. (yo)", indice: "je viens", reponses: ["Acabo"] },
    { type: "paires", paires: [["acabar de", "venir de"], ["llevar", "faire (depuis) … que"], ["volver a", "refaire / à nouveau"], ["seguir", "continuer à"], ["dejar de", "arrêter de"]] },
    { type: "trous", question: "Llevo una hora ___ (esperar).", indice: "attendre", reponses: ["esperando"] },
    { type: "ordre", question: "Je viens d'arriver à la maison.", mots: ["Acabo", "de", "llegar", "a", "casa."], reponses: ["Acabo de llegar a casa."] },
    { type: "trous", question: "Volvió ___ llamar.", indice: "petit mot", reponses: ["a"] },
    { type: "dictee", audio: "Llevo dos años viviendo aquí.", traduction: "Ça fait deux ans que je vis ici.", reponses: ["Llevo dos años viviendo aquí."] },
    { type: "traduction", sens: "fr-en", question: "J'ai arrêté de fumer.", reponses: ["Dejé de fumar. / He dejado de fumar."] },
    { type: "ecoute", audio: "Volvió a llamar esta tarde.", traduction: "Il a rappelé cet après-midi.", options: ["Volvió a llamar esta tarde.", "¿Sigues trabajando allí?", "Dejé de fumar en enero."], reponse: "Volvió a llamar esta tarde." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Suelo cenar tarde. »", options: ["J'ai l'habitude de dîner tard.", "Je dîne seul tard.", "Je dois dîner tard."], reponse: "J'ai l'habitude de dîner tard." },
    { type: "ordre", question: "Il s'est mis à pleurer.", mots: ["Se", "puso", "a", "llorar."], reponses: ["Se puso a llorar."] },
    { type: "dictee", audio: "Dejé de fumar en enero.", traduction: "J'ai arrêté de fumer en janvier.", reponses: ["Dejé de fumar en enero."] },
  ],
});

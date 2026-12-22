Cours.lecon("espagnol", {
  id: "b1-u07-l01",
  titre: "Por et para, complet",
  objectifs: ["Compléter les emplois de por", "Compléter les emplois de para", "Retenir les expressions figées"],
  vocabulaire: [
    { id: "es.por-si-acaso", en: "por si acaso", fr: "au cas où", exemple: { en: "Llévate un paraguas por si acaso.", fr: "Prends un parapluie au cas où." } },
    { id: "es.estar-para", en: "estar para", fr: "être sur le point de", exemple: { en: "El tren está para salir.", fr: "Le train est sur le point de partir." } },
    { id: "es.por-lo-menos", en: "por lo menos", fr: "au moins", exemple: { en: "Duerme por lo menos siete horas.", fr: "Dors au moins sept heures." } },
    { id: "es.por-supuesto", en: "por supuesto", fr: "bien sûr", exemple: { en: "Por supuesto que puedes venir.", fr: "Bien sûr que tu peux venir." } },
    { id: "es.para-siempre", en: "para siempre", fr: "pour toujours", exemple: { en: "No será para siempre.", fr: "Ce ne sera pas pour toujours." } },
    { id: "es.por-ciento", en: "por ciento", fr: "pour cent", exemple: { en: "El diez por ciento de los alumnos.", fr: "Dix pour cent des élèves." } },
  ],
  grammaire: `## Por, les emplois restants
| Emploi | Exemple |
|---|---|
| échange | *Te lo cambio **por** este.* |
| moyen | ***por** teléfono, **por** correo* |
| fréquence | *dos veces **por** semana* |
| agent du passif | *escrito **por** Lorca* |
| aller chercher | *Voy **por** pan.* (Espagne : *a por pan*) |
| à la place de | *Firma **por** mí.* |

## Para, les emplois restants
| Emploi | Exemple |
|---|---|
| comparaison | ***Para** su edad, es alto.* |
| capacité | *una mesa **para** seis* |
| usage | *un vaso **para** vino* |

## Une paire à sentir
- *Trabajo **para** Ana.* — Ana est ma patronne.
- *Trabajo **por** Ana.* — Je la remplace, ou je le fais à cause d'elle.`,
  exercices: [
    { type: "trous", question: "Hablamos ___ teléfono.", indice: "par", reponses: ["por"] },
    { type: "paires", paires: [["por si acaso", "au cas où"], ["estar para", "être sur le point de"], ["por lo menos", "au moins"], ["por supuesto", "bien sûr"], ["para siempre", "pour toujours"]] },
    { type: "trous", question: "___ su edad, es muy alto.", indice: "pour", reponses: ["Para"] },
    { type: "ordre", question: "Prends un parapluie au cas où.", mots: ["Llévate", "un", "paraguas", "por", "si", "acaso."], reponses: ["Llévate un paraguas por si acaso."] },
    { type: "trous", question: "Dos veces ___ semana.", indice: "par", reponses: ["por"] },
    { type: "dictee", audio: "El tren está para salir.", traduction: "Le train est sur le point de partir.", reponses: ["El tren está para salir."] },
    { type: "traduction", sens: "fr-en", question: "Prends un parapluie au cas où.", reponses: ["Llévate un paraguas por si acaso. / Toma un paraguas por si acaso. / Coge un paraguas por si acaso."] },
    { type: "ecoute", audio: "Duerme por lo menos siete horas.", traduction: "Dors au moins sept heures.", options: ["Duerme por lo menos siete horas.", "Por supuesto que puedes venir.", "No será para siempre."], reponse: "Duerme por lo menos siete horas." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Mon patron est M. Ruiz » : trabajo…", options: ["para el señor Ruiz", "por el señor Ruiz", "en el señor Ruiz"], reponse: "para el señor Ruiz" },
    { type: "ordre", question: "Dix pour cent des élèves.", mots: ["El", "diez", "por", "ciento", "de", "los", "alumnos."], reponses: ["El diez por ciento de los alumnos."] },
    { type: "dictee", audio: "No será para siempre.", traduction: "Ce ne sera pas pour toujours.", reponses: ["No será para siempre."] },
  ],
});

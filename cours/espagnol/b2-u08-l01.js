Cours.lecon("espagnol", {
  id: "b2-u08-l01",
  titre: "Actualité et travail",
  objectifs: ["Parler du travail", "Lire un titre de presse", "Maîtriser le vocabulaire courant de l'actualité"],
  vocabulaire: [
    { id: "es.el-puesto", en: "el puesto", fr: "le poste", exemple: { en: "Solicité un puesto de ingeniero.", fr: "J'ai postulé à un poste d'ingénieur." } },
    { id: "es.el-sueldo", en: "el sueldo", fr: "le salaire", exemple: { en: "El sueldo es bastante bajo.", fr: "Le salaire est assez bas." } },
    { id: "es.la-huelga", en: "la huelga", fr: "la grève", exemple: { en: "Los médicos están en huelga.", fr: "Les médecins sont en grève." } },
    { id: "es.el-paro", en: "el paro", fr: "le chômage", note: "Amérique : desempleo.", exemple: { en: "El paro ha bajado este año.", fr: "Le chômage a baissé cette année." } },
    { id: "es.las-elecciones", en: "las elecciones", fr: "les élections", exemple: { en: "Las elecciones serán en mayo.", fr: "Les élections auront lieu en mai." } },
    { id: "es.la-reunion", en: "la reunión", fr: "la réunion", exemple: { en: "Tengo una reunión a las diez.", fr: "J'ai une réunion à dix heures." } },
  ],
  grammaire: `## Au travail
| Espagnol | Français |
|---|---|
| *la empresa* | l'entreprise |
| *el jefe / la jefa* | le chef |
| *el contrato* | le contrat |
| *despedir* | licencier |
| *contratar* | embaucher |
| *el currículum* | le CV |

## Dans les titres
- verbe en tête : *Sube el precio de la luz* — Le prix de l'électricité augmente
- présent pour un passé récent : *Muere el actor…*
- *según fuentes…* — selon des sources

## Faux amis du travail
*la carrera* = les études **et** la carrière ; *el éxito* = le succès ; *el suceso* = le fait divers`,
  exercices: [
    { type: "trous", question: "Los médicos están en ___.", indice: "grève", reponses: ["huelga"] },
    { type: "paires", paires: [["el puesto", "le poste"], ["el sueldo", "le salaire"], ["la huelga", "la grève"], ["el paro", "le chômage"], ["las elecciones", "les élections"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« el éxito »", options: ["le succès", "la sortie", "l'exil"], reponse: "le succès" },
    { type: "ordre", question: "J'ai postulé à un poste d'ingénieur.", mots: ["Solicité", "un", "puesto", "de", "ingeniero."], reponses: ["Solicité un puesto de ingeniero."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« le chômage » en Espagne", options: ["el paro", "la parada", "el choma"], reponse: "el paro" },
    { type: "dictee", audio: "El sueldo es bastante bajo.", traduction: "Le salaire est assez bas.", reponses: ["El sueldo es bastante bajo."] },
    { type: "traduction", sens: "fr-en", question: "J'ai une réunion demain.", reponses: ["Tengo una reunión mañana. / Mañana tengo una reunión."] },
    { type: "ecoute", audio: "Los médicos están en huelga.", traduction: "Les médecins sont en grève.", options: ["Los médicos están en huelga.", "El paro ha bajado este año.", "Las elecciones serán en mayo."], reponse: "Los médicos están en huelga." },
    { type: "traduction", sens: "fr-en", question: "Le prix de l'essence augmente.", reponses: ["Sube el precio de la gasolina. / El precio de la gasolina sube. / El precio de la gasolina está subiendo."] },
    { type: "ordre", question: "J'ai une réunion à dix heures.", mots: ["Tengo", "una", "reunión", "a", "las", "diez."], reponses: ["Tengo una reunión a las diez."] },
    { type: "dictee", audio: "Las elecciones serán en mayo.", traduction: "Les élections auront lieu en mai.", reponses: ["Las elecciones serán en mayo."] },
  ],
});

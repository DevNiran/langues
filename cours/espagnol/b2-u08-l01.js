Cours.lecon("espagnol", {
  id: "b2-u08-l01",
  titre: "Le travail",
  objectifs: ["Parler de son travail", "Chercher un emploi", "Éviter les faux amis"],
  vocabulaire: [
    { id: "es.el-puesto", en: "el puesto", fr: "le poste", exemple: { en: "Solicité un puesto de ingeniero.", fr: "J'ai postulé à un poste d'ingénieur." } },
    { id: "es.el-sueldo", en: "el sueldo", fr: "le salaire", exemple: { en: "El sueldo es bastante bajo.", fr: "Le salaire est assez bas." } },
    { id: "es.la-reunion", en: "la reunión", fr: "la réunion", exemple: { en: "Tengo una reunión a las diez.", fr: "J'ai une réunion à dix heures." } },
    { id: "es.la-empresa", en: "la empresa", fr: "l'entreprise", exemple: { en: "La empresa contrata a veinte personas.", fr: "L'entreprise embauche vingt personnes." } },
    { id: "es.despedir", en: "despedir", fr: "licencier", exemple: { en: "Lo despidieron en enero.", fr: "On l'a licencié en janvier." } },
    { id: "es.la-entrevista", en: "la entrevista", fr: "l'entretien", exemple: { en: "Mañana tengo una entrevista de trabajo.", fr: "Demain, j'ai un entretien d'embauche." } },
  ],
  grammaire: `## Au travail
| Espagnol | Français |
|---|---|
| *el jefe / la jefa* | le chef |
| *el compañero* | le collègue |
| *el contrato* | le contrat |
| *contratar* | embaucher |
| *el currículum* | le CV |
| *la jornada completa* | le temps plein |
| *las prácticas* | le stage |

## À l'entretien
- *Hábleme de usted.* — Parlez-moi de vous.
- *Tengo cinco años de experiencia en…* — J'ai cinq ans d'expérience dans…
- *¿Cuándo podría empezar?* — Quand pourriez-vous commencer ?

## Faux amis du travail
| Mot | Sens |
|---|---|
| *la carrera* | les études **et** la carrière |
| *el éxito* | le succès |
| *el salario* / *el sueldo* | le salaire, au choix |
| *la formación* | la formation, les études |`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« el éxito »", options: ["le succès", "la sortie", "l'exil"], reponse: "le succès" },
    { type: "paires", paires: [["el puesto", "le poste"], ["el sueldo", "le salaire"], ["la reunión", "la réunion"], ["la empresa", "l'entreprise"], ["despedir", "licencier"]] },
    { type: "trous", question: "La empresa va a ___ a diez personas.", indice: "embaucher", reponses: ["contratar"] },
    { type: "ordre", question: "J'ai postulé à un poste d'ingénieur.", mots: ["Solicité", "un", "puesto", "de", "ingeniero."], reponses: ["Solicité un puesto de ingeniero."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Lo despidieron. »", options: ["On l'a licencié.", "On l'a dépêché.", "On l'a félicité."], reponse: "On l'a licencié." },
    { type: "dictee", audio: "El sueldo es bastante bajo.", traduction: "Le salaire est assez bas.", reponses: ["El sueldo es bastante bajo."] },
    { type: "traduction", sens: "fr-en", question: "J'ai une réunion demain.", reponses: ["Tengo una reunión mañana. / Mañana tengo una reunión."] },
    { type: "ecoute", audio: "Tengo una reunión a las diez.", traduction: "J'ai une réunion à dix heures.", options: ["Tengo una reunión a las diez.", "La empresa contrata a veinte personas.", "Lo despidieron en enero."], reponse: "Tengo una reunión a las diez." },
    { type: "trous", question: "Mañana tengo una ___ de trabajo.", indice: "entretien", reponses: ["entrevista"] },
    { type: "ordre", question: "Demain, j'ai un entretien d'embauche.", mots: ["Mañana", "tengo", "una", "entrevista", "de", "trabajo."], reponses: ["Mañana tengo una entrevista de trabajo."] },
    { type: "dictee", audio: "Lo despidieron en enero.", traduction: "On l'a licencié en janvier.", reponses: ["Lo despidieron en enero."] },
  ],
});

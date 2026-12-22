Cours.lecon("espagnol", {
  id: "b1-u02-l01",
  titre: "L'impératif négatif",
  objectifs: ["Interdire", "Former l'impératif négatif", "Déplacer les pronoms"],
  vocabulaire: [
    { id: "es.no-te-preocupes", en: "no te preocupes", fr: "ne t'inquiète pas", exemple: { en: "No te preocupes por eso.", fr: "Ne t'inquiète pas pour ça." } },
    { id: "es.no-hables", en: "no hables", fr: "ne parle pas", exemple: { en: "No hables tan rápido.", fr: "Ne parle pas si vite." } },
    { id: "es.no-lo-hagas", en: "no lo hagas", fr: "ne le fais pas", exemple: { en: "Por favor, no lo hagas.", fr: "S'il te plaît, ne le fais pas." } },
    { id: "es.no-olvides", en: "no olvides", fr: "n'oublie pas", exemple: { en: "No olvides tu pasaporte.", fr: "N'oublie pas ton passeport." } },
    { id: "es.no-vayas", en: "no vayas", fr: "n'y va pas", exemple: { en: "No vayas solo por la noche.", fr: "N'y va pas seul la nuit." } },
    { id: "es.tener-cuidado", en: "tener cuidado", fr: "faire attention", exemple: { en: "Ten cuidado con el perro.", fr: "Fais attention au chien." } },
  ],
  grammaire: `## No + subjonctif
| Oui | Non |
|---|---|
| *habla* | *no **hables*** |
| *come* | *no **comas*** |
| *ven* | *no **vengas*** |
| *hazlo* | *no **lo hagas*** |
| *siéntate* | *no **te sientes*** |

## Le pronom change de place
- affirmatif : **collé après** — *dí**melo***
- négatif : **avant** — *no **me lo** digas*

## Vosotros, usted
*no habléis* (vosotros), *no hable* (usted), *no hablen* (ustedes)`,
  exercices: [
    { type: "trous", question: "No ___ (hablar, tú) tan alto.", indice: "parle", reponses: ["hables"] },
    { type: "paires", paires: [["no te preocupes", "ne t'inquiète pas"], ["no hables", "ne parle pas"], ["no lo hagas", "ne le fais pas"], ["no olvides", "n'oublie pas"], ["no vayas", "n'y va pas"]] },
    { type: "trous", question: "No ___ preocupes.", indice: "te", reponses: ["te"] },
    { type: "ordre", question: "Ne t'inquiète pas pour ça.", mots: ["No", "te", "preocupes", "por", "eso."], reponses: ["No te preocupes por eso."] },
    { type: "traduction", sens: "fr-en", question: "Ne le fais pas !", reponses: ["¡No lo hagas!"] },
    { type: "dictee", audio: "No hables tan rápido.", traduction: "Ne parle pas si vite.", reponses: ["No hables tan rápido."] },
    { type: "traduction", sens: "fr-en", question: "N'oublie pas les clés.", reponses: ["No olvides las llaves. / No te olvides las llaves. / No te olvides de las llaves."] },
    { type: "ecoute", audio: "Por favor, no lo hagas.", traduction: "S'il te plaît, ne le fais pas.", options: ["Por favor, no lo hagas.", "No olvides tu pasaporte.", "No vayas solo por la noche."], reponse: "Por favor, no lo hagas." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "contraire de « ven »", options: ["no vengas", "no ven", "no vienes"], reponse: "no vengas" },
    { type: "ordre", question: "Fais attention au chien.", mots: ["Ten", "cuidado", "con", "el", "perro."], reponses: ["Ten cuidado con el perro."] },
    { type: "dictee", audio: "No vayas solo por la noche.", traduction: "N'y va pas seul la nuit.", reponses: ["No vayas solo por la noche."] },
  ],
});

Cours.lecon("espagnol", {
  id: "a1-u04-l02",
  titre: "Ser ou estar ?",
  objectifs: ["Choisir entre ser et estar", "Comprendre la logique", "Éviter les contresens"],
  vocabulaire: [
    { id: "es.alto", en: "alto", fr: "grand (taille)", exemple: { en: "Mi hermano es alto.", fr: "Mon frère est grand." } },
    { id: "es.contento", en: "contento", fr: "content", exemple: { en: "Hoy estoy contento.", fr: "Aujourd'hui, je suis content." } },
    { id: "es.abierto", en: "abierto", fr: "ouvert", exemple: { en: "La tienda está abierta.", fr: "Le magasin est ouvert." } },
    { id: "es.el-medico", en: "el médico", fr: "le médecin", exemple: { en: "Ana es médica.", fr: "Ana est médecin." } },
    { id: "es.triste", en: "triste", fr: "triste", exemple: { en: "¿Por qué estás triste?", fr: "Pourquoi es-tu triste ?" } },
    { id: "es.guapo", en: "guapo", fr: "beau", exemple: { en: "Estás muy guapo hoy.", fr: "Tu es très beau aujourd'hui." } },
  ],
  grammaire: `## Ser = ce qu'on est. Estar = comment ou où on est.
| ser | estar |
|---|---|
| identité : *soy Ana* | lieu : *estoy aquí* |
| métier : *es médico* | état : *está enfermo* |
| origine : *son de Perú* | résultat : *está cerrado* |
| caractère : *es simpática* | humeur : *está triste* |
| heure : *es la una* | position : *está sentado* |

## Le même adjectif, deux idées
- *Es guapa.* — Elle est belle (en général).
- *Está guapa.* — Elle est en beauté (aujourd'hui).`,
  exercices: [
    { type: "trous", question: "Mi padre ___ médico.", indice: "est", reponses: ["es"] },
    { type: "paires", paires: [["alto", "grand (taille)"], ["contento", "content"], ["abierto", "ouvert"], ["el médico", "le médecin"], ["triste", "triste"]] },
    { type: "trous", question: "La puerta ___ cerrada.", indice: "est", reponses: ["está"] },
    { type: "ordre", question: "Mon frère est grand.", mots: ["Mi", "hermano", "es", "alto."], reponses: ["Mi hermano es alto."] },
    { type: "trous", question: "Yo ___ de Francia.", indice: "suis", reponses: ["soy"] },
    { type: "dictee", audio: "Hoy estoy contento.", traduction: "Aujourd'hui, je suis content.", reponses: ["Hoy estoy contento."] },
    { type: "traduction", sens: "fr-en", question: "Aujourd'hui, je suis content.", reponses: ["Hoy estoy contento. / Hoy estoy contenta. / Estoy contento hoy."] },
    { type: "ecoute", audio: "La tienda está abierta.", traduction: "Le magasin est ouvert.", options: ["La tienda está abierta.", "Ana es médica.", "¿Por qué estás triste?"], reponse: "La tienda está abierta." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Elle est triste. » (en ce moment)", options: ["Está triste.", "Es triste ahora mismo de carácter.", "Eres triste."], reponse: "Está triste." },
    { type: "ordre", question: "Tu es très beau aujourd'hui.", mots: ["Estás", "muy", "guapo", "hoy."], reponses: ["Estás muy guapo hoy."] },
    { type: "dictee", audio: "¿Por qué estás triste?", traduction: "Pourquoi es-tu triste ?", reponses: ["¿Por qué estás triste?"] },
  ],
});

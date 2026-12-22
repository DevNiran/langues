Cours.lecon("espagnol", {
  id: "a2-u01-l02",
  titre: "Les participes irréguliers",
  objectifs: ["Retenir les participes irréguliers", "Les utiliser au passé composé", "Les reconnaître comme adjectifs"],
  vocabulaire: [
    { id: "es.hecho", en: "hecho", fr: "fait", exemple: { en: "¿Qué has hecho hoy?", fr: "Qu'as-tu fait aujourd'hui ?" } },
    { id: "es.dicho", en: "dicho", fr: "dit", exemple: { en: "No he dicho nada.", fr: "Je n'ai rien dit." } },
    { id: "es.visto", en: "visto", fr: "vu", exemple: { en: "Nunca he visto nieve.", fr: "Je n'ai jamais vu de neige." } },
    { id: "es.puesto", en: "puesto", fr: "mis", exemple: { en: "¿Dónde has puesto las llaves?", fr: "Où as-tu mis les clés ?" } },
    { id: "es.escrito", en: "escrito", fr: "écrit", exemple: { en: "He escrito una carta.", fr: "J'ai écrit une lettre." } },
    { id: "es.roto", en: "roto", fr: "cassé", exemple: { en: "Se ha roto el vaso.", fr: "Le verre s'est cassé." } },
  ],
  grammaire: `## À savoir par cœur
| Verbe | Participe |
|---|---|
| hacer | *hecho* |
| decir | *dicho* |
| ver | *visto* |
| poner | *puesto* |
| volver | *vuelto* |
| escribir | *escrito* |
| abrir | *abierto* |
| romper | *roto* |
| morir | *muerto* |

## Avec estar ou devant un nom, il s'accorde
*La puerta está abiert**a**.* mais *He abiert**o** la puerta.*`,
  exercices: [
    { type: "trous", question: "¿Qué has ___ (hacer)?", indice: "fait", reponses: ["hecho"] },
    { type: "paires", paires: [["hecho", "fait"], ["dicho", "dit"], ["visto", "vu"], ["puesto", "mis"], ["escrito", "écrit"]] },
    { type: "trous", question: "He ___ (abrir) la ventana.", indice: "ouvert", reponses: ["abierto"] },
    { type: "ordre", question: "Qu'as-tu fait aujourd'hui ?", mots: ["¿Qué", "has", "hecho", "hoy?"], reponses: ["¿Qué has hecho hoy?"] },
    { type: "traduction", sens: "fr-en", question: "Je n'ai rien dit.", reponses: ["No he dicho nada."] },
    { type: "dictee", audio: "No he dicho nada.", traduction: "Je n'ai rien dit.", reponses: ["No he dicho nada."] },
    { type: "traduction", sens: "fr-en", question: "J'ai écrit une lettre.", reponses: ["He escrito una carta."] },
    { type: "ecoute", audio: "Nunca he visto nieve.", traduction: "Je n'ai jamais vu de neige.", options: ["Nunca he visto nieve.", "¿Dónde has puesto las llaves?", "He escrito una carta."], reponse: "Nunca he visto nieve." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "participe de « volver »", options: ["vuelto", "volvido", "volvo"], reponse: "vuelto" },
    { type: "ordre", question: "Le verre s'est cassé.", mots: ["Se", "ha", "roto", "el", "vaso."], reponses: ["Se ha roto el vaso."] },
    { type: "dictee", audio: "He escrito una carta.", traduction: "J'ai écrit une lettre.", reponses: ["He escrito una carta."] },
  ],
});

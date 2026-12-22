Cours.lecon("espagnol", {
  id: "a1-u04-l01",
  titre: "Estoy bien, estoy en casa",
  objectifs: ["Dire comment on va", "Dire où l'on est", "Conjuguer estar"],
  vocabulaire: [
    { id: "es.estoy-a1-u04-l01", en: "estoy", fr: "je suis (lieu, état)", exemple: { en: "Estoy en casa.", fr: "Je suis à la maison." } },
    { id: "es.estas", en: "estás", fr: "tu es", exemple: { en: "¿Dónde estás ahora?", fr: "Où es-tu maintenant ?" } },
    { id: "es.esta", en: "está", fr: "il est / elle est", exemple: { en: "Madrid está en España.", fr: "Madrid est en Espagne." } },
    { id: "es.cansado", en: "cansado", fr: "fatigué", exemple: { en: "Estoy muy cansado hoy.", fr: "Je suis très fatigué aujourd'hui." } },
    { id: "es.enfermo", en: "enfermo", fr: "malade", exemple: { en: "Mi hermano está enfermo.", fr: "Mon frère est malade." } },
    { id: "es.cerca-de", en: "cerca de", fr: "près de", exemple: { en: "Estamos cerca de la playa.", fr: "Nous sommes près de la plage." } },
  ],
  grammaire: `## Un deuxième verbe « être »
| | |
|---|---|
| *estoy* | je suis |
| *estás* | tu es |
| *está* | il, elle est |
| *estamos* | nous sommes |
| *estáis* | vous êtes |
| *están* | ils, elles sont |

## Deux emplois à retenir
- **le lieu** : *Estoy en París.*
- **l'état du moment** : *Estoy cansado.*, *Estoy bien.*`,
  exercices: [
    { type: "trous", question: "¿Dónde ___ tú?", indice: "es", reponses: ["estás"] },
    { type: "paires", paires: [["estoy", "je suis (lieu, état)"], ["estás", "tu es"], ["está", "il est / elle est"], ["cansado", "fatigué"], ["enfermo", "malade"]] },
    { type: "trous", question: "Nosotros ___ en casa.", indice: "sommes", reponses: ["estamos"] },
    { type: "ordre", question: "Je suis à la maison.", mots: ["Estoy", "en", "casa."], reponses: ["Estoy en casa."] },
    { type: "traduction", sens: "fr-en", question: "Je suis fatigué.", reponses: ["Estoy cansado. / Estoy cansada."] },
    { type: "dictee", audio: "¿Dónde estás ahora?", traduction: "Où es-tu maintenant ?", reponses: ["¿Dónde estás ahora?"] },
    { type: "traduction", sens: "fr-en", question: "Où est Pablo ?", reponses: ["¿Dónde está Pablo?"] },
    { type: "ecoute", audio: "Madrid está en España.", traduction: "Madrid est en Espagne.", options: ["Madrid está en España.", "Estoy muy cansado hoy.", "Mi hermano está enfermo."], reponse: "Madrid está en España." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je vais bien. »", options: ["Estoy bien.", "Soy bien.", "Voy bien soy."], reponse: "Estoy bien." },
    { type: "ordre", question: "Nous sommes près de la plage.", mots: ["Estamos", "cerca", "de", "la", "playa."], reponses: ["Estamos cerca de la playa."] },
    { type: "dictee", audio: "Mi hermano está enfermo.", traduction: "Mon frère est malade.", reponses: ["Mi hermano está enfermo."] },
  ],
});

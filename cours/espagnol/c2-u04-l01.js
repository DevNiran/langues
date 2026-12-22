Cours.lecon("espagnol", {
  id: "c2-u04-l01",
  titre: "Les derniers détails",
  objectifs: ["Comprendre le leísmo", "Jouer avec les diminutifs", "Soigner la ponctuation"],
  vocabulaire: [
    { id: "es.un-poquito", en: "un poquito", fr: "un petit peu", exemple: { en: "Espera un poquito, por favor.", fr: "Attends un petit peu, s'il te plaît." } },
    { id: "es.el-cafecito", en: "el cafecito", fr: "le petit café", exemple: { en: "¿Nos tomamos un cafecito?", fr: "On se prend un petit café ?" } },
    { id: "es.la-palabrota", en: "la palabrota", fr: "le gros mot", exemple: { en: "No digas palabrotas.", fr: "Ne dis pas de gros mots." } },
    { id: "es.las-comillas", en: "las comillas", fr: "les guillemets", exemple: { en: "Pon la frase entre comillas.", fr: "Mets la phrase entre guillemets." } },
    { id: "es.la-coma", en: "la coma", fr: "la virgule", exemple: { en: "Falta una coma aquí.", fr: "Il manque une virgule ici." } },
    { id: "es.la-tilde", en: "la tilde", fr: "l'accent écrit", exemple: { en: "Esta palabra lleva tilde.", fr: "Ce mot porte un accent." } },
  ],
  grammaire: `## Leísmo, laísmo
- *Le vi ayer* (= *lo vi*, un homme) : **leísmo**, admis en Espagne
- « La dije que sí » (= *le dije*) : **laísmo**, critiqué
- En Amérique : *lo vi*, partout

## Les suffixes de sentiment
| Suffixe | Effet | Exemple |
|---|---|---|
| -ito, -ita | petit, tendre, poli | *cafecito, ahorita* |
| -illo | petit, léger | *mentirijilla* |
| -ón, -azo | grand | *cochazo* (belle voiture) |
| -ucho, -ote | péjoratif | *casucha* (bicoque) |

## Ponctuation
- **¿ ¡** s'ouvrent là où commence la question : *Si vienes, **¿**qué hacemos?*
- pas d'espace avant : ; ? !
- pas de majuscule aux jours, mois, langues
- *solo* et *este* s'écrivent aujourd'hui sans accent`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« cochazo »", options: ["une superbe voiture", "une petite voiture", "un cochon"], reponse: "une superbe voiture" },
    { type: "paires", paires: [["un poquito", "un petit peu"], ["el cafecito", "le petit café"], ["la palabrota", "le gros mot"], ["las comillas", "les guillemets"], ["la coma", "la virgule"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle ponctuation est correcte ?", options: ["Si vienes, ¿qué hacemos?", "¿Si vienes qué hacemos.", "Si vienes, qué hacemos?"], reponse: "Si vienes, ¿qué hacemos?" },
    { type: "ordre", question: "Attends un petit peu, s'il te plaît.", mots: ["Espera", "un", "poquito,", "por", "favor."], reponses: ["Espera un poquito, por favor."] },
    { type: "trous", question: "Un ___ (poco + -ito), por favor.", indice: "petit peu", reponses: ["poquito"] },
    { type: "dictee", audio: "¿Nos tomamos un cafecito?", traduction: "On se prend un petit café ?", reponses: ["¿Nos tomamos un cafecito?"] },
    { type: "trous", question: "Falta una ___ aquí.", indice: "virgule", reponses: ["coma"] },
    { type: "ecoute", audio: "No digas palabrotas.", traduction: "Ne dis pas de gros mots.", options: ["No digas palabrotas.", "Pon la frase entre comillas.", "Falta una coma aquí."], reponse: "No digas palabrotas." },
    { type: "traduction", sens: "fr-en", question: "Ne dis pas de gros mots.", reponses: ["No digas palabrotas."] },
    { type: "ordre", question: "Ce mot porte un accent.", mots: ["Esta", "palabra", "lleva", "tilde."], reponses: ["Esta palabra lleva tilde."] },
    { type: "dictee", audio: "Falta una coma aquí.", traduction: "Il manque une virgule ici.", reponses: ["Falta una coma aquí."] },
  ],
});

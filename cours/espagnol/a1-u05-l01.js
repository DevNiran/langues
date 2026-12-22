Cours.lecon("espagnol", {
  id: "a1-u05-l01",
  titre: "Mi familia",
  objectifs: ["Nommer sa famille", "Décrire un proche", "Utiliser le pluriel mixte"],
  vocabulaire: [
    { id: "es.la-madre", en: "la madre", fr: "la mère", exemple: { en: "Mi madre se llama Carmen.", fr: "Ma mère s'appelle Carmen." } },
    { id: "es.el-padre", en: "el padre", fr: "le père", exemple: { en: "Mi padre trabaja mucho.", fr: "Mon père travaille beaucoup." } },
    { id: "es.los-padres", en: "los padres", fr: "les parents", exemple: { en: "Mis padres viven en Lyon.", fr: "Mes parents vivent à Lyon." } },
    { id: "es.el-hermano", en: "el hermano", fr: "le frère", exemple: { en: "Tengo dos hermanos.", fr: "J'ai deux frères." } },
    { id: "es.la-hija", en: "la hija", fr: "la fille (enfant)", exemple: { en: "Su hija tiene seis años.", fr: "Sa fille a six ans." } },
    { id: "es.los-abuelos", en: "los abuelos", fr: "les grands-parents", exemple: { en: "Mis abuelos son de Cádiz.", fr: "Mes grands-parents sont de Cadix." } },
  ],
  grammaire: `## Par paires
| Masculin | Féminin |
|---|---|
| *hermano* frère | *hermana* sœur |
| *hijo* fils | *hija* fille |
| *abuelo* grand-père | *abuela* grand-mère |
| *tío* oncle | *tía* tante |
| *primo* cousin | *prima* cousine |

## Le masculin pluriel englobe tout le monde
- *los **padres*** — les parents
- *los **hermanos*** — les frères **et** sœurs
- *los **hijos*** — les enfants

*los parientes* = la famille au sens large, pas les parents.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« les parents »", options: ["los padres", "los parientes", "los madres"], reponse: "los padres" },
    { type: "paires", paires: [["la madre", "la mère"], ["el padre", "le père"], ["los padres", "les parents"], ["el hermano", "le frère"], ["la hija", "la fille (enfant)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« mis hermanos » peut vouloir dire", options: ["mes frères et sœurs", "mes cousins", "mes parents"], reponse: "mes frères et sœurs" },
    { type: "ordre", question: "Ma mère s'appelle Carmen.", mots: ["Mi", "madre", "se", "llama", "Carmen."], reponses: ["Mi madre se llama Carmen."] },
    { type: "trous", question: "Mi ___ se llama Carmen.", indice: "mère", reponses: ["madre"] },
    { type: "dictee", audio: "Mi padre trabaja mucho.", traduction: "Mon père travaille beaucoup.", reponses: ["Mi padre trabaja mucho."] },
    { type: "traduction", sens: "fr-en", question: "J'ai une sœur.", reponses: ["Tengo una hermana. / Yo tengo una hermana."] },
    { type: "ecoute", audio: "Mis padres viven en Lyon.", traduction: "Mes parents vivent à Lyon.", options: ["Mis padres viven en Lyon.", "Tengo dos hermanos.", "Su hija tiene seis años."], reponse: "Mis padres viven en Lyon." },
    { type: "traduction", sens: "fr-en", question: "Mes parents vivent à Lyon.", reponses: ["Mis padres viven en Lyon."] },
    { type: "ordre", question: "Mes grands-parents sont de Cadix.", mots: ["Mis", "abuelos", "son", "de", "Cádiz."], reponses: ["Mis abuelos son de Cádiz."] },
    { type: "dictee", audio: "Su hija tiene seis años.", traduction: "Sa fille a six ans.", reponses: ["Su hija tiene seis años."] },
  ],
});

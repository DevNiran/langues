Cours.lecon("espagnol", {
  id: "a1-u06-l03",
  titre: "Tener, ir, hacer",
  objectifs: ["Maîtriser trois irréguliers essentiels", "Dire où l'on va", "Dire qu'on a faim, froid, soif"],
  vocabulaire: [
    { id: "es.tener", en: "tener", fr: "avoir", exemple: { en: "Tienes un perro muy bonito.", fr: "Tu as un très beau chien." } },
    { id: "es.ir", en: "ir", fr: "aller", exemple: { en: "Voy al trabajo en metro.", fr: "Je vais au travail en métro." } },
    { id: "es.hacer", en: "hacer", fr: "faire", exemple: { en: "¿Qué haces mañana?", fr: "Que fais-tu demain ?" } },
    { id: "es.tener-hambre", en: "tener hambre", fr: "avoir faim", exemple: { en: "Tengo hambre y sed.", fr: "J'ai faim et soif." } },
    { id: "es.hace-frio", en: "hace frío", fr: "il fait froid", exemple: { en: "Hoy hace mucho frío.", fr: "Aujourd'hui, il fait très froid." } },
    { id: "es.la-compra", en: "la compra", fr: "les courses", exemple: { en: "Hago la compra los sábados.", fr: "Je fais les courses le samedi." } },
  ],
  grammaire: `## Trois verbes à savoir par cœur
| | tener | ir | hacer |
|---|---|---|---|
| yo | *tengo* | *voy* | *hago* |
| tú | *tienes* | *vas* | *haces* |
| él, ella | *tiene* | *va* | *hace* |
| nosotros | *tenemos* | *vamos* | *hacemos* |
| vosotros | *tenéis* | *vais* | *hacéis* |
| ellos | *tienen* | *van* | *hacen* |

## Al et del
*a + el = **al*** : *voy **al** cine* ; *de + el = **del***

## Avoir… et très
*Tengo **mucha** hambre.* — J'ai **très** faim (faim est un nom : *mucho*, pas *muy*).`,
  exercices: [
    { type: "trous", question: "Yo ___ al cine.", indice: "vais", reponses: ["voy"] },
    { type: "paires", paires: [["tener", "avoir"], ["ir", "aller"], ["hacer", "faire"], ["tener hambre", "avoir faim"], ["hace frío", "il fait froid"]] },
    { type: "trous", question: "Nosotros ___ dos gatos.", indice: "avons", reponses: ["tenemos"] },
    { type: "ordre", question: "Tu as un très beau chien.", mots: ["Tienes", "un", "perro", "muy", "bonito."], reponses: ["Tienes un perro muy bonito."] },
    { type: "traduction", sens: "fr-en", question: "Que fais-tu ?", reponses: ["¿Qué haces? / ¿Qué estás haciendo?"] },
    { type: "dictee", audio: "Voy al trabajo en metro.", traduction: "Je vais au travail en métro.", reponses: ["Voy al trabajo en metro."] },
    { type: "traduction", sens: "fr-en", question: "J'ai très faim.", reponses: ["Tengo mucha hambre."] },
    { type: "ecoute", audio: "¿Qué haces mañana?", traduction: "Que fais-tu demain ?", options: ["¿Qué haces mañana?", "Tengo hambre y sed.", "Hoy hace mucho frío."], reponse: "¿Qué haces mañana?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il fait froid. »", options: ["Hace frío.", "Es frío.", "Está haciendo de frío."], reponse: "Hace frío." },
    { type: "ordre", question: "Je fais les courses le samedi.", mots: ["Hago", "la", "compra", "los", "sábados."], reponses: ["Hago la compra los sábados."] },
    { type: "dictee", audio: "Hoy hace mucho frío.", traduction: "Aujourd'hui, il fait très froid.", reponses: ["Hoy hace mucho frío."] },
  ],
});

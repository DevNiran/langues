Cours.lecon("espagnol", {
  id: "a1-u02-l04",
  titre: "Pays et nationalités",
  objectifs: ["Dire sa nationalité", "Dire d'où l'on vient", "Parler des langues"],
  vocabulaire: [
    { id: "es.frances", en: "francés", fr: "français", note: "Féminin : francesa.", exemple: { en: "Mi padre es francés.", fr: "Mon père est français." } },
    { id: "es.espanola", en: "española", fr: "espagnole", exemple: { en: "Marta es española.", fr: "Marta est espagnole." } },
    { id: "es.mexicano", en: "mexicano", fr: "mexicain", exemple: { en: "Es un actor mexicano.", fr: "C'est un acteur mexicain." } },
    { id: "es.el-pais", en: "el país", fr: "le pays", exemple: { en: "¿De qué país eres?", fr: "De quel pays es-tu ?" } },
    { id: "es.vivir", en: "vivir", fr: "vivre / habiter", exemple: { en: "Vivo en Bélgica.", fr: "J'habite en Belgique." } },
    { id: "es.el-idioma", en: "el idioma", fr: "la langue", note: "Masculin.", exemple: { en: "El español es un idioma bonito.", fr: "L'espagnol est une belle langue." } },
  ],
  grammaire: `## D'où viens-tu ?
*¿De dónde eres?* — *Soy **de** Francia.*

## Former le féminin
| Masculin | Féminin |
|---|---|
| *mexicano* | *mexicana* |
| *francés* | *francesa* (sans accent) |
| *español* | *española* |
| *belga* | *belga* |

## Pas de majuscule
Nationalités et langues prennent une minuscule : *soy suizo, hablo francés*.

## Pas d'article devant le pays
*Francia es bonita.* — **La** France est belle.`,
  exercices: [
    { type: "trous", question: "Soy ___ Francia.", indice: "de", reponses: ["de"] },
    { type: "paires", paires: [["francés", "français"], ["española", "espagnole"], ["mexicano", "mexicain"], ["el país", "le pays"], ["vivir", "vivre / habiter"]] },
    { type: "trous", question: "Ana es español___.", indice: "terminaison du féminin", reponses: ["a"] },
    { type: "ordre", question: "Mon père est français.", mots: ["Mi", "padre", "es", "francés."], reponses: ["Mi padre es francés."] },
    { type: "traduction", sens: "fr-en", question: "D'où viens-tu ?", reponses: ["¿De dónde eres?"] },
    { type: "dictee", audio: "Marta es española.", traduction: "Marta est espagnole.", reponses: ["Marta es española."] },
    { type: "traduction", sens: "fr-en", question: "J'habite en Belgique.", reponses: ["Vivo en Bélgica. / Yo vivo en Bélgica."] },
    { type: "ecoute", audio: "Es un actor mexicano.", traduction: "C'est un acteur mexicain.", options: ["Es un actor mexicano.", "¿De qué país eres?", "Vivo en Bélgica."], reponse: "Es un actor mexicano." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "féminin de « francés »", options: ["francesa", "francésa", "francés"], reponse: "francesa" },
    { type: "ordre", question: "L'espagnol est une belle langue.", mots: ["El", "español", "es", "un", "idioma", "bonito."], reponses: ["El español es un idioma bonito."] },
    { type: "dictee", audio: "Vivo en Bélgica.", traduction: "J'habite en Belgique.", reponses: ["Vivo en Bélgica."] },
  ],
});

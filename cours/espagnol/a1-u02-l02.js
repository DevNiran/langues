Cours.lecon("espagnol", {
  id: "a1-u02-l02",
  titre: "Nosotros, vosotros, ellos",
  objectifs: ["Conjuguer ser au pluriel", "Distinguer vosotros et ustedes", "Parler d'un groupe"],
  vocabulaire: [
    { id: "es.somos", en: "somos", fr: "nous sommes", exemple: { en: "Somos hermanos.", fr: "Nous sommes frères." } },
    { id: "es.sois", en: "sois", fr: "vous êtes (vosotros)", exemple: { en: "¿Sois de Sevilla?", fr: "Vous êtes de Séville ?" } },
    { id: "es.son", en: "son", fr: "ils sont / elles sont", exemple: { en: "Ellos son muy simpáticos.", fr: "Ils sont très sympathiques." } },
    { id: "es.nosotros", en: "nosotros", fr: "nous", exemple: { en: "Nosotros somos franceses.", fr: "Nous, nous sommes français." } },
    { id: "es.vosotros", en: "vosotros", fr: "vous (plusieurs « tu »)", exemple: { en: "Vosotros sois mis amigos.", fr: "Vous êtes mes amis." } },
    { id: "es.ustedes", en: "ustedes", fr: "vous (poli, pluriel)", exemple: { en: "¿Ustedes son los padres?", fr: "Vous êtes les parents ?" } },
  ],
  grammaire: `## Ser au pluriel
| Pronom | Verbe |
|---|---|
| nosotros, nosotras | *somos* |
| vosotros, vosotras | *sois* |
| ellos, ellas, ustedes | *son* |

## Deux « vous » au pluriel
- **vosotros** : plusieurs personnes qu'on tutoie (Espagne)
- **ustedes** : plusieurs personnes qu'on vouvoie. En Amérique latine, *ustedes* sert dans **tous** les cas.

## Le féminin
Un groupe entièrement féminin : *nosotr**as***, *vosotr**as***, *ell**as***.`,
  exercices: [
    { type: "trous", question: "Nosotros ___ amigos.", indice: "sommes", reponses: ["somos"] },
    { type: "paires", paires: [["somos", "nous sommes"], ["sois", "vous êtes (vosotros)"], ["son", "ils sont / elles sont"], ["nosotros", "nous"], ["vosotros", "vous (plusieurs « tu »)"]] },
    { type: "trous", question: "Ellas ___ de Lima.", indice: "sont", reponses: ["son"] },
    { type: "ordre", question: "Vous êtes de Séville ?", mots: ["¿Sois", "de", "Sevilla?"], reponses: ["¿Sois de Sevilla?"] },
    { type: "traduction", sens: "fr-en", question: "Nous sommes français.", reponses: ["Somos franceses. / Nosotros somos franceses. / Somos francesas. / Nosotras somos francesas."] },
    { type: "dictee", audio: "Ellos son muy simpáticos.", traduction: "Ils sont très sympathiques.", reponses: ["Ellos son muy simpáticos."] },
    { type: "traduction", sens: "fr-en", question: "Ils sont très sympathiques.", reponses: ["Son muy simpáticos. / Ellos son muy simpáticos."] },
    { type: "ecoute", audio: "Nosotros somos franceses.", traduction: "Nous, nous sommes français.", options: ["Nosotros somos franceses.", "Vosotros sois mis amigos.", "¿Ustedes son los padres?"], reponse: "Nosotros somos franceses." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "En Amérique latine, « vous » à des amis :", options: ["ustedes", "vosotros", "usted"], reponse: "ustedes" },
    { type: "ordre", question: "Vous êtes les parents ?", mots: ["¿Ustedes", "son", "los", "padres?"], reponses: ["¿Ustedes son los padres?"] },
    { type: "dictee", audio: "Vosotros sois mis amigos.", traduction: "Vous êtes mes amis.", reponses: ["Vosotros sois mis amigos."] },
  ],
});

Cours.lecon("espagnol", {
  id: "c2-u04-l01",
  titre: "Leísmo, laísmo : le vi, lo vi",
  objectifs: ["Comprendre le leísmo", "Repérer le laísmo", "Choisir une norme et s'y tenir"],
  vocabulaire: [
    { id: "es.le-vi", en: "le vi", fr: "je l'ai vu (un homme, Espagne)", note: "Ailleurs : lo vi.", exemple: { en: "A Pablo le vi ayer.", fr: "Pablo, je l'ai vu hier." } },
    { id: "es.ayudar", en: "ayudar", fr: "aider", exemple: { en: "La ayudé a subir las maletas.", fr: "Je l'ai aidée à monter les valises." } },
    { id: "es.la-norma", en: "la norma", fr: "la norme", exemple: { en: "La norma admite dos formas.", fr: "La norme admet deux formes." } },
    { id: "es.el-uso", en: "el uso", fr: "l'usage", exemple: { en: "El uso cambia según el país.", fr: "L'usage change selon le pays." } },
    { id: "es.criticar", en: "criticar", fr: "critiquer", exemple: { en: "Muchos critican el laísmo.", fr: "Beaucoup critiquent le laïsme." } },
    { id: "es.le-dije-que-si", en: "le dije que sí", fr: "je lui ai dit oui", exemple: { en: "A Marta le dije que sí.", fr: "À Marta, j'ai dit oui." } },
  ],
  grammaire: `## Le système de base
| | Direct | Indirect |
|---|---|---|
| lui | *lo* : *lo vi* | *le* : *le dije* |
| elle | *la* : *la vi* | *le* : *le dije* |

## Les écarts
| Nom | Exemple | Statut |
|---|---|---|
| **leísmo** | *A Pablo **le** vi* (= *lo*) | admis pour **un homme**, au singulier |
| **laísmo** | « **La** dije que sí » (= *le*) | fautif, courant à Madrid |
| **loísmo** | « **Lo** dije que no » (= *le*) | fautif |

En Amérique : *lo vi*, partout.

## Le leísmo de politesse
Avec **usted**, *le* est accepté presque partout : *¿**Le** acompaño, señor?* — Je vous accompagne ?

## Que choisir ?
Le système de base (*lo, la, le*) est correct dans **tous** les pays : gardez-le.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« A Pablo le vi » : c'est du", options: ["leísmo", "laísmo", "seseo"], reponse: "leísmo" },
    { type: "paires", paires: [["le vi", "je l'ai vu (un homme, Espagne)"], ["ayudar", "aider"], ["la norma", "la norme"], ["el uso", "l'usage"], ["criticar", "critiquer"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« La dije que sí » est", options: ["critiqué", "obligatoire", "mexicain"], reponse: "critiqué" },
    { type: "ordre", question: "Pablo, je l'ai vu hier.", mots: ["A", "Pablo", "le", "vi", "ayer."], reponses: ["A Pablo le vi ayer."] },
    { type: "trous", question: "A Marta ___ dije la verdad. (norme)", indice: "lui", reponses: ["le"] },
    { type: "dictee", audio: "La ayudé a subir las maletas.", traduction: "Je l'ai aidée à monter les valises.", reponses: ["La ayudé a subir las maletas."] },
    { type: "trous", question: "A Marta ___ vi ayer.", indice: "la", reponses: ["la"] },
    { type: "ecoute", audio: "La norma admite dos formas.", traduction: "La norme admet deux formes.", options: ["La norma admite dos formas.", "El uso cambia según el país.", "Muchos critican el laísmo."], reponse: "La norma admite dos formas." },
    { type: "traduction", sens: "fr-en", question: "Pablo, je l'ai vu hier.", reponses: ["A Pablo lo vi ayer. / A Pablo le vi ayer."] },
    { type: "ordre", question: "À Marta, j'ai dit oui.", mots: ["A", "Marta", "le", "dije", "que", "sí."], reponses: ["A Marta le dije que sí."] },
    { type: "dictee", audio: "Muchos critican el laísmo.", traduction: "Beaucoup critiquent le laïsme.", reponses: ["Muchos critican el laísmo."] },
  ],
});

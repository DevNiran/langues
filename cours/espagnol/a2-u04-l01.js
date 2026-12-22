Cours.lecon("espagnol", {
  id: "a2-u04-l01",
  titre: "Más que, menos que, tan como",
  objectifs: ["Comparer", "Dire le plus et le moins", "Retenir mejor et peor"],
  vocabulaire: [
    { id: "es.mas-que", en: "más … que", fr: "plus … que", exemple: { en: "Juan es más alto que yo.", fr: "Juan est plus grand que moi." } },
    { id: "es.menos-que", en: "menos … que", fr: "moins … que", exemple: { en: "El bus es menos caro que el taxi.", fr: "Le bus est moins cher que le taxi." } },
    { id: "es.tan-como", en: "tan … como", fr: "aussi … que", exemple: { en: "Eres tan alta como tu madre.", fr: "Tu es aussi grande que ta mère." } },
    { id: "es.mejor", en: "mejor", fr: "meilleur / mieux", exemple: { en: "Este vino es mejor que el otro.", fr: "Ce vin est meilleur que l'autre." } },
    { id: "es.peor", en: "peor", fr: "pire", exemple: { en: "Hoy el tiempo es peor.", fr: "Aujourd'hui, le temps est pire." } },
    { id: "es.el-mas", en: "el más", fr: "le plus", exemple: { en: "Es el más joven de la clase.", fr: "C'est le plus jeune de la classe." } },
  ],
  grammaire: `## Comparer
| Idée | Forme |
|---|---|
| plus | *más alto **que*** |
| moins | *menos alto **que*** |
| autant (adjectif) | ***tan** alto **como*** |
| autant (nom) | ***tanto** dinero **como***, ***tantas** casas **como*** |

## Irréguliers
*bueno → mejor*, *malo → peor*, *grande → mayor* (âge), *pequeño → menor* (âge)

## Le superlatif
*la ciudad **más bonita del** mundo* — pas de deuxième article : « la ville **la** plus belle ».

## Très très : -ísimo
*caro → carísimo*, *mucho → muchísimo*`,
  exercices: [
    { type: "trous", question: "Ana es más joven ___ yo.", indice: "que", reponses: ["que"] },
    { type: "paires", paires: [["más … que", "plus … que"], ["menos … que", "moins … que"], ["tan … como", "aussi … que"], ["mejor", "meilleur / mieux"], ["peor", "pire"]] },
    { type: "trous", question: "Es tan guapo ___ su padre.", indice: "que", reponses: ["como"] },
    { type: "ordre", question: "Juan est plus grand que moi.", mots: ["Juan", "es", "más", "alto", "que", "yo."], reponses: ["Juan es más alto que yo."] },
    { type: "traduction", sens: "fr-en", question: "C'est le meilleur restaurant de la ville.", reponses: ["Es el mejor restaurante de la ciudad."] },
    { type: "dictee", audio: "El bus es menos caro que el taxi.", traduction: "Le bus est moins cher que le taxi.", reponses: ["El bus es menos caro que el taxi."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« autant d'argent que »", options: ["tanto dinero como", "tan dinero que", "tanto dinero que"], reponse: "tanto dinero como" },
    { type: "ecoute", audio: "Eres tan alta como tu madre.", traduction: "Tu es aussi grande que ta mère.", options: ["Eres tan alta como tu madre.", "Este vino es mejor que el otro.", "Hoy el tiempo es peor."], reponse: "Eres tan alta como tu madre." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Mon frère aîné »", options: ["mi hermano mayor", "mi hermano mejor", "mi hermano más viejo que mí"], reponse: "mi hermano mayor" },
    { type: "ordre", question: "C'est le plus jeune de la classe.", mots: ["Es", "el", "más", "joven", "de", "la", "clase."], reponses: ["Es el más joven de la clase."] },
    { type: "dictee", audio: "Hoy el tiempo es peor.", traduction: "Aujourd'hui, le temps est pire.", reponses: ["Hoy el tiempo es peor."] },
  ],
});

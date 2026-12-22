Cours.lecon("espagnol", {
  id: "b2-u06-l01",
  titre: "Argumenter",
  objectifs: ["Concéder et opposer", "Enchaîner des arguments", "Choisir le mode après aunque"],
  vocabulaire: [
    { id: "es.aunque", en: "aunque", fr: "bien que / même si", exemple: { en: "Aunque es tarde, no tengo sueño.", fr: "Bien qu'il soit tard, je n'ai pas sommeil." } },
    { id: "es.a-pesar-de", en: "a pesar de", fr: "malgré", exemple: { en: "A pesar de la lluvia, salimos.", fr: "Malgré la pluie, nous sommes sortis." } },
    { id: "es.por-lo-tanto", en: "por lo tanto", fr: "par conséquent", exemple: { en: "Por lo tanto, hay que actuar.", fr: "Par conséquent, il faut agir." } },
    { id: "es.ademas", en: "además", fr: "de plus", exemple: { en: "Además, es más barato.", fr: "De plus, c'est moins cher." } },
    { id: "es.en-cambio", en: "en cambio", fr: "en revanche", exemple: { en: "Ella, en cambio, prefiere el campo.", fr: "Elle, en revanche, préfère la campagne." } },
    { id: "es.por-un-lado", en: "por un lado", fr: "d'un côté", exemple: { en: "Por un lado es útil, por otro es caro.", fr: "D'un côté c'est utile, de l'autre c'est cher." } },
  ],
  grammaire: `## Aunque : deux modes
- **indicatif** = fait connu : *Aunque **llueve**, salgo.* — Bien qu'il pleuve…
- **subjonctif** = hypothèse : *Aunque **llueva**, saldré.* — Même s'il pleut…

## Organiser
| Fonction | Connecteurs |
|---|---|
| commencer | *en primer lugar, para empezar* |
| ajouter | *además, asimismo, incluso* |
| opposer | *sin embargo, no obstante, en cambio* |
| conclure | *por lo tanto, así que, en conclusión* |

## Sino ou pero ?
Après une négation qu'on corrige : ***sino*** — *No es rojo **sino** azul.* Avec un verbe : *sino **que***.`,
  exercices: [
    { type: "trous", question: "No es rojo ___ azul.", indice: "mais (correction)", reponses: ["sino"] },
    { type: "paires", paires: [["aunque", "bien que / même si"], ["a pesar de", "malgré"], ["por lo tanto", "par conséquent"], ["además", "de plus"], ["en cambio", "en revanche"]] },
    { type: "trous", question: "A ___ de la lluvia, salimos.", indice: "malgré", reponses: ["pesar"] },
    { type: "ordre", question: "Bien qu'il soit tard, je n'ai pas sommeil.", mots: ["Aunque", "es", "tarde,", "no", "tengo", "sueño."], reponses: ["Aunque es tarde, no tengo sueño."] },
    { type: "traduction", sens: "fr-en", question: "Bien qu'il soit riche, il n'est pas heureux.", reponses: ["Aunque es rico, no es feliz. / Aunque sea rico, no es feliz."] },
    { type: "dictee", audio: "A pesar de la lluvia, salimos.", traduction: "Malgré la pluie, nous sommes sortis.", reponses: ["A pesar de la lluvia, salimos."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Même s'il pleut demain, j'irai. »", options: ["Aunque llueva mañana, iré.", "Aunque llovió mañana, iré.", "A pesar llueve mañana, iré."], reponse: "Aunque llueva mañana, iré." },
    { type: "ecoute", audio: "Por lo tanto, hay que actuar.", traduction: "Par conséquent, il faut agir.", options: ["Por lo tanto, hay que actuar.", "Además, es más barato.", "Ella, en cambio, prefiere el campo."], reponse: "Por lo tanto, hay que actuar." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« en revanche »", options: ["en cambio", "en revancha", "además"], reponse: "en cambio" },
    { type: "ordre", question: "D'un côté c'est utile, de l'autre c'est cher.", mots: ["Por", "un", "lado", "es", "útil,", "por", "otro", "es", "caro."], reponses: ["Por un lado es útil, por otro es caro."] },
    { type: "dictee", audio: "Ella, en cambio, prefiere el campo.", traduction: "Elle, en revanche, préfère la campagne.", reponses: ["Ella, en cambio, prefiere el campo."] },
  ],
});

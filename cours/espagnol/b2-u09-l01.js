Cours.lecon("espagnol", {
  id: "b2-u09-l01",
  titre: "Cuando llegues, para que sepas",
  objectifs: ["Choisir le mode après cuando, aunque, donde", "Employer les conjonctions à subjonctif", "Parler du futur"],
  vocabulaire: [
    { id: "es.cuando-llegues", en: "cuando llegues", fr: "quand tu arriveras", exemple: { en: "Llámame cuando llegues.", fr: "Appelle-moi quand tu arriveras." } },
    { id: "es.aunque-llueva", en: "aunque llueva", fr: "même s'il pleut", exemple: { en: "Saldremos aunque llueva.", fr: "Nous sortirons même s'il pleut." } },
    { id: "es.para-que", en: "para que", fr: "pour que", exemple: { en: "Te lo digo para que lo sepas.", fr: "Je te le dis pour que tu le saches." } },
    { id: "es.antes-de-que", en: "antes de que", fr: "avant que", exemple: { en: "Vámonos antes de que cierren.", fr: "Partons avant qu'ils ne ferment." } },
    { id: "es.a-no-ser-que", en: "a no ser que", fr: "à moins que", exemple: { en: "Iré a no ser que llueva.", fr: "J'irai, à moins qu'il ne pleuve." } },
    { id: "es.en-cuanto-pueda", en: "en cuanto pueda", fr: "dès que je pourrai", exemple: { en: "Te escribo en cuanto pueda.", fr: "Je t'écris dès que je peux." } },
    { id: "es.busco-a-alguien-que", en: "busco a alguien que", fr: "je cherche quelqu'un qui", exemple: { en: "Busco a alguien que hable ruso.", fr: "Je cherche quelqu'un qui parle russe." } },
  ],
  grammaire: `## Futur ou habitude ?
| Indicatif : c'est un fait | Subjonctif : pas encore réel |
|---|---|
| *Cuando **llego**, ceno.* | *Cuando **llegue**, cenaré.* |
| *En cuanto **puede**, llama.* | *En cuanto **pueda**, llamará.* |
| *Hasta que **llegó**, esperé.* | *Esperaré hasta que **llegue**.* |

Jamais de futur après *cuando* : on ne dit pas « cuando llegaré ».

## Aunque
- *Aunque **llueve**, salgo.* — Il pleut (je le vois), je sors quand même : bien que.
- *Aunque **llueva**, saldré.* — Même s'il pleut (je ne sais pas).

## Existe-t-il ?
- *Conozco a alguien que **habla** ruso.* — cette personne existe
- *Busco a alguien que **hable** ruso.* — je ne sais pas si elle existe
- *No hay nadie que lo **sepa**.* — négation : subjonctif

## Toujours le subjonctif
*para que, sin que, antes de que, a menos que, a no ser que, con tal de que, en caso de que, como si* (+ imparfait) : *Habla **como si fuera** español.*`,
  exercices: [
    { type: "trous", question: "Llámame cuando ___ (llegar, tú).", indice: "tu arriveras", reponses: ["llegues"] },
    { type: "paires", paires: [["cuando llegues", "quand tu arriveras"], ["aunque llueva", "même s'il pleut"], ["para que", "pour que"], ["antes de que", "avant que"], ["a no ser que", "à moins que"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Quand j'arrive, je dîne. » (chaque jour)", options: ["Cuando llego, ceno.", "Cuando llegue, ceno.", "Cuando llegaré, ceno."], reponse: "Cuando llego, ceno." },
    { type: "ordre", question: "Appelle-moi quand tu arriveras.", mots: ["Llámame", "cuando", "llegues."], reponses: ["Llámame cuando llegues."] },
    { type: "trous", question: "Te lo digo para que lo ___ (saber, tú).", indice: "saches", reponses: ["sepas"] },
    { type: "dictee", audio: "Saldremos aunque llueva.", traduction: "Nous sortirons même s'il pleut.", reponses: ["Saldremos aunque llueva."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Je ne sais pas s'il pleuvra :", options: ["Aunque llueva, saldré.", "Aunque llueve, salgo.", "Aunque lloverá, salgo."], reponse: "Aunque llueva, saldré." },
    { type: "ecoute", audio: "Te lo digo para que lo sepas.", traduction: "Je te le dis pour que tu le saches.", options: ["Te lo digo para que lo sepas.", "Vámonos antes de que cierren.", "Iré a no ser que llueva."], reponse: "Te lo digo para que lo sepas." },
    { type: "traduction", sens: "fr-en", question: "Je cherche quelqu'un qui parle français.", reponses: ["Busco a alguien que hable francés. / Busco alguien que hable francés."] },
    { type: "ordre", question: "Je cherche quelqu'un qui parle russe.", mots: ["Busco", "a", "alguien", "que", "hable", "ruso."], reponses: ["Busco a alguien que hable ruso."] },
    { type: "dictee", audio: "Te escribo en cuanto pueda.", traduction: "Je t'écris dès que je peux.", reponses: ["Te escribo en cuanto pueda."] },
  ],
});

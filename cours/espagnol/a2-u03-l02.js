Cours.lecon("espagnol", {
  id: "a2-u03-l02",
  titre: "L'action et le décor",
  objectifs: ["Combiner imparfait et indefinido", "Séparer décor et événement", "Raconter une anecdote"],
  vocabulaire: [
    { id: "es.mientras", en: "mientras", fr: "pendant que", exemple: { en: "Mientras cocinaba, sonó el teléfono.", fr: "Pendant que je cuisinais, le téléphone a sonné." } },
    { id: "es.cuando", en: "cuando", fr: "quand", exemple: { en: "Dormía cuando llegaste.", fr: "Je dormais quand tu es arrivé." } },
    { id: "es.sonar", en: "sonar", fr: "sonner", exemple: { en: "El teléfono sonó tres veces.", fr: "Le téléphone a sonné trois fois." } },
    { id: "es.caerse", en: "caerse", fr: "tomber", exemple: { en: "Se cayó en la calle.", fr: "Il est tombé dans la rue." } },
    { id: "es.hacia-sol", en: "hacía sol", fr: "il y avait du soleil", exemple: { en: "Hacía sol y salimos.", fr: "Il y avait du soleil et nous sommes sortis." } },
    { id: "es.por-eso", en: "por eso", fr: "c'est pourquoi", exemple: { en: "Estaba cansado, por eso no fui.", fr: "J'étais fatigué, c'est pourquoi je n'y suis pas allé." } },
  ],
  grammaire: `## Le décor et l'action
| Imparfait | Indefinido |
|---|---|
| ce qui **était** | ce qui **s'est passé** |
| *Llovía.* | *Salimos.* |
| *Yo dormía…* | *…cuando sonó el teléfono.* |

C'est la même logique que l'imparfait et le passé composé français.

## Des verbes qui changent de sens
| Verbe | Imparfait | Indefinido |
|---|---|---|
| saber | *sabía* je savais | *supe* j'ai appris |
| conocer | *conocía* je connaissais | *conocí* j'ai rencontré |
| querer | *no quería* je ne voulais pas | *no quise* j'ai refusé |`,
  exercices: [
    { type: "trous", question: "Yo dormía cuando tú ___ (llegar).", indice: "es arrivé", reponses: ["llegaste"] },
    { type: "paires", paires: [["mientras", "pendant que"], ["cuando", "quand"], ["sonar", "sonner"], ["caerse", "tomber"], ["hacía sol", "il y avait du soleil"]] },
    { type: "trous", question: "___ (hacer) sol y salimos.", indice: "il faisait", reponses: ["Hacía"] },
    { type: "ordre", question: "Pendant que je cuisinais, le téléphone a sonné.", mots: ["Mientras", "cocinaba,", "sonó", "el", "teléfono."], reponses: ["Mientras cocinaba, sonó el teléfono."] },
    { type: "traduction", sens: "fr-en", question: "Je dormais quand le téléphone a sonné.", reponses: ["Dormía cuando sonó el teléfono. / Estaba durmiendo cuando sonó el teléfono."] },
    { type: "dictee", audio: "Dormía cuando llegaste.", traduction: "Je dormais quand tu es arrivé.", reponses: ["Dormía cuando llegaste."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai rencontré Ana en 2010. »", options: ["Conocí a Ana en 2010.", "Conocía a Ana en 2010.", "Encontraba Ana en 2010."], reponse: "Conocí a Ana en 2010." },
    { type: "ecoute", audio: "El teléfono sonó tres veces.", traduction: "Le téléphone a sonné trois fois.", options: ["El teléfono sonó tres veces.", "Se cayó en la calle.", "Hacía sol y salimos."], reponse: "El teléfono sonó tres veces." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le décor se met", options: ["à l'imparfait", "à l'indefinido", "au futur"], reponse: "à l'imparfait" },
    { type: "ordre", question: "J'étais fatigué, c'est pourquoi je n'y suis pas allé.", mots: ["Estaba", "cansado,", "por", "eso", "no", "fui."], reponses: ["Estaba cansado, por eso no fui."] },
    { type: "dictee", audio: "Hacía sol y salimos.", traduction: "Il y avait du soleil et nous sommes sortis.", reponses: ["Hacía sol y salimos."] },
  ],
});

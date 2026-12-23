Cours.lecon("espagnol", {
  id: "c1-u07-l01",
  titre: "Texte : parler deux langues",
  objectifs: ["Lire un texte de niveau journal", "Repérer les subjonctifs", "Défendre une idée"],
  vocabulaire: [
    { id: "es.el-bilinguismo", en: "el bilingüismo", fr: "le bilinguisme", exemple: { en: "El bilingüismo es una riqueza.", fr: "Le bilinguisme est une richesse." } },
    { id: "es.perjudicar", en: "perjudicar", fr: "nuire à", exemple: { en: "El ruido perjudica la concentración.", fr: "Le bruit nuit à la concentration." } },
    { id: "es.el-investigador", en: "el investigador", fr: "le chercheur", exemple: { en: "Los investigadores sostienen lo contrario.", fr: "Les chercheurs soutiennent le contraire." } },
    { id: "es.exagerar", en: "exagerar", fr: "exagérer", exemple: { en: "No conviene exagerar.", fr: "Il ne faut pas exagérer." } },
    { id: "es.un-topico", en: "un tópico", fr: "un cliché", exemple: { en: "No es más que un tópico.", fr: "Ce n'est qu'un cliché." } },
    { id: "es.depender-de", en: "depender de", fr: "dépendre de", exemple: { en: "Todo depende del tiempo.", fr: "Tout dépend du temps." } },
  ],
  grammaire: `## Le texte
*Durante mucho tiempo se creyó que el bilingüismo perjudicaba el desarrollo del niño.* *Hoy en día, los investigadores sostienen más bien lo contrario.*

*Quien habla dos lenguas se ve obligado a elegir constantemente entre ellas, sin siquiera darse cuenta.* *Semejante entrenamiento favorecería la concentración.*

*Ahora bien, tampoco conviene exagerar.* *El bilingüismo no nos hace más inteligentes: simplemente abre una puerta más.*

*Está muy extendido el tópico de que solo de niño se puede llegar a hablar bien un idioma.* *En realidad, todo depende de la frecuencia con la que se use.*

*Hablar otra lengua no consiste solo en traducir palabras, sino en mirar el mundo con otros ojos.*

## La traduction
Pendant longtemps, on a cru que le bilinguisme nuisait au développement de l'enfant. De nos jours, les chercheurs soutiennent plutôt le contraire. Celui qui parle deux langues se voit obligé de choisir constamment entre elles, sans même s'en rendre compte. Un tel entraînement favoriserait la concentration. Cela dit, il ne faut pas exagérer non plus : le bilinguisme ne nous rend pas plus intelligents, il ouvre simplement une porte de plus. Le cliché est très répandu selon lequel on ne peut arriver à bien parler une langue qu'enfant. En réalité, tout dépend de la fréquence à laquelle on l'emploie. Parler une autre langue ne consiste pas seulement à traduire des mots, mais à regarder le monde avec d'autres yeux.

## À repérer
- ***Quien** habla…* — celui qui parle
- ***favorecería*** — favoriserait, dit-on : conditionnel de prudence
- *ahora bien* — cela dit
- *no conviene* + infinitif — il vaut mieux ne pas
- *no solo en…, **sino** en…* — pas seulement…, mais : *sino* après une négation
- *la frecuencia con la que se **use*** — subjonctif : fréquence encore inconnue`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "¿Qué se creía antes?", options: ["que el bilingüismo era malo para los niños", "que el bilingüismo hacía inteligente", "que los adultos aprendían mejor"], reponse: "que el bilingüismo era malo para los niños" },
    { type: "paires", paires: [["el bilingüismo", "le bilinguisme"], ["perjudicar", "nuire à"], ["el investigador", "le chercheur"], ["exagerar", "exagérer"], ["un tópico", "un cliché"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Selon le texte, un adulte peut-il parler couramment ?", options: ["Oui, s'il emploie souvent la langue.", "Non, il faut commencer enfant.", "Oui, s'il est très intelligent."], reponse: "Oui, s'il emploie souvent la langue." },
    { type: "ordre", question: "Le bilinguisme est une richesse.", mots: ["El", "bilingüismo", "es", "una", "riqueza."], reponses: ["El bilingüismo es una riqueza."] },
    { type: "trous", question: "No es rojo, ___ azul.", indice: "mais", reponses: ["sino"] },
    { type: "dictee", audio: "El ruido perjudica la concentración.", traduction: "Le bruit nuit à la concentration.", reponses: ["El ruido perjudica la concentración."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ahora bien »", options: ["cela dit", "maintenant tout va bien", "tout à l'heure"], reponse: "cela dit" },
    { type: "ecoute", audio: "Los investigadores sostienen lo contrario.", traduction: "Les chercheurs soutiennent le contraire.", options: ["Los investigadores sostienen lo contrario.", "No conviene exagerar.", "No es más que un tópico."], reponse: "Los investigadores sostienen lo contrario." },
    { type: "traduction", sens: "fr-en", question: "Tout dépend du temps. (météo)", reponses: ["Todo depende del tiempo."] },
    { type: "ordre", question: "Tout dépend du temps.", mots: ["Todo", "depende", "del", "tiempo."], reponses: ["Todo depende del tiempo."] },
    { type: "dictee", audio: "No es más que un tópico.", traduction: "Ce n'est qu'un cliché.", reponses: ["No es más que un tópico."] },
  ],
});

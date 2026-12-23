Cours.lecon("espagnol", {
  id: "c2-u04-l03",
  titre: "¿Un cafecito? : adoucir avec un diminutif",
  objectifs: ["Adoucir une demande", "Entendre la nuance", "Ne pas en abuser"],
  vocabulaire: [
    { id: "es.un-poquito", en: "un poquito", fr: "un petit peu", exemple: { en: "Espera un poquito, por favor.", fr: "Attends un petit peu, s'il te plaît." } },
    { id: "es.el-cafecito", en: "el cafecito", fr: "le petit café", exemple: { en: "¿Nos tomamos un cafecito?", fr: "On se prend un petit café ?" } },
    { id: "es.la-palabrota", en: "la palabrota", fr: "le gros mot", exemple: { en: "No digas palabrotas.", fr: "Ne dis pas de gros mots." } },
    { id: "es.un-favorcito", en: "un favorcito", fr: "un petit service", exemple: { en: "¿Me haces un favorcito?", fr: "Tu me rends un petit service ?" } },
    { id: "es.la-cuentecita", en: "la cuentecita", fr: "la petite note, l'addition", note: "Dit avec le sourire.", exemple: { en: "¿Me trae la cuentecita?", fr: "Vous m'apportez l'addition ?" } },
    { id: "es.gordito", en: "gordito", fr: "un peu rond / « mon chou » (Amérique)", exemple: { en: "Hola, gordito, ¿cómo estás?", fr: "Salut, mon chou, comment vas-tu ?" } },
  ],
  grammaire: `## Petit… ou poli ?
| Phrase | Effet réel |
|---|---|
| *¿Me das un minut**ito**?* | je dérange le moins possible |
| *Está un poqu**ito** caro.* | c'est franchement cher, dit gentiment |
| *Tiene unos añ**itos**.* | il n'est plus tout jeune |
| *¡Qué list**illo**!* | gros malin ! (ironique) |

La **taille** n'a souvent rien à voir : un *cafecito* peut être grand.

## Tendresse
*Gordito, flaquita, viejito* sont affectueux en Amérique latine, entre proches. En Espagne, *gordito* peut blesser.

## À doser
En Espagne, trop de *-ito* chez un adulte sonne enfantin ; au Mexique, dans les Andes, ne pas en mettre peut paraître sec.`,
  exercices: [
    { type: "trous", question: "Un ___ (poco + -ito), por favor.", indice: "petit peu", reponses: ["poquito"] },
    { type: "paires", paires: [["un poquito", "un petit peu"], ["el cafecito", "le petit café"], ["la palabrota", "le gros mot"], ["un favorcito", "un petit service"], ["la cuentecita", "la petite note, l'addition"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Está un poquito caro. »", options: ["C'est cher, dit gentiment.", "C'est presque gratuit.", "C'est petit et cher."], reponse: "C'est cher, dit gentiment." },
    { type: "ordre", question: "Attends un petit peu, s'il te plaît.", mots: ["Espera", "un", "poquito,", "por", "favor."], reponses: ["Espera un poquito, por favor."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ¡Qué listillo! »", options: ["Gros malin !", "Que tu es prêt !", "Quelle petite liste !"], reponse: "Gros malin !" },
    { type: "dictee", audio: "¿Nos tomamos un cafecito?", traduction: "On se prend un petit café ?", reponses: ["¿Nos tomamos un cafecito?"] },
    { type: "traduction", sens: "fr-en", question: "Ne dis pas de gros mots.", reponses: ["No digas palabrotas. / No digas tacos."] },
    { type: "ecoute", audio: "No digas palabrotas.", traduction: "Ne dis pas de gros mots.", options: ["No digas palabrotas.", "¿Me haces un favorcito?", "¿Me trae la cuentecita?"], reponse: "No digas palabrotas." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Un « cafecito » est", options: ["un café proposé gentiment", "toujours un expresso", "un mauvais café"], reponse: "un café proposé gentiment" },
    { type: "ordre", question: "Salut, mon chou, comment vas-tu ?", mots: ["Hola,", "gordito,", "¿cómo", "estás?"], reponses: ["Hola, gordito, ¿cómo estás?"] },
    { type: "dictee", audio: "¿Me trae la cuentecita?", traduction: "Vous m'apportez l'addition ?", reponses: ["¿Me trae la cuentecita?"] },
  ],
});

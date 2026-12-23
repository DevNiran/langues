Cours.lecon("espagnol", {
  id: "a1-u12-l02",
  titre: "Me, te, le, nos : à qui ?",
  objectifs: ["Utiliser les pronoms indirects", "Dire à qui on donne", "Répéter la personne"],
  vocabulaire: [
    { id: "es.me", en: "me", fr: "me / à moi", exemple: { en: "¿Me das tu número?", fr: "Tu me donnes ton numéro ?" } },
    { id: "es.te", en: "te", fr: "te / à toi", exemple: { en: "Te escribo mañana.", fr: "Je t'écris demain." } },
    { id: "es.le", en: "le", fr: "lui / à lui / à elle", exemple: { en: "Le digo la verdad.", fr: "Je lui dis la vérité." } },
    { id: "es.nos", en: "nos", fr: "nous / à nous", exemple: { en: "Nos manda una foto.", fr: "Il nous envoie une photo." } },
    { id: "es.les", en: "les", fr: "leur / à eux", exemple: { en: "Les compro un regalo.", fr: "Je leur achète un cadeau." } },
    { id: "es.dar", en: "dar", fr: "donner", exemple: { en: "Le doy las gracias.", fr: "Je le remercie." } },
  ],
  grammaire: `## À qui ?
| | |
|---|---|
| *me* | me, à moi |
| *te* | te, à toi |
| *le* | lui ; à vous (usted) |
| *nos* | nous |
| *os* | vous |
| *les* | leur ; à vous (ustedes) |

## La place
Comme *lo, la* : **avant** le verbe (*Te escribo*), ou **collé** à l'infinitif (*Quiero escribir**te***).

## Le doublon normal
On répète souvent la personne : ***Le** doy el libro **a Ana**.* Ce n'est pas une faute, c'est l'usage.

## Dar et decir
| | dar | decir |
|---|---|---|
| yo | *doy* | *digo* |
| tú | *das* | *dices* |
| él, ella | *da* | *dice* |
| nosotros | *damos* | *decimos* |
| vosotros | *dais* | *decís* |
| ellos | *dan* | *dicen* |

Deux pronoms ensemble (*Se lo doy*) : une leçon y est consacrée en B1.`,
  exercices: [
    { type: "trous", question: "___ escribo a mi madre.", indice: "lui", reponses: ["Le"] },
    { type: "paires", paires: [["me", "me / à moi"], ["te", "te / à toi"], ["le", "lui / à lui / à elle"], ["nos", "nous / à nous"], ["les", "leur / à eux"]] },
    { type: "trous", question: "¿___ ayudas? (à moi)", indice: "me", reponses: ["Me"] },
    { type: "ordre", question: "Tu me donnes ton numéro ?", mots: ["¿Me", "das", "tu", "número?"], reponses: ["¿Me das tu número?"] },
    { type: "traduction", sens: "fr-en", question: "Tu me donnes ton numéro ?", reponses: ["¿Me das tu número?"] },
    { type: "dictee", audio: "Te escribo mañana.", traduction: "Je t'écris demain.", reponses: ["Te escribo mañana."] },
    { type: "traduction", sens: "fr-en", question: "Je leur achète un cadeau.", reponses: ["Les compro un regalo."] },
    { type: "ecoute", audio: "Le digo la verdad.", traduction: "Je lui dis la vérité.", options: ["Le digo la verdad.", "Nos manda una foto.", "Les compro un regalo."], reponse: "Le digo la verdad." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je veux t'écrire. »", options: ["Quiero escribirte.", "Quiero te escribir.", "Quiero escribir te."], reponse: "Quiero escribirte." },
    { type: "ordre", question: "Je le remercie.", mots: ["Le", "doy", "las", "gracias."], reponses: ["Le doy las gracias."] },
    { type: "dictee", audio: "Les compro un regalo.", traduction: "Je leur achète un cadeau.", reponses: ["Les compro un regalo."] },
  ],
});

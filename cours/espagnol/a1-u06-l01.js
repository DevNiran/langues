Cours.lecon("espagnol", {
  id: "a1-u06-l01",
  titre: "Les verbes en -ar",
  objectifs: ["Conjuguer les verbes en -ar", "Parler de ses activités", "Utiliser les verbes courants"],
  vocabulaire: [
    { id: "es.hablar", en: "hablar", fr: "parler", exemple: { en: "Hablo francés y español.", fr: "Je parle français et espagnol." } },
    { id: "es.trabajar", en: "trabajar", fr: "travailler", exemple: { en: "¿Trabajas en un banco?", fr: "Tu travailles dans une banque ?" } },
    { id: "es.comprar", en: "comprar", fr: "acheter", exemple: { en: "Compramos pan cada día.", fr: "Nous achetons du pain chaque jour." } },
    { id: "es.escuchar", en: "escuchar", fr: "écouter", exemple: { en: "Escucho música en casa.", fr: "J'écoute de la musique à la maison." } },
    { id: "es.tomar", en: "tomar", fr: "prendre (boire, manger)", exemple: { en: "Tomamos un café juntos.", fr: "Nous prenons un café ensemble." } },
    { id: "es.buscar", en: "buscar", fr: "chercher", exemple: { en: "Busco mis llaves.", fr: "Je cherche mes clés." } },
  ],
  grammaire: `## Hablar : le modèle
| | |
|---|---|
| yo | *habl**o*** |
| tú | *habl**as*** |
| él, ella, usted | *habl**a*** |
| nosotros | *habl**amos*** |
| vosotros | *habl**áis*** |
| ellos, ustedes | *habl**an*** |

Tous les verbes réguliers en **-ar** suivent ce modèle : c'est le groupe le plus nombreux.

## A devant une personne
Quand le complément est une personne, on ajoute **a** : *Busco **a** mi hermano.* mais *Busco mis llaves.*`,
  exercices: [
    { type: "trous", question: "Yo ___ (hablar) español.", indice: "parle", reponses: ["hablo"] },
    { type: "paires", paires: [["hablar", "parler"], ["trabajar", "travailler"], ["comprar", "acheter"], ["escuchar", "écouter"], ["tomar", "prendre (boire, manger)"]] },
    { type: "trous", question: "Ellos ___ (trabajar) mucho.", indice: "travaillent", reponses: ["trabajan"] },
    { type: "ordre", question: "Je parle français et espagnol.", mots: ["Hablo", "francés", "y", "español."], reponses: ["Hablo francés y español."] },
    { type: "trous", question: "Busco ___ mi hermano.", indice: "petit mot devant une personne", reponses: ["a"] },
    { type: "dictee", audio: "¿Trabajas en un banco?", traduction: "Tu travailles dans une banque ?", reponses: ["¿Trabajas en un banco?"] },
    { type: "traduction", sens: "fr-en", question: "Nous parlons français.", reponses: ["Hablamos francés. / Nosotros hablamos francés."] },
    { type: "ecoute", audio: "Compramos pan cada día.", traduction: "Nous achetons du pain chaque jour.", options: ["Compramos pan cada día.", "Escucho música en casa.", "Tomamos un café juntos."], reponse: "Compramos pan cada día." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« tu achètes »", options: ["compras", "compra", "compro"], reponse: "compras" },
    { type: "ordre", question: "Je cherche mes clés.", mots: ["Busco", "mis", "llaves."], reponses: ["Busco mis llaves."] },
    { type: "dictee", audio: "Tomamos un café juntos.", traduction: "Nous prenons un café ensemble.", reponses: ["Tomamos un café juntos."] },
  ],
});

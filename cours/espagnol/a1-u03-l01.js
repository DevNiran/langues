Cours.lecon("espagnol", {
  id: "a1-u03-l01",
  titre: "Les nombres de 0 à 20",
  objectifs: ["Compter de 0 à 20", "Donner un numéro", "Accorder un et una"],
  vocabulaire: [
    { id: "es.uno", en: "uno", fr: "un", exemple: { en: "Uno, dos, tres.", fr: "Un, deux, trois." } },
    { id: "es.cinco", en: "cinco", fr: "cinq", exemple: { en: "Tengo cinco libros.", fr: "J'ai cinq livres." } },
    { id: "es.diez", en: "diez", fr: "dix", exemple: { en: "Son diez euros.", fr: "Ça fait dix euros." } },
    { id: "es.quince", en: "quince", fr: "quinze", exemple: { en: "Hay quince alumnos.", fr: "Il y a quinze élèves." } },
    { id: "es.veinte", en: "veinte", fr: "vingt", exemple: { en: "Somos veinte personas.", fr: "Nous sommes vingt personnes." } },
    { id: "es.el-numero", en: "el número", fr: "le numéro / le nombre", exemple: { en: "¿Cuál es tu número?", fr: "Quel est ton numéro ?" } },
  ],
  grammaire: `## De 0 à 20
| | | | |
|---|---|---|---|
| 0 *cero* | 1 *uno* | 2 *dos* | 3 *tres* |
| 4 *cuatro* | 5 *cinco* | 6 *seis* | 7 *siete* |
| 8 *ocho* | 9 *nueve* | 10 *diez* | 11 *once* |
| 12 *doce* | 13 *trece* | 14 *catorce* | 15 *quince* |
| 16 *dieciséis* | 17 *diecisiete* | 18 *dieciocho* | 19 *diecinueve* |

20 se dit *veinte*.

## Uno devient un
Devant un nom masculin : ***un** libro* ; féminin : ***una** casa*.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "14", options: ["catorce", "cuatro", "cuarenta"], reponse: "catorce" },
    { type: "paires", paires: [["uno", "un"], ["cinco", "cinq"], ["diez", "dix"], ["quince", "quinze"], ["veinte", "vingt"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "7", options: ["siete", "seis", "sesenta"], reponse: "siete" },
    { type: "ordre", question: "Un, deux, trois.", mots: ["Uno,", "dos,", "tres."], reponses: ["Uno, dos, tres."] },
    { type: "trous", question: "Dos y tres son ___.", indice: "5", reponses: ["cinco"] },
    { type: "dictee", audio: "Tengo cinco libros.", traduction: "J'ai cinq livres.", reponses: ["Tengo cinco libros."] },
    { type: "traduction", sens: "fr-en", question: "J'ai dix livres.", reponses: ["Tengo diez libros. / Yo tengo diez libros."] },
    { type: "ecoute", audio: "Son diez euros.", traduction: "Ça fait dix euros.", options: ["Son diez euros.", "Hay quince alumnos.", "Somos veinte personas."], reponse: "Son diez euros." },
    { type: "traduction", sens: "fr-en", question: "onze, douze, treize", reponses: ["once, doce, trece"] },
    { type: "ordre", question: "Quel est ton numéro ?", mots: ["¿Cuál", "es", "tu", "número?"], reponses: ["¿Cuál es tu número?"] },
    { type: "dictee", audio: "Somos veinte personas.", traduction: "Nous sommes vingt personnes.", reponses: ["Somos veinte personas."] },
  ],
});

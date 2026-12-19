Cours.lecon("anglais", {
  id: "a1-u01-l03",
  titre: "L'alphabet et épeler",
  objectifs: ["Connaître la prononciation des 26 lettres", "Éviter les pièges e/i, g/j, a/r", "Demander et épeler un nom"],
  vocabulaire: [
    { id: "en.letter-a", en: "A", fr: "la lettre A (« eï »)", note: "Se prononce « eï », comme dans « day ». Ne pas confondre avec le « R » (« ar »).", exemple: { en: "A, B, C.", fr: "A, B, C." } },
    { id: "en.letter-e", en: "E", fr: "la lettre E (« i »)", note: "Piège n°1 : le E anglais se prononce « i ».", exemple: { en: "E for England.", fr: "E comme England." } },
    { id: "en.letter-i", en: "I", fr: "la lettre I (« aï »)", note: "Piège n°1 : le I anglais se prononce « aï ».", exemple: { en: "I for Italy.", fr: "I comme Italy." } },
    { id: "en.letter-g", en: "G", fr: "la lettre G (« dji »)", note: "Piège n°2 : le G anglais se prononce « dji ».", exemple: { en: "G for Germany.", fr: "G comme Germany." } },
    { id: "en.letter-j", en: "J", fr: "la lettre J (« djeï »)", note: "Piège n°2 : le J anglais se prononce « djeï ».", exemple: { en: "J for Japan.", fr: "J comme Japan." } },
    { id: "en.letter-r", en: "R", fr: "la lettre R (« ar »)", note: "Piège n°3 : le R se prononce « ar ».", exemple: { en: "R for Rome.", fr: "R comme Rome." } },
    { id: "en.letter-y", en: "Y", fr: "la lettre Y (« waï »)", exemple: { en: "Y for York.", fr: "Y comme York." } },
    { id: "en.letter-w", en: "W", fr: "la lettre W (« double you »)", exemple: { en: "W for Wales.", fr: "W comme Wales." } },
    { id: "en.double", en: "double", fr: "deux fois la même lettre", note: "Pour « ll » ou « tt », on dit « double L », « double T ».", exemple: { en: "Anna: A, double N, A.", fr: "Anna : A, deux N, A." } },
    { id: "en.name", en: "name", fr: "nom / prénom", exemple: { en: "My name is Tom.", fr: "Je m'appelle Tom." } },
    { id: "en.what-s-your-name", en: "what's your name?", fr: "comment tu t'appelles ? / comment vous appelez-vous ?", exemple: { en: "Hello! What's your name?", fr: "Bonjour ! Comment tu t'appelles ?" } },
    { id: "en.my-name-is", en: "my name is", fr: "je m'appelle", exemple: { en: "My name is Anna.", fr: "Je m'appelle Anna." } },
    { id: "en.how-do-you-spell-that", en: "how do you spell that?", fr: "comment ça s'écrit ? / pouvez-vous épeler ?", exemple: { en: "Smith? How do you spell that?", fr: "Smith ? Comment ça s'écrit ?" } },
  ],
  grammaire: `## L'alphabet anglais
Les lettres s'écrivent comme en français mais se prononcent différemment. Cliquez sur un mot en italique pour l'entendre.

| Groupe de sons | Lettres |
|---|---|
| son « eï » | *A*, *H*, *J*, *K* |
| son « i » | *B*, *C*, *D*, *E*, *G*, *P*, *T*, *V*, *Z* |
| son « è » | *F*, *L*, *M*, *N*, *S*, *X* |
| son « aï » | *I*, *Y* |
| son « ou » | *Q*, *U*, *W* |
| à part | *O* (« oou »), *R* (« ar ») |

## Les trois pièges des francophones
- **E** se dit « i » et **I** se dit « aï ».
- **G** se dit « dji » et **J** se dit « djeï ».
- **A** se dit « eï » et **R** se dit « ar ».

## Demander et donner son nom
- *What's your name?* — Comment tu t'appelles ?
- *My name is Anna.* — Je m'appelle Anna. (ou *I'm Anna.*)

*What's* = *What is*. **your** = ton, ta, votre ; **my** = mon, ma.

## Épeler
- *How do you spell that?* — Comment ça s'écrit ?
- *A, double N, A.* — Pour deux lettres identiques, on dit **double**.`,
  exercices: [
    { type: "ecoute", consigne: "Quelle lettre entendez-vous ?", audio: "E", traduction: "la lettre E", options: ["E", "I", "A"], reponse: "E", explication: "Le E anglais se prononce « i »." },
    { type: "ecoute", consigne: "Quelle lettre entendez-vous ?", audio: "I", traduction: "la lettre I", options: ["I", "E", "Y"], reponse: "I", explication: "Le I anglais se prononce « aï »." },
    { type: "ecoute", consigne: "Quelle lettre entendez-vous ?", audio: "G", traduction: "la lettre G", options: ["G", "J", "Z"], reponse: "G", explication: "Le G anglais se prononce « dji »." },
    { type: "qcm", consigne: "Comment se prononce la lettre J en anglais ?", question: "J", options: ["« djeï »", "« dji »", "« ji »"], reponse: "« djeï »" },
    { type: "qcm", consigne: "Comment se prononce la lettre R en anglais ?", question: "R", options: ["« ar »", "« eï »", "« èr »"], reponse: "« ar »" },
    { type: "traduction", sens: "fr-en", question: "Comment tu t'appelles ?", reponses: ["What's your name? / What is your name?"] },
    { type: "traduction", sens: "fr-en", question: "Je m'appelle Anna.", reponses: ["My name is Anna. / I'm Anna. / I am Anna."] },
    { type: "ordre", question: "Comment ça s'écrit ?", mots: ["How", "do", "you", "spell", "that?"], reponses: ["How do you spell that?"] },
    { type: "trous", question: "My ___ is Tom.", indice: "nom", reponses: ["name"] },
    { type: "dictee", consigne: "Un client épelle son nom. Écrivez le nom (en un mot).", audio: "B, R, O, W, N", traduction: "Brown", reponses: ["Brown / B R O W N"] },
    { type: "dictee", consigne: "Écrivez le nom épelé (en un mot).", audio: "J, A, M, E, S", traduction: "James", reponses: ["James / J A M E S"] },
    { type: "qcm", consigne: "Comment épeler « Emma » ?", question: "Emma", options: ["E, double M, A", "E, M, M, E", "I, double M, A"], reponse: "E, double M, A" },
    { type: "traduction", sens: "en-fr", question: "What's your name?", reponses: ["Comment tu t'appelles ? / Comment vous appelez-vous ? / Quel est ton nom ? / Quel est votre nom ?"] },
    { type: "dictee", audio: "My name is Anna. A, double N, A.", traduction: "Je m'appelle Anna. A, deux N, A.", reponses: ["My name is Anna. A, double N, A."] },
  ],
});

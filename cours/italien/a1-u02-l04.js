Cours.lecon("italien", {
  id: "a1-u02-l04",
  titre: "Le pluriel des noms",
  objectifs: ["Former le pluriel", "Choisir i, gli, le", "Retenir les pluriels particuliers"],
  vocabulaire: [
    { id: "it.i-libri", en: "i libri", fr: "les livres", exemple: { en: "I libri sono nuovi.", fr: "Les livres sont neufs." } },
    { id: "it.gli-amici", en: "gli amici", fr: "les amis", exemple: { en: "Gli amici di Sara sono simpatici.", fr: "Les amis de Sara sont sympathiques." } },
    { id: "it.le-case", en: "le case", fr: "les maisons", exemple: { en: "Le case sono vecchie.", fr: "Les maisons sont vieilles." } },
    { id: "it.l-uomo", en: "l'uomo", fr: "l'homme", note: "Pluriel irrégulier : uomini.", exemple: { en: "Gli uomini sono stanchi.", fr: "Les hommes sont fatigués." } },
    { id: "it.la-mano", en: "la mano", fr: "la main", note: "Féminin en -o ! Pluriel : le mani.", exemple: { en: "Ho le mani fredde.", fr: "J'ai les mains froides." } },
    { id: "it.il-problema", en: "il problema", fr: "le problème", note: "Masculin en -a ! Pluriel : i problemi.", exemple: { en: "Abbiamo due problemi.", fr: "Nous avons deux problèmes." } },
  ],
  grammaire: `## La dernière voyelle change
| Singulier | Pluriel | Exemple |
|---|---|---|
| -o (m.) | -i | *libro → libri* |
| -a (f.) | -e | *casa → case* |
| -e (m. ou f.) | -i | *notte → notti* |
| accent, consonne | rien | *città → città, bar → bar* |

## Les articles pluriels
| Singulier | Pluriel |
|---|---|
| il | *i* |
| lo, l' (m.) | *gli* |
| la, l' (f.) | *le* |

## Garder le son
*amica → ami**che***, *lago → la**ghi*** (lacs), *banca → ban**che*** : on ajoute un **h**. Mais *amico → ami**ci***.

## Pluriels à retenir
*l'uomo → gli uomini*, *la mano → le mani*, *l'uovo → le uova* (œufs), *il problema → i problemi*`,
  exercices: [
    { type: "trous", question: "___ amici di Sara", indice: "les", reponses: ["Gli"] },
    { type: "paires", paires: [["i libri", "les livres"], ["gli amici", "les amis"], ["le case", "les maisons"], ["l'uomo", "l'homme"], ["la mano", "la main"]] },
    { type: "trous", question: "Due cas___", indice: "terminaison du pluriel", reponses: ["e"] },
    { type: "ordre", question: "Les livres sont neufs.", mots: ["I", "libri", "sono", "nuovi."], reponses: ["I libri sono nuovi."] },
    { type: "traduction", sens: "fr-en", question: "Les livres sont neufs.", reponses: ["I libri sono nuovi."] },
    { type: "dictee", audio: "Gli amici di Sara sono simpatici.", traduction: "Les amis de Sara sont sympathiques.", reponses: ["Gli amici di Sara sono simpatici."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "pluriel de « la notte »", options: ["le notti", "le notte", "i notti"], reponse: "le notti" },
    { type: "ecoute", audio: "Le case sono vecchie.", traduction: "Les maisons sont vieilles.", options: ["Le case sono vecchie.", "Gli uomini sono stanchi.", "Ho le mani fredde."], reponse: "Le case sono vecchie." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "pluriel de « la città »", options: ["le città", "le citte", "le cittai"], reponse: "le città" },
    { type: "ordre", question: "Nous avons deux problèmes.", mots: ["Abbiamo", "due", "problemi."], reponses: ["Abbiamo due problemi."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "pluriel de « l'amica »", options: ["le amiche", "le amice", "gli amiche"], reponse: "le amiche" },
    { type: "dictee", audio: "Ho le mani fredde.", traduction: "J'ai les mains froides.", reponses: ["Ho le mani fredde."] },
  ],
});

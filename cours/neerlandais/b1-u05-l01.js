Cours.lecon("neerlandais", {
  id: "b1-u05-l01",
  titre: "Toch, maar, even, hoor",
  objectifs: ["Sentir les particules", "Adoucir une demande", "Nuancer une phrase"],
  vocabulaire: [
    { id: "nl.toch", en: "toch", fr: "quand même / n'est-ce pas", exemple: { en: "Je komt toch wel?", fr: "Tu viens quand même, hein ?" } },
    { id: "nl.maar-b1-u05-l01", en: "maar", fr: "donc / allez (particule)", exemple: { en: "Ga maar zitten.", fr: "Assieds-toi donc." } },
    { id: "nl.even", en: "even", fr: "un petit moment", exemple: { en: "Kun je even wachten?", fr: "Tu peux attendre un petit moment ?" } },
    { id: "nl.hoor", en: "hoor", fr: "(rassurant, amical)", exemple: { en: "Geen probleem, hoor!", fr: "Pas de souci, va !" } },
    { id: "nl.wel", en: "wel", fr: "bien / si (affirmation)", exemple: { en: "Ik vind het wel leuk.", fr: "Moi, j'aime bien." } },
    { id: "nl.eens", en: "eens", fr: "un peu / une fois", exemple: { en: "Kijk eens wat ik heb!", fr: "Regarde un peu ce que j'ai !" } },
  ],
  grammaire: `## Des mots d'attitude
| Particule | Effet | Exemple |
|---|---|---|
| **even** | c'est rapide, sans effort | *Wacht **even**.* |
| **maar** | encourage, autorise | *Kom **maar** binnen.* |
| **eens** | invite | *Kom **eens** langs.* |
| **toch** | attend un accord, rappelle | *Dat weet je **toch**?* |
| **hoor** | adoucit, à la fin | *Ja **hoor**!* |
| **wel** | contredit un « non » | *Ik kom **wel**!* |
| **gewoon** | tout simplement | *Doe **gewoon** mee.* |
| **zeg** | attire l'attention | *Leuk, **zeg**!* |

## L'empilement
*Kom **toch eens even** langs!* Plus il y en a, plus c'est chaleureux.

## Sans particule, c'est sec
*Ga zitten!* (ordre) / *Ga **maar even** zitten.* (invitation)`,
  exercices: [
    { type: "trous", question: "Wacht ___, ik kom.", indice: "un petit moment", reponses: ["even"] },
    { type: "paires", paires: [["toch", "quand même / n'est-ce pas"], ["maar", "donc / allez (particule)"], ["even", "un petit moment"], ["hoor", "(rassurant, amical)"], ["wel", "bien / si (affirmation)"]] },
    { type: "trous", question: "Kom ___ binnen!", indice: "(encourage)", reponses: ["maar"] },
    { type: "ordre", question: "Tu viens quand même, hein ?", mots: ["Je", "komt", "toch", "wel?"], reponses: ["Je komt toch wel?"] },
    { type: "trous", question: "Geen probleem, ___!", indice: "(rassure)", reponses: ["hoor"] },
    { type: "dictee", audio: "Ga maar zitten.", traduction: "Assieds-toi donc.", reponses: ["Ga maar zitten."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ik kom wel! »", options: ["Si, je viens !", "Je viens peut-être.", "Je ne viens pas."], reponse: "Si, je viens !" },
    { type: "ecoute", audio: "Kun je even wachten?", traduction: "Tu peux attendre un petit moment ?", options: ["Kun je even wachten?", "Geen probleem, hoor!", "Ik vind het wel leuk."], reponse: "Kun je even wachten?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "La plus chaleureuse :", options: ["Ga maar even zitten.", "Ga zitten!", "Zitten!"], reponse: "Ga maar even zitten." },
    { type: "ordre", question: "Regarde un peu ce que j'ai !", mots: ["Kijk", "eens", "wat", "ik", "heb!"], reponses: ["Kijk eens wat ik heb!"] },
    { type: "dictee", audio: "Ik vind het wel leuk.", traduction: "Moi, j'aime bien.", reponses: ["Ik vind het wel leuk."] },
  ],
});

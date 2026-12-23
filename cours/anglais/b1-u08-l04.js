Cours.lecon("anglais", {
  id: "b1-u08-l04",
  titre: "So ou such ? Si, tellement",
  objectifs: ["Renforcer un adjectif", "Renforcer un nom", "Dire « si… que »"],
  vocabulaire: [
    { id: "en.so-b1-u08-l02", en: "so", fr: "si / tellement (+ adjectif)", exemple: { en: "The exam was so difficult!", fr: "L'examen était si difficile !" } },
    { id: "en.such-a", en: "such a", fr: "un(e) si / tellement (+ nom)", exemple: { en: "It's such a beautiful place!", fr: "C'est un si bel endroit !" } },
    { id: "en.so-much", en: "so much", fr: "tellement (de)", exemple: { en: "We had so much fun!", fr: "Nous nous sommes tellement amusés !" } },
    { id: "en.so-many", en: "so many", fr: "tant de / tellement de", exemple: { en: "There were so many people.", fr: "Il y avait tellement de monde." } },
    { id: "en.such", en: "such", fr: "de si / de tels", exemple: { en: "They're such nice people.", fr: "Ce sont des gens si gentils." } },
    { id: "en.so-that-b1-u08-l04", en: "so that", fr: "si bien que / pour que", note: "Ici, l'adjectif se glisse entre so et that.", exemple: { en: "It was so cold that we left.", fr: "Il faisait si froid que nous sommes partis." } },
  ],
  grammaire: `## So ou such ?
| Mot | Suivi de | Exemple |
|---|---|---|
| so | adjectif ou adverbe seul | *It's **so** cold!* |
| such a | adjectif + nom singulier | *It's **such a** cold day!* |
| such | adjectif + pluriel ou indénombrable | *They're **such** nice people!* |
| so much | nom indénombrable | *so much **time*** |
| so many | nom pluriel | *so many **people*** |

Le test : y a-t-il un **nom** après l'adjectif ? Oui → *such*. Non → *so*.

## Si… que
- *It was **so** hot **that** we couldn't sleep.*
- *It was **such a** hot night **that** we couldn't sleep.*

À l'oral, *that* tombe souvent.

## Comme c'est beau !
- *How beautiful!* — Que c'est beau !
- *What a beautiful place!* — Quel bel endroit !`,
  exercices: [
    { type: "trous", question: "It's ___ a beautiful place!", indice: "un si bel endroit", reponses: ["such"] },
    { type: "paires", paires: [["so", "si / tellement (+ adjectif)"], ["such a", "un(e) si / tellement (+ nom)"], ["so much", "tellement (de)"], ["so many", "tant de / tellement de"], ["such", "de si / de tels"]] },
    { type: "trous", question: "It was ___ hot that we couldn't sleep.", indice: "si", reponses: ["so"] },
    { type: "ordre", question: "L'examen était si difficile !", mots: ["The", "exam", "was", "so", "difficult!"], reponses: ["The exam was so difficult!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« des gens si gentils »", options: ["such nice people", "so nice people", "such a nice people"], reponse: "such nice people" },
    { type: "dictee", audio: "It's such a beautiful place!", traduction: "C'est un si bel endroit !", reponses: ["It's such a beautiful place! / It is such a beautiful place!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« tellement de monde »", options: ["so many people", "so much people", "such many people"], reponse: "so many people" },
    { type: "ecoute", audio: "We had so much fun!", traduction: "Nous nous sommes tellement amusés !", options: ["We had so much fun!", "There were so many people.", "They're such nice people."], reponse: "We had so much fun!" },
    { type: "traduction", sens: "fr-en", question: "Quel bel endroit !", reponses: ["What a beautiful place!"] },
    { type: "ordre", question: "Il faisait si froid que nous sommes partis.", mots: ["It", "was", "so", "cold", "that", "we", "left."], reponses: ["It was so cold that we left."] },
    { type: "dictee", audio: "They're such nice people.", traduction: "Ce sont des gens si gentils.", reponses: ["They're such nice people. / They are such nice people."] },
  ],
});

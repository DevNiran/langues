Cours.lecon("anglais", {
  id: "c2-u04-l03",
  titre: "Les références que tout le monde partage",
  objectifs: ["Saisir des allusions littéraires", "Reconnaître des images courantes", "Les employer à propos"],
  vocabulaire: [
    { id: "en.catch-22", en: "catch-22", fr: "situation sans issue", note: "D'après le roman de Joseph Heller.", exemple: { en: "It's a real catch-22 situation.", fr: "C'est une situation vraiment sans issue." } },
    { id: "en.the-elephant-in-the-room", en: "the elephant in the room", fr: "le sujet que tous évitent", exemple: { en: "Money is the elephant in the room.", fr: "L'argent est le sujet que tout le monde évite." } },
    { id: "en.big-brother", en: "Big Brother", fr: "la surveillance généralisée", note: "D'après 1984, de George Orwell.", exemple: { en: "Big Brother is watching you.", fr: "Big Brother vous regarde." } },
    { id: "en.a-wild-goose-chase", en: "a wild goose chase", fr: "une recherche inutile", note: "Expression popularisée par Shakespeare.", exemple: { en: "They sent us on a wild goose chase.", fr: "Ils nous ont envoyés chercher en vain." } },
    { id: "en.the-green-eyed-monster", en: "the green-eyed monster", fr: "la jalousie", note: "Shakespeare, Othello.", exemple: { en: "Beware of the green-eyed monster.", fr: "Méfie-toi de la jalousie." } },
    { id: "en.achilles-heel", en: "Achilles' heel", fr: "le talon d'Achille", exemple: { en: "Grammar is my Achilles' heel.", fr: "La grammaire est mon talon d'Achille." } },
  ],
  grammaire: `## Tout droit de Shakespeare
| Expression | Sens |
|---|---|
| *to be or not to be* (*Hamlet*) | la grande hésitation |
| *the green-eyed monster* (*Othello*) | la jalousie |
| *break the ice* | briser la glace |
| *all's well that ends well* | tout est bien qui finit bien |
| *a wild goose chase* | une recherche inutile |

## Des romans
- *Big Brother*, *Newspeak* (la novlangue) — *1984*, George Orwell
- *a catch-22* — un cercle vicieux, Joseph Heller
- *a Scrooge* — un avare, Charles Dickens
- *Jekyll and Hyde* — une double personnalité, R. L. Stevenson

## De l'histoire et du sport
- *to meet one's Waterloo* — subir une défaite définitive
- *it's not cricket* — ce n'est pas fair-play (britannique)
- *a ballpark figure* — un ordre de grandeur (baseball, États-Unis)

## Les citer
Souvent à moitié : *Well, all's well…* L'autre termine dans sa tête.`,
  exercices: [
    { type: "trous", question: "The elephant in the ___", indice: "le sujet que tous évitent", reponses: ["room"] },
    { type: "paires", paires: [["catch-22", "situation sans issue"], ["the elephant in the room", "le sujet que tous évitent"], ["Big Brother", "la surveillance généralisée"], ["a wild goose chase", "une recherche inutile"], ["the green-eyed monster", "la jalousie"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« He's a real Scrooge. »", options: ["Il est très avare.", "Il est très malin.", "Il est très bavard."], reponse: "Il est très avare." },
    { type: "ordre", question: "C'est une situation vraiment sans issue.", mots: ["It's", "a", "real", "catch-22", "situation."], reponses: ["It's a real catch-22 situation."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« a ballpark figure »", options: ["un ordre de grandeur", "un chiffre exact", "un joueur célèbre"], reponse: "un ordre de grandeur" },
    { type: "dictee", audio: "Money is the elephant in the room.", traduction: "L'argent est le sujet que tout le monde évite.", reponses: ["Money is the elephant in the room."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« It's a catch-22. »", options: ["C'est un cercle vicieux.", "C'est un jeu d'équipe.", "C'est une aubaine."], reponse: "C'est un cercle vicieux." },
    { type: "ecoute", audio: "Big Brother is watching you.", traduction: "Big Brother vous regarde.", options: ["Big Brother is watching you.", "They sent us on a wild goose chase.", "Beware of the green-eyed monster."], reponse: "Big Brother is watching you." },
    { type: "trous", question: "All's well that ___ well.", indice: "finit", reponses: ["ends"] },
    { type: "ordre", question: "La grammaire est mon talon d'Achille.", mots: ["Grammar", "is", "my", "Achilles'", "heel."], reponses: ["Grammar is my Achilles' heel."] },
    { type: "dictee", audio: "Beware of the green-eyed monster.", traduction: "Méfie-toi de la jalousie.", reponses: ["Beware of the green-eyed monster."] },
  ],
});

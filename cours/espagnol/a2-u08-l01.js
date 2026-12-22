Cours.lecon("espagnol", {
  id: "a2-u08-l01",
  titre: "La double négation",
  objectifs: ["Dire jamais, rien, personne", "Placer les mots négatifs", "Maîtriser la double négation"],
  vocabulaire: [
    { id: "es.nunca", en: "nunca", fr: "jamais", exemple: { en: "Nunca como carne.", fr: "Je ne mange jamais de viande." } },
    { id: "es.nada", en: "nada", fr: "rien", exemple: { en: "No quiero nada, gracias.", fr: "Je ne veux rien, merci." } },
    { id: "es.nadie", en: "nadie", fr: "personne", exemple: { en: "Nadie sabe la respuesta.", fr: "Personne ne connaît la réponse." } },
    { id: "es.ninguno", en: "ninguno", fr: "aucun", note: "Ningún devant un masculin.", exemple: { en: "No tengo ningún problema.", fr: "Je n'ai aucun problème." } },
    { id: "es.algo", en: "algo", fr: "quelque chose", exemple: { en: "¿Quieres comer algo?", fr: "Veux-tu manger quelque chose ?" } },
    { id: "es.alguien", en: "alguien", fr: "quelqu'un", exemple: { en: "¿Hay alguien en casa?", fr: "Il y a quelqu'un à la maison ?" } },
  ],
  grammaire: `## Deux places possibles
| Avant le verbe : sans no | Après le verbe : avec no |
|---|---|
| ***Nunca** bebo.* | ***No** bebo **nunca**.* |
| ***Nadie** viene.* | ***No** viene **nadie**.* |

La double négation est **obligatoire** quand le mot négatif suit le verbe.

## Les paires
| + | − |
|---|---|
| *algo* | *nada* |
| *alguien* | *nadie* |
| *alguno* | *ninguno* |
| *siempre* | *nunca* |

## Une personne : a nadie
*No conozco **a nadie**.* — Je ne connais personne.`,
  exercices: [
    { type: "trous", question: "No quiero ___.", indice: "rien", reponses: ["nada"] },
    { type: "paires", paires: [["nunca", "jamais"], ["nada", "rien"], ["nadie", "personne"], ["ninguno", "aucun"], ["algo", "quelque chose"]] },
    { type: "trous", question: "___ sabe la verdad.", indice: "personne", reponses: ["Nadie"] },
    { type: "ordre", question: "Je ne mange jamais de viande.", mots: ["Nunca", "como", "carne."], reponses: ["Nunca como carne."] },
    { type: "traduction", sens: "fr-en", question: "Je ne connais personne.", reponses: ["No conozco a nadie."] },
    { type: "dictee", audio: "No quiero nada, gracias.", traduction: "Je ne veux rien, merci.", reponses: ["No quiero nada, gracias."] },
    { type: "traduction", sens: "fr-en", question: "Je ne mange jamais de viande.", reponses: ["Nunca como carne. / No como nunca carne. / No como carne nunca."] },
    { type: "ecoute", audio: "Nadie sabe la respuesta.", traduction: "Personne ne connaît la réponse.", options: ["Nadie sabe la respuesta.", "No tengo ningún problema.", "¿Quieres comer algo?"], reponse: "Nadie sabe la respuesta." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle phrase est correcte ?", options: ["No viene nadie.", "Viene nadie.", "No nadie viene."], reponse: "No viene nadie." },
    { type: "ordre", question: "Il y a quelqu'un à la maison ?", mots: ["¿Hay", "alguien", "en", "casa?"], reponses: ["¿Hay alguien en casa?"] },
    { type: "dictee", audio: "¿Quieres comer algo?", traduction: "Veux-tu manger quelque chose ?", reponses: ["¿Quieres comer algo?"] },
  ],
});

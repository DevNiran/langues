Cours.lecon("anglais", {
  id: "a1-u07-l01",
  titre: "There is / there are",
  objectifs: ["Dire ce qu'il y a dans une pièce", "Poser la question", "Nommer les pièces"],
  vocabulaire: [
    { id: "en.there-is", en: "there is", fr: "il y a (un seul)", exemple: { en: "There is a table in the kitchen.", fr: "Il y a une table dans la cuisine." } },
    { id: "en.there-are", en: "there are", fr: "il y a (plusieurs)", exemple: { en: "There are two bedrooms.", fr: "Il y a deux chambres." } },
    { id: "en.kitchen", en: "kitchen", fr: "cuisine", exemple: { en: "The kitchen is very small.", fr: "La cuisine est très petite." } },
    { id: "en.bedroom", en: "bedroom", fr: "chambre", exemple: { en: "My bedroom is upstairs.", fr: "Ma chambre est à l'étage." } },
    { id: "en.bathroom", en: "bathroom", fr: "salle de bains", exemple: { en: "Is there a bathroom here?", fr: "Est-ce qu'il y a une salle de bains ici ?" } },
    { id: "en.living-room", en: "living room", fr: "salon", exemple: { en: "The television is in the living room.", fr: "La télévision est dans le salon." } },
    { id: "en.garden", en: "garden", fr: "jardin", exemple: { en: "There isn't a garden.", fr: "Il n'y a pas de jardin." } },
    { id: "en.under", en: "under", fr: "sous", exemple: { en: "The cat is under the bed.", fr: "Le chat est sous le lit." } },
  ],
  grammaire: `## Il y a : singulier ou pluriel
| | Singulier | Pluriel |
|---|---|---|
| + | *There is a chair.* | *There are four chairs.* |
| − | *There isn't a chair.* | *There aren't any chairs.* |
| ? | *Is there a chair?* | *Are there any chairs?* |

Forme courte : *There's a chair.*

## Répondre
*Yes, there is.* / *No, there isn't.* — *Yes, there are.* / *No, there aren't.*

## Où ?
*in* (dans), *on* (sur), *under* (sous), *next to* (à côté de), *behind* (derrière), *between* (entre).

## Attention
« Il y a » + une durée au passé ne se dit pas *there is* : *two years **ago*** — il y a deux ans.`,
  exercices: [
    { type: "trous", question: "There ___ two bedrooms.", indice: "être, pluriel", reponses: ["are"] },
    { type: "paires", paires: [["there is", "il y a (un seul)"], ["there are", "il y a (plusieurs)"], ["kitchen", "cuisine"], ["bedroom", "chambre"], ["bathroom", "salle de bains"]] },
    { type: "trous", question: "There ___ a cat under the table.", indice: "être, singulier", reponses: ["is / 's"] },
    { type: "ordre", question: "Il y a une table dans la cuisine.", mots: ["There", "is", "a", "table", "in", "the", "kitchen."], reponses: ["There is a table in the kitchen."] },
    { type: "traduction", sens: "fr-en", question: "Il y a une table dans la cuisine.", reponses: ["There is a table in the kitchen. / There's a table in the kitchen."] },
    { type: "dictee", audio: "There are two bedrooms.", traduction: "Il y a deux chambres.", reponses: ["There are two bedrooms."] },
    { type: "traduction", sens: "fr-en", question: "Est-ce qu'il y a un jardin ?", reponses: ["Is there a garden?"] },
    { type: "ecoute", audio: "The kitchen is very small.", traduction: "La cuisine est très petite.", options: ["The kitchen is very small.", "My bedroom is upstairs.", "Is there a bathroom here?"], reponse: "The kitchen is very small." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Are there any chairs?", options: ["Yes, there are.", "Yes, they are.", "Yes, there is."], reponse: "Yes, there are." },
    { type: "ordre", question: "Le chat est sous le lit.", mots: ["The", "cat", "is", "under", "the", "bed."], reponses: ["The cat is under the bed."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il y a trois chambres. »", options: ["There are three bedrooms.", "There is three bedrooms.", "It has three bedrooms there."], reponse: "There are three bedrooms." },
    { type: "dictee", audio: "There isn't a garden.", traduction: "Il n'y a pas de jardin.", reponses: ["There isn't a garden. / There is not a garden."] },
    { type: "traduction", sens: "en-fr", question: "The cat is under the bed.", reponses: ["Le chat est sous le lit."] },
  ],
});

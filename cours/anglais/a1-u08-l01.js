Cours.lecon("anglais", {
  id: "a1-u08-l01",
  titre: "Some / any, dénombrable ou non",
  objectifs: ["Distinguer ce qui se compte ou non", "Choisir some ou any", "Faire une liste de courses"],
  vocabulaire: [
    { id: "en.some", en: "some", fr: "du / de la / des", exemple: { en: "I have some bread.", fr: "J'ai du pain." } },
    { id: "en.any-a1-u08-l01", en: "any", fr: "du / de la / des (question, négation)", exemple: { en: "We don't have any milk.", fr: "Nous n'avons pas de lait." } },
    { id: "en.bread", en: "bread", fr: "pain", note: "Indénombrable : pas de « a bread ».", exemple: { en: "Is there any bread?", fr: "Est-ce qu'il y a du pain ?" } },
    { id: "en.milk", en: "milk", fr: "lait", exemple: { en: "I need some milk.", fr: "J'ai besoin de lait." } },
    { id: "en.egg", en: "egg", fr: "œuf", exemple: { en: "There are some eggs in the fridge.", fr: "Il y a des œufs dans le frigo." } },
    { id: "en.cheese", en: "cheese", fr: "fromage", exemple: { en: "We need some cheese for dinner.", fr: "Il nous faut du fromage pour le dîner." } },
    { id: "en.vegetables", en: "vegetables", fr: "légumes", exemple: { en: "I don't have any vegetables.", fr: "Je n'ai pas de légumes." } },
    { id: "en.a-bottle-of", en: "a bottle of", fr: "une bouteille de", exemple: { en: "I want a bottle of water.", fr: "Je veux une bouteille d'eau." } },
  ],
  grammaire: `## Dénombrable ou indénombrable ?
- **On peut compter** : *an egg, two eggs*
- **On ne compte pas** : *bread*, *milk*, *water*, *cheese*, *money* — jamais de « a » ni de pluriel

## Some ou any ?
| Phrase | Mot | Exemple |
|---|---|---|
| affirmation | some | *I have some eggs.* |
| négation | any | *I don't have any eggs.* |
| question | any | *Do you have any eggs?* |

**Exception** : quand on propose ou demande poliment, on garde *some* : *Would you like some tea?*

## Compter l'indénombrable
*a **bottle of** water*, *a **glass of** milk*, *a **piece of** bread*, *a **cup of** tea*`,
  exercices: [
    { type: "trous", question: "I have ___ bread.", indice: "du", reponses: ["some"] },
    { type: "paires", paires: [["some", "du / de la / des"], ["any", "du / de la / des (question, négation)"], ["bread", "pain"], ["milk", "lait"], ["egg", "œuf"]] },
    { type: "trous", question: "We don't have ___ milk.", indice: "pas de", reponses: ["any"] },
    { type: "ordre", question: "J'ai du pain.", mots: ["I", "have", "some", "bread."], reponses: ["I have some bread."] },
    { type: "trous", question: "I'd like a cup ___ tea.", indice: "de", reponses: ["of"] },
    { type: "dictee", audio: "We don't have any milk.", traduction: "Nous n'avons pas de lait.", reponses: ["We don't have any milk. / We do not have any milk."] },
    { type: "traduction", sens: "fr-en", question: "Est-ce que tu as des œufs ?", reponses: ["Do you have any eggs? / Have you got any eggs?"] },
    { type: "ecoute", audio: "Is there any bread?", traduction: "Est-ce qu'il y a du pain ?", options: ["Is there any bread?", "I need some milk.", "There are some eggs in the fridge."], reponse: "Is there any bread?" },
    { type: "traduction", sens: "fr-en", question: "Je n'ai pas d'argent.", reponses: ["I don't have any money. / I haven't got any money. / I have no money. / I do not have any money. / I have not got any money."] },
    { type: "ordre", question: "Je veux une bouteille d'eau.", mots: ["I", "want", "a", "bottle", "of", "water."], reponses: ["I want a bottle of water."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« du pain »", options: ["some bread", "a bread", "some breads"], reponse: "some bread", explication: "Bread est indénombrable." },
    { type: "dictee", audio: "I don't have any vegetables.", traduction: "Je n'ai pas de légumes.", reponses: ["I don't have any vegetables. / I do not have any vegetables."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous proposez du thé :", options: ["Would you like some tea?", "Would you like any teas?", "Do you want a tea of cup?"], reponse: "Would you like some tea?" },
  ],
});

Cours.lecon("anglais", {
  id: "a1-u07-l02",
  titre: "Le pluriel (et ses irréguliers)",
  objectifs: ["Former le pluriel", "Retenir les pluriels irréguliers", "Reconnaître les noms toujours pluriels"],
  vocabulaire: [
    { id: "en.box", en: "box", fr: "boîte", note: "Pluriel : boxes.", exemple: { en: "There are three boxes.", fr: "Il y a trois boîtes." } },
    { id: "en.city", en: "city", fr: "ville", note: "Pluriel : cities.", exemple: { en: "I love big cities.", fr: "J'adore les grandes villes." } },
    { id: "en.man", en: "man", fr: "homme", note: "Pluriel : men.", exemple: { en: "Those men are teachers.", fr: "Ces hommes sont professeurs." } },
    { id: "en.woman", en: "woman", fr: "femme", note: "Pluriel : women, prononcé « wimin ».", exemple: { en: "The women are in the garden.", fr: "Les femmes sont dans le jardin." } },
    { id: "en.child", en: "child", fr: "enfant", note: "Pluriel : children.", exemple: { en: "The children play outside.", fr: "Les enfants jouent dehors." } },
    { id: "en.person", en: "person", fr: "personne", note: "Pluriel : people.", exemple: { en: "There are ten people here.", fr: "Il y a dix personnes ici." } },
    { id: "en.foot", en: "foot", fr: "pied", note: "Pluriel : feet.", exemple: { en: "My feet are cold.", fr: "J'ai froid aux pieds." } },
    { id: "en.glasses", en: "glasses", fr: "lunettes", note: "Toujours au pluriel.", exemple: { en: "Where are my glasses?", fr: "Où sont mes lunettes ?" } },
  ],
  grammaire: `## La règle
| Fin du nom | Pluriel | Exemple |
|---|---|---|
| cas général | -s | *books* |
| s, x, ch, sh | -es | *boxes* |
| consonne + y | -ies | *cities* |
| souvent f / fe | -ves | *knives* (couteaux) |

## Les irréguliers
- *man → men*, *woman → women*
- *child → children*, *person → people*
- *foot → feet*, *tooth → teeth*, *mouse → mice*

*People* est un pluriel : *People **are** friendly here.*

## Toujours pluriel
*trousers* (un pantalon), *jeans*, *glasses*, *scissors* : *My trousers **are** black.*

## L'adjectif, lui, ne change jamais
*a red car → two red cars*`,
  exercices: [
    { type: "trous", question: "One child, two ___.", indice: "pluriel de child", reponses: ["children"] },
    { type: "paires", paires: [["box", "boîte"], ["city", "ville"], ["man", "homme"], ["woman", "femme"], ["child", "enfant"]] },
    { type: "trous", question: "One box, three ___.", indice: "pluriel de box", reponses: ["boxes"] },
    { type: "ordre", question: "Il y a trois boîtes.", mots: ["There", "are", "three", "boxes."], reponses: ["There are three boxes."] },
    { type: "trous", question: "My feet ___ cold.", indice: "être", reponses: ["are"] },
    { type: "dictee", audio: "I love big cities.", traduction: "J'adore les grandes villes.", reponses: ["I love big cities."] },
    { type: "traduction", sens: "fr-en", question: "Il y a dix personnes ici.", reponses: ["There are ten people here."] },
    { type: "ecoute", audio: "Those men are teachers.", traduction: "Ces hommes sont professeurs.", options: ["Those men are teachers.", "The women are in the garden.", "The children play outside."], reponse: "Those men are teachers." },
    { type: "traduction", sens: "fr-en", question: "deux voitures rouges", reponses: ["two red cars"] },
    { type: "ordre", question: "Où sont mes lunettes ?", mots: ["Where", "are", "my", "glasses?"], reponses: ["Where are my glasses?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« les femmes »", options: ["the women", "the womans", "the womens"], reponse: "the women" },
    { type: "dictee", audio: "My feet are cold.", traduction: "J'ai froid aux pieds.", reponses: ["My feet are cold."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Les gens sont gentils. »", options: ["People are nice.", "People is nice.", "Peoples is nice."], reponse: "People are nice.", explication: "People est un pluriel." },
  ],
});

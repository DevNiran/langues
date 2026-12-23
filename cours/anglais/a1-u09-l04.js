Cours.lecon("anglais", {
  id: "a1-u09-l04",
  titre: "Mine, yours, hers : c'est à moi",
  objectifs: ["Dire « le mien, le tien »", "Répondre à whose", "Ne pas mélanger my et mine"],
  vocabulaire: [
    { id: "en.mine", en: "mine", fr: "le mien / la mienne / à moi", exemple: { en: "This bag is mine.", fr: "Ce sac est à moi." } },
    { id: "en.yours", en: "yours", fr: "le tien / le vôtre / à toi / à vous", exemple: { en: "Is this phone yours?", fr: "Ce téléphone est à toi ?" } },
    { id: "en.his-a1-u09-l04", en: "his", fr: "le sien / à lui", note: "Même forme que « his » devant un nom.", exemple: { en: "The red car is his.", fr: "La voiture rouge est à lui." } },
    { id: "en.hers", en: "hers", fr: "le sien / à elle", exemple: { en: "These keys are hers.", fr: "Ces clés sont à elle." } },
    { id: "en.ours", en: "ours", fr: "le nôtre / à nous", exemple: { en: "This table is ours.", fr: "Cette table est à nous." } },
    { id: "en.theirs", en: "theirs", fr: "le leur / à eux / à elles", exemple: { en: "The big house is theirs.", fr: "La grande maison est à eux." } },
    { id: "en.a-friend-of-mine", en: "a friend of mine", fr: "un ami à moi", exemple: { en: "Tom is a friend of mine.", fr: "Tom est un ami à moi." } },
  ],
  grammaire: `## Avec un nom, ou tout seul
| Devant un nom | Tout seul |
|---|---|
| ***my** car* | *It's **mine**.* |
| ***your** car* | *It's **yours**.* |
| ***his** car* | *It's **his**.* |
| ***her** car* | *It's **hers**.* |
| ***our** car* | *It's **ours**.* |
| ***their** car* | *It's **theirs**.* |

Jamais d'article (« the mine » est faux) et jamais d'apostrophe : *yours*, *hers*.

## Un seul mot pour tout
*mine* = le mien, la mienne, les miens, les miennes :
- *Your shoes are black, **mine** are white.*

## Répondre à whose
- *Whose bag is this?* — *It's **mine**.* / *It's **Anna's**.*

## Un ami à moi
*a friend of **mine***, *a friend of **hers*** — jamais « a friend of me ».`,
  exercices: [
    { type: "trous", question: "This is my bag. It's ___.", indice: "à moi", reponses: ["mine"] },
    { type: "paires", paires: [["mine", "le mien / la mienne / à moi"], ["yours", "le tien / le vôtre / à toi / à vous"], ["his", "le sien / à lui"], ["hers", "le sien / à elle"], ["ours", "le nôtre / à nous"]] },
    { type: "trous", question: "It's her phone. It's ___.", indice: "à elle", reponses: ["hers"] },
    { type: "ordre", question: "Ce sac est à moi.", mots: ["This", "bag", "is", "mine."], reponses: ["This bag is mine."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ce sac est à toi ? »", options: ["Is this bag yours?", "Is this bag your?", "Is this bag to you?"], reponse: "Is this bag yours?" },
    { type: "dictee", audio: "Is this phone yours?", traduction: "Ce téléphone est à toi ?", reponses: ["Is this phone yours?"] },
    { type: "traduction", sens: "fr-en", question: "Ces livres sont à moi.", reponses: ["These books are mine. / Those books are mine."] },
    { type: "ecoute", audio: "The red car is his.", traduction: "La voiture rouge est à lui.", options: ["The red car is his.", "These keys are hers.", "This table is ours."], reponse: "The red car is his." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« un ami à moi »", options: ["a friend of mine", "a friend of me", "a my friend"], reponse: "a friend of mine" },
    { type: "ordre", question: "Tom est un ami à moi.", mots: ["Tom", "is", "a", "friend", "of", "mine."], reponses: ["Tom is a friend of mine."] },
    { type: "trous", question: "Your car is red, ___ is blue. (la nôtre)", indice: "à nous", reponses: ["ours"] },
    { type: "dictee", audio: "The big house is theirs.", traduction: "La grande maison est à eux.", reponses: ["The big house is theirs."] },
  ],
});

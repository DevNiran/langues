Cours.lecon("anglais", {
  id: "a1-u04-l03",
  titre: "Le génitif 's",
  objectifs: ["Exprimer l'appartenance avec 's", "Placer l'apostrophe après un pluriel en -s", "Distinguer le 's du génitif et le 's de « is »"],
  vocabulaire: [
    { id: "en.uncle", en: "uncle", fr: "oncle", exemple: { en: "My uncle's car is big.", fr: "La voiture de mon oncle est grosse." } },
    { id: "en.aunt", en: "aunt", fr: "tante", note: "Se prononce « aannt » (UK) ou comme « ant » (US).", exemple: { en: "Sarah is my mother's sister. She's my aunt.", fr: "Sarah est la sœur de ma mère. C'est ma tante." } },
    { id: "en.cousin", en: "cousin", fr: "cousin / cousine", note: "Un seul mot pour les deux genres. Se prononce « ka-zeun ».", exemple: { en: "My cousin is twenty.", fr: "Mon cousin a vingt ans." } },
    { id: "en.grandparents", en: "grandparents", fr: "grands-parents", exemple: { en: "My grandparents are from Spain.", fr: "Mes grands-parents viennent d'Espagne." } },
    { id: "en.name-s", en: "name's", fr: "le nom de… / … s'appelle", note: "« My sister's name is Anna » = ma sœur s'appelle Anna.", exemple: { en: "My brother's name is Paul.", fr: "Mon frère s'appelle Paul." } },
    { id: "en.whose", en: "whose", fr: "à qui / de qui", exemple: { en: "Whose car is it?", fr: "À qui est cette voiture ?" } },
    { id: "en.room", en: "room", fr: "chambre / pièce", exemple: { en: "This is my sister's room.", fr: "C'est la chambre de ma sœur." } },
    { id: "en.phone", en: "phone", fr: "téléphone", exemple: { en: "It's Tom's phone.", fr: "C'est le téléphone de Tom." } },
    { id: "en.bag", en: "bag", fr: "sac", exemple: { en: "Is it Anna's bag?", fr: "C'est le sac d'Anna ?" } },
    { id: "en.the", en: "the", fr: "le / la / les", note: "Un seul article défini pour tout : « the man », « the woman », « the children ».", exemple: { en: "The children's room.", fr: "La chambre des enfants." } },
  ],
  grammaire: `## L'appartenance : 's
En français, on dit « la voiture **de** Tom ». En anglais, on inverse et on ajoute **'s** au possesseur :
- ***Tom's** car* — la voiture de Tom
- ***my sister's** room* — la chambre de ma sœur
- ***Anna's** bag* — le sac d'Anna

Ordre : **possesseur + 's + chose possédée**. Pas d'article devant la chose : *Tom's car* (et non « the Tom's car »).

## Après un pluriel en -s : seulement l'apostrophe
- *my parents' house* — la maison de mes parents
- *the students' teacher* — le professeur des étudiants

Mais avec un pluriel irrégulier (sans -s) : **'s** normal :
- *the **children's** room* — la chambre des enfants

## 's : possession ou « is » ?
Le contexte permet de faire la différence :
- *Tom**'s** here.* = Tom **is** here (Tom est ici).
- *Tom**'s** car.* = la voiture de Tom.

Si un nom suit le 's, c'est une possession.

## Demander à qui : whose
- ***Whose** bag is it?* — C'est le sac de qui ? — *It's **Anna's**.*`,
  exercices: [
    { type: "paires", paires: [["uncle", "oncle"], ["aunt", "tante"], ["cousin", "cousin"], ["room", "chambre"], ["bag", "sac"]] },
    { type: "qcm", consigne: "Comment dit-on « la voiture de Tom » ?", question: "la voiture de Tom", options: ["Tom's car", "the car of Tom", "the Tom's car"], reponse: "Tom's car", explication: "Possesseur + 's + objet, sans article : Tom's car." },
    { type: "traduction", sens: "fr-en", question: "le sac d'Anna", reponses: ["Anna's bag"] },
    { type: "traduction", sens: "fr-en", question: "C'est la chambre de ma sœur.", reponses: ["This is my sister's room. / It's my sister's room. / It is my sister's room."] },
    { type: "qcm", consigne: "Comment dit-on « la maison de mes parents » ?", question: "la maison de mes parents", options: ["my parents' house", "my parent's house", "my parents's house"], reponse: "my parents' house", explication: "Après un pluriel en -s, on ajoute seulement l'apostrophe : parents'." },
    { type: "trous", question: "the ___ room (la chambre des enfants)", indice: "enfants", reponses: ["children's"] },
    { type: "ecoute", audio: "It's Tom's phone.", traduction: "C'est le téléphone de Tom.", options: ["It's Tom's phone.", "It's Tom's bag.", "It's Tom's car."], reponse: "It's Tom's phone." },
    { type: "traduction", sens: "fr-en", question: "Mon frère s'appelle Paul.", reponses: ["My brother's name is Paul. / My brother is Paul."] },
    { type: "ordre", question: "À qui est ce sac ?", mots: ["Whose", "bag", "is", "it?"], reponses: ["Whose bag is it?"] },
    { type: "qcm", consigne: "Dans « Tom's here », que veut dire 's ?", question: "Tom's here.", options: ["is (Tom est ici)", "possession (de Tom)", "has (Tom a)"], reponse: "is (Tom est ici)" },
    { type: "traduction", sens: "en-fr", question: "My uncle's car is big.", reponses: ["La voiture de mon oncle est grosse. / La voiture de mon oncle est grande."] },
    { type: "dictee", audio: "Sarah is my mother's sister.", traduction: "Sarah est la sœur de ma mère.", reponses: ["Sarah is my mother's sister."] },
    { type: "traduction", sens: "fr-en", question: "C'est le sac de qui ? — C'est celui d'Anna.", reponses: ["Whose bag is it? It's Anna's. / Whose bag is it? It is Anna's. / Whose bag is this? It's Anna's."] },
    { type: "dictee", audio: "My grandparents' house is small.", traduction: "La maison de mes grands-parents est petite.", reponses: ["My grandparents' house is small."] },
  ],
});

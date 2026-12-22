Cours.lecon("anglais", {
  id: "a1-u08-l03",
  titre: "Want / would like : commander",
  objectifs: ["Commander poliment", "Distinguer I want et I'd like", "Comprendre le serveur"],
  vocabulaire: [
    { id: "en.i-d-like", en: "I'd like", fr: "je voudrais", exemple: { en: "I'd like a coffee, please.", fr: "Je voudrais un café, s'il vous plaît." } },
    { id: "en.would-you-like", en: "would you like…?", fr: "voulez-vous… ?", exemple: { en: "Would you like a dessert?", fr: "Voulez-vous un dessert ?" } },
    { id: "en.menu", en: "menu", fr: "carte / menu", exemple: { en: "Can I see the menu, please?", fr: "Puis-je voir la carte, s'il vous plaît ?" } },
    { id: "en.order", en: "order", fr: "commander", exemple: { en: "Are you ready to order?", fr: "Êtes-vous prêts à commander ?" } },
    { id: "en.bill", en: "bill", fr: "addition", note: "Aux États-Unis : check.", exemple: { en: "Can we have the bill, please?", fr: "L'addition, s'il vous plaît." } },
    { id: "en.starter", en: "starter", fr: "entrée (plat)", exemple: { en: "I'd like the soup as a starter.", fr: "Je voudrais la soupe en entrée." } },
    { id: "en.main-course", en: "main course", fr: "plat principal", exemple: { en: "The main course is fish.", fr: "Le plat principal est du poisson." } },
    { id: "en.a-table-for-two", en: "a table for two", fr: "une table pour deux", exemple: { en: "A table for two, please.", fr: "Une table pour deux, s'il vous plaît." } },
  ],
  grammaire: `## I'd like est plus poli que I want
*I'd like* = *I would like* : « je voudrais ». *I want* peut sembler brusque avec un inconnu.

## Would like + nom ou + to + verbe
- *I'd like **a coffee**.*
- *I'd like **to order**.*

## Ne pas confondre
| Phrase | Sens |
|---|---|
| *I like coffee.* | J'aime le café (en général). |
| *I'd like a coffee.* | Je voudrais un café (maintenant). |

## Au restaurant
- *Anything to drink?* — Quelque chose à boire ?
- *Can I have…, please?* — Est-ce que je peux avoir… ?
- *Enjoy your meal!* — Bon appétit !

**Faux ami** : *entrée* aux États-Unis désigne le plat principal.`,
  exercices: [
    { type: "trous", question: "I'd ___ a coffee, please.", indice: "voudrais", reponses: ["like"] },
    { type: "paires", paires: [["I'd like", "je voudrais"], ["would you like…?", "voulez-vous… ?"], ["menu", "carte / menu"], ["order", "commander"], ["bill", "addition"]] },
    { type: "trous", question: "I'd like ___ order, please.", indice: "petit mot devant le verbe", reponses: ["to"] },
    { type: "ordre", question: "Je voudrais un café, s'il vous plaît.", mots: ["I'd", "like", "a", "coffee,", "please."], reponses: ["I'd like a coffee, please."] },
    { type: "traduction", sens: "fr-en", question: "Je voudrais un thé, s'il vous plaît.", reponses: ["I'd like a tea, please. / I would like a tea, please. / I'd like some tea, please. / I would like some tea, please."] },
    { type: "dictee", audio: "Would you like a dessert?", traduction: "Voulez-vous un dessert ?", reponses: ["Would you like a dessert?"] },
    { type: "traduction", sens: "fr-en", question: "Voulez-vous un dessert ?", reponses: ["Would you like a dessert? / Do you want a dessert?"] },
    { type: "ecoute", audio: "Can I see the menu, please?", traduction: "Puis-je voir la carte, s'il vous plaît ?", options: ["Can I see the menu, please?", "Are you ready to order?", "Can we have the bill, please?"], reponse: "Can I see the menu, please?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« L'addition, s'il vous plaît. »", options: ["Can we have the bill, please?", "Can we have the addition, please?", "Can we have the note, please?"], reponse: "Can we have the bill, please?" },
    { type: "ordre", question: "Une table pour deux, s'il vous plaît.", mots: ["A", "table", "for", "two,", "please."], reponses: ["A table for two, please."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je voudrais un café. »", options: ["I'd like a coffee.", "I like a coffee.", "I'd like to a coffee."], reponse: "I'd like a coffee." },
    { type: "dictee", audio: "The main course is fish.", traduction: "Le plat principal est du poisson.", reponses: ["The main course is fish."] },
    { type: "traduction", sens: "en-fr", question: "Are you ready to order?", reponses: ["Êtes-vous prêts à commander ? / Êtes-vous prêt à commander ? / Vous êtes prêts à commander ? / Es-tu prêt à commander ?"] },
  ],
});

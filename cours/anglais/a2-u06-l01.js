Cours.lecon("anglais", {
  id: "a2-u06-l01",
  titre: "Much, many, a lot of",
  objectifs: ["Dire « beaucoup » correctement", "Choisir entre much et many", "Demander « combien »"],
  vocabulaire: [
    { id: "en.much-a2-u06-l01", en: "much", fr: "beaucoup (indénombrable)", exemple: { en: "I don't have much time.", fr: "Je n'ai pas beaucoup de temps." } },
    { id: "en.many", en: "many", fr: "beaucoup (dénombrable)", exemple: { en: "There aren't many people.", fr: "Il n'y a pas beaucoup de monde." } },
    { id: "en.a-lot-of", en: "a lot of", fr: "beaucoup de", exemple: { en: "She has a lot of friends.", fr: "Elle a beaucoup d'amis." } },
    { id: "en.how-many", en: "how many", fr: "combien (dénombrable)", exemple: { en: "How many children do you have?", fr: "Combien d'enfants as-tu ?" } },
    { id: "en.traffic", en: "traffic", fr: "circulation", note: "Indénombrable.", exemple: { en: "There's a lot of traffic.", fr: "Il y a beaucoup de circulation." } },
    { id: "en.money", en: "money", fr: "argent", exemple: { en: "How much money do you need?", fr: "De combien d'argent as-tu besoin ?" } },
    { id: "en.furniture", en: "furniture", fr: "meubles", note: "Indénombrable : jamais « furnitures ».", exemple: { en: "We don't have much furniture.", fr: "Nous n'avons pas beaucoup de meubles." } },
    { id: "en.luggage", en: "luggage", fr: "bagages", note: "Indénombrable.", exemple: { en: "How much luggage do you have?", fr: "Combien de bagages avez-vous ?" } },
  ],
  grammaire: `## Quel mot ?
| | Dénombrable | Indénombrable |
|---|---|---|
| + | *a lot of friends* | *a lot of money* |
| − | *not many friends* | *not much money* |
| ? | *How many friends?* | *How much money?* |

**A lot of** marche partout. En cas de doute, utilisez-le.

## Much dans une phrase affirmative
« I have much money » sonne faux. Dites *I have a lot of money.* Mais *too much* et *so much* sont corrects.

## Indénombrables surprenants
*news*, *information*, *advice*, *furniture*, *luggage*, *homework*, *hair* :
- *The news **is** good.* — Les nouvelles sont bonnes.
- *Her hair **is** long.* — Ses cheveux sont longs.`,
  exercices: [
    { type: "trous", question: "How ___ children do you have?", indice: "combien", reponses: ["many"] },
    { type: "paires", paires: [["much", "beaucoup (indénombrable)"], ["many", "beaucoup (dénombrable)"], ["a lot of", "beaucoup de"], ["how many", "combien (dénombrable)"], ["traffic", "circulation"]] },
    { type: "trous", question: "I don't have ___ time.", indice: "beaucoup, négation", reponses: ["much / a lot of"] },
    { type: "ordre", question: "Je n'ai pas beaucoup de temps.", mots: ["I", "don't", "have", "much", "time."], reponses: ["I don't have much time."] },
    { type: "trous", question: "The news ___ good.", indice: "être", reponses: ["is"] },
    { type: "dictee", audio: "There aren't many people.", traduction: "Il n'y a pas beaucoup de monde.", reponses: ["There aren't many people. / There are not many people."] },
    { type: "traduction", sens: "fr-en", question: "Elle a beaucoup d'amis.", reponses: ["She has a lot of friends. / She has lots of friends. / She's got a lot of friends. / She has many friends. / She has got a lot of friends."] },
    { type: "ecoute", audio: "She has a lot of friends.", traduction: "Elle a beaucoup d'amis.", options: ["She has a lot of friends.", "How many children do you have?", "There's a lot of traffic."], reponse: "She has a lot of friends." },
    { type: "traduction", sens: "fr-en", question: "Combien d'argent as-tu ?", reponses: ["How much money do you have? / How much money have you got?"] },
    { type: "ordre", question: "Combien de bagages avez-vous ?", mots: ["How", "much", "luggage", "do", "you", "have?"], reponses: ["How much luggage do you have?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il y a beaucoup de circulation. »", options: ["There's a lot of traffic.", "There are many traffics.", "There's many traffic."], reponse: "There's a lot of traffic." },
    { type: "dictee", audio: "We don't have much furniture.", traduction: "Nous n'avons pas beaucoup de meubles.", reponses: ["We don't have much furniture. / We do not have much furniture."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ses cheveux sont longs. » (elle)", options: ["Her hair is long.", "Her hairs are long.", "Her hair are long."], reponse: "Her hair is long." },
  ],
});

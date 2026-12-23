Cours.lecon("anglais", {
  id: "a1-u07-l04",
  titre: "In, on, under, next to : dire où c'est",
  objectifs: ["Situer un objet", "Choisir in ou on", "Utiliser next to, between, behind"],
  vocabulaire: [
    { id: "en.on", en: "on", fr: "sur", exemple: { en: "The keys are on the table.", fr: "Les clés sont sur la table." } },
    { id: "en.next-to", en: "next to", fr: "à côté de", exemple: { en: "The bank is next to the station.", fr: "La banque est à côté de la gare." } },
    { id: "en.opposite", en: "opposite", fr: "en face de", note: "Pas de « of » : opposite the park.", exemple: { en: "The hotel is opposite the park.", fr: "L'hôtel est en face du parc." } },
    { id: "en.between", en: "between", fr: "entre", exemple: { en: "It's between the bank and the school.", fr: "C'est entre la banque et l'école." } },
    { id: "en.behind", en: "behind", fr: "derrière", exemple: { en: "The garden is behind the house.", fr: "Le jardin est derrière la maison." } },
    { id: "en.in-front-of", en: "in front of", fr: "devant", note: "À ne pas confondre avec opposite (en face, de l'autre côté).", exemple: { en: "The car is in front of the house.", fr: "La voiture est devant la maison." } },
    { id: "en.near", en: "near", fr: "près de", note: "Pas de « of » : near the station.", exemple: { en: "We live near the station.", fr: "Nous habitons près de la gare." } },
    { id: "en.far", en: "far", fr: "loin", exemple: { en: "Is it far from here?", fr: "Est-ce loin d'ici ?" } },
  ],
  grammaire: `## Les prépositions de lieu
| Mot | Sens |
|---|---|
| *in* | dans |
| *on* | sur (ça touche) |
| *under* | sous |
| *next to* | à côté de |
| *near* | près de |
| *between… and…* | entre… et… |
| *behind* | derrière |
| *in front of* | devant |
| *opposite* | en face de |

## In, on ou at ?
| Mot | Image | Exemples |
|---|---|---|
| **in** | à l'intérieur | *in the kitchen, in London* |
| **on** | sur une surface | *on the table, on the wall* |
| **at** | à un endroit précis | *at home, at the station, at work* |

## Avec ou sans « de » ?
Le français dit « près **de** », « en face **de** ». L'anglais n'ajoute rien :
- *near **the** park*, *opposite **the** park*
- mais : *next **to** the park*, *in front **of** the park*, *far **from** the park*

## Demander
*Where **is** my phone?* — *It's on the bed.*`,
  exercices: [
    { type: "trous", question: "The hotel is next ___ the station.", indice: "à côté de", reponses: ["to"] },
    { type: "paires", paires: [["on", "sur"], ["next to", "à côté de"], ["opposite", "en face de"], ["between", "entre"], ["behind", "derrière"]] },
    { type: "trous", question: "The keys are ___ the table.", indice: "sur", reponses: ["on"] },
    { type: "ordre", question: "Les clés sont sur la table.", mots: ["The", "keys", "are", "on", "the", "table."], reponses: ["The keys are on the table."] },
    { type: "traduction", sens: "fr-en", question: "La banque est en face du parc.", reponses: ["The bank is opposite the park. / The bank is across from the park."] },
    { type: "dictee", audio: "The bank is next to the station.", traduction: "La banque est à côté de la gare.", reponses: ["The bank is next to the station."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« devant la maison »", options: ["in front of the house", "opposite of the house", "before the house"], reponse: "in front of the house" },
    { type: "ecoute", audio: "The hotel is opposite the park.", traduction: "L'hôtel est en face du parc.", options: ["The hotel is opposite the park.", "It's between the bank and the school.", "The garden is behind the house."], reponse: "The hotel is opposite the park." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« près de la gare »", options: ["near the station", "near of the station", "next the station"], reponse: "near the station" },
    { type: "ordre", question: "Est-ce loin d'ici ?", mots: ["Is", "it", "far", "from", "here?"], reponses: ["Is it far from here?"] },
    { type: "traduction", sens: "en-fr", question: "Is it far from here?", reponses: ["Est-ce loin d'ici ? / C'est loin d'ici ? / Est-ce que c'est loin d'ici ?"] },
    { type: "dictee", audio: "We live near the station.", traduction: "Nous habitons près de la gare.", reponses: ["We live near the station."] },
  ],
});

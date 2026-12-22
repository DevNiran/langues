Cours.lecon("anglais", {
  id: "a1-u10-l03",
  titre: "Les vêtements et la météo",
  objectifs: ["Nommer les vêtements", "Parler du temps qu'il fait", "Dire ce qu'on porte"],
  vocabulaire: [
    { id: "en.coat", en: "coat", fr: "manteau", exemple: { en: "You need a warm coat.", fr: "Tu as besoin d'un manteau chaud." } },
    { id: "en.shirt", en: "shirt", fr: "chemise", exemple: { en: "He's wearing a white shirt.", fr: "Il porte une chemise blanche." } },
    { id: "en.trousers", en: "trousers", fr: "pantalon", note: "Toujours pluriel. Aux États-Unis : pants.", exemple: { en: "These trousers are too long.", fr: "Ce pantalon est trop long." } },
    { id: "en.dress", en: "dress", fr: "robe", exemple: { en: "I like your new dress.", fr: "J'aime ta nouvelle robe." } },
    { id: "en.it-s-sunny", en: "it's sunny", fr: "il y a du soleil", exemple: { en: "It's sunny today.", fr: "Il y a du soleil aujourd'hui." } },
    { id: "en.it-s-raining", en: "it's raining", fr: "il pleut", exemple: { en: "Take an umbrella, it's raining.", fr: "Prends un parapluie, il pleut." } },
    { id: "en.cold", en: "cold", fr: "froid", exemple: { en: "It's very cold in winter.", fr: "Il fait très froid en hiver." } },
    { id: "en.umbrella", en: "umbrella", fr: "parapluie", exemple: { en: "Where is my umbrella?", fr: "Où est mon parapluie ?" } },
  ],
  grammaire: `## Le temps se dit avec it is
| Anglais | Français |
|---|---|
| *It's hot.* | Il fait très chaud. |
| *It's warm.* | Il fait bon. |
| *It's cold.* | Il fait froid. |
| *It's windy.* | Il y a du vent. |
| *It's snowing.* | Il neige. |

Jamais « it makes cold ».

*What's the weather like?* — Quel temps fait-il ?

## Porter un vêtement
- *wear* = porter sur soi : *I'm wearing a coat.*
- *carry* = porter dans les mains : *I'm carrying a bag.*
- *put on* = mettre ; *take off* = enlever

## L'adjectif avant le nom
*a **white** shirt*, *a **long black** coat*`,
  exercices: [
    { type: "trous", question: "___ cold today.", indice: "il fait", reponses: ["It's / It is"] },
    { type: "paires", paires: [["coat", "manteau"], ["shirt", "chemise"], ["trousers", "pantalon"], ["dress", "robe"], ["it's sunny", "il y a du soleil"]] },
    { type: "trous", question: "He's ___ a white shirt.", indice: "porte", reponses: ["wearing"] },
    { type: "ordre", question: "Tu as besoin d'un manteau chaud.", mots: ["You", "need", "a", "warm", "coat."], reponses: ["You need a warm coat."] },
    { type: "traduction", sens: "fr-en", question: "Il pleut. (maintenant)", reponses: ["It's raining. / It is raining."] },
    { type: "dictee", audio: "He's wearing a white shirt.", traduction: "Il porte une chemise blanche.", reponses: ["He's wearing a white shirt. / He is wearing a white shirt."] },
    { type: "traduction", sens: "fr-en", question: "J'aime ta robe.", reponses: ["I like your dress. / I love your dress."] },
    { type: "ecoute", audio: "These trousers are too long.", traduction: "Ce pantalon est trop long.", options: ["These trousers are too long.", "I like your new dress.", "Take an umbrella, it's raining."], reponse: "These trousers are too long." },
    { type: "traduction", sens: "fr-en", question: "Quel temps fait-il ?", reponses: ["What's the weather like? / What is the weather like? / How's the weather? / How is the weather?"] },
    { type: "ordre", question: "Où est mon parapluie ?", mots: ["Where", "is", "my", "umbrella?"], reponses: ["Where is my umbrella?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il fait froid. »", options: ["It's cold.", "It makes cold.", "It has cold."], reponse: "It's cold." },
    { type: "dictee", audio: "It's very cold in winter.", traduction: "Il fait très froid en hiver.", reponses: ["It's very cold in winter. / It is very cold in winter."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ce pantalon est noir. »", options: ["These trousers are black.", "This trousers is black.", "This trouser is blacks."], reponse: "These trousers are black." },
  ],
});

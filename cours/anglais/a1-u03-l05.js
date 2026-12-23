Cours.lecon("anglais", {
  id: "a1-u03-l05",
  titre: "Quel âge as-tu ? How old are you?",
  objectifs: ["Demander l'âge de quelqu'un", "Dire son âge avec « to be »", "Dire qu'on est jeune ou vieux"],
  vocabulaire: [
    { id: "en.how-old-are-you", en: "how old are you?", fr: "quel âge as-tu ? / quel âge avez-vous ?", note: "Mot à mot : « combien vieux es-tu ? ».", exemple: { en: "How old are you? — I'm twenty.", fr: "Quel âge as-tu ? — J'ai vingt ans." } },
    { id: "en.years-old", en: "years old", fr: "ans (âge)", note: "Facultatif : « I'm twenty » ou « I'm twenty years old ». Jamais « I have twenty years ».", exemple: { en: "I'm thirty years old.", fr: "J'ai trente ans." } },
    { id: "en.young", en: "young", fr: "jeune", exemple: { en: "You're very young!", fr: "Tu es très jeune !" } },
    { id: "en.old", en: "old", fr: "vieux / âgé", exemple: { en: "The dog is old.", fr: "Le chien est vieux." } },
    { id: "en.a-baby", en: "a baby", fr: "un bébé", exemple: { en: "She's a baby, she's two months old.", fr: "C'est un bébé, elle a deux mois." } },
    { id: "en.a-teenager", en: "a teenager", fr: "un adolescent / une adolescente", note: "De 13 à 19 ans : tous les nombres en -teen.", exemple: { en: "He's a teenager, he's fifteen.", fr: "C'est un adolescent, il a quinze ans." } },
  ],
  grammaire: `## L'âge : avec to be, pas avec avoir !
C'est l'erreur la plus fréquente des francophones :
- ✘ *I have twenty years.*
- ✔ *I'm twenty.* / *I'm twenty years old.*

## Poser la question
| Question | Sens |
|---|---|
| ***How old are you?*** | Quel âge as-tu ? |
| ***How old is she?*** | Quel âge a-t-elle ? |
| ***How old are they?*** | Quel âge ont-ils ? |
| ***How old is the house?*** | De quand date la maison ? |

## Avec ou sans « years old » ?
- pour une personne : les deux — *She's forty.* / *She's forty years old.*
- pour une chose : *years old* obligatoire — *The house is fifty years old.*
- pour un bébé : *He's six **months old**.*

## Politesse
Demander son âge à un adulte qu'on connaît peu est mal vu dans les pays anglophones.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai vingt ans. »", options: ["I'm twenty.", "I have twenty years.", "I have twenty."], reponse: "I'm twenty.", explication: "L'âge se dit avec « to be » : I'm twenty." },
    { type: "paires", paires: [["how old are you?", "quel âge as-tu ? / quel âge avez-vous ?"], ["years old", "ans (âge)"], ["young", "jeune"], ["old", "vieux / âgé"], ["a baby", "un bébé"]] },
    { type: "traduction", sens: "fr-en", question: "Quel âge as-tu ?", reponses: ["How old are you?"] },
    { type: "ordre", question: "Quel âge as-tu ? — J'ai vingt ans.", mots: ["How", "old", "are", "you?", "—", "I'm", "twenty."], reponses: ["How old are you? — I'm twenty."] },
    { type: "traduction", sens: "fr-en", question: "J'ai trente ans.", reponses: ["I'm thirty. / I'm thirty years old. / I am thirty. / I am thirty years old."] },
    { type: "dictee", audio: "I'm thirty years old.", traduction: "J'ai trente ans.", reponses: ["I'm thirty years old. / I am thirty years old."] },
    { type: "trous", question: "How ___ is she? — She's fifty.", indice: "âgé", reponses: ["old"] },
    { type: "ecoute", audio: "The dog is old.", traduction: "Le chien est vieux.", options: ["The dog is old.", "She's a baby, she's two months old.", "He's a teenager, he's fifteen."], reponse: "The dog is old." },
    { type: "traduction", sens: "en-fr", question: "You're very young!", reponses: ["Tu es très jeune ! / Vous êtes très jeune ! / Vous êtes très jeunes !"] },
    { type: "ordre", question: "C'est un adolescent, il a quinze ans.", mots: ["He's", "a", "teenager,", "he's", "fifteen."], reponses: ["He's a teenager, he's fifteen."] },
    { type: "traduction", sens: "fr-en", question: "Elle a quarante-huit ans.", reponses: ["She's forty-eight. / She's forty-eight years old. / She's forty eight. / She is forty-eight. / She is forty-eight years old. / She is forty eight."] },
    { type: "dictee", audio: "She's a baby, she's two months old.", traduction: "C'est un bébé, elle a deux mois.", reponses: ["She's a baby, she's two months old. / She is a baby, she is two months old."] },
  ],
});

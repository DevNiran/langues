Cours.lecon("anglais", {
  id: "a2-u02-l02",
  titre: "Will ou going to ?",
  objectifs: ["Distinguer décision et projet", "Distinguer opinion et indice", "Choisir la bonne forme"],
  vocabulaire: [
    { id: "en.decide", en: "decide", fr: "décider", exemple: { en: "I decided to sell my car.", fr: "J'ai décidé de vendre ma voiture." } },
    { id: "en.already", en: "already", fr: "déjà", exemple: { en: "It's already decided.", fr: "C'est déjà décidé." } },
    { id: "en.look-like", en: "look like", fr: "avoir l'air de / ressembler à", exemple: { en: "It looks like rain.", fr: "On dirait qu'il va pleuvoir." } },
    { id: "en.careful", en: "careful", fr: "prudent / attention", exemple: { en: "Careful! You're going to fall!", fr: "Attention ! Tu vas tomber !" } },
    { id: "en.sell", en: "sell", fr: "vendre", exemple: { en: "We're going to sell the house.", fr: "Nous allons vendre la maison." } },
    { id: "en.perhaps", en: "perhaps", fr: "peut-être", note: "Plus soutenu que maybe.", exemple: { en: "Perhaps I'll see you there.", fr: "Je te verrai peut-être là-bas." } },
    { id: "en.idea", en: "idea", fr: "idée", exemple: { en: "I have no idea.", fr: "Je n'en ai aucune idée." } },
    { id: "en.get-married", en: "get married", fr: "se marier", exemple: { en: "They're going to get married in June.", fr: "Ils vont se marier en juin." } },
  ],
  grammaire: `## La question à se poser
| Situation | Forme | Exemple |
|---|---|---|
| je décide maintenant | will | *OK, I'll take it.* |
| c'était déjà décidé | going to | *I'm going to sell my car.* |
| je le pense | will | *I think it'll be fun.* |
| je le vois venir | going to | *Careful! You're going to fall!* |

## Un même sujet, deux moments
- *We don't have any milk. — OK, I**'ll buy** some.* (je viens de l'apprendre)
- *We don't have any milk. — I know, I**'m going to buy** some.* (c'était prévu)

## Se marier
*get married **to** someone* : *She got married to Tom.*`,
  exercices: [
    { type: "trous", question: "Look at the sky! It's ___ to rain.", indice: "indice visible", reponses: ["going"] },
    { type: "paires", paires: [["decide", "décider"], ["already", "déjà"], ["look like", "avoir l'air de / ressembler à"], ["careful", "prudent / attention"], ["sell", "vendre"]] },
    { type: "trous", question: "« We need bread. » « OK, I ___ buy some. »", indice: "décision immédiate", reponses: ["'ll / will"] },
    { type: "ordre", question: "J'ai décidé de vendre ma voiture.", mots: ["I", "decided", "to", "sell", "my", "car."], reponses: ["I decided to sell my car."] },
    { type: "traduction", sens: "fr-en", question: "Ils vont se marier.", reponses: ["They're going to get married. / They are going to get married."] },
    { type: "dictee", audio: "It looks like rain.", traduction: "On dirait qu'il va pleuvoir.", reponses: ["It looks like rain."] },
    { type: "traduction", sens: "fr-en", question: "Je n'en ai aucune idée.", reponses: ["I have no idea."] },
    { type: "ecoute", audio: "Careful! You're going to fall!", traduction: "Attention ! Tu vas tomber !", options: ["Careful! You're going to fall!", "We're going to sell the house.", "Perhaps I'll see you there."], reponse: "Careful! You're going to fall!" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous avez déjà vos billets :", options: ["I'm going to visit Rome.", "I'll visit Rome, I just decided.", "I visit to Rome."], reponse: "I'm going to visit Rome." },
    { type: "ordre", question: "Ils vont se marier en juin.", mots: ["They're", "going", "to", "get", "married", "in", "June."], reponses: ["They're going to get married in June."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Au restaurant, vous choisissez :", options: ["I'll have the fish, please.", "I'm going having the fish.", "I have going the fish."], reponse: "I'll have the fish, please." },
    { type: "dictee", audio: "I have no idea.", traduction: "Je n'en ai aucune idée.", reponses: ["I have no idea."] },
  ],
});

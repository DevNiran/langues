Cours.lecon("anglais", {
  id: "a1-u05-l05",
  titre: "Avoir : I have / do you have?",
  objectifs: ["Dire ce qu'on a avec have", "Demander avec do you have", "Reconnaître les expressions avec have"],
  vocabulaire: [
    { id: "en.have", en: "have", fr: "avoir", exemple: { en: "I have two cats.", fr: "J'ai deux chats." } },
    { id: "en.do-you-have", en: "do you have…?", fr: "est-ce que tu as… ?", exemple: { en: "Do you have a pen?", fr: "Est-ce que tu as un stylo ?" } },
    { id: "en.don-t-have", en: "don't have", fr: "ne pas avoir", exemple: { en: "I don't have time today.", fr: "Je n'ai pas le temps aujourd'hui." } },
    { id: "en.doesn-t-have", en: "doesn't have", fr: "n'a pas", exemple: { en: "She doesn't have a car.", fr: "Elle n'a pas de voiture." } },
    { id: "en.have-breakfast", en: "have breakfast", fr: "prendre le petit-déjeuner", exemple: { en: "We have breakfast at eight.", fr: "Nous prenons le petit-déjeuner à huit heures." } },
    { id: "en.have-a-shower", en: "have a shower", fr: "prendre une douche", note: "Aux États-Unis : take a shower.", exemple: { en: "He has a shower every morning.", fr: "Il prend une douche tous les matins." } },
    { id: "en.have-fun", en: "have fun", fr: "s'amuser", exemple: { en: "We always have fun together.", fr: "Nous nous amusons toujours ensemble." } },
    { id: "en.time", en: "time", fr: "le temps / l'heure", exemple: { en: "Do you have time for a coffee?", fr: "Tu as le temps pour un café ?" } },
  ],
  grammaire: `## Have se conjugue comme les autres verbes
| | Avec I, you, we, they | Avec he, she, it |
|---|---|---|
| + | *I have* | *he has* |
| − | *I don't have* | *he doesn't have* |
| ? | *Do you have…?* | *Does he have…?* |

C'est la forme la plus courante, surtout en Amérique. *I've got* est l'équivalent britannique.

## Have pour les repas et les activités
*have lunch*, *have a drink*, *have a shower*, *have fun* : ici *have* veut dire « prendre » ou « passer ».

## « Avoir » qui devient « être »
- *I'm hungry.* — J'ai faim.
- *I'm cold.* — J'ai froid.
- *I'm thirty.* — J'ai trente ans.`,
  exercices: [
    { type: "trous", question: "She ___ two brothers.", indice: "a", reponses: ["has"] },
    { type: "paires", paires: [["have", "avoir"], ["do you have…?", "est-ce que tu as… ?"], ["don't have", "ne pas avoir"], ["doesn't have", "n'a pas"], ["have breakfast", "prendre le petit-déjeuner"]] },
    { type: "trous", question: "___ you have a pen?", indice: "question", reponses: ["Do"] },
    { type: "ordre", question: "J'ai deux chats.", mots: ["I", "have", "two", "cats."], reponses: ["I have two cats."] },
    { type: "traduction", sens: "fr-en", question: "Je n'ai pas de voiture.", reponses: ["I don't have a car. / I haven't got a car. / I do not have a car. / I have not got a car."] },
    { type: "dictee", audio: "Do you have a pen?", traduction: "Est-ce que tu as un stylo ?", reponses: ["Do you have a pen?"] },
    { type: "traduction", sens: "fr-en", question: "Est-ce que tu as un chien ?", reponses: ["Do you have a dog? / Have you got a dog?"] },
    { type: "ecoute", audio: "I don't have time today.", traduction: "Je n'ai pas le temps aujourd'hui.", options: ["I don't have time today.", "She doesn't have a car.", "We have breakfast at eight."], reponse: "I don't have time today." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai faim. »", options: ["I'm hungry.", "I have hungry.", "I have hunger."], reponse: "I'm hungry.", explication: "La faim, la soif, le froid et l'âge se disent avec to be." },
    { type: "ordre", question: "Tu as le temps pour un café ?", mots: ["Do", "you", "have", "time", "for", "a", "coffee?"], reponses: ["Do you have time for a coffee?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Does he have a car?", options: ["No, he doesn't.", "No, he hasn't have.", "No, he don't."], reponse: "No, he doesn't." },
    { type: "dictee", audio: "We always have fun together.", traduction: "Nous nous amusons toujours ensemble.", reponses: ["We always have fun together."] },
    { type: "traduction", sens: "en-fr", question: "We have breakfast at eight.", reponses: ["Nous prenons le petit-déjeuner à huit heures. / On prend le petit-déjeuner à huit heures. / Nous prenons notre petit-déjeuner à huit heures."] },
  ],
});

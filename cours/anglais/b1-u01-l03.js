Cours.lecon("anglais", {
  id: "b1-u01-l03",
  titre: "I've been waiting : le present perfect continu",
  objectifs: ["Insister sur la durée", "Expliquer un résultat visible", "Choisir entre I've read et I've been reading"],
  vocabulaire: [
    { id: "en.i-ve-been-waiting", en: "I've been waiting", fr: "j'attends (depuis…)", exemple: { en: "I've been waiting for an hour.", fr: "J'attends depuis une heure." } },
    { id: "en.all-day", en: "all day", fr: "toute la journée", exemple: { en: "It's been raining all day.", fr: "Il pleut depuis ce matin." } },
    { id: "en.out-of-breath", en: "out of breath", fr: "essoufflé", exemple: { en: "You're out of breath. Have you been running?", fr: "Tu es essoufflé. Tu as couru ?" } },
    { id: "en.practise", en: "practise", fr: "s'entraîner", note: "Aux États-Unis : practice.", exemple: { en: "She's been practising the piano.", fr: "Elle s'est entraînée au piano." } },
    { id: "en.renovate", en: "renovate", fr: "rénover", exemple: { en: "They've been renovating their house.", fr: "Ils sont en train de rénover leur maison." } },
    { id: "en.how-long-have-you-been", en: "how long have you been…?", fr: "depuis quand… ?", exemple: { en: "How long have you been learning English?", fr: "Depuis quand apprends-tu l'anglais ?" } },
    { id: "en.exhausted", en: "exhausted", fr: "épuisé", exemple: { en: "I'm exhausted, I've been working.", fr: "Je suis épuisé, j'ai travaillé." } },
    { id: "en.so-far-b1-u01-l03", en: "so far", fr: "jusqu'à présent", exemple: { en: "I've written three pages so far.", fr: "J'ai écrit trois pages jusqu'à présent." } },
  ],
  grammaire: `## Have been + -ing
*I**'ve been waiting** for an hour.* L'action a commencé dans le passé et continue, ou vient de s'arrêter en laissant des traces.

## Activité ou résultat ?
| Continu : l'activité | Simple : le résultat |
|---|---|
| *I've been reading your book.* (pas forcément fini) | *I've read your book.* (fini) |
| *How long have you been writing?* | *How many pages have you written?* |

**How long** appelle le continu ; **how many / how much** appelle le simple.

## Un indice visible
*Your hands are dirty. — I've been gardening.*

## Toujours pas de -ing avec les états
*I've **known** her for years*, jamais « I've been knowing ».`,
  exercices: [
    { type: "trous", question: "I've ___ waiting for an hour.", indice: "participe de be", reponses: ["been"] },
    { type: "paires", paires: [["I've been waiting", "j'attends (depuis…)"], ["all day", "toute la journée"], ["out of breath", "essoufflé"], ["practise", "s'entraîner"], ["renovate", "rénover"]] },
    { type: "trous", question: "How many pages have you ___ (write)?", indice: "écrire", reponses: ["written"] },
    { type: "ordre", question: "J'attends depuis une heure.", mots: ["I've", "been", "waiting", "for", "an", "hour."], reponses: ["I've been waiting for an hour."] },
    { type: "traduction", sens: "fr-en", question: "Il pleut depuis deux heures.", reponses: ["It's been raining for two hours. / It has been raining for two hours."] },
    { type: "dictee", audio: "It's been raining all day.", traduction: "Il pleut depuis ce matin.", reponses: ["It's been raining all day. / It has been raining all day."] },
    { type: "traduction", sens: "fr-en", question: "Depuis combien de temps attends-tu ?", reponses: ["How long have you been waiting?"] },
    { type: "ecoute", audio: "You're out of breath. Have you been running?", traduction: "Tu es essoufflé. Tu as couru ?", options: ["You're out of breath. Have you been running?", "She's been practising the piano.", "They've been renovating their house."], reponse: "You're out of breath. Have you been running?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je la connais depuis des années. »", options: ["I've known her for years.", "I've been knowing her for years.", "I know her since years."], reponse: "I've known her for years." },
    { type: "ordre", question: "J'ai écrit trois pages jusqu'à présent.", mots: ["I've", "written", "three", "pages", "so", "far."], reponses: ["I've written three pages so far."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Ses mains sont sales :", options: ["He's been repairing the car.", "He repairs the car for hours.", "He will have repaired the car."], reponse: "He's been repairing the car." },
    { type: "dictee", audio: "I'm exhausted, I've been working.", traduction: "Je suis épuisé, j'ai travaillé.", reponses: ["I'm exhausted, I've been working. / I am exhausted, I have been working."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "How many…", options: ["cakes have you made?", "cakes have you been making?", "cakes are you made?"], reponse: "cakes have you made?" },
  ],
});

Cours.lecon("anglais", {
  id: "a1-u10-l04",
  titre: "It's raining : la météo",
  objectifs: ["Parler du temps qu'il fait", "Demander la météo", "Nommer les saisons"],
  vocabulaire: [
    { id: "en.it-s-sunny", en: "it's sunny", fr: "il y a du soleil", exemple: { en: "It's sunny today.", fr: "Il y a du soleil aujourd'hui." } },
    { id: "en.it-s-raining", en: "it's raining", fr: "il pleut", exemple: { en: "Take an umbrella, it's raining.", fr: "Prends un parapluie, il pleut." } },
    { id: "en.cold", en: "cold", fr: "froid", exemple: { en: "It's very cold in winter.", fr: "Il fait très froid en hiver." } },
    { id: "en.umbrella", en: "umbrella", fr: "parapluie", exemple: { en: "Where is my umbrella?", fr: "Où est mon parapluie ?" } },
    { id: "en.weather", en: "weather", fr: "temps (météo)", exemple: { en: "The weather is nice today.", fr: "Il fait beau aujourd'hui." } },
    { id: "en.warm", en: "warm", fr: "chaud / doux", exemple: { en: "It's warm in spring.", fr: "Il fait doux au printemps." } },
    { id: "en.snow", en: "snow", fr: "neige / neiger", exemple: { en: "There is snow in the garden.", fr: "Il y a de la neige dans le jardin." } },
    { id: "en.summer", en: "summer", fr: "été", exemple: { en: "We go to Spain every summer.", fr: "Nous allons en Espagne chaque été." } },
  ],
  grammaire: `## Le temps se dit avec it is
| Anglais | Français |
|---|---|
| *It's hot.* | Il fait très chaud. |
| *It's warm.* | Il fait bon. |
| *It's cold.* | Il fait froid. |
| *It's windy.* | Il y a du vent. |
| *It's cloudy.* | C'est nuageux. |
| *It's raining.* | Il pleut. |
| *It's snowing.* | Il neige. |

Jamais « it makes cold ».

## Demander
*What's the weather like?* — Quel temps fait-il ?

## Maintenant ou d'habitude ?
- *It**'s raining**.* — Il pleut (en ce moment).
- *It **rains** a lot in England.* — Il pleut beaucoup (en général).

## Les saisons
*spring* (printemps), *summer* (été), *autumn* (automne), *winter* (hiver) : *in **winter*** — en hiver

## Temps : deux mots
*time* (l'heure, la durée) ; *weather* (la météo). *The **weather** is nice, but I don't have **time**.*`,
  exercices: [
    { type: "trous", question: "___ cold today.", indice: "il fait", reponses: ["It's / It is"] },
    { type: "paires", paires: [["it's sunny", "il y a du soleil"], ["it's raining", "il pleut"], ["cold", "froid"], ["umbrella", "parapluie"], ["weather", "temps (météo)"]] },
    { type: "traduction", sens: "fr-en", question: "Il pleut. (maintenant)", reponses: ["It's raining. / It is raining."] },
    { type: "ordre", question: "Prends un parapluie, il pleut.", mots: ["Take", "an", "umbrella,", "it's", "raining."], reponses: ["Take an umbrella, it's raining."] },
    { type: "traduction", sens: "fr-en", question: "Quel temps fait-il ?", reponses: ["What's the weather like? / How's the weather? / How is the weather? / What is the weather like?"] },
    { type: "dictee", audio: "It's very cold in winter.", traduction: "Il fait très froid en hiver.", reponses: ["It's very cold in winter. / It is very cold in winter."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il fait froid. »", options: ["It's cold.", "It makes cold.", "It has cold."], reponse: "It's cold." },
    { type: "ecoute", audio: "Where is my umbrella?", traduction: "Où est mon parapluie ?", options: ["Where is my umbrella?", "The weather is nice today.", "It's warm in spring."], reponse: "Where is my umbrella?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il pleut beaucoup en Angleterre. » (en général)", options: ["It rains a lot in England.", "It's raining a lot in England now.", "It makes rain in England."], reponse: "It rains a lot in England." },
    { type: "ordre", question: "Nous allons en Espagne chaque été.", mots: ["We", "go", "to", "Spain", "every", "summer."], reponses: ["We go to Spain every summer."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« le temps » (météo)", options: ["the weather", "the time", "the tense"], reponse: "the weather" },
    { type: "dictee", audio: "There is snow in the garden.", traduction: "Il y a de la neige dans le jardin.", reponses: ["There is snow in the garden."] },
  ],
});

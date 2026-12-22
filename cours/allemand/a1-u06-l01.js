Cours.lecon("allemand", {
  id: "a1-u06-l01",
  titre: "Les verbes réguliers",
  objectifs: ["Conjuguer au présent", "Parler de ses activités", "Ajuster les verbes en -t et -s"],
  vocabulaire: [
    { id: "de.machen", en: "machen", fr: "faire", exemple: { en: "Was machst du heute?", fr: "Que fais-tu aujourd'hui ?" } },
    { id: "de.arbeiten", en: "arbeiten", fr: "travailler", exemple: { en: "Er arbeitet im Krankenhaus.", fr: "Il travaille à l'hôpital." } },
    { id: "de.lernen", en: "lernen", fr: "apprendre", exemple: { en: "Wir lernen zusammen Deutsch.", fr: "Nous apprenons l'allemand ensemble." } },
    { id: "de.kaufen", en: "kaufen", fr: "acheter", exemple: { en: "Ich kaufe Brot und Milch.", fr: "J'achète du pain et du lait." } },
    { id: "de.spielen", en: "spielen", fr: "jouer", exemple: { en: "Die Kinder spielen draußen.", fr: "Les enfants jouent dehors." } },
    { id: "de.trinken", en: "trinken", fr: "boire", exemple: { en: "Trinkst du Kaffee?", fr: "Tu bois du café ?" } },
  ],
  grammaire: `## Les terminaisons
| | machen | arbeiten |
|---|---|---|
| ich | *mach**e*** | *arbeit**e*** |
| du | *mach**st*** | *arbeit**est*** |
| er, sie, es | *mach**t*** | *arbeit**et*** |
| wir | *mach**en*** | *arbeit**en*** |
| ihr | *mach**t*** | *arbeit**et*** |
| sie, Sie | *mach**en*** | *arbeit**en*** |

- radical en **-t, -d** : on ajoute un **e** (*du arbeit**e**st*)
- radical en **-s, -ß, -z** : *du heiß**t**, du tanz**t***

## Un seul présent
*Ich lerne* = j'apprends **et** je suis en train d'apprendre. Il sert aussi pour demain : *Morgen **arbeite** ich.*`,
  exercices: [
    { type: "trous", question: "Du ___ (machen) viel.", indice: "fais", reponses: ["machst"] },
    { type: "paires", paires: [["machen", "faire"], ["arbeiten", "travailler"], ["lernen", "apprendre"], ["kaufen", "acheter"], ["spielen", "jouer"]] },
    { type: "trous", question: "Er ___ (arbeiten) hier.", indice: "travaille", reponses: ["arbeitet"] },
    { type: "ordre", question: "Que fais-tu aujourd'hui ?", mots: ["Was", "machst", "du", "heute?"], reponses: ["Was machst du heute?"] },
    { type: "trous", question: "Wir ___ (lernen) Deutsch.", indice: "apprenons", reponses: ["lernen"] },
    { type: "dictee", audio: "Er arbeitet im Krankenhaus.", traduction: "Il travaille à l'hôpital.", reponses: ["Er arbeitet im Krankenhaus."] },
    { type: "traduction", sens: "fr-en", question: "Tu bois du thé ?", reponses: ["Trinkst du Tee?"] },
    { type: "ecoute", audio: "Wir lernen zusammen Deutsch.", traduction: "Nous apprenons l'allemand ensemble.", options: ["Wir lernen zusammen Deutsch.", "Ich kaufe Brot und Milch.", "Die Kinder spielen draußen."], reponse: "Wir lernen zusammen Deutsch." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« tu danses » (tanzen)", options: ["du tanzt", "du tanzst", "du tanzest"], reponse: "du tanzt" },
    { type: "ordre", question: "Tu bois du café ?", mots: ["Trinkst", "du", "Kaffee?"], reponses: ["Trinkst du Kaffee?"] },
    { type: "dictee", audio: "Die Kinder spielen draußen.", traduction: "Les enfants jouent dehors.", reponses: ["Die Kinder spielen draußen."] },
  ],
});
